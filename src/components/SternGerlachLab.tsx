import React, { useMemo, useState } from 'react';

type AxisChoice = 'z' | 'x' | 'y' | 'n';

interface SternGerlachLabProps {
  caption?: string;
}

export const SternGerlachLab: React.FC<SternGerlachLabProps> = ({ caption }) => {
  const [sg1Pass, setSg1Pass] = useState<'+' | '-'>('+');
  const [sg2Enabled, setSg2Enabled] = useState<boolean>(true);
  const [sg2Axis, setSg2Axis] = useState<AxisChoice>('x');
  const [sg2ThetaDeg, setSg2ThetaDeg] = useState<number>(90);
  const [sg2Pass, setSg2Pass] = useState<'+' | '-'>('+');
  const [sg3Enabled, setSg3Enabled] = useState<boolean>(true);

  const probs = useMemo(() => {
    const p1 = 0.5; // unpolarized beam entering SG-z -> 50% z+, 50% z-
    let theta2 = Math.PI / 2;
    if (sg2Axis === 'z') theta2 = 0;
    else if (sg2Axis === 'x' || sg2Axis === 'y') theta2 = Math.PI / 2;
    else theta2 = (sg2ThetaDeg * Math.PI) / 180;

    // Probability of |n;+> vs |n;-> given |z;+> or |z;->
    const cosHalfSq = Math.cos(theta2 / 2) ** 2;
    const sinHalfSq = Math.sin(theta2 / 2) ** 2;

    const p2PlusGiven1 = sg1Pass === '+' ? cosHalfSq : sinHalfSq;
    const p2MinusGiven1 = 1 - p2PlusGiven1;
    const p2SelectedGiven1 = sg2Pass === '+' ? p2PlusGiven1 : p2MinusGiven1;

    // Stage 3 (SG-z) conditional probabilities given selected Stage 2 output
    let p3PlusGiven2 = 0.5;
    if (!sg2Enabled) {
      p3PlusGiven2 = sg1Pass === '+' ? 1 : 0;
    } else if (sg2Pass === '+') {
      p3PlusGiven2 = cosHalfSq;
    } else {
      p3PlusGiven2 = sinHalfSq;
    }
    const p3MinusGiven2 = 1 - p3PlusGiven2;

    const totalEntering3 = sg2Enabled ? p1 * p2SelectedGiven1 : p1;
    const total3Plus = totalEntering3 * p3PlusGiven2;
    const total3Minus = totalEntering3 * p3MinusGiven2;

    return {
      p1,
      p2PlusGiven1,
      p2MinusGiven1,
      p2SelectedGiven1,
      p3PlusGiven2,
      p3MinusGiven2,
      totalEntering3,
      total3Plus,
      total3Minus,
    };
  }, [sg1Pass, sg2Enabled, sg2Axis, sg2ThetaDeg, sg2Pass]);

  const sg2Label =
    sg2Axis === 'z'
      ? 'SG-z'
      : sg2Axis === 'x'
        ? 'SG-x'
        : sg2Axis === 'y'
          ? 'SG-y'
          : `SG-n (${sg2ThetaDeg}°)`;

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-600">SG-1 Filter:</span>
          <div className="flex rounded-md bg-slate-100 p-0.5">
            {(['+', '-'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSg1Pass(s)}
                className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 ${
                  sg1Pass === s ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Pass z{s}
              </button>
            ))}
          </div>

          <span className="ml-2 text-xs font-medium text-slate-600">SG-2 Axis:</span>
          <div className="flex rounded-md bg-slate-100 p-0.5">
            <button
              type="button"
              onClick={() => setSg2Enabled(false)}
              className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 ${
                !sg2Enabled ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Bypass
            </button>
            {(['x', 'y', 'z', 'n'] as const).map((ax) => (
              <button
                key={ax}
                type="button"
                onClick={() => {
                  setSg2Enabled(true);
                  setSg2Axis(ax);
                }}
                className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 ${
                  sg2Enabled && sg2Axis === ax
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600'
                }`}
              >
                {ax === 'n' ? 'n̂(θ)' : `SG-${ax}`}
              </button>
            ))}
          </div>

          {sg2Enabled && (
            <div className="flex rounded-md bg-slate-100 p-0.5">
              {(['+', '-'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSg2Pass(s)}
                  className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 ${
                    sg2Pass === s ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Pass {sg2Axis}{s}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => setSg3Enabled((v) => !v)}
          className={`rounded-md border px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 ${
            sg3Enabled
              ? 'border-blue-200 bg-blue-50 text-blue-700'
              : 'border-slate-200 bg-white text-slate-600'
          }`}
        >
          SG-3 (z): {sg3Enabled ? 'Active' : 'Off'}
        </button>
      </div>

      {sg2Enabled && sg2Axis === 'n' && (
        <div className="mb-4 flex items-center gap-3 rounded-md bg-slate-50 px-3 py-2">
          <span className="text-xs font-medium text-slate-700 whitespace-nowrap">
            SG-2 Polar Tilt θ:
          </span>
          <input
            type="range"
            min={0}
            max={180}
            step={1}
            value={sg2ThetaDeg}
            onChange={(e) => setSg2ThetaDeg(parseInt(e.target.value, 10))}
            className="w-48 accent-blue-600"
          />
          <span className="font-mono text-xs text-slate-900">{sg2ThetaDeg}°</span>
        </div>
      )}

      {/* SVG Beamline Diagram */}
      <div className="overflow-x-auto rounded-md border border-slate-100 bg-slate-50/70 p-3">
        <svg viewBox="0 0 760 190" className="min-w-[640px] w-full">
          {/* Source */}
          <rect x="14" y="72" width="70" height="46" rx="4" fill="#ffffff" stroke="#64748b" strokeWidth="1.4" />
          <text x="49" y="93" textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold">Source</text>
          <text x="49" y="108" textAnchor="middle" className="fill-slate-500 font-mono text-[9px]">100%</text>

          {/* Beam Source -> SG1 */}
          <line x1="84" y1="95" x2="140" y2="95" stroke="#2563eb" strokeWidth="4" />

          {/* SG-1 Box */}
          <rect x="140" y="65" width="90" height="60" rx="4" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
          <text x="185" y="92" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold">SG-z</text>
          <text x="185" y="108" textAnchor="middle" className="fill-slate-500 text-[10px]">Stage 1</text>

          {/* SG1 outputs: + upper (y=75), - lower (y=115) */}
          <line
            x1="230"
            y1="75"
            x2={sg1Pass === '+' ? 335 : 285}
            y2="75"
            stroke={sg1Pass === '+' ? '#2563eb' : '#94a3b8'}
            strokeWidth={sg1Pass === '+' ? 2.8 : 1.5}
          />
          <text x="260" y="68" className="fill-slate-700 font-mono text-[10px]">z+ (50%)</text>

          <line
            x1="230"
            y1="115"
            x2={sg1Pass === '-' ? 335 : 285}
            y2="115"
            stroke={sg1Pass === '-' ? '#2563eb' : '#94a3b8'}
            strokeWidth={sg1Pass === '-' ? 2.8 : 1.5}
          />
          <text x="260" y="130" className="fill-slate-700 font-mono text-[10px]">z− (50%)</text>

          {/* Beam Stop for SG1 */}
          <rect
            x="285"
            y={sg1Pass === '+' ? 106 : 66}
            width="14"
            height="18"
            fill="#475569"
          />

          {/* Connector to SG2 or SG3 */}
          {sg1Pass === '-' && (
            <line x1="335" y1="115" x2="335" y2="95" stroke="#2563eb" strokeWidth="2.4" />
          )}
          {sg1Pass === '+' && (
            <line x1="335" y1="75" x2="335" y2="95" stroke="#2563eb" strokeWidth="2.4" />
          )}
          <line x1="335" y1="95" x2="360" y2="95" stroke="#2563eb" strokeWidth="2.4" />

          {/* SG-2 Box */}
          <rect
            x="360"
            y="65"
            width="95"
            height="60"
            rx="4"
            fill={sg2Enabled ? '#ffffff' : '#f1f5f9'}
            stroke={sg2Enabled ? '#0f172a' : '#94a3b8'}
            strokeWidth="1.5"
            strokeDasharray={sg2Enabled ? undefined : '4 3'}
          />
          <text x="407" y="92" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold">
            {sg2Enabled ? sg2Label : 'Bypass'}
          </text>
          <text x="407" y="108" textAnchor="middle" className="fill-slate-500 text-[10px]">Stage 2</text>

          {sg2Enabled ? (
            <>
              <line
                x1="455"
                y1="75"
                x2={sg2Pass === '+' ? 550 : 510}
                y2="75"
                stroke={probs.p2PlusGiven1 > 0.001 ? (sg2Pass === '+' ? '#2563eb' : '#94a3b8') : '#e2e8f0'}
                strokeWidth={Math.max(1, probs.p2PlusGiven1 * 4)}
              />
              <text x="485" y="68" className="fill-slate-700 font-mono text-[10px]">
                {sg2Axis}+ ({(probs.p1 * probs.p2PlusGiven1 * 100).toFixed(1)}%)
              </text>

              <line
                x1="455"
                y1="115"
                x2={sg2Pass === '-' ? 550 : 510}
                y2="115"
                stroke={probs.p2MinusGiven1 > 0.001 ? (sg2Pass === '-' ? '#2563eb' : '#94a3b8') : '#e2e8f0'}
                strokeWidth={Math.max(1, probs.p2MinusGiven1 * 4)}
              />
              <text x="485" y="130" className="fill-slate-700 font-mono text-[10px]">
                {sg2Axis}− ({(probs.p1 * probs.p2MinusGiven1 * 100).toFixed(1)}%)
              </text>

              <rect
                x="510"
                y={sg2Pass === '+' ? 106 : 66}
                width="14"
                height="18"
                fill="#475569"
              />
              <line
                x1="550"
                y1={sg2Pass === '+' ? 75 : 115}
                x2="550"
                y2="95"
                stroke="#2563eb"
                strokeWidth="2"
              />
              <line x1="550" y1="95" x2="575" y2="95" stroke="#2563eb" strokeWidth="2" />
            </>
          ) : (
            <line x1="455" y1="95" x2="575" y2="95" stroke="#2563eb" strokeWidth="2.4" />
          )}

          {/* SG-3 Box */}
          {sg3Enabled ? (
            <>
              <rect x="575" y="65" width="90" height="60" rx="4" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
              <text x="620" y="92" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold">SG-z</text>
              <text x="620" y="108" textAnchor="middle" className="fill-slate-500 text-[10px]">Stage 3</text>

              <line
                x1="665"
                y1="75"
                x2="745"
                y2="75"
                stroke={probs.total3Plus > 0.001 ? '#059669' : '#e2e8f0'}
                strokeWidth={probs.total3Plus > 0.001 ? Math.max(1.5, probs.total3Plus * 8) : 1}
                strokeDasharray={probs.total3Plus > 0.001 ? undefined : '3 3'}
              />
              <text x="674" y="66" className="fill-emerald-700 font-mono text-[10px] font-semibold">
                z+: {(probs.total3Plus * 100).toFixed(1)}%
              </text>

              <line
                x1="665"
                y1="115"
                x2="745"
                y2="115"
                stroke={probs.total3Minus > 0.001 ? '#d97706' : '#e2e8f0'}
                strokeWidth={probs.total3Minus > 0.001 ? Math.max(1.5, probs.total3Minus * 8) : 1}
                strokeDasharray={probs.total3Minus > 0.001 ? undefined : '3 3'}
              />
              <text x="674" y="131" className="fill-amber-700 font-mono text-[10px] font-semibold">
                z−: {(probs.total3Minus * 100).toFixed(1)}%
              </text>
            </>
          ) : (
            <text x="585" y="99" className="fill-slate-600 font-mono text-[11px]">
              Output: {(probs.totalEntering3 * 100).toFixed(1)}% transmitted
            </text>
          )}
        </svg>
      </div>

      {/* Summary Statistics */}
      <div className="mt-3 grid grid-cols-1 gap-3 border-t border-slate-100 pt-3 sm:grid-cols-3 font-mono text-xs">
        <div className="rounded bg-slate-50 p-2.5">
          <div className="text-slate-500">Conditional P(z+ | Stage 2)</div>
          <div className="mt-0.5 text-sm font-semibold text-emerald-700">
            {(probs.p3PlusGiven2 * 100).toFixed(1)}%
          </div>
        </div>
        <div className="rounded bg-slate-50 p-2.5">
          <div className="text-slate-500">Conditional P(z− | Stage 2)</div>
          <div className="mt-0.5 text-sm font-semibold text-amber-700">
            {(probs.p3MinusGiven2 * 100).toFixed(1)}%
          </div>
        </div>
        <div className="rounded bg-slate-50 p-2.5">
          <div className="text-slate-500">Total Beam Output (z+ / z−)</div>
          <div className="mt-0.5 text-sm font-semibold text-slate-900">
            {(probs.total3Plus * 100).toFixed(1)}% / {(probs.total3Minus * 100).toFixed(1)}%
          </div>
        </div>
      </div>

      {caption && <p className="mt-2 text-xs text-slate-500">{caption}</p>}
    </div>
  );
};
