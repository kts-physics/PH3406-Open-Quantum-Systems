import { ChapterDefinition, ChapterSection, NotebookItem } from '../types';
import { LECTURE_NOTES } from './lectureNotesData';
import { WORKED_EXAMPLES } from './examplesData';
import { END_OF_CHAPTER_PROBLEMS } from './problemsData';

export const CH1_SECTIONS: ChapterSection[] = [
  {
    id: '1.1',
    number: '1.1',
    title: 'Mathematical Preliminaries',
    subtitle: 'Hilbert space, Hermitian & unitary operators, spectral theorem',
  },
  {
    id: '1.2',
    number: '1.2',
    title: 'Postulates of Quantum Mechanics',
    subtitle: 'Pure states, dynamics, von Neumann measurement, uncertainty',
  },
  {
    id: '1.3',
    number: '1.3',
    title: 'Time Evolution & Spin-1/2',
    subtitle: 'Angular momentum generators, Pauli algebra, Bloch sphere',
  },
  {
    id: '1.4',
    number: '1.4',
    title: 'Three Pictures of Quantum Mechanics',
    subtitle: 'Schrödinger, Heisenberg, Interaction pictures, BCH lemma',
  },
  {
    id: '1.5',
    number: '1.5–1.6',
    title: 'Stern-Gerlach & References',
    subtitle: 'Sequential spin measurements, quantum reality, references',
  },
  {
    id: '1.7',
    number: '1.7',
    title: 'End-of-Chapter Problem Set',
    subtitle: 'Concepts, Bloch vectors, NMR precession, Rabi oscillations',
  },
];

const byId = new Map<string, NotebookItem>(
  [...LECTURE_NOTES, ...WORKED_EXAMPLES, ...END_OF_CHAPTER_PROBLEMS].map((item) => [
    item.id,
    item,
  ])
);

const PDF_ORDERED_IDS: string[] = [
  // Section 1.1 Mathematical Preliminaries
  'lec-1-1-1',
  'lec-1-1-2',
  'ex-1-1',
  'lec-1-1-3',
  'ex-1-2',
  'ex-1-3',
  'ex-1-4',
  'ex-1-5',
  'lec-1-1-4',
  'ex-1-6',
  'lec-1-1-6',
  'ex-1-7',
  'lec-1-1-6b',
  'ex-1-8',

  // Section 1.2 Postulates of Quantum Mechanics
  'lec-1-2',
  'ex-1-9',
  'lec-1-2-2',

  // Section 1.3 Time Evolution of Closed Quantum Systems
  'lec-1-3',
  'ex-1-10',
  'lec-1-3-3',
  'ex-1-11',
  'ex-1-12',
  'lec-1-3-4b',

  // Section 1.4 Three Pictures of Quantum Mechanics
  'lec-1-4-1',
  'ex-1-13',
  'lec-1-4-2',
  'ex-1-14',

  // Section 1.5 & 1.6 Stern-Gerlach & References
  'lec-1-5',

  // Section 1.7 Problem Set
  'prob-1-1',
  'prob-1-2',
  'prob-1-3',
  'prob-1-4',
  'prob-1-5',
  'prob-1-6',
  'prob-1-7',
  'prob-1-8',
  'prob-1-9',
  'prob-1-10',
];

export const CH1_ITEMS: NotebookItem[] = PDF_ORDERED_IDS.map((id) => {
  const item = byId.get(id);
  if (!item) {
    throw new Error(`Missing notebook item for id: ${id}`);
  }
  return item;
});

export const CH1_SANDBOX_DEFAULT_CODE = `# Quantum Mechanics Chapter 1 — Freeform SymPy & NumPy Sandbox
# Pre-loaded helpers: ket0, ket1, bra0, bra1, ket_plus, ket_minus,
# sx, sy, sz, I2, dag(M), comm(A,B), anticomm(A,B), show_latex(label, expr),
# verify(label, condition), emit_plot(title, x_label, y_label, series)

theta, phi = symbols('theta phi', real=True)
n_hat = Matrix([sin(theta)*cos(phi), sin(theta)*sin(phi), cos(theta)])
sigma_dot_n = n_hat[0]*sx + n_hat[1]*sy + n_hat[2]*sz

show_latex("\\\\vec{\\\\sigma}\\\\cdot\\\\hat{n}", sigma_dot_n)

# Verify (sigma . n)^2 == I (Eq. 1.67)
sq = trigsimp(sigma_dot_n * sigma_dot_n)
verify("(σ · n̂)² == I", sq == I2)

# Verify matrix exponential identity Eq. (1.70)
alpha = symbols('alpha', real=True)
U_rot = simplify(exp(-I * alpha * sigma_dot_n))
rhs = cos(alpha)*I2 - I*sin(alpha)*sigma_dot_n
verify("exp(-i α σ·n̂) == cos(α)I - i sin(α) σ·n̂", trigsimp(U_rot - rhs) == zeros(2, 2))
print("All symbolic identities verified cleanly!")
`;

export const CHAPTER_1: ChapterDefinition = {
  id: 'ch1',
  shortLabel: 'Chapter 1',
  headerTitle: 'PH3406 Notebook: Chapter 1. Mathematical Preliminaries',
  title: '1. Basic Quantum Mechanics',
  subtitle: 'Mathematical Preliminaries, Postulates & Spin-1/2',
  pdfUrl: '/assets/aistudio/1_Basic_Quantum_Mechanics_0e3f3949.pdf',
  pdfTitle: 'Chapter 1 Basic Quantum Mechanics PDF',
  sections: CH1_SECTIONS,
  items: CH1_ITEMS,
  sandboxDefaultCode: CH1_SANDBOX_DEFAULT_CODE,
};
