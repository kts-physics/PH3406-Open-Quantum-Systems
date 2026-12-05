import React, { useMemo, useState } from 'react';
import { Eye, EyeOff, Lightbulb, ChevronRight } from 'lucide-react';
import { MathText } from './MathText';

type BellStateChoice = 'singlet' | 'phi-plus' | 'product';

interface BellChshLabProps {
  initialState?: BellStateChoice;
  caption?: string;
}

const STATE_HINTS: Record<
  BellStateChoice,
  {
    prompt: string;
    hints: string[];
  }
> = {
  singlet: {
    prompt:
      'Try solving for $\\langle S\\rangle_{\\mathrm{QM}}(\\theta)$ on your own for the singlet state $|\\Psi^-\\rangle$ using the co-planar detector axes $(a, b, a\', b\')$, sketch $\\langle S\\rangle_{\\mathrm{QM}}$ over $\\theta \\in [0, 2\\pi]$, and find where $|\\langle S\\rangle| > 2$ before revealing the plot.',
    hints: [
      '**Hint 1 (Geometry):** From the co-planar axes diagram on the left, consecutive axes are separated by $\\theta$: $\\theta_{ab} = \\theta$, $\\theta_{a\'b} = \\theta$, $\\theta_{a\'b\'} = \\theta$, and $\\theta_{ab\'} = 3\\theta$.',
      '**Hint 2 (Singlet Correlation):** For $|\\Psi^-\\rangle$, Eq. (2.20) gives $\\langle \\sigma_i^A \\sigma_j^B \\rangle = -\\cos\\theta_{ij}$. Substitute all four angles into $\\langle S\\rangle_{\\mathrm{QM}} = \\langle ab\\rangle + \\langle a\'b\'\\rangle + \\langle a\'b\\rangle - \\langle ab\'\\rangle$.',
      '**Hint 3 (Curve & Extrema):** This simplifies to $\\langle S\\rangle_{\\mathrm{QM}}(\\theta) = \\cos(3\\theta) - 3\\cos\\theta$. Setting $\\frac{d}{d\\theta}\\langle S\\rangle_{\\mathrm{QM}} = -3\\sin(3\\theta)+3\\sin\\theta = 0$ locates maximal violations $\\pm 2\\sqrt{2}$ at $\\theta = \\frac{\\pi}{4}, \\frac{3\\pi}{4}, \\frac{5\\pi}{4}, \\frac{7\\pi}{4}$, crossing $\\pm 2$ at $\\theta_c = \\arccos\\!\\left(\\frac{\\sqrt{3}-1}{2}\\right) \\approx 68.53^\\circ$.',
    ],
  },
  'phi-plus': {
    prompt:
      'Try deriving $\\langle S\\rangle_{\\Phi^+}(\\theta)$ for $|\\Phi^+\\rangle = \\frac{1}{\\sqrt{2}}(|\\uparrow\\uparrow\\rangle + |\\downarrow\\downarrow\\rangle)$ in the $x$–$z$ plane ($b = 0, a = -\\theta, a\' = \\theta, b\' = 2\\theta$) before revealing the plot.',
    hints: [
      '**Hint 1 (Pauli Pairs):** Evaluate $\\langle\\Phi^+|\\sigma_z^A\\sigma_z^B|\\Phi^+\\rangle = +1$, $\\langle\\Phi^+|\\sigma_x^A\\sigma_x^B|\\Phi^+\\rangle = +1$, and $\\langle\\Phi^+|\\sigma_z^A\\sigma_x^B|\\Phi^+\\rangle = 0$.',
      '**Hint 2 (Triplet Correlation):** For axes in the $x$–$z$ plane, $\\langle\\Phi^+|\\sigma_i^A\\sigma_j^B|\\Phi^+\\rangle = +\\cos(\\theta_i - \\theta_j) = +\\cos\\theta_{ij}$ (opposite sign to the singlet).',
      '**Hint 3 (CHSH Result):** Substituting $\\theta_{ab} = \\theta_{a\'b} = \\theta_{a\'b\'} = \\theta$ and $\\theta_{ab\'} = 3\\theta$ yields $\\langle S\\rangle_{\\Phi^+}(\\theta) = 3\\cos\\theta - \\cos(3\\theta)$, reaching $+2\\sqrt{2}$ at $\\theta = \\pi/4$.',
    ],
  },
  product: {
    prompt:
      'Try calculating $\\langle S\\rangle(\\theta)$ for the unentangled product state $|\\uparrow\\rangle_A|\\uparrow\\rangle_B$ with $b = 0, a = -\\theta, a\' = \\theta, b\' = 2\\theta$, and verify whether it can ever exceed the classical bound $|\\langle S\\rangle| \\le 2$.',
    hints: [
      '**Hint 1 (Factorization):** On a product state, expectations factorize: $\\langle\\uparrow\\uparrow|\\sigma_i^A\\sigma_j^B|\\uparrow\\uparrow\\rangle = \\langle\\uparrow|\\sigma_i^A|\\uparrow\\rangle\\langle\\uparrow|\\sigma_j^B|\\uparrow\\rangle = \\cos\\theta_i\\cos\\theta_j$.',
      '**Hint 2 (Algebraic Form):** With $\\theta_b = 0$, $\\theta_a = -\\theta$, $\\theta_{a\'} = \\theta$, and $\\theta_{b\'} = 2\\theta$, compute $\\langle S\\rangle = 2\\cos\\theta\\cos(0) + (\\cos\\theta - \\cos\\theta)\\cos(2\\theta) = 2\\cos\\theta$.',
      '**Hint 3 (Classical Bound):** For any angle $\\theta$, $|2\\cos\\theta| \\le 2$—product states never violate the CHSH inequality!',
    ],
  },
};

function evalS(state: BellStateChoice, thetaRad: number): number {
  if (state === 'singlet') {
    return Math.cos(3 * thetaRad) - 3 * Math.cos(thetaRad);
  }
  if (state === 'phi-plus') {
    return 3 * Math.cos(thetaRad) - Math.cos(3 * thetaRad);
  }
  const ta = -thetaRad;
  const tb = 0;
  const tap = thetaRad;
  const tbp = 2 * thetaRad;
  return (
    Math.cos(ta) * Math.cos(tb) +
    Math.cos(tap) * Math.cos(tbp) +
    Math.cos(tap) * Math.cos(tb) -
    Math.cos(ta) * Math.cos(tbp)
  );
}

export const BellChshLab: React.FC<BellChshLabProps> = ({
  initialState = 'singlet',
  caption,
}) => {
  const [stateChoice, setStateChoice] = useState<BellStateChoice>(initialState);
  const [thetaDeg, setThetaDeg] = useState<number>(45);
  const [showPlot, setShowPlot] = useState<boolean>(false);
  const [hintLevel, setHintLevel] = useState<number>(0);

  const thetaRad = (thetaDeg * Math.PI) / 180;
  const currentS = useMemo(() => evalS(stateChoice, thetaRad), [stateChoice, thetaRad]);
  const isViolated = Math.abs(currentS) > 2 + 1e-9;

  const correlations = useMemo(() => {
    if (stateChoice === 'singlet') {
      const c1 = -Math.cos(thetaRad);
      const c3 = -Math.cos(3 * thetaRad);
      return { ab: c1, apbp: c1, apb: c1, abp: c3 };
    }
    if (stateChoice === 'phi-plus') {
      const c1 = Math.cos(thetaRad);
      const c3 = Math.cos(3 * thetaRad);
      return { ab: c1, apbp: c1, apb: c1, abp: c3 };
    }
    const ca = Math.cos(-thetaRad);
    const cb = Math.cos(0);
    const cap = Math.cos(thetaRad);
    const cbp = Math.cos(2 * thetaRad);
    return {
      ab: ca * cb,
      apbp: cap * cbp,
      apb: cap * cb,
      abp: ca * cbp,
    };
  }, [stateChoice, thetaRad]);

  // SVG plot geometry for S(theta) over [0, 360] deg
  const plotW = 540;
  const plotH = 260;
  const padL = 46;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const innerW = plotW - padL - padR;
  const innerH = plotH - padT - padB;
  const yMin = -3.1;
  const yMax = 3.1;

  const toX = (deg: number) => padL + (deg / 360) * innerW;
  const toY = (val: number) => padT + ((yMax - val) / (yMax - yMin)) * innerH;

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    for (let d = 0; d <= 360; d += 2) {
      const x = toX(d);
      const y = toY(evalS(stateChoice, (d * Math.PI) / 180));
      pts.push(`${d === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [stateChoice]);

  // Axis diagram coordinates (center (95, 112), radius 62)
  const cx = 95;
  const cy = 112;
  const rAxis = 62;
  const axisPoint = (angleFromTopRad: number) => ({
    x: cx + rAxis * Math.sin(angleFromTopRad),
    y: cy - rAxis * Math.cos(angleFromTopRad),
  });
  const pA = axisPoint(-thetaRad);
  const pB = axisPoint(0);
  const pAp = axisPoint(thetaRad);
  const pBp = axisPoint(2 * thetaRad);

  const markerX = toX(thetaDeg);
  const markerY = toY(currentS);

  const activeGuide = STATE_HINTS[stateChoice];
  const totalHints = activeGuide.hints.length;

  const renderInlineBoldAndMath = (raw: string) => {
    const segments = raw.split(/\*\*([^*]+)\*\*/g);
    return segments.map((seg, i) =>
      i % 2 === 1 ? (
        <strong key={i} className="font-semibold text-slate-900">
          {seg}
        </strong>
      ) : (
        <MathText key={i} text={seg} />
      )
    );
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-4">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-600">Quantum State:</span>
          <div className="flex rounded-md bg-slate-100 p-0.5">
            {(
              [
                { id: 'singlet', label: '|Ψ⁻⟩ Singlet' },
                { id: 'phi-plus', label: '|Φ⁺⟩ Triplet' },
                { id: 'product', label: '|↑⟩|↑⟩ Product' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setStateChoice(opt.id);
                  setHintLevel(0);
                }}
                className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  stateChoice === opt.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {[45, 68.5, 90, 135, 225].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setThetaDeg(preset)}
              className="rounded border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-[11px] text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
            >
              {preset}°
            </button>
          ))}
        </div>
      </div>

      {/* Angle Slider */}
      <div className="flex flex-wrap items-center gap-3 rounded-md bg-slate-50 px-3 py-2">
        <label
          htmlFor="bell-theta-slider"
          className="text-xs font-medium text-slate-700 whitespace-nowrap"
        >
          Detector Axis Separation θ:
        </label>
        <input
          id="bell-theta-slider"
          type="range"
          min={0}
          max={360}
          step={0.5}
          value={thetaDeg}
          onChange={(e) => setThetaDeg(parseFloat(e.target.value))}
          className="flex-1 min-w-[160px] accent-blue-600"
        />
        <span className="font-mono text-xs font-semibold tabular-nums text-slate-900">
          {thetaDeg.toFixed(1)}° ({thetaRad.toFixed(3)} rad)
        </span>
      </div>

      {/* Self-Solve Prompt + Hint & Plot Toggle Controls */}
      <div className="rounded-md border border-blue-200 bg-blue-50/70 p-3.5 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1 flex-1 min-w-[240px]">
            <div className="text-xs font-semibold uppercase tracking-wide text-blue-800">
              Self-Solve Challenge: Derive ⟨S⟩(θ)
            </div>
            <p className="text-xs leading-relaxed text-slate-700">
              <MathText text={activeGuide.prompt} />
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setHintLevel((lvl) => (lvl < totalHints ? lvl + 1 : 0))}
              className="inline-flex items-center gap-1.5 rounded-md border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-900 hover:bg-amber-100 transition-colors whitespace-nowrap shrink-0"
            >
              <Lightbulb className="h-3.5 w-3.5 text-amber-600" />
              {hintLevel === 0
                ? 'Show Hint (1/3)'
                : hintLevel < totalHints
                  ? `Next Hint (${hintLevel + 1}/${totalHints})`
                  : 'Hide Hints'}
            </button>

            {hintLevel > 0 && hintLevel < totalHints && (
              <button
                type="button"
                onClick={() => setHintLevel(0)}
                className="inline-flex items-center rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                Hide Hints
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowPlot((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0"
            >
              {showPlot ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  Hide ⟨S⟩(θ) Plot
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  Show ⟨S⟩(θ) Plot
                </>
              )}
            </button>
          </div>
        </div>

        {hintLevel > 0 && (
          <div className="space-y-2 border-t border-blue-200/80 pt-2.5">
            {activeGuide.hints.slice(0, hintLevel).map((hintText, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2 rounded bg-white/90 px-3 py-2 text-xs leading-relaxed text-slate-700 border border-blue-100"
              >
                <ChevronRight className="h-3.5 w-3.5 text-amber-600 shrink-0 mt-0.5" />
                <div>{renderInlineBoldAndMath(hintText)}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Two-panel SVG Stage: Co-planar Detector Axes + CHSH Curve (Hidden until toggled) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left: Co-planar Fig. 2.3 Detector Geometry */}
        <div className="lg:col-span-4 rounded-md border border-slate-100 bg-slate-50/60 p-2 flex flex-col items-center justify-center">
          <div className="text-[11px] font-medium text-slate-600 mb-1">
            Co-Planar Measurement Axes (Fig. 2.3)
          </div>
          <svg viewBox="0 0 190 210" className="w-full max-w-[200px]">
            <defs>
              <marker id="arrow-red" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626" />
              </marker>
              <marker id="arrow-slate" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a" />
              </marker>
            </defs>

            <circle cx={cx} cy={cy} r={rAxis} fill="none" stroke="#e2e8f0" strokeDasharray="3 3" />
            <circle cx={cx} cy={cy} r={2.5} fill="#475569" />

            {/* Bob axes: b and b' (dark slate) */}
            <line x1={cx} y1={cy} x2={pB.x} y2={pB.y} stroke="#0f172a" strokeWidth="2" markerEnd="url(#arrow-slate)" />
            <line x1={cx} y1={cy} x2={pBp.x} y2={pBp.y} stroke="#0f172a" strokeWidth="2" markerEnd="url(#arrow-slate)" />

            {/* Alice axes: a and a' (crimson) */}
            <line x1={cx} y1={cy} x2={pA.x} y2={pA.y} stroke="#dc2626" strokeWidth="2" markerEnd="url(#arrow-red)" />
            <line x1={cx} y1={cy} x2={pAp.x} y2={pAp.y} stroke="#dc2626" strokeWidth="2" markerEnd="url(#arrow-red)" />

            {[
              { lbl: 'b', pt: pB, color: '#0f172a', a: 0 },
              { lbl: "b'", pt: pBp, color: '#0f172a', a: 2 * thetaRad },
              { lbl: 'a', pt: pA, color: '#dc2626', a: -thetaRad },
              { lbl: "a'", pt: pAp, color: '#dc2626', a: thetaRad },
            ].map((item, idx) => {
              const lx = cx + (rAxis + 15) * Math.sin(item.a);
              const ly = cy - (rAxis + 15) * Math.cos(item.a) + 4;
              return (
                <text
                  key={idx}
                  x={lx}
                  y={ly}
                  textAnchor="middle"
                  fill={item.color}
                  className="font-mono text-[11px] font-semibold"
                >
                  {item.lbl}
                </text>
              );
            })}
          </svg>
          <div className="text-[11px] text-slate-500 text-center">
            Alice (<span className="text-red-600 font-semibold">a, a&apos;</span>) · Bob (<span className="text-slate-900 font-semibold">b, b&apos;</span>)
          </div>
        </div>

        {/* Right: <S>(theta) Curve (hidden initially) */}
        <div className="lg:col-span-8 rounded-md border border-slate-100 bg-slate-50/60 p-2 overflow-x-auto flex items-center justify-center">
          {showPlot ? (
            <svg viewBox={`0 0 ${plotW} ${plotH}`} className="w-full min-w-[440px]">
              {/* LHV Allowed Band [-2, +2] */}
              <rect
                x={padL}
                y={toY(2)}
                width={innerW}
                height={toY(-2) - toY(2)}
                fill="#e2e8f0"
                fillOpacity="0.45"
              />

              {/* Tsirelson bounds +/- 2 sqrt(2) */}
              <line
                x1={padL}
                y1={toY(2 * Math.SQRT2)}
                x2={plotW - padR}
                y2={toY(2 * Math.SQRT2)}
                stroke="#94a3b8"
                strokeWidth="1"
                strokeDasharray="2 3"
              />
              <line
                x1={padL}
                y1={toY(-2 * Math.SQRT2)}
                x2={plotW - padR}
                y2={toY(-2 * Math.SQRT2)}
                stroke="#94a3b8"
                strokeWidth="1"
                strokeDasharray="2 3"
              />

              {/* Classical Bell CHSH Bounds +/- 2 */}
              <line
                x1={padL}
                y1={toY(2)}
                x2={plotW - padR}
                y2={toY(2)}
                stroke="#dc2626"
                strokeWidth="1.2"
                strokeDasharray="5 4"
              />
              <line
                x1={padL}
                y1={toY(-2)}
                x2={plotW - padR}
                y2={toY(-2)}
                stroke="#dc2626"
                strokeWidth="1.2"
                strokeDasharray="5 4"
              />

              {/* Zero axis & Y axis */}
              <line x1={padL} y1={toY(0)} x2={plotW - padR} y2={toY(0)} stroke="#64748b" strokeWidth="1" />
              <line x1={padL} y1={padT} x2={padL} y2={plotH - padB} stroke="#64748b" strokeWidth="1" />

              {/* Y labels */}
              {[
                { val: 2 * Math.SQRT2, lbl: '+2√2' },
                { val: 2, lbl: '+2' },
                { val: 0, lbl: '0' },
                { val: -2, lbl: '−2' },
                { val: -2 * Math.SQRT2, lbl: '−2√2' },
              ].map((tick) => (
                <text
                  key={tick.lbl}
                  x={padL - 6}
                  y={toY(tick.val) + 3.5}
                  textAnchor="end"
                  className="fill-slate-600 font-mono text-[10px]"
                >
                  {tick.lbl}
                </text>
              ))}

              {/* X ticks */}
              {[
                { deg: 0, lbl: '0' },
                { deg: 90, lbl: 'π/2' },
                { deg: 180, lbl: 'π' },
                { deg: 270, lbl: '3π/2' },
                { deg: 360, lbl: '2π' },
              ].map((tick) => (
                <g key={tick.deg}>
                  <line
                    x1={toX(tick.deg)}
                    y1={plotH - padB}
                    x2={toX(tick.deg)}
                    y2={plotH - padB + 4}
                    stroke="#64748b"
                  />
                  <text
                    x={toX(tick.deg)}
                    y={plotH - padB + 16}
                    textAnchor="middle"
                    className="fill-slate-600 font-mono text-[10px]"
                  >
                    {tick.lbl}
                  </text>
                </g>
              ))}

              {/* <S>(theta) curve */}
              <path d={curvePath} fill="none" stroke="#2563eb" strokeWidth="2.4" />

              {/* Active theta vertical guide & marker */}
              <line
                x1={markerX}
                y1={padT}
                x2={markerX}
                y2={plotH - padB}
                stroke="#475569"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
              <circle
                cx={markerX}
                cy={markerY}
                r="5"
                fill={isViolated ? '#dc2626' : '#2563eb'}
                stroke="#ffffff"
                strokeWidth="1.5"
              />
            </svg>
          ) : (
            <div className="flex w-full min-h-[240px] flex-col items-center justify-center rounded border border-dashed border-slate-300 bg-white/80 p-6 text-center space-y-3">
              <div className="text-sm font-semibold text-slate-800">
                ⟨S⟩(θ) Plot Hidden for Self-Practice
              </div>
              <p className="max-w-md text-xs leading-relaxed text-slate-600">
                <MathText text="Work out $\langle S\rangle(\theta)$ for $\theta \in [0, 2\pi]$ using the Fig. 2.3 geometry on the left, sketch the curve and violation regions ($|\langle S\rangle| > 2$) on paper, and click **Show ⟨S⟩(θ) Plot** above to check your answer." />
              </p>
              <button
                type="button"
                onClick={() => setShowPlot(true)}
                className="inline-flex items-center gap-1.5 rounded-md border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700 hover:bg-blue-100 transition-colors"
              >
                <Eye className="h-3.5 w-3.5" />
                Reveal ⟨S⟩(θ) Plot
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Numeric Readout (shown with plot so self-solve answer isn't spoiled prematurely) */}
      {showPlot ? (
        <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-3 sm:grid-cols-5 font-mono text-xs tabular-nums">
          <div className="rounded bg-slate-50 p-2.5">
            <div className="text-slate-500">⟨ab⟩</div>
            <div className="mt-0.5 font-semibold text-slate-900">{correlations.ab.toFixed(4)}</div>
          </div>
          <div className="rounded bg-slate-50 p-2.5">
            <div className="text-slate-500">⟨a&apos;b&apos;⟩</div>
            <div className="mt-0.5 font-semibold text-slate-900">{correlations.apbp.toFixed(4)}</div>
          </div>
          <div className="rounded bg-slate-50 p-2.5">
            <div className="text-slate-500">⟨a&apos;b⟩</div>
            <div className="mt-0.5 font-semibold text-slate-900">{correlations.apb.toFixed(4)}</div>
          </div>
          <div className="rounded bg-slate-50 p-2.5">
            <div className="text-slate-500">⟨ab&apos;⟩</div>
            <div className="mt-0.5 font-semibold text-slate-900">{correlations.abp.toFixed(4)}</div>
          </div>
          <div className="col-span-2 sm:col-span-1 rounded bg-slate-50 p-2.5">
            <div className="text-slate-500">⟨S⟩_QM &amp; Bell Test</div>
            <div
              className={`mt-0.5 font-semibold ${
                isViolated ? 'text-red-700' : 'text-emerald-700'
              }`}
            >
              {currentS.toFixed(4)} · {isViolated ? 'VIOLATED' : 'BOUND ≤ 2'}
            </div>
          </div>
        </div>
      ) : (
        <div className="border-t border-slate-100 pt-2.5 text-xs text-slate-500">
          Numerical values for ⟨ab⟩, ⟨a&apos;b&apos;⟩, ⟨a&apos;b⟩, ⟨ab&apos;⟩, and ⟨S⟩_QM will appear once you click <span className="font-medium text-slate-700">Show ⟨S⟩(θ) Plot</span>.
        </div>
      )}

      {caption && <p className="text-xs text-slate-500">{caption}</p>}
    </div>
  );
};
