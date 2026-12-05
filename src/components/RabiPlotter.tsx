import React, { useMemo, useState } from 'react';
import { PythonPlotChart } from './PythonPlotChart';
import { PythonPlot } from '../lib/pythonKernel';

interface RabiPlotterProps {
  preset: 'double-dot' | 'interaction-picture';
  caption?: string;
}

export const RabiPlotter: React.FC<RabiPlotterProps> = ({ preset, caption }) => {
  const [coupling, setCoupling] = useState<number>(1.0);
  const [detuning, setDetuning] = useState<number>(preset === 'interaction-picture' ? 1.5 : 0);

  const plot: PythonPlot = useMemo(() => {
    const nPts = 200;
    const tMax = 6.0;
    const ts = Array.from({ length: nPts + 1 }, (_, i) => (tMax * i) / nPts);

    if (preset === 'double-dot') {
      const pL = ts.map((t) => Math.sin(coupling * t) ** 2);
      const pR = ts.map((t) => Math.cos(coupling * t) ** 2);
      return {
        title: `Double Quantum Dot Tunneling (Δ/ħ = ${coupling.toFixed(2)})`,
        xLabel: 'Time t (units ħ)',
        yLabel: 'Occupation Probability',
        series: [
          { name: 'P_L(t) = sin²(Δt/ħ)', x: ts, y: pL, style: 'solid', color: '#2563eb' },
          { name: 'P_R(t) = cos²(Δt/ħ)', x: ts, y: pR, style: 'dashed', color: '#059669' },
        ],
      };
    }

    const om0 = 2 * coupling; // Omega_0 = 2|A|/hbar
    const omEff = Math.sqrt(om0 * om0 + detuning * detuning);
    const pgRes = ts.map((t) => 1 - Math.sin((om0 * t) / 2) ** 2);
    const pgDet = ts.map(
      (t) => 1 - ((om0 * om0) / (omEff * omEff)) * Math.sin((omEff * t) / 2) ** 2
    );
    return {
      title: `Ground-State Probability P_g(t) (|A|/ħ = ${coupling.toFixed(2)}, Δ = ${detuning.toFixed(2)})`,
      xLabel: 'Time t',
      yLabel: 'Probability P_g(t)',
      series: [
        { name: `Detuned (Δ = ${detuning.toFixed(2)})`, x: ts, y: pgDet, style: 'solid', color: '#d97706' },
        { name: 'Resonance (Δ = 0)', x: ts, y: pgRes, style: 'dashed', color: '#2563eb' },
      ],
    };
  }, [preset, coupling, detuning]);

  const tPi = Math.PI / (2 * coupling);

  return (
    <div className="space-y-3">
      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="font-medium text-slate-700">
                {preset === 'double-dot' ? 'Tunneling Δ/ħ' : 'Coupling |A|/ħ'}
              </span>
              <span className="font-mono text-slate-900">{coupling.toFixed(2)} rad/s</span>
            </div>
            <input
              type="range"
              min={0.25}
              max={3.0}
              step={0.05}
              value={coupling}
              onChange={(e) => setCoupling(parseFloat(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>

          {preset === 'interaction-picture' && (
            <div>
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="font-medium text-slate-700">Detuning Δ = ω − ω₀</span>
                <span className="font-mono text-slate-900">{detuning.toFixed(2)} rad/s</span>
              </div>
              <input
                type="range"
                min={0}
                max={4.0}
                step={0.1}
                value={detuning}
                onChange={(e) => setDetuning(parseFloat(e.target.value))}
                className="w-full accent-amber-600"
              />
            </div>
          )}

          <div className="flex items-center justify-between rounded bg-slate-50 px-3 py-2 font-mono text-xs">
            <span className="text-slate-500">π-pulse time t_π</span>
            <span className="font-semibold text-slate-900">{tPi.toFixed(3)} s</span>
          </div>
        </div>
      </div>

      <PythonPlotChart plot={plot} />
      {caption && <p className="text-xs text-slate-500">{caption}</p>}
    </div>
  );
};
