import React, { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { MathFormula } from './MathText';

interface BlochSphereLabProps {
  initialTheta?: number;
  initialPhi?: number;
  hamiltonianPreset?: 'sz' | 'sx' | 'sy' | 'hadamard' | 'nmr' | 'static-bloch';
  caption?: string;
}

type HMode = 'static' | 'sz' | 'sx' | 'sy' | 'nmr' | 'hadamard';

function project3D(x: number, y: number, z: number, cx = 170, cy = 170, r = 115) {
  // Isometric-like view: +x comes forward-left, +y goes right, +z goes up
  const yaw = 0.55; // radians around z
  const pitch = 0.34; // tilt down
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const cosP = Math.cos(pitch);
  const sinP = Math.sin(pitch);

  const xr = x * cosY - y * sinY;
  const yr = x * sinY + y * cosY;

  const px = cx + yr * r;
  const py = cy - (z * cosP - xr * sinP) * r;
  const depth = xr * cosP + z * sinP;
  return { px, py, depth };
}

function evolveBloch(
  theta0: number,
  phi0: number,
  mode: HMode,
  t: number
): { rx: number; ry: number; rz: number } {
  const rx0 = Math.sin(theta0) * Math.cos(phi0);
  const ry0 = Math.sin(theta0) * Math.sin(phi0);
  const rz0 = Math.cos(theta0);

  if (mode === 'static') {
    return { rx: rx0, ry: ry0, rz: rz0 };
  }
  if (mode === 'sz') {
    // H = (hbar w / 2) sz -> rotation by +w*t around +z
    const c = Math.cos(t);
    const s = Math.sin(t);
    return { rx: rx0 * c - ry0 * s, ry: rx0 * s + ry0 * c, rz: rz0 };
  }
  if (mode === 'nmr') {
    // H = -gamma B Sz = -(hbar w0 / 2) sz -> rotation by -w0*t around +z
    const c = Math.cos(t);
    const s = Math.sin(t);
    return { rx: rx0 * c + ry0 * s, ry: -rx0 * s + ry0 * c, rz: rz0 };
  }
  if (mode === 'sx') {
    // H = hbar * lam * sx -> U = exp(-i (2*lam*t)/2 sx), rotation angle alpha = 2*t around +x
    const a = 2 * t;
    const c = Math.cos(a);
    const s = Math.sin(a);
    return { rx: rx0, ry: ry0 * c - rz0 * s, rz: ry0 * s + rz0 * c };
  }
  if (mode === 'sy') {
    // H = hbar * lam * sy -> rotation angle alpha = 2*t around +y
    const a = 2 * t;
    const c = Math.cos(a);
    const s = Math.sin(a);
    return { rx: rx0 * c + rz0 * s, ry: ry0, rz: -rx0 * s + rz0 * c };
  }
  // hadamard: rotation around n = (1,0,1)/sqrt(2) by angle t (pi gives Hadamard!)
  const nx = Math.SQRT1_2;
  const nz = Math.SQRT1_2;
  const c = Math.cos(t);
  const s = Math.sin(t);
  const dot = nx * rx0 + nz * rz0;
  // Rodrigues rotation formula: v cos t + (n x v) sin t + n (n . v)(1 - cos t)
  const cxProd = -nz * ry0;
  const cyProd = nz * rx0 - nx * rz0;
  const czProd = nx * ry0;
  return {
    rx: rx0 * c + cxProd * s + nx * dot * (1 - c),
    ry: ry0 * c + cyProd * s,
    rz: rz0 * c + czProd * s + nz * dot * (1 - c),
  };
}

export const BlochSphereLab: React.FC<BlochSphereLabProps> = ({
  initialTheta = Math.PI / 2,
  initialPhi = 0,
  hamiltonianPreset = 'sz',
  caption,
}) => {
  const initialMode: HMode =
    hamiltonianPreset === 'static-bloch' ? 'static' : hamiltonianPreset;

  const [mode, setMode] = useState<HMode>(initialMode);
  const [theta, setTheta] = useState<number>(initialTheta);
  const [phi, setPhi] = useState<number>(initialPhi);
  const [t, setT] = useState<number>(0);
  const [playing, setPlaying] = useState<boolean>(false);

  useEffect(() => {
    setMode(hamiltonianPreset === 'static-bloch' ? 'static' : hamiltonianPreset);
    setTheta(initialTheta);
    setPhi(initialPhi);
    setT(0);
    setPlaying(false);
  }, [initialTheta, initialPhi, hamiltonianPreset]);

  useEffect(() => {
    if (!playing || mode === 'static') return;
    let frameId: number;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setT((prev) => {
        const maxT = mode === 'hadamard' ? Math.PI : Math.PI * 2;
        const next = prev + dt * 1.1;
        if (mode === 'hadamard' && next >= Math.PI) {
          setPlaying(false);
          return Math.PI;
        }
        return next > maxT ? next - maxT : next;
      });
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [playing, mode]);

  const currentVec = useMemo(() => evolveBloch(theta, phi, mode, t), [theta, phi, mode, t]);

  const trajectoryPath = useMemo(() => {
    if (mode === 'static' || t <= 0.01) return '';
    const steps = 48;
    const pts: string[] = [];
    for (let i = 0; i <= steps; i++) {
      const ti = (t * i) / steps;
      const v = evolveBloch(theta, phi, mode, ti);
      const p = project3D(v.rx, v.ry, v.rz);
      pts.push(`${i === 0 ? 'M' : 'L'} ${p.px.toFixed(1)} ${p.py.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [theta, phi, mode, t]);

  const equatorPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 72; i++) {
      const a = (2 * Math.PI * i) / 72;
      const p = project3D(Math.cos(a), Math.sin(a), 0);
      pts.push(`${i === 0 ? 'M' : 'L'} ${p.px.toFixed(1)} ${p.py.toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  const meridianPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 72; i++) {
      const a = (2 * Math.PI * i) / 72;
      const p = project3D(Math.sin(a), 0, Math.cos(a));
      pts.push(`${i === 0 ? 'M' : 'L'} ${p.px.toFixed(1)} ${p.py.toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  const origin = project3D(0, 0, 0);
  const tip = project3D(currentVec.rx, currentVec.ry, currentVec.rz);
  const pxEnd = project3D(1.22, 0, 0);
  const nxEnd = project3D(-1.15, 0, 0);
  const pyEnd = project3D(0, 1.22, 0);
  const nyEnd = project3D(0, -1.15, 0);
  const pzEnd = project3D(0, 0, 1.25);
  const nzEnd = project3D(0, 0, -1.2);
  const hadamardAxisEnd = project3D(Math.SQRT1_2 * 1.15, 0, Math.SQRT1_2 * 1.15);

  const curTheta = Math.acos(Math.max(-1, Math.min(1, currentVec.rz)));
  const curPhi = Math.atan2(currentVec.ry, currentVec.rx);

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        {/* Left Canvas: Bloch Sphere */}
        <div className="flex flex-col items-center justify-center rounded-md border border-slate-100 bg-slate-50/70 p-3 lg:col-span-6">
          <svg viewBox="0 0 340 340" className="h-64 w-64 sm:h-72 sm:w-72">
            {/* Outer Sphere Rim */}
            <circle
              cx={170}
              cy={170}
              r={115}
              fill="#ffffff"
              stroke="#cbd5e1"
              strokeWidth="1.2"
            />
            {/* Equator & XZ Meridian */}
            <path
              d={equatorPath}
              fill="none"
              stroke="#cbd5e1"
              strokeWidth="1"
              strokeDasharray="4 3"
            />
            <path
              d={meridianPath}
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="1"
            />

            {/* Coordinate Axes */}
            <line
              x1={nxEnd.px}
              y1={nxEnd.py}
              x2={pxEnd.px}
              y2={pxEnd.py}
              stroke="#94a3b8"
              strokeWidth="1"
            />
            <line
              x1={nyEnd.px}
              y1={nyEnd.py}
              x2={pyEnd.px}
              y2={pyEnd.py}
              stroke="#94a3b8"
              strokeWidth="1"
            />
            <line
              x1={nzEnd.px}
              y1={nzEnd.py}
              x2={pzEnd.px}
              y2={pzEnd.py}
              stroke="#94a3b8"
              strokeWidth="1"
            />

            {/* Hadamard axis if selected */}
            {mode === 'hadamard' && (
              <g>
                <line
                  x1={origin.px}
                  y1={origin.py}
                  x2={hadamardAxisEnd.px}
                  y2={hadamardAxisEnd.py}
                  stroke="#d97706"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
                <text
                  x={hadamardAxisEnd.px + 6}
                  y={hadamardAxisEnd.py}
                  className="fill-amber-700 font-mono text-[10px] font-semibold"
                >
                  n̂_H
                </text>
              </g>
            )}

            {/* Axis Labels */}
            <text x={pzEnd.px} y={pzEnd.py - 6} textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-semibold">
              z |0⟩
            </text>
            <text x={nzEnd.px} y={nzEnd.py + 12} textAnchor="middle" className="fill-slate-500 font-mono text-[11px]">
              |1⟩
            </text>
            <text x={pxEnd.px - 6} y={pxEnd.py + 12} textAnchor="middle" className="fill-slate-600 font-mono text-[11px]">
              x |+⟩
            </text>
            <text x={pyEnd.px + 8} y={pyEnd.py + 4} textAnchor="start" className="fill-slate-600 font-mono text-[11px]">
              y |+i⟩
            </text>

            {/* Trajectory Trace */}
            {trajectoryPath && (
              <path
                d={trajectoryPath}
                fill="none"
                stroke="#0284c7"
                strokeWidth="1.8"
                strokeOpacity="0.65"
              />
            )}

            {/* Bloch Vector */}
            <line
              x1={origin.px}
              y1={origin.py}
              x2={tip.px}
              y2={tip.py}
              stroke="#2563eb"
              strokeWidth="2.5"
            />
            <circle cx={origin.px} cy={origin.py} r="3" fill="#475569" />
            <circle cx={tip.px} cy={tip.py} r="5.5" fill="#2563eb" stroke="#ffffff" strokeWidth="1.5" />
          </svg>
          {caption && (
            <p className="mt-1 text-center text-xs text-slate-500">{caption}</p>
          )}
        </div>

        {/* Right Controls & Readouts */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-6">
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Evolution Mode / Hamiltonian
              </label>
              <div className="flex flex-wrap gap-1 rounded-md bg-slate-100 p-1">
                {(
                  [
                    { id: 'static', label: 'Static State' },
                    { id: 'sz', label: 'H ∝ σ_z' },
                    { id: 'sx', label: 'H ∝ σ_x' },
                    { id: 'sy', label: 'H ∝ σ_y' },
                    { id: 'nmr', label: 'NMR −γBS_z' },
                    { id: 'hadamard', label: 'Hadamard' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setMode(item.id);
                      setT(0);
                      setPlaying(false);
                    }}
                    className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      mode === item.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700">Initial Polar θ</span>
                  <span className="font-mono text-slate-900">
                    {(theta / Math.PI).toFixed(2)}π rad
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={Math.PI}
                  step={0.01}
                  value={theta}
                  onChange={(e) => {
                    setTheta(parseFloat(e.target.value));
                    setT(0);
                  }}
                  className="w-full accent-blue-600"
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700">Initial Azimuth φ</span>
                  <span className="font-mono text-slate-900">
                    {(phi / Math.PI).toFixed(2)}π rad
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={2 * Math.PI}
                  step={0.01}
                  value={phi}
                  onChange={(e) => {
                    setPhi(parseFloat(e.target.value));
                    setT(0);
                  }}
                  className="w-full accent-blue-600"
                />
              </div>
            </div>

            {/* Preset state shortcuts */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-slate-500 mr-1">Presets:</span>
              {[
                { label: '|0⟩', th: 0, ph: 0 },
                { label: '|1⟩', th: Math.PI, ph: 0 },
                { label: '|+⟩', th: Math.PI / 2, ph: 0 },
                { label: '|−⟩', th: Math.PI / 2, ph: Math.PI },
                { label: '|+i⟩', th: Math.PI / 2, ph: Math.PI / 2 },
                { label: 'Prob 1.5(v)', th: Math.PI / 4, ph: Math.PI / 2 },
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setTheta(p.th);
                    setPhi(p.ph);
                    setT(0);
                    setPlaying(false);
                  }}
                  className="rounded border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
                >
                  {p.label}
                </button>
              ))}
            </div>

            {mode !== 'static' && (
              <div className="space-y-2 border-t border-slate-100 pt-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPlaying((p) => !p)}
                      className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700 whitespace-nowrap shrink-0"
                    >
                      {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                      {playing ? 'Pause' : mode === 'hadamard' ? 'Apply Gate' : 'Play Evolution'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPlaying(false);
                        setT(0);
                      }}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reset
                    </button>
                  </div>
                  <span className="font-mono text-xs text-slate-700">
                    {mode === 'hadamard' ? 'angle' : 'ωt'} = {t.toFixed(2)} rad
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={mode === 'hadamard' ? Math.PI : 2 * Math.PI}
                  step={0.01}
                  value={t}
                  onChange={(e) => {
                    setPlaying(false);
                    setT(parseFloat(e.target.value));
                  }}
                  className="w-full accent-blue-600"
                />
              </div>
            )}
          </div>

          {/* Live Expectation Values */}
          <div className="border-t border-slate-200 pt-3">
            <div className="grid grid-cols-3 gap-2 font-mono text-xs">
              <div className="rounded bg-slate-50 p-2">
                <div className="text-slate-500">⟨σ_x⟩</div>
                <div className="mt-0.5 text-sm font-semibold text-slate-900">
                  {currentVec.rx.toFixed(3)}
                </div>
              </div>
              <div className="rounded bg-slate-50 p-2">
                <div className="text-slate-500">⟨σ_y⟩</div>
                <div className="mt-0.5 text-sm font-semibold text-slate-900">
                  {currentVec.ry.toFixed(3)}
                </div>
              </div>
              <div className="rounded bg-slate-50 p-2">
                <div className="text-slate-500">⟨σ_z⟩</div>
                <div className="mt-0.5 text-sm font-semibold text-slate-900">
                  {currentVec.rz.toFixed(3)}
                </div>
              </div>
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-slate-600">
              <MathFormula
                latex={`|\\psi\\rangle = ${Math.cos(curTheta / 2).toFixed(2)}|0\\rangle + e^{i(${(curPhi / Math.PI).toFixed(2)}\\pi)}${Math.sin(curTheta / 2).toFixed(2)}|1\\rangle`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
