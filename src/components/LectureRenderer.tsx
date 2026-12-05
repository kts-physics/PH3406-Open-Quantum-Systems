import React from 'react';
import { LectureBlock } from '../data/types';
import { MathFormula, MathText } from './MathText';
import { assetUrl } from '../lib/assetUrl';

interface LectureRendererProps {
  blocks: LectureBlock[];
}

export const LectureRenderer: React.FC<LectureRendererProps> = ({ blocks }) => {
  return (
    <div className="space-y-4">
      {blocks.map((block) => {
        if (block.kind === 'quote') {
          return (
            <figure
              key={block.id}
              className="rounded-lg border border-slate-300/80 bg-[#EDF2F7] px-6 py-4"
            >
              {block.title && (
                <h3 className="mb-2 text-sm font-semibold text-slate-900">
                  {block.title}
                </h3>
              )}
              <blockquote className="font-quote text-[15.5px] italic leading-relaxed text-slate-800">
                <MathText text={block.body ?? ''} />
              </blockquote>
              {block.attribution && (
                <figcaption className="mt-2 text-xs font-medium text-slate-600">
                  {block.attribution}
                </figcaption>
              )}
            </figure>
          );
        }

        if (block.kind === 'table' && block.table) {
          return (
            <div
              key={block.id}
              className="rounded-lg border border-slate-200 bg-white overflow-hidden"
            >
              {block.label && (
                <div className="border-b border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700">
                  {block.label}
                </div>
              )}
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/60">
                      {block.table.headers.map((h, i) => (
                        <th key={i} className="px-4 py-2.5 font-semibold text-slate-800">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {block.table.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-2.5 ${
                              cIdx === 0 ? 'font-semibold text-slate-900' : 'text-slate-700'
                            }`}
                          >
                            <MathText text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        }

        if (block.kind === 'figure' && block.imageUrl) {
          return (
            <figure
              key={block.id}
              className="rounded-lg border border-slate-200 bg-white p-4 sm:p-5 space-y-3"
            >
              {(block.label || block.title) && (
                <div className="flex flex-wrap items-baseline gap-2 border-b border-slate-100 pb-2">
                  {block.label && (
                    <span className="text-xs font-semibold text-blue-700">
                      {block.label}
                    </span>
                  )}
                  {block.label && block.title && (
                    <span className="text-xs text-slate-300" aria-hidden="true">
                      ·
                    </span>
                  )}
                  {block.title && (
                    <h3 className="text-sm font-semibold text-slate-900">
                      {block.title}
                    </h3>
                  )}
                </div>
              )}
              <div className="flex justify-center overflow-x-auto py-1">
                <img
                  src={assetUrl(block.imageUrl)}
                  alt={block.imageAlt ?? block.title ?? 'Lecture figure'}
                  className="max-h-[420px] w-auto rounded border border-slate-100 object-contain bg-white"
                  loading="lazy"
                />
              </div>
              {block.imageCaption && (
                <figcaption className="text-center text-xs leading-relaxed text-slate-600">
                  <MathText text={block.imageCaption} />
                </figcaption>
              )}
            </figure>
          );
        }

        const isDefinition =
          block.kind === 'definition' ||
          Boolean(block.label && /\bdefinition\b/i.test(block.label));

        const isHighlighted =
          isDefinition ||
          block.kind === 'postulate' ||
          block.kind === 'theorem' ||
          block.kind === 'callout';

        return (
          <div
            key={block.id}
            className={`rounded-lg border p-5 space-y-3 ${
              isDefinition
                ? 'border-2 border-teal-500/75 border-l-4 border-l-teal-600 bg-teal-50/40 shadow-sm'
                : block.kind === 'postulate'
                  ? 'border-blue-200 bg-blue-50/35'
                  : block.kind === 'theorem'
                    ? 'border-slate-300 bg-slate-50/80'
                    : isHighlighted
                      ? 'border-slate-200 bg-slate-50/60'
                      : 'border-slate-200 bg-white'
            }`}
          >
            {(block.label || block.title) && (
              <div className="flex flex-wrap items-baseline gap-2">
                {block.label && (
                  <span
                    className={`text-xs font-semibold ${
                      isDefinition
                        ? 'text-teal-800 uppercase tracking-wide'
                        : block.kind === 'postulate' || block.kind === 'note' || block.kind === 'references'
                          ? 'text-blue-700'
                          : 'text-slate-700'
                    }`}
                  >
                    {block.label}
                  </span>
                )}
                {block.label && block.title && (
                  <span className="text-xs text-slate-300" aria-hidden="true">
                    ·
                  </span>
                )}
                {block.title && (
                  <h3 className="text-sm font-semibold text-slate-900">{block.title}</h3>
                )}
              </div>
            )}

            {block.body && (
              <p className="text-[15px] leading-7 text-slate-800">
                <MathText text={block.body} />
              </p>
            )}

            {block.bullets && block.bullets.length > 0 && (
              <ul className="space-y-1.5 pl-4 text-sm leading-6 text-slate-700 list-disc marker:text-slate-400">
                {block.bullets.map((bullet, idx) => (
                  <li key={idx}>
                    <MathText text={bullet} />
                  </li>
                ))}
              </ul>
            )}

            {block.equations && block.equations.length > 0 && (
              <div className="space-y-2 pt-1">
                {block.equations.map((eq, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 rounded-md border border-slate-200/80 bg-white px-4 py-2"
                  >
                    <div className="min-w-0 flex-1 overflow-x-auto">
                      <MathFormula display latex={eq.latex} />
                    </div>
                    {eq.number && (
                      <span className="font-mono text-xs text-slate-500 whitespace-nowrap shrink-0">
                        {eq.number}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
