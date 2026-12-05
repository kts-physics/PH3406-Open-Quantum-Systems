import { assetUrl } from './assetUrl';

export type KernelStatus = 'idle' | 'loading' | 'ready' | 'error';

export interface LatexOutput {
  label: string;
  latex: string;
}

export interface VerificationCheck {
  label: string;
  passed: boolean;
  detail: string;
}

export interface PlotSeries {
  name: string;
  x: number[];
  y: number[];
  style: 'solid' | 'dashed' | string;
  color?: string;
}

export interface PythonPlot {
  title: string;
  xLabel: string;
  yLabel: string;
  series: PlotSeries[];
}

export interface ExecutionResult {
  id: string;
  ok: boolean;
  stdout: string;
  stderr: string;
  latexOutputs: LatexOutput[];
  checks: VerificationCheck[];
  plots: PythonPlot[];
  error: string | null;
  elapsedMs: number;
}

type StatusListener = (status: KernelStatus, message: string) => void;

class PythonKernelManager {
  private worker: Worker | null = null;
  private status: KernelStatus = 'idle';
  private statusMessage = 'Click Run to initialize Python (NumPy + SymPy)';
  private listeners = new Set<StatusListener>();
  private pending = new Map<
    string,
    { resolve: (res: ExecutionResult) => void; reject: (err: Error) => void }
  >();
  private counter = 0;

  private ensureWorker(): Worker {
    if (this.worker) return this.worker;
    const worker = new Worker(assetUrl('/pyodide-worker.js'));
    worker.onmessage = (event) => {
      const data = event.data;
      if (data.type === 'status') {
        this.status = data.status as KernelStatus;
        this.statusMessage = data.message || '';
        this.notify();
      } else if (data.type === 'result') {
        const entry = this.pending.get(data.id);
        if (entry) {
          this.pending.delete(data.id);
          entry.resolve(data as ExecutionResult);
        }
      }
    };
    worker.onerror = (err) => {
      this.status = 'error';
      this.statusMessage = err.message || 'Python worker crashed';
      this.notify();
      for (const [, entry] of this.pending) {
        entry.reject(new Error(this.statusMessage));
      }
      this.pending.clear();
    };
    this.worker = worker;
    return worker;
  }

  public init() {
    const worker = this.ensureWorker();
    if (this.status === 'idle') {
      this.status = 'loading';
      this.statusMessage = 'Starting Python kernel...';
      this.notify();
      worker.postMessage({ type: 'init' });
    }
  }

  public getStatus(): { status: KernelStatus; message: string } {
    return { status: this.status, message: this.statusMessage };
  }

  public subscribe(listener: StatusListener): () => void {
    this.listeners.add(listener);
    listener(this.status, this.statusMessage);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    for (const listener of this.listeners) {
      listener(this.status, this.statusMessage);
    }
  }

  public run(code: string): Promise<ExecutionResult> {
    const worker = this.ensureWorker();
    if (this.status === 'idle') {
      this.status = 'loading';
      this.statusMessage = 'Loading Python (NumPy + SymPy)...';
      this.notify();
    }
    const id = `exec_${++this.counter}_${Date.now()}`;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      worker.postMessage({ type: 'run', id, code });
    });
  }
}

export const pythonKernel = new PythonKernelManager();
