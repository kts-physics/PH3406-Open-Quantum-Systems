import React, { useState } from 'react';
import { PythonPlot } from '../lib/pythonKernel';

interface PythonPlotChartProps {
  plot: PythonPlot;
}

const DEFAULT_COLORS = ['#2563eb', '#d97706', '#059669', '#dc2626', '#475569'];

export const PythonPlotChart: React.FC<PythonPlotChartProps> = ({ plot }) => {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const width = 640;
  const height = 270;
  const pad = { top: 20, right: 20, bottom: 42, left: 54 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const allX = plot.series.flatMap((s) => s.x);
  const allY = plot.series.flatMap((s) => s.y);
  const xMin = allX.length ? Math.min(...allX) : 0;
  const xMax = allX.length ? Math.max(...allX) : 1;
  const rawYMin = allY.length ? Math.min(...allY) : 0;
  const rawYMax = allY.length ? Math.max(...allY) : 1;
  const yPad = Math.max((rawYMax - rawYMin) * 0.08, 0.05);
  const yMin = rawYMin >= 0 && rawYMin < 0.15 ? 0 : rawYMin - yPad;
  const yMax = rawYMax <= 1.05 && rawYMax > 0.85 ? Math.max(1.05, rawYMax + yPad * 0.5) : rawYMax + yPad;

  const xSpan = xMax - xMin || 1;
  const ySpan = yMax - yMin || 1;

  const toX = (x: number) => pad.left + ((x - xMin) / xSpan) * plotW;
  const toY = (y: number) => pad.top + (1 - (y - yMin) / ySpan) * plotH;

  const xTicks = [0, 0.25, 0.5, 0.75, 1].map((f) => xMin + f * xSpan);
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((f) => yMin + f * ySpan);

  const primarySeries = plot.series[0];
  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!primarySeries || primarySeries.x.length === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * width;
    if (relX < pad.left || relX > width - pad.right) {
      setHoverIdx(null);
      return;
    }
    const targetX = xMin + ((relX - pad.left) / plotW) * xSpan;
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < primarySeries.x.length; i++) {
      const d = Math.abs(primarySeries.x[i] - targetX);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    setHoverIdx(bestIdx);
  };

  const hoverX =
    hoverIdx !== null && primarySeries && primarySeries.x[hoverIdx] !== undefined
      ? primarySeries.x[hoverIdx]
      : null;

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-semibold text-slate-900">{plot.title}</h4>
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
          {plot.series.map((s, idx) => {
            const color = s.color || DEFAULT_COLORS[idx % DEFAULT_COLORS.length];
            return (
              <span key={s.name} className="inline-flex items-center gap-1.5">
                <svg width="18" height="6" aria-hidden="true">
                  <line
                    x1="0"
                    y1="3"
                    x2="18"
                    y2="3"
                    stroke={color}
                    strokeWidth="2"
                    strokeDasharray={s.style === 'dashed' ? '4 3' : undefined}
                  />
                </svg>
                <span>{s.name}</span>
              </span>
            );
          })}
        </div>
      </div>

      <div className="relative">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full cursor-crosshair select-none"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoverIdx(null)}
        >
          {/* Grid lines */}
          {yTicks.map((yt, idx) => (
            <g key={`y-${idx}`}>
              <line
                x1={pad.left}
                y1={toY(yt)}
                x2={width - pad.right}
                y2={toY(yt)}
                stroke="#e2e8f0"
                strokeWidth="1"
              />
              <text
                x={pad.left - 8}
                y={toY(yt) + 4}
                textAnchor="end"
                className="fill-slate-500 font-mono text-[10px]"
              >
                {yt.toFixed(2)}
              </text>
            </g>
          ))}
          {xTicks.map((xt, idx) => (
            <g key={`x-${idx}`}>
              <line
                x1={toX(xt)}
                y1={pad.top}
                x2={toX(xt)}
                y2={height - pad.bottom}
                stroke="#f1f5f9"
                strokeWidth="1"
              />
              <text
                x={toX(xt)}
                y={height - pad.bottom + 15}
                textAnchor="middle"
                className="fill-slate-500 font-mono text-[10px]"
              >
                {xt.toFixed(2)}
              </text>
            </g>
          ))}

          {/* Axes */}
          <line
            x1={pad.left}
            y1={pad.top}
            x2={pad.left}
            y2={height - pad.bottom}
            stroke="#94a3b8"
            strokeWidth="1.2"
          />
          <line
            x1={pad.left}
            y1={height - pad.bottom}
            x2={width - pad.right}
            y2={height - pad.bottom}
            stroke="#94a3b8"
            strokeWidth="1.2"
          />

          {/* Axis labels */}
          <text
            x={pad.left + plotW / 2}
            y={height - 6}
            textAnchor="middle"
            className="fill-slate-600 text-[11px] font-medium"
          >
            {plot.xLabel}
          </text>
          <text
            x={14}
            y={pad.top + plotH / 2}
            textAnchor="middle"
            transform={`rotate(-90 14 ${pad.top + plotH / 2})`}
            className="fill-slate-600 text-[11px] font-medium"
          >
            {plot.yLabel}
          </text>

          {/* Series paths */}
          {plot.series.map((s, idx) => {
            const color = s.color || DEFAULT_COLORS[idx % DEFAULT_COLORS.length];
            const d = s.x
              .map((xVal, i) => `${i === 0 ? 'M' : 'L'} ${toX(xVal).toFixed(2)} ${toY(s.y[i]).toFixed(2)}`)
              .join(' ');
            return (
              <path
                key={s.name}
                d={d}
                fill="none"
                stroke={color}
                strokeWidth="2"
                strokeDasharray={s.style === 'dashed' ? '5 4' : undefined}
              />
            );
          })}

          {/* Crosshair */}
          {hoverX !== null && hoverIdx !== null && (
            <g>
              <line
                x1={toX(hoverX)}
                y1={pad.top}
                x2={toX(hoverX)}
                y2={height - pad.bottom}
                stroke="#475569"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              {plot.series.map((s, idx) => {
                const yVal = s.y[hoverIdx];
                if (yVal === undefined) return null;
                const color = s.color || DEFAULT_COLORS[idx % DEFAULT_COLORS.length];
                return (
                  <circle
                    key={`pt-${s.name}`}
                    cx={toX(s.x[hoverIdx] ?? hoverX)}
                    cy={toY(yVal)}
                    r="3.5"
                    fill={color}
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                );
              })}
            </g>
          )}
        </svg>

        {hoverX !== null && hoverIdx !== null && (
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-slate-100 pt-2 font-mono text-xs text-slate-700">
            <span>x = {hoverX.toFixed(3)}</span>
            {plot.series.map((s, idx) => (
              <span key={s.name} className="inline-flex items-center gap-1.5">
                <span
                  className="inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: s.color || DEFAULT_COLORS[idx % DEFAULT_COLORS.length] }}
                />
                <span>
                  {s.name}: {(s.y[hoverIdx] ?? 0).toFixed(4)}
                </span>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
