import { ChapterDefinition, ChapterSection, NotebookItem } from '../types';
import { CH2_LECTURE_NOTES } from './lectureNotesData';
import { CH2_WORKED_EXAMPLES } from './examplesData';
import { CH2_END_OF_CHAPTER_PROBLEMS } from './problemsData';

export const CH2_SECTIONS: ChapterSection[] = [
  {
    id: '2.1',
    number: '2.1',
    title: 'Composite Systems',
    subtitle: 'Tensor product of Hilbert spaces, local vs. non-local gates',
  },
  {
    id: '2.2',
    number: '2.2',
    title: 'Schmidt Decomposition',
    subtitle: 'Schmidt coefficients, Schmidt number, SVD proof',
  },
  {
    id: '2.3',
    number: '2.3',
    title: 'Entanglement',
    subtitle: 'Non-separability and the four maximally entangled Bell states',
  },
  {
    id: '2.4',
    number: '2.4',
    title: 'Einstein-Bohr Debates',
    subtitle: 'EPR criteria, local realism, Bohm singlet, measurement statistics',
  },
  {
    id: '2.5',
    number: '2.5',
    title: 'Bell’s Inequality (CHSH Version)',
    subtitle: 'CHSH bound |⟨S⟩_LHV| ≤ 2 vs. quantum violation',
  },
  {
    id: '2.6',
    number: '2.6',
    title: 'Bell’s Theorem',
    subtitle: 'Impossibility of local hidden-variable theories',
  },
  {
    id: '2.7',
    number: '2.7–2.8',
    title: 'Bell Tests & References',
    subtitle: 'Experimental loopholes, 1982–2015 timeline, further reading',
  },
  {
    id: '2.9',
    number: '2.9',
    title: 'End-of-Chapter Problem Set',
    subtitle: 'Bell state entanglement, product states, CHSH violations',
  },
];

const byId = new Map<string, NotebookItem>(
  [
    ...CH2_LECTURE_NOTES,
    ...CH2_WORKED_EXAMPLES,
    ...CH2_END_OF_CHAPTER_PROBLEMS,
  ].map((item) => [item.id, item])
);

const PDF_ORDERED_IDS: string[] = [
  // Section 2.1 Composite Systems
  'lec-2-1-1',
  'lec-2-1-2',

  // Section 2.2 Schmidt Decomposition
  'lec-2-2',

  // Section 2.3 Entanglement
  'lec-2-3',

  // Section 2.4 Einstein-Bohr Debates
  'lec-2-4',
  'ex-2-1',
  'lec-2-4-2',
  'ex-2-2',

  // Section 2.5 Bell's Inequality (CHSH)
  'lec-2-5',
  'ex-2-3',

  // Section 2.6 Bell's Theorem
  'lec-2-6',

  // Section 2.7 & 2.8 Bell Tests & References
  'lec-2-7',

  // Section 2.9 Problem Set
  'prob-2-1',
  'prob-2-2',
  'prob-2-3',
];

export const CH2_ITEMS: NotebookItem[] = PDF_ORDERED_IDS.map((id) => {
  const item = byId.get(id);
  if (!item) {
    throw new Error(`Missing Chapter 2 notebook item for id: ${id}`);
  }
  return item;
});

export const CH2_SANDBOX_DEFAULT_CODE = `# Quantum Mechanics Chapter 2 — Entanglement & Bell Test Sandbox
# Pre-loaded helpers: ket0, ket1, ket_plus, ket_minus, sx, sy, sz, I2,
# dag(M), comm(A,B), show_latex(label, expr), verify(label, condition), emit_plot(...)
from sympy import kronecker_product as kron

# Singlet state |Psi->
psi_singlet = (kron(ket0, ket1) - kron(ket1, ket0)) / sqrt(2)
show_latex("|\\\\Psi^-\\\\rangle", psi_singlet)

# Verify CHSH violation at theta = pi/4 in Fig. 2.3 co-planar geometry
theta = pi / 4
def sig_xz(t):
    return sin(t)*sx + cos(t)*sz

S_op = (
    kron(sig_xz(-theta), sig_xz(0))
    + kron(sig_xz(theta), sig_xz(2*theta))
    + kron(sig_xz(theta), sig_xz(0))
    - kron(sig_xz(-theta), sig_xz(2*theta))
)
S_val = simplify((psi_singlet.H * S_op * psi_singlet)[0, 0])
show_latex("\\\\langle S \\\\rangle_{\\\\mathrm{QM}}(\\\\pi/4)", S_val)
verify("Singlet violates CHSH at θ=π/4 with -2√2", simplify(S_val + 2*sqrt(2)) == 0)
`;

export const CHAPTER_2: ChapterDefinition = {
  id: 'ch2',
  shortLabel: 'Chapter 2',
  headerTitle: 'PH3406 Notebook: Chapter 2. Entanglement',
  title: '2. Entanglement',
  subtitle: 'Tensor Products, Schmidt Decomposition, EPR & Bell’s Theorem',
  pdfUrl: '/assets/aistudio/2_Entanglement_ce924c29.pdf',
  pdfTitle: 'Chapter 2 Entanglement PDF',
  sections: CH2_SECTIONS,
  items: CH2_ITEMS,
  sandboxDefaultCode: CH2_SANDBOX_DEFAULT_CODE,
};
