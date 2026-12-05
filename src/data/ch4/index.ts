import { ChapterDefinition, ChapterSection, NotebookItem } from '../types';
import { CH4_LECTURE_NOTES } from './lectureNotesData';
import { CH4_WORKED_EXAMPLES } from './examplesData';
import { CH4_END_OF_CHAPTER_PROBLEMS } from './problemsData';

export const CH4_SECTIONS: ChapterSection[] = [
  {
    id: '4.1',
    number: '4.1',
    title: 'Problems with Quantum Mechanics',
    subtitle: 'Copenhagen, complementarity, von Neumann cut, Wigner & Bell',
  },
  {
    id: '4.2',
    number: '4.2',
    title: 'Superposition & Schrödinger’s Cat',
    subtitle: 'Macroscopic superpositions & the three measurement problems',
  },
  {
    id: '4.3',
    number: '4.3',
    title: 'The Double-Slit Experiment',
    subtitle: 'Single-particle interference & quantum cross terms',
  },
  {
    id: '4.4',
    number: '4.4',
    title: 'Which-Path Information & Measurement',
    subtitle: 'Von Neumann pre-measurement, QND, and overlap damping',
  },
  {
    id: '4.5',
    number: '4.5',
    title: 'Environmental Monitoring',
    subtitle: 'Ambient scattering, exponential decay & Joos–Zeh localization',
  },
  {
    id: '4.6',
    number: '4.6',
    title: 'The Preferred Basis Problem',
    subtitle: 'Schmidt ambiguity & z-basis vs. x-basis degeneracy',
  },
  {
    id: '4.7',
    number: '4.7',
    title: 'Einselection & Pointer States',
    subtitle: 'Commutativity criterion [Ô_S, Ĥ_int] = 0, Example 4.1 & regimes',
  },
  {
    id: '4.8',
    number: '4.8',
    title: 'The Problem of Outcomes',
    subtitle: 'Eigenvalue–eigenstate link, improper mixtures & limits',
  },
  {
    id: '4.9',
    number: '4.9',
    title: 'What Decoherence is Not',
    subtitle: 'Pure dephasing vs. dissipation (10^40) & classical noise',
  },
  {
    id: '4.10',
    number: '4.10',
    title: 'Central Spin Model',
    subtitle: 'Zurek (1982) exact solution, Gaussian decay & revivals',
  },
  {
    id: '4.11',
    number: '4.11',
    title: 'Historical Aside & References',
    subtitle: 'Zeh (1970), Zurek (1981), Mermin & textbook sources',
  },
  {
    id: '4.13',
    number: '4.13',
    title: 'Problem Set',
    subtitle: 'Decoherence-free subspaces & classical phase fluctuations',
  },
];

const byId = new Map<string, NotebookItem>(
  [
    ...CH4_LECTURE_NOTES,
    ...CH4_WORKED_EXAMPLES,
    ...CH4_END_OF_CHAPTER_PROBLEMS,
  ].map((item) => [item.id, item])
);

const PDF_ORDERED_IDS: string[] = [
  'lec-4-1',
  'lec-4-2',
  'lec-4-3',
  'lec-4-4',
  'lec-4-5',
  'lec-4-6',
  'lec-4-7-a',
  'ex-4-1',
  'lec-4-7-b',
  'lec-4-8',
  'lec-4-9',
  'lec-4-10',
  'lec-4-11',
  'prob-4-1',
  'prob-4-2',
];

export const CH4_ITEMS: NotebookItem[] = PDF_ORDERED_IDS.map((id) => {
  const item = byId.get(id);
  if (!item) {
    throw new Error(`Missing Chapter 4 notebook item for id: ${id}`);
  }
  return item;
});

export const CH4_SANDBOX_DEFAULT_CODE = `# Quantum Mechanics Chapter 4 — Decoherence Sandbox
# Pre-loaded helpers: ket0, ket1, bra0, bra1, ket_plus, ket_minus, sx, sy, sz, I2,
# dag(M), comm(A,B), show_latex(label, expr), verify(label, condition), emit_plot(...)
import numpy as np

# Simulate Zurek's Central Spin Model (Eq. 4.44) for N bath spins
N = 12
t = np.linspace(0.0, 6.0, 400)
rng = np.random.default_rng(123)
g_disordered = rng.uniform(0.3, 1.2, size=N)
g_uniform = np.full(N, float(np.sqrt(np.mean(g_disordered**2))))

r_disordered = np.prod(np.cos(2.0 * g_disordered[:, None] * t[None, :]), axis=0)
r_uniform = np.cos(2.0 * g_uniform[0] * t)**N

emit_plot(
    "Central Spin Coherence |r(t)|: Disordered vs. Uniform Bath (N=12)",
    "Time t",
    "|r(t)|",
    [
        {"name": "Disordered g_k (suppressed revivals)", "x": t.tolist(), "y": np.abs(r_disordered).tolist(), "color": "#0d9488"},
        {"name": "Uniform g (periodic revivals)", "x": t.tolist(), "y": np.abs(r_uniform).tolist(), "color": "#2563eb"},
    ]
)
`;

export const CHAPTER_4: ChapterDefinition = {
  id: 'ch4',
  shortLabel: 'Chapter 4',
  headerTitle: 'PH3406 Notebook: Chapter 4. Decoherence',
  title: '4. Decoherence',
  subtitle: 'Measurement Problem, Which-Path Entanglement, Einselection & Central Spin Model',
  pdfUrl: '/assets/aistudio/4_Decoherence_d651f0a5.pdf',
  pdfTitle: 'Chapter 4 Decoherence PDF',
  sections: CH4_SECTIONS,
  items: CH4_ITEMS,
  sandboxDefaultCode: CH4_SANDBOX_DEFAULT_CODE,
};
