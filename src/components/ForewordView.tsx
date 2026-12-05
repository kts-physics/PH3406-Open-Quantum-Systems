import React from 'react';
import { assetUrl } from '../lib/assetUrl';

const FOREWORD_PARAGRAPHS = [
  'With the rapid development of quantum information science and technology today, I believe it is timely for topics related to this field to be introduced at the undergraduate level. This should not only prepare students for graduate work but also for work in quantum technologies-related industry.',
  'My main motivation, however, is to share with students that there is much rich physics that remains to be understood and discovered, even though quantum theory has been well-established for over 100 years now. To this end, I will introduce the EPR paradox, Bell’s Theorem, and give a flavour of the Bohr-Einstein debates on the nature of quantum reality. The main aim is to provide the student with an understanding of the conceptual foundations of the decoherence framework, and the technical competencies for the calculations of open system dynamics, with applications to quantum computation. Naturally, this requires a strong foundation in basic quantum mechanics, not just for the purpose of problem solving, but also from an understanding of the motivations behind the development of quantum theory.',
  'One final note is in order: These notes are a compilation of many sources into what I hope is a coherent and pedagogically sound lecture set, and by no means are they original. Although, at certain places, I have given my own input. If there are any errors, they are certainly mine.',
];

const LIST_INTRO =
  'I have benefitted tremendously from these authoritative authors and their texts, from which the student will also benefit from reading. They are:';

const READING_LIST = [
  '“Decoherence and the Quantum-to-Classical Transition” by Maximilian Schlosshauer. Strong conceptual foundation for the decoherence framework, and provides qualitative explanations with only the essential mathematics. I follow this for the part on density matrices and decoherence.',
  '“Lecture Notes on the Theory of Open Quantum Systems” set of free lecture notes on arXiv by Daniel Lidar. This is more technical reference written at the graduate level, and contains many detailed derivations not found in most references.',
  '“The Theory of Open Quantum Systems” by H.-P. Breuer and F. Petruccione. A more technical reference written at the graduate level.',
  '“Quantum Information and Quantum Information” by Michael Nielsen and Isaac Chuang. I follow this for the basic mathematical framework of quantum mechanics, operator sum framework and quantum error correction.',
  '“Modern Quantum Mechanics” by J.J. Sakurai.',
  '“The Quantum Dissidents” by Olival Freire Junior. A highly interesting historical perspective.',
];

function renderReadingEntry(entry: string) {
  const match = entry.match(/^([“"][^”"]+[”"])(.*)$/);
  if (!match) {
    return <span>{entry}</span>;
  }
  return (
    <>
      <span className="font-semibold italic text-slate-900">{match[1]}</span>
      <span>{match[2]}</span>
    </>
  );
}

export const ForewordView: React.FC = () => {
  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
      {/* Visual Galaxy Header from PDF Page 5 */}
      <div className="relative h-44 sm:h-52 w-full overflow-hidden bg-slate-950">
        <img
          src={assetUrl('/assets/figures/ch0/galaxy_banner.jpg')}
          alt="Spiral galaxy banner for the PH3406 Foreword"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-slate-950/30"
          aria-hidden="true"
        />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs font-medium tracking-wide text-slate-300">
              PH3406 Open Quantum Systems · Author’s Note
            </div>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Foreword
            </h2>
          </div>

          <div className="text-xs text-slate-200">4 Jan 2024</div>
        </div>
      </div>

      {/* Foreword Body */}
      <div className="p-6 sm:p-8 lg:p-10 space-y-6">
        <div className="space-y-4 font-quote text-[16px] leading-[1.8] text-slate-800">
          {FOREWORD_PARAGRAPHS.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="space-y-4 pt-1">
          <p className="font-quote text-[16px] leading-[1.8] text-slate-800">
            {LIST_INTRO}
          </p>

          <ol className="space-y-3 rounded-lg border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
            {READING_LIST.map((entry, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-[14.5px] leading-relaxed text-slate-700"
              >
                <span className="font-mono text-xs font-semibold text-indigo-700 pt-1 shrink-0 tabular-nums">
                  {idx + 1}.
                </span>
                <div className="min-w-0">{renderReadingEntry(entry)}</div>
              </li>
            ))}
          </ol>
        </div>

        {/* Author Signature & Date */}
        <div className="border-t border-slate-200 pt-5 space-y-0.5">
          <div className="font-display text-lg font-semibold text-slate-900">
            Koh Teck Seng
          </div>
          <div className="text-xs font-medium text-slate-500">4 Jan 2024</div>
        </div>
      </div>
    </section>
  );
};
