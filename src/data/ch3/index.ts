import { ChapterDefinition, ChapterSection, NotebookItem } from '../types';
import { CH3_LECTURE_NOTES } from './lectureNotesData';
import { CH3_WORKED_EXAMPLES } from './examplesData';
import { CH3_END_OF_CHAPTER_PROBLEMS } from './problemsData';

export const CH3_SECTIONS: ChapterSection[] = [
  {
    id: '3.1',
    number: '3.1',
    title: 'Density Operator',
    subtitle: 'Pure states, trace & Born rule, mixed states, basis ambiguity',
  },
  {
    id: '3.2',
    number: '3.2',
    title: 'Purity and Quantum Entropy',
    subtitle: 'Purity ξ = Tr(ρ̂²), maximally mixed states, von Neumann entropy',
  },
  {
    id: '3.3',
    number: '3.3',
    title: 'Reduced Density Matrices and Partial Trace',
    subtitle: 'Partial trace ρ̂_A = Tr_B(ρ̂), local observables, overlap & interference',
  },
  {
    id: '3.4',
    number: '3.4',
    title: 'Reduced Density Matrices and Schmidt Decomposition',
    subtitle: 'Eigenbases of ρ̂_A & ρ̂_B, decoherence, proper vs. improper mixtures',
  },
  {
    id: '3.5',
    number: '3.5',
    title: 'Postulates of Quantum Mechanics (Revisited)',
    subtitle: 'Hilbert–Schmidt space, Bloch ball, Liouville–von Neumann equation',
  },
  {
    id: '3.6',
    number: '3.6',
    title: 'Problem Set',
    subtitle: 'Purity bounds, fidelity, measurements, Schmidt SVD & Jaynes–Cummings',
  },
];

const byId = new Map<string, NotebookItem>(
  [
    ...CH3_LECTURE_NOTES,
    ...CH3_WORKED_EXAMPLES,
    ...CH3_END_OF_CHAPTER_PROBLEMS,
  ].map((item) => [item.id, item])
);

const PDF_ORDERED_IDS: string[] = [
  // Section 3.1 Density Operator
  'lec-3-1',
  'ex-3-1',
  'ex-3-2',
  'lec-3-1-4',
  'ex-3-3',

  // Section 3.2 Purity and Quantum Entropy
  'lec-3-2-a',
  'ex-3-4',
  'lec-3-2-b',
  'ex-3-5',

  // Section 3.3 Reduced Density Matrices and Partial Trace
  'lec-3-3-a',
  'ex-3-6',
  'ex-3-7',
  'lec-3-3-b',

  // Section 3.4 Reduced Density Matrices and Schmidt Decomposition
  'lec-3-4',
  'ex-3-8',
  'lec-3-4-1',

  // Section 3.5 Postulates of Quantum Mechanics (Revisited)
  'lec-3-5',
  'ex-3-9',
  'ex-3-10',
  'ex-3-11',
  'lec-3-5-2',

  // Section 3.6 Problem Set
  'prob-3-1',
  'prob-3-2',
  'prob-3-3',
  'prob-3-4',
  'prob-3-5',
  'prob-3-6',
  'prob-3-7',
  'prob-3-8',
  'prob-3-9',
  'prob-3-10',
];

export const CH3_ITEMS: NotebookItem[] = PDF_ORDERED_IDS.map((id) => {
  const item = byId.get(id);
  if (!item) {
    throw new Error(`Missing Chapter 3 notebook item for id: ${id}`);
  }
  return item;
});

export const CH3_SANDBOX_DEFAULT_CODE = `# Quantum Mechanics Chapter 3 — Density Matrix Formalism Sandbox
# Pre-loaded helpers: ket0, ket1, bra0, bra1, ket_plus, ket_minus, sx, sy, sz, I2,
# dag(M), comm(A,B), show_latex(label, expr), verify(label, condition), emit_plot(...)
from sympy import kronecker_product as kron, log

# Example: Compare purity and von Neumann entropy of an entangled state's reduced density matrix
theta = pi / 6
psi = cos(theta)*kron(ket0, ket0) + sin(theta)*kron(ket1, ket1)
rho_AB = psi * psi.H

# Partial trace over B -> reduced density matrix rho_A
rho_A = zeros(2, 2)
for k in range(2):
    ek = eye(2)[:, k]
    rho_A += kron(I2, ek.H) * rho_AB * kron(I2, ek)
rho_A = simplify(rho_A)

show_latex("\\\\hat{\\\\rho}_A", rho_A)
xi_A = simplify(trace(rho_A**2))
show_latex("\\\\xi_A = \\\\mathrm{Tr}(\\\\hat{\\\\rho}_A^2)", xi_A)
verify("Reduced purity equals cos^4(pi/6) + sin^4(pi/6) = 5/8", xi_A == Rational(5, 8))
`;

export const CHAPTER_3: ChapterDefinition = {
  id: 'ch3',
  shortLabel: 'Chapter 3',
  headerTitle: 'PH3406 Notebook: Chapter 3. Density Matrix Formalism',
  title: '3. Density Matrix Formalism',
  subtitle: 'Pure & Mixed States, Purity, Entropy, Partial Trace & Open Dynamics',
  pdfUrl: '/assets/aistudio/3_Density_Matrix_Formalism_f8f9f050.pdf',
  pdfTitle: 'Chapter 3 Density Matrix Formalism PDF',
  sections: CH3_SECTIONS,
  items: CH3_ITEMS,
  sandboxDefaultCode: CH3_SANDBOX_DEFAULT_CODE,
};
