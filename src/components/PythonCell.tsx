import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Play,
  RotateCcw,
  Terminal,
  XCircle,
} from 'lucide-react';
import { SolverTab } from '../data/types';
import { ExecutionResult, KernelStatus, pythonKernel } from '../lib/pythonKernel';
import { MathFormula } from './MathText';
import { PythonPlotChart } from './PythonPlotChart';

interface PythonCellProps {
  itemId: string;
  solvers: SolverTab[];
  onVerified?: (itemId: string, passed: boolean) => void;
  autoRunSignal?: number;
}

export const PythonCell: React.FC<PythonCellProps> = ({
  itemId,
  solvers,
  onVerified,
  autoRunSignal,
}) => {
  const [activeTabIdx, setActiveTabIdx] = useState<number>(0);
  const [codeMap, setCodeMap] = useState<Record<string, string>>({});
  const [resultsMap, setResultsMap] = useState<Record<string, ExecutionResult>>({});
  const [runningId, setRunningId] = useState<string | null>(null);
  const [kernelStatus, setKernelStatus] = useState<{ status: KernelStatus; message: string }>({
    status: 'idle',
    message: '',
  });
  const [copied, setCopied] = useState(false);
  const prevSignalRef = useRef<number>(autoRunSignal ?? 0);

  useEffect(() => {
    setActiveTabIdx(0);
  }, [itemId]);

  useEffect(() => {
    return pythonKernel.subscribe((status, message) => {
      setKernelStatus({ status, message });
    });
  }, []);

  const activeSolver = solvers[activeTabIdx] ?? solvers[0];
  if (!activeSolver) return null;

  const currentCode = codeMap[activeSolver.id] ?? activeSolver.code;
  const currentResult = resultsMap[activeSolver.id] ?? null;
  const isModified =
    codeMap[activeSolver.id] !== undefined && codeMap[activeSolver.id] !== activeSolver.code;
  const isRunning = runningId === activeSolver.id;

  const handleRun = async () => {
    setRunningId(activeSolver.id);
    try {
      const res = await pythonKernel.run(currentCode);
      setResultsMap((prev) => ({ ...prev, [activeSolver.id]: res }));
      if (onVerified) {
        const allChecksPassed =
          res.ok &&
          (res.checks.length === 0 || res.checks.every((c) => c.passed));
        onVerified(itemId, allChecksPassed);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Execution failed';
      setResultsMap((prev) => ({
        ...prev,
        [activeSolver.id]: {
          id: 'err',
          ok: false,
          stdout: '',
          stderr: '',
          latexOutputs: [],
          checks: [],
          plots: [],
          error: msg,
          elapsedMs: 0,
        },
      }));
      if (onVerified) onVerified(itemId, false);
    } finally {
      setRunningId(null);
    }
  };

  useEffect(() => {
    if (autoRunSignal !== undefined && autoRunSignal > prevSignalRef.current) {
      prevSignalRef.current = autoRunSignal;
      void handleRun();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoRunSignal]);

  const handleReset = () => {
    setCodeMap((prev) => {
      const copy = { ...prev };
      delete copy[activeSolver.id];
      return copy;
    });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.shiftKey || e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      if (!isRunning) void handleRun();
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const updated = currentCode.slice(0, start) + '    ' + currentCode.slice(end);
      setCodeMap((prev) => ({ ...prev, [activeSolver.id]: updated }));
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 4;
      });
    }
  };

  const lineCount = currentCode.split('\n').length;

  return (
    <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
      {/* Header Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {solvers.length > 1 ? (
            <div className="flex items-center gap-1 rounded-md bg-slate-200/70 p-0.5">
              {solvers.map((tab, idx) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabIdx(idx)}
                  className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    idx === activeTabIdx
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
              <Terminal className="h-3.5 w-3.5 text-blue-600" />
              <span>{activeSolver.label}</span>
            </div>
          )}
          <span className="hidden sm:inline text-xs text-slate-500">
            · {activeSolver.engine === 'sympy' ? 'SymPy Symbolic' : activeSolver.engine === 'numpy' ? 'NumPy Numerical' : 'SymPy & NumPy'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {isModified && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
              title="Restore original code"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button
            type="button"
            onClick={handleRun}
            disabled={isRunning}
            className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-blue-700 disabled:opacity-60 whitespace-nowrap shrink-0 transition-colors"
          >
            {isRunning ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Play className="h-3.5 w-3.5" />
            )}
            {isRunning
              ? kernelStatus.status === 'loading'
                ? 'Loading SymPy/NumPy...'
                : 'Executing...'
              : 'Run Python'}
          </button>
        </div>
      </div>

      {/* Description & Shortcut */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-white px-4 py-2 text-xs text-slate-600">
        <span>{activeSolver.description}</span>
        <span className="font-mono text-[11px] text-slate-400">Shift + Enter to run</span>
      </div>

      {/* Editable Monospace Python Code Area */}
      <div className="relative flex bg-slate-900 text-slate-100">
        <div
          aria-hidden="true"
          className="select-none border-r border-slate-800 bg-slate-950/60 px-3 py-3 text-right font-mono text-xs leading-6 text-slate-500"
        >
          {Array.from({ length: lineCount }, (_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <textarea
          value={currentCode}
          onChange={(e) =>
            setCodeMap((prev) => ({ ...prev, [activeSolver.id]: e.target.value }))
          }
          onKeyDown={handleKeyDown}
          spellCheck={false}
          rows={Math.min(Math.max(lineCount + 1, 8), 26)}
          aria-label={`Python code editor for ${activeSolver.label}`}
          className="w-full resize-y bg-transparent px-4 py-3 font-mono text-[13px] leading-6 text-slate-100 focus:outline-none"
        />
      </div>

      {/* Execution Status during initial Pyodide load */}
      {isRunning && kernelStatus.status === 'loading' && (
        <div className="border-t border-slate-200 bg-blue-50/70 px-4 py-2.5 text-xs text-blue-800 flex items-center gap-2">
          <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" />
          <span>{kernelStatus.message || 'Downloading and initializing Pyodide (NumPy + SymPy)...'}</span>
        </div>
      )}

      {/* Results Panel */}
      {currentResult && (
        <div className="border-t border-slate-200 bg-slate-50/50 p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 font-medium">
              {currentResult.ok ? (
                <span className="inline-flex items-center gap-1.5 text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" />
                  Execution Succeeded
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-rose-700">
                  <XCircle className="h-4 w-4" />
                  Execution Error
                </span>
              )}
            </div>
            <span className="font-mono text-slate-500">
              Runtime: {currentResult.elapsedMs} ms
            </span>
          </div>

          {/* Real-time Verification Checks */}
          {currentResult.checks.length > 0 && (
            <div className="rounded-md border border-slate-200 bg-white divide-y divide-slate-100">
              <div className="px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-50/60">
                Real-Time Mathematical Verification Checks
              </div>
              {currentResult.checks.map((chk, idx) => (
                <div
                  key={idx}
                  className="flex items-start justify-between gap-3 px-3 py-2 text-xs"
                >
                  <div className="flex items-start gap-2">
                    {chk.passed ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" />
                    )}
                    <span className="text-slate-800">{chk.label}</span>
                  </div>
                  <span
                    className={`font-mono font-medium whitespace-nowrap shrink-0 ${
                      chk.passed ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {chk.passed ? 'VERIFIED' : 'MISMATCH'}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Symbolic LaTeX Outputs */}
          {currentResult.latexOutputs.length > 0 && (
            <div className="rounded-md border border-slate-200 bg-white p-3 space-y-2.5">
              <div className="text-xs font-semibold text-slate-700">
                SymPy Symbolic Output
              </div>
              <div className="divide-y divide-slate-100">
                {currentResult.latexOutputs.map((item, idx) => (
                  <div key={idx} className="py-2 first:pt-0 last:pb-0">
                    <MathFormula
                      display
                      latex={`${item.label} = ${item.latex}`}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Python Plots */}
          {currentResult.plots.length > 0 && (
            <div className="space-y-3">
              {currentResult.plots.map((plot, idx) => (
                <PythonPlotChart key={idx} plot={plot} />
              ))}
            </div>
          )}

          {/* Console stdout */}
          {currentResult.stdout.trim() && (
            <div className="rounded-md border border-slate-200 bg-white p-3">
              <div className="mb-1.5 text-xs font-semibold text-slate-700">
                Console Output
              </div>
              <pre className="overflow-x-auto font-mono text-xs leading-5 text-slate-800 whitespace-pre-wrap">
                {currentResult.stdout}
              </pre>
            </div>
          )}

          {/* Error Traceback */}
          {currentResult.error && (
            <div className="rounded-md border border-rose-200 bg-rose-50 p-3">
              <div className="mb-1 text-xs font-semibold text-rose-800">
                Python Traceback
              </div>
              <pre className="overflow-x-auto font-mono text-xs leading-5 text-rose-900 whitespace-pre-wrap">
                {currentResult.error}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
