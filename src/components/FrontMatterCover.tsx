import React from 'react';
import { ArrowRight, BookOpen, ExternalLink, FileText, List } from 'lucide-react';
import { assetUrl } from '../lib/assetUrl';

interface FrontMatterCoverProps {
  onOpenForeword: () => void;
  onOpenContents: () => void;
  onSelectChapter: (chapterId: string, sectionNumber?: string) => void;
}

export const FrontMatterCover: React.FC<FrontMatterCoverProps> = ({
  onOpenForeword,
  onOpenContents,
  onSelectChapter,
}) => {
  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-[340px_minmax(0,1fr)]">
          {/* Left: Authentic Cover Artwork from PDF Page 1 */}
          <div className="border-b border-slate-200 bg-slate-950 p-5 sm:p-6 lg:border-b-0 lg:border-r flex flex-col items-center justify-center">
            <figure className="w-full max-w-[300px] space-y-3">
              <div className="overflow-hidden rounded-lg border border-slate-700/70 shadow-lg">
                <img
                  src={assetUrl('/assets/figures/ch0/cover.jpg')}
                  alt="PH3406 Open Quantum Systems cover artwork showing cosmic spiral geometry and course title"
                  className="block w-full h-auto object-cover"
                />
              </div>
              <figcaption className="text-center text-[11px] tracking-wide text-slate-400">
                Cover Edition · PH3406 (2026) T. S. KOH
              </figcaption>
            </figure>
          </div>

          {/* Right: Title, Edition & Colophon (PDF Pages 1–2) */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10 space-y-8">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                <span className="font-mono font-semibold text-indigo-700">PH3406</span>
                <span aria-hidden="true">·</span>
                <span>Version 4 (Jan 2026)</span>
                <span aria-hidden="true">·</span>
                <span>Undergraduate Lecture Notes</span>
              </div>

              <div className="space-y-2">
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 [text-wrap:balance]">
                  Open Quantum Systems
                </h2>
                <p className="font-quote text-lg italic text-slate-600">
                  A first course for undergraduates
                </p>
              </div>

              <p className="max-w-2xl text-[15px] leading-7 text-slate-700">
                Conceptual foundations of the decoherence framework and the mathematical tools of
                open quantum system dynamics—spanning pure-state quantum mechanics, entanglement and
                Bell’s theorem, density matrices, decoherence, completely positive quantum operations,
                and the GKSL master equation.
              </p>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onOpenForeword}
                  className="inline-flex items-center gap-2 rounded-lg bg-indigo-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-indigo-800 transition-colors"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Read Foreword
                </button>
                <button
                  type="button"
                  onClick={onOpenContents}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
                >
                  <List className="h-3.5 w-3.5 text-slate-600" />
                  Table of Contents
                </button>
                <button
                  type="button"
                  onClick={() => onSelectChapter('ch1')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  <BookOpen className="h-3.5 w-3.5 text-slate-500" />
                  Start Chapter 1
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Edition Colophon (PDF Page 2) */}
            <div className="border-t border-slate-200 pt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 text-xs text-slate-600">
              <div className="space-y-1">
                <div className="font-semibold text-slate-900">PH3406 Lecture Notes</div>
                <div>Version 4 (Jan 2026).</div>
                <div className="pt-1 font-medium text-slate-800">KOH Teck Seng</div>
                <div>
                  <a
                    href="https://personal.ntu.edu.sg/kohteckseng"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-indigo-700 hover:text-indigo-900 hover:underline break-all"
                  >
                    https://personal.ntu.edu.sg/kohteckseng
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                </div>
              </div>

              <div className="space-y-1 sm:text-right">
                <div className="font-medium text-slate-800">
                  Nanyang Technological University, Singapore
                </div>
                <div className="text-slate-500">Not for circulation outside the course.</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

interface TocSectionRow {
  number: string;
  title: string;
  page: number;
}

interface TocChapterGroup {
  chapterId: string;
  number: number;
  title: string;
  page: number;
  sections: TocSectionRow[];
}

const TOC_CHAPTERS: TocChapterGroup[] = [
  {
    chapterId: 'ch1',
    number: 1,
    title: 'Basic Quantum Mechanics',
    page: 7,
    sections: [
      { number: '1.1', title: 'Mathematical Preliminaries', page: 7 },
      { number: '1.2', title: 'Postulates of Quantum Mechanics (Pure states)', page: 14 },
      { number: '1.3', title: 'Time Evolution of Closed Quantum Systems', page: 17 },
      { number: '1.4', title: 'Three Pictures of Quantum Mechanics', page: 22 },
      { number: '1.5', title: 'Quantum Phenomena Do Not Occur in a Hilbert Space', page: 25 },
      { number: '1.6', title: 'References', page: 29 },
      { number: '1.7', title: 'Problem Set', page: 30 },
    ],
  },
  {
    chapterId: 'ch2',
    number: 2,
    title: 'Entanglement',
    page: 33,
    sections: [
      { number: '2.1', title: 'Composite Systems', page: 33 },
      { number: '2.2', title: 'Schmidt Decomposition', page: 35 },
      { number: '2.3', title: 'Entanglement', page: 36 },
      { number: '2.4', title: 'Einstein-Bohr Debates', page: 37 },
      { number: '2.5', title: 'Bell’s inequality (CHSH version)', page: 42 },
      { number: '2.6', title: 'Bell’s Theorem', page: 44 },
      { number: '2.7', title: 'Bell Tests', page: 44 },
      { number: '2.8', title: 'References', page: 46 },
      { number: '2.9', title: 'Problem Set', page: 47 },
    ],
  },
  {
    chapterId: 'ch3',
    number: 3,
    title: 'Density Matrix Formalism',
    page: 49,
    sections: [
      { number: '3.1', title: 'Density Operator', page: 49 },
      { number: '3.2', title: 'Purity and Quantum Entropy', page: 51 },
      { number: '3.3', title: 'Reduced Density Matrices and Partial Trace', page: 53 },
      { number: '3.4', title: 'Reduced Density Matrices and Schmidt Decomposition', page: 54 },
      { number: '3.5', title: 'Postulates of Quantum Mechanics (Revisited)', page: 56 },
      { number: '3.6', title: 'Problem Set', page: 59 },
    ],
  },
  {
    chapterId: 'ch4',
    number: 4,
    title: 'Decoherence',
    page: 61,
    sections: [
      { number: '4.1', title: 'Problems with Quantum Mechanics', page: 61 },
      { number: '4.2', title: 'Principle of Superposition and Schrödinger’s Cat', page: 64 },
      { number: '4.3', title: 'The Double-Slit Experiment', page: 65 },
      { number: '4.4', title: 'Which-Path Information and Von Neumann Measurement', page: 66 },
      { number: '4.5', title: 'Environmental Monitoring', page: 69 },
      { number: '4.6', title: 'The Preferred Basis Problem', page: 70 },
      { number: '4.7', title: 'Environment-Induced Superselection (einselection)', page: 72 },
      { number: '4.8', title: 'The Problem of Outcomes', page: 74 },
      { number: '4.9', title: 'What Decoherence is Not', page: 75 },
      { number: '4.10', title: 'A Model Decoherence System', page: 76 },
      { number: '4.11', title: 'Historical aside', page: 78 },
      { number: '4.12', title: 'References', page: 79 },
      { number: '4.13', title: 'Problem Set', page: 80 },
    ],
  },
  {
    chapterId: 'ch5',
    number: 5,
    title: 'Quantum Operations Formalism',
    page: 83,
    sections: [
      { number: '5.1', title: 'Noise and Markov Processes in Classical Systems', page: 83 },
      { number: '5.2', title: 'Operator-Sum Representation', page: 85 },
      { number: '5.3', title: 'Completely Positive and Trace Preserving (CPTP) Maps', page: 88 },
      { number: '5.4', title: 'Kraus Representation Theorem', page: 89 },
      { number: '5.5', title: 'Noisy Quantum Channels', page: 90 },
      { number: '5.6', title: 'Quantum Measurement as a Quantum Operation', page: 95 },
      { number: '5.7', title: 'Quantum State Tomography', page: 96 },
      { number: '5.8', title: 'Quantum Process Tomography', page: 100 },
      { number: '5.9', title: 'References', page: 102 },
      { number: '5.10', title: 'Problem Set', page: 104 },
    ],
  },
  {
    chapterId: 'ch6',
    number: 6,
    title: 'Master Equation Formalism',
    page: 107,
    sections: [
      { number: '6.1', title: 'Gorini-Kossakowski-Sudarshan-Lindblad Master Equation', page: 107 },
      { number: '6.2', title: 'Derivation I: Arguments from CPTP map', page: 109 },
      { number: '6.3', title: 'Stochastic Processes and the Wiener-Khinchin-Einstein theorem', page: 110 },
      { number: '6.4', title: 'Derivation II: Physically motivated arguments', page: 113 },
      { number: '6.5', title: 'Canonical Models', page: 123 },
      { number: '6.6', title: 'References', page: 123 },
      { number: '6.7', title: 'Problem Set', page: 124 },
    ],
  },
];

interface FrontMatterContentsProps {
  onSelectChapter: (chapterId: string, sectionNumber?: string) => void;
}

export const FrontMatterContents: React.FC<FrontMatterContentsProps> = ({
  onSelectChapter,
}) => {
  return (
    <div className="space-y-6">
      {/* Visual Galaxy Header from PDF Front Matter */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="relative h-44 sm:h-52 w-full overflow-hidden bg-slate-950">
          <img
            src={assetUrl('/assets/figures/ch0/galaxy_banner.jpg')}
            alt="Spiral galaxy artwork for the PH3406 Table of Contents"
            className="h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-slate-950/30"
            aria-hidden="true"
          />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-xs font-medium tracking-wide text-slate-300">
                PH3406 Open Quantum Systems · Course Map
              </div>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Contents
              </h2>
            </div>
            <div className="text-xs text-slate-200">
              Select any chapter or section below to open its interactive notebook
            </div>
          </div>
        </div>

        {/* Chapters 1-6 Structured Index */}
        <div className="divide-y divide-slate-200">
          {TOC_CHAPTERS.map((group) => (
            <div key={group.chapterId} className="p-5 sm:p-7 space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onSelectChapter(group.chapterId)}
                  className="group inline-flex items-baseline gap-2.5 text-left"
                >
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-700">
                    Chapter {group.number}
                  </span>
                  <span className="font-display text-xl font-semibold text-slate-900 group-hover:text-indigo-700 transition-colors">
                    {group.title}
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400 opacity-0 group-hover:opacity-100 group-hover:text-indigo-700 transition-all self-center" />
                </button>
                <span className="font-mono text-xs text-slate-500">p. {group.page}</span>
              </div>

              <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {group.sections.map((sec) => (
                  <li key={sec.number}>
                    <button
                      type="button"
                      onClick={() => onSelectChapter(group.chapterId, sec.number)}
                      className="flex w-full items-baseline justify-between gap-3 rounded-md px-2.5 py-1.5 text-left text-[13.5px] text-slate-700 hover:bg-slate-50 hover:text-indigo-800 transition-colors"
                    >
                      <span className="min-w-0">
                        <span className="font-mono text-xs font-semibold text-slate-500 mr-2">
                          {sec.number}
                        </span>
                        <span>{sec.title}</span>
                      </span>
                      <span className="font-mono text-xs text-slate-400 shrink-0 tabular-nums">
                        {sec.page}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
