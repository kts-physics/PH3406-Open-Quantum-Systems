import { ChapterDefinition, ChapterSection, NotebookItem } from '../types';
import { CH5_LECTURE_NOTES } from './lectureNotesData';
import { CH5_WORKED_EXAMPLES } from './examplesData';
import { CH5_END_OF_CHAPTER_PROBLEMS } from './problemsData';

export const CH5_SECTIONS: ChapterSection[] = [
  {
    id: '5.1',
    number: '5.1',
    title: 'Classical Noise & Markov Processes',
    subtitle: 'Three approaches to quantum operations, bit-flip noise & Markov transition matrices',
  },
  {
    id: '5.2',
    number: '5.2',
    title: 'Operator-Sum Representation',
    subtitle: 'Partial trace over environment, Kraus operators, trace/positivity preservation & purification',
  },
  {
    id: '5.3',
    number: '5.3',
    title: 'CPTP Maps',
    subtitle: 'Axiomatic quantum channels, complete positivity & partial transpose counterexample',
  },
  {
    id: '5.4',
    number: '5.4',
    title: 'Kraus Representation Theorem',
    subtitle: 'Kraus bound K ≤ d², system–environment bridge & unitary freedom of Kraus operators',
  },
  {
    id: '5.5',
    number: '5.5',
    title: 'Noisy Quantum Channels',
    subtitle: 'Phase damping (T₂), amplitude damping (T₁, T₂ = 2T₁) & depolarizing Bloch deflation',
  },
  {
    id: '5.6',
    number: '5.6',
    title: 'Quantum Measurement as a Quantum Operation',
    subtitle: 'Generalized measurement channels & physical interpretation of Kraus operators',
  },
  {
    id: '5.7',
    number: '5.7',
    title: 'Quantum State Tomography',
    subtitle: 'Linear inversion, maximum likelihood estimation, binomial histograms & Kullback–Leibler divergence',
  },
  {
    id: '5.8',
    number: '5.8',
    title: 'Quantum Process Tomography',
    subtitle: 'Process matrix χ, 16×16 superoperator β⁻¹ inversion & Kraus reconstruction',
  },
  {
    id: '5.9',
    number: '5.9',
    title: 'References & Process Tomography Recipe',
    subtitle: 'Nielsen & Chuang Ch. 8, Preskill notes, Schmied (2016) & 8-step single-qubit QPT recipe',
  },
  {
    id: '5.10',
    number: '5.10',
    title: 'Problem Set',
    subtitle: 'Unitary freedom, spontaneous emission, depolarizing twirl, bosonic amplitude damping, T₂/T₁ & QPT',
  },
];

const byId = new Map<string, NotebookItem>(
  [
    ...CH5_LECTURE_NOTES,
    ...CH5_WORKED_EXAMPLES,
    ...CH5_END_OF_CHAPTER_PROBLEMS,
  ].map((item) => [item.id, item])
);

const PDF_ORDERED_IDS: string[] = [
  'lec-5-1',
  'ex-5-1',
  'lec-5-2-a',
  'ex-5-2',
  'lec-5-2-b',
  'lec-5-3',
  'ex-5-3',
  'lec-5-4-a',
  'ex-5-4',
  'lec-5-4-b',
  'ex-5-5',
  'lec-5-5-a',
  'lec-5-5-b',
  'lec-5-5-c',
  'ex-5-6',
  'lec-5-6-a',
  'ex-5-7',
  'lec-5-6-b',
  'lec-5-7',
  'lec-5-8',
  'ex-5-8',
  'lec-5-9',
  'ex-5-9',
  'prob-5-1',
  'prob-5-2',
  'prob-5-3',
  'prob-5-4',
  'prob-5-5',
  'prob-5-6',
  'prob-5-7',
];

export const CH5_ITEMS: NotebookItem[] = PDF_ORDERED_IDS.map((id) => {
  const item = byId.get(id);
  if (!item) {
    throw new Error(`Missing Chapter 5 notebook item for id: ${id}`);
  }
  return item;
});

export const CH5_SANDBOX_DEFAULT_CODE = `# Quantum Mechanics Chapter 5 — Quantum Operations Sandbox
# Pre-loaded helpers: ket0, ket1, bra0, bra1, ket_plus, ket_minus, sx, sy, sz, I2,
# np_I2, np_sx, np_sy, np_sz, dag(M), comm(A,B), show_latex(label, expr), verify(label, condition), emit_plot(...)
import numpy as np

# Compare coherence and population decay across Phase Damping, Amplitude Damping, and Depolarizing channels
p = np.linspace(0.0, 1.0, 200)

# Initial state |+>_x: rho_11(0) = 0.5, |rho_01(0)| = 0.5
coh_phase_damp = 0.5 * (1.0 - p)            # Eq. (5.31)
coh_amp_damp   = 0.5 * np.sqrt(1.0 - p)     # Eq. (5.37)
coh_depol      = 0.5 * (1.0 - p)            # Eq. (5.44)
pop_amp_damp   = 0.5 * (1.0 - p)            # Eq. (5.37) rho_11(p)

emit_plot(
    "Single-Qubit Coherence & Excited Population Across Noisy Channels",
    "Channel noise parameter p",
    "Density Matrix Magnitude",
    [
        {"name": "|rho_01| Amplitude Damping (sqrt(1-p)/2)", "x": p.tolist(), "y": coh_amp_damp.tolist(), "color": "#2563eb"},
        {"name": "|rho_01| Phase Damping & Depolarizing ((1-p)/2)", "x": p.tolist(), "y": coh_phase_damp.tolist(), "color": "#0d9488"},
        {"name": "rho_11 Amplitude Damping ((1-p)/2)", "x": p.tolist(), "y": pop_amp_damp.tolist(), "color": "#dc2626"},
    ]
)
`;

export const CHAPTER_5: ChapterDefinition = {
  id: 'ch5',
  shortLabel: 'Chapter 5',
  headerTitle: 'PH3406 Notebook: Chapter 5. Quantum Operations Formalism',
  title: '5. Quantum Operations Formalism',
  subtitle: 'Kraus Operator-Sum Representation, CPTP Maps, Noisy Quantum Channels & Tomography',
  pdfUrl: '/assets/aistudio/5_Quantum_Operations_Formalism_351b8dec.pdf',
  pdfTitle: 'Chapter 5 Quantum Operations Formalism PDF',
  sections: CH5_SECTIONS,
  items: CH5_ITEMS,
  sandboxDefaultCode: CH5_SANDBOX_DEFAULT_CODE,
};
