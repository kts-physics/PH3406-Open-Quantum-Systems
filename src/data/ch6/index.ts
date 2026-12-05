import { ChapterDefinition, ChapterSection, NotebookItem } from '../types';
import { CH6_LECTURE_NOTES } from './lectureNotesData';
import { CH6_WORKED_EXAMPLES } from './examplesData';
import { CH6_END_OF_CHAPTER_PROBLEMS } from './problemsData';

export const CH6_SECTIONS: ChapterSection[] = [
  {
    id: '6.1',
    number: '6.1',
    title: 'Gorini-Kossakowski-Sudarshan-Lindblad Master Equation',
    subtitle: 'Continuous-time reduced density matrix dynamics, jump operators, dissipator & Liouvillian semigroup',
  },
  {
    id: '6.2',
    number: '6.2',
    title: 'Derivation I: Arguments from CPTP map',
    subtitle: 'Infinitesimal Kraus operator-sum expansion over dt & Markov coarse-graining timescale hierarchy',
  },
  {
    id: '6.3',
    number: '6.3',
    title: 'Stochastic Processes & Wiener-Khinchin-Einstein Theorem',
    subtitle: 'Ergodicity, wide/strict-sense stationarity, autocorrelation C(tau) & unilateral/two-sided PSD',
  },
  {
    id: '6.4',
    number: '6.4',
    title: 'Derivation II: Physically Motivated Arguments',
    subtitle: 'Born-Markov approximations, Redfield equation, RWA, Lamb shift & Schrödinger-picture GKSL form',
  },
  {
    id: '6.5',
    number: '6.5',
    title: 'Canonical Models',
    subtitle: 'Spin-boson model, quantum Brownian motion, central spin & oscillator-spin environments',
  },
  {
    id: '6.6',
    number: '6.6',
    title: 'References',
    subtitle: 'Primary lecture notes, textbooks, and foundational research literature for Chapter 6',
  },
  {
    id: '6.7',
    number: '6.7',
    title: 'Problem Set',
    subtitle: 'Phase damping, amplitude damping, damped oscillator, quantum dot transport & bosonic bath correlation',
  },
];

const byId = new Map<string, NotebookItem>(
  [
    ...CH6_LECTURE_NOTES,
    ...CH6_WORKED_EXAMPLES,
    ...CH6_END_OF_CHAPTER_PROBLEMS,
  ].map((item) => [item.id, item])
);

const PDF_ORDERED_IDS: string[] = [
  'lec-6-1',
  'lec-6-2',
  'lec-6-3-a',
  'ex-6-1',
  'lec-6-3-b',
  'ex-6-2',
  'ex-6-3',
  'lec-6-4-a',
  'lec-6-4-b',
  'lec-6-5',
  'lec-6-6',
  'prob-6-1',
  'prob-6-2',
  'prob-6-3',
  'prob-6-4',
  'prob-6-5',
];

export const CH6_ITEMS: NotebookItem[] = PDF_ORDERED_IDS.map((id) => {
  const item = byId.get(id);
  if (!item) {
    throw new Error(`Missing Chapter 6 notebook item for id: ${id}`);
  }
  return item;
});

export const CH6_SANDBOX_DEFAULT_CODE = `# Quantum Mechanics Chapter 6 — Master Equation Formalism Sandbox
# Pre-loaded helpers: ket0, ket1, bra0, bra1, ket_plus, ket_minus, sx, sy, sz, I2,
# np_I2, np_sx, np_sy, np_sz, dag(M), comm(A,B), show_latex(label, expr), verify(label, condition), emit_plot(...)
import numpy as np

# Compare Bloch vector evolution under Amplitude Damping (Problem 6.2) vs. Phase Damping (Problem 6.1)
gamma = 0.8
t = np.linspace(0.0, 5.0, 200)

# Initial state |+>_x: v_x(0) = 1.0, v_z(0) = 0.0
vx_phase = np.exp(-2.0 * gamma * t)     # Phase damping: transverse decay rate 2*gamma
vx_amp   = np.exp(-0.5 * gamma * t)     # Amplitude damping: transverse decay rate gamma/2
vz_amp   = 1.0 - np.exp(-gamma * t)     # Amplitude damping: relaxation toward |0> at rate gamma

emit_plot(
    "Lindblad Master Equation Dynamics: Phase Damping vs. Amplitude Damping (gamma = 0.8)",
    "Time t",
    "Bloch Vector Component",
    [
        {"name": "v_x(t) Phase Damping (rate 2 gamma)", "x": t.tolist(), "y": vx_phase.tolist(), "color": "#2563eb"},
        {"name": "v_x(t) Amplitude Damping (rate gamma/2)", "x": t.tolist(), "y": vx_amp.tolist(), "color": "#0d9488"},
        {"name": "v_z(t) Amplitude Damping (rate gamma)", "x": t.tolist(), "y": vz_amp.tolist(), "color": "#dc2626"},
    ]
)
`;

export const CHAPTER_6: ChapterDefinition = {
  id: 'ch6',
  shortLabel: 'Chapter 6',
  headerTitle: 'PH3406 Notebook: Chapter 6. Master Equation Formalism',
  title: '6. Master Equation Formalism',
  subtitle: 'GKSL Lindblad Master Equation, Stochastic Processes, Born-Markov-RWA Derivation & Canonical Models',
  pdfUrl: '/assets/aistudio/6_Master_Equation_Formalism_e35fab56.pdf',
  pdfTitle: 'Chapter 6 Master Equation Formalism PDF',
  sections: CH6_SECTIONS,
  items: CH6_ITEMS,
  sandboxDefaultCode: CH6_SANDBOX_DEFAULT_CODE,
};
