import { NotebookItem } from '../types';

export const CH3_LECTURE_NOTES: NotebookItem[] = [
  {
    id: 'lec-3-1',
    numberLabel: 'Section 3.1.1–3.1.3',
    title: 'Density Operator: Pure States, Trace & Mixed States',
    sectionId: '3.1',
    sectionTitle: '3.1 Density Operator',
    category: 'notes',
    pdfPageRef: 'pp. 51–53',
    equationRefs: 'Eq. (3.1)–(3.12)',
    epigraph: {
      quote:
        'You should call it entropy, for two reasons. In the first place your uncertainty function has been used in statistical mechanics under that name, so it already has a name. In the second place, and more important, nobody knows what entropy really is, so in a debate you will always have the advantage.',
      attribution: '— von Neumann to Shannon.',
    },
    summary:
      'Pure state projectors, coherences vs. populations, basis-independent trace and cyclic invariance, expectation values via the Born rule, and classical statistical mixtures.',
    problemStatement:
      'Develop the density operator formalism from pure-state projectors $\\hat{\\rho} \\equiv |\\psi\\rangle\\langle\\psi|$ to general statistical mixtures $\\hat{\\rho} = \\sum_i p_i |\\psi_i\\rangle\\langle\\psi_i|$, together with the trace rule $\\langle\\hat{A}\\rangle = \\mathrm{Tr}(\\hat{\\rho}\\hat{A})$.',
    lectureBlocks: [
      {
        id: 'lec31-pure',
        kind: 'prose',
        title: '3.1.1 Pure states',
        body: 'A quantum state written as a state vector $|\\psi\\rangle$ is called a pure state. We define its density operator $\\hat{\\rho}$ (introduced independently by John von Neumann and Lev Landau in 1927 — Landau to describe subsystems of composite quantum systems, and von Neumann to develop quantum statistical mechanics and measurement theory) as the projection operator onto $|\\psi\\rangle$, satisfying idempotency $\\hat{\\rho}^2 = \\hat{\\rho}$. Expanded in an orthonormal basis $\\{|\\phi_i\\rangle\\}$ with $|\\psi\\rangle = \\sum_i c_i|\\phi_i\\rangle$, diagonal entries $c_i c_i^* = |c_i|^2$ give probabilities while off-diagonal entries $i\\neq j$ are interference or coherence terms. Caution: since any density matrix is diagonal in its own eigenbasis, the absence of off-diagonal entries in one basis does not imply the state is classical or has lost coherence — off-diagonal terms can reappear in another basis.',
        equations: [
          {
            number: 'Eq. (3.1)',
            latex: '\\hat{\\rho} \\equiv |\\psi\\rangle\\langle\\psi|',
          },
          {
            number: 'Eq. (3.2)',
            latex: '\\hat{\\rho}^2 = (|\\psi\\rangle\\langle\\psi|)(|\\psi\\rangle\\langle\\psi|) = \\hat{\\rho}',
          },
          {
            number: 'Eq. (3.3)',
            latex: '\\hat{\\rho} \\equiv |\\psi\\rangle\\langle\\psi| = \\sum_{i,j} c_i c_j^* |\\phi_i\\rangle\\langle\\phi_j|',
          },
        ],
      },
      {
        id: 'lec31-trace-def',
        kind: 'theorem',
        label: 'Definition',
        title: 'Trace',
        body: 'Given any orthonormal basis $\\{|\\phi_i\\rangle\\}$ of the Hilbert space, the trace of an operator $\\hat{A}$ is independent of the choice of orthonormal basis and satisfies linearity and cyclic invariance (though note $\\mathrm{Tr}(\\hat{A}\\hat{B}\\hat{C}) \\neq \\mathrm{Tr}(\\hat{C}\\hat{B}\\hat{A})$ in general).',
        equations: [
          {
            number: 'Eq. (3.4)',
            latex: '\\mathrm{Tr}(\\hat{A}) \\equiv \\sum_i \\langle\\phi_i|\\hat{A}|\\phi_i\\rangle',
          },
          {
            number: 'Eq. (3.5)',
            latex: '\\mathrm{Tr}(\\hat{A}+\\hat{B}) = \\mathrm{Tr}(\\hat{A}) + \\mathrm{Tr}(\\hat{B})',
          },
          {
            number: 'Eq. (3.6)',
            latex: '\\mathrm{Tr}(\\hat{A}\\hat{B}\\hat{C}) = \\mathrm{Tr}(\\hat{B}\\hat{C}\\hat{A}) = \\mathrm{Tr}(\\hat{C}\\hat{A}\\hat{B})',
          },
        ],
      },
      {
        id: 'lec31-trace-born',
        kind: 'prose',
        title: '3.1.2 Trace & Expectation Values via the Born Rule',
        body: 'Taking the trace of $\\hat{\\rho}\\hat{A}$ over the eigenbasis $\\{|a_i\\rangle\\}$ of a Hermitian observable $\\hat{A}$ (with eigenvalues $a_i$) weights each eigenvalue by its Born probability $|\\langle a_i|\\psi\\rangle|^2$. Setting $\\hat{A} = \\hat{I}$ recovers unit normalization $\\mathrm{Tr}(\\hat{\\rho}) = 1$. Thus the physical meaning of the trace fundamentally relies on the Born rule.',
        equations: [
          {
            number: 'Eq. (3.7)',
            latex: '\\mathrm{Tr}(\\hat{\\rho}\\hat{A}) = \\sum_i \\langle a_i|\\hat{\\rho}\\hat{A}|a_i\\rangle = \\sum_i \\langle a_i|\\psi\\rangle\\langle\\psi|\\hat{A}|a_i\\rangle = \\sum_i a_i|\\langle a_i|\\psi\\rangle|^2',
          },
          {
            number: 'Eq. (3.8)',
            latex: '\\langle\\hat{A}\\rangle = \\mathrm{Tr}(\\hat{\\rho}\\hat{A})',
          },
          {
            number: 'Eq. (3.9)',
            latex: '\\mathrm{Tr}(\\hat{\\rho}) = 1',
          },
        ],
      },
      {
        id: 'lec31-mixed-box',
        kind: 'theorem',
        label: 'General Definition',
        title: '3.1.3 Mixed States & Density Operator',
        body: 'When a system is prepared as a statistical mixture of pure states $\\{|\\psi_i\\rangle\\}$ with classical probabilities $p_i \\ge 0$ ($\\sum_i p_i = 1$) expressing subjective ignorance, the ensemble need not consist of orthogonal states (e.g., $50\\%|0\\rangle$ and $50\\%|+\\rangle$). The general density operator is Hermitian and positive semi-definite (all eigenvalues non-negative), and both $\\mathrm{Tr}(\\hat{\\rho}) = 1$ and $\\langle\\hat{A}\\rangle = \\mathrm{Tr}(\\hat{\\rho}\\hat{A})$ remain valid.',
        equations: [
          {
            number: 'Eq. (3.10)',
            latex: '\\hat{\\rho} = \\sum_i p_i |\\psi_i\\rangle\\langle\\psi_i|',
          },
          {
            number: 'Eq. (3.11)',
            latex: '\\hat{\\rho}^\\dagger = \\hat{\\rho}',
          },
          {
            number: 'Eq. (3.12)',
            latex: '\\langle i|\\hat{\\rho}|i\\rangle \\ge 0 \\quad \\forall\\,|i\\rangle \\text{ in the Hilbert space}',
          },
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec31-sympy',
        label: 'SymPy Pure vs. Mixed Operators',
        engine: 'sympy',
        description:
          'Verify Eq. (3.2) idempotency for a pure state, cyclic invariance Eq. (3.6) vs. non-cyclic reversal, and Hermiticity/positivity for a non-orthogonal mixture of 50% |0⟩ and 50% |+⟩.',
        code: `psi = (ket0 + I * ket1) / sqrt(2)
rho_pure = psi * psi.H

show_latex("\\\\hat{\\\\rho}_{\\\\mathrm{pure}}", rho_pure)
verify("Pure state idempotency Eq. (3.2): rho^2 == rho", simplify(rho_pure * rho_pure - rho_pure) == zeros(2, 2))
verify("Pure state trace Eq. (3.9): Tr(rho) == 1", simplify(trace(rho_pure)) == 1)
verify("Trace rule <sx> == Tr(rho * sx)", simplify(trace(rho_pure * sx) - (psi.H * sx * psi)[0, 0]) == 0)

# Cyclic invariance Eq. (3.6): Tr(A B C) == Tr(B C A) == Tr(C A B) != Tr(C B A)
A = Matrix([[1, 2], [0, 3]])
B = Matrix([[0, I], [1, 1]])
C = Matrix([[2, 1], [-1, 0]])
verify("Tr(ABC) == Tr(BCA) == Tr(CAB)", trace(A*B*C) == trace(B*C*A) == trace(C*A*B))
verify("Tr(ABC) != Tr(CBA) in general", trace(A*B*C) != trace(C*B*A))

# Non-orthogonal mixture: 50% |0> and 50% |+>
rho_mix = Rational(1, 2) * (ket0 * bra0) + Rational(1, 2) * (ket_plus * ket_plus.H)
show_latex("\\\\hat{\\\\rho}_{50\\\\%|0\\\\rangle,50\\\\%|+\\\\rangle}", rho_mix)
verify("Mixed state Hermitian Eq. (3.11)", rho_mix.H == rho_mix)
verify("Mixed state Tr(rho) == 1", simplify(trace(rho_mix)) == 1)
evals = [simplify(ev) for ev in rho_mix.eigenvals().keys()]
print("Eigenvalues:", evals)
verify("All eigenvalues >= 0", all(float(ev.evalf()) >= -1e-12 for ev in evals))
`,
      },
    ],
  },
  {
    id: 'lec-3-1-4',
    numberLabel: 'Section 3.1.4',
    title: 'Basis Ambiguity of Mixed State Density Matrices',
    sectionId: '3.1',
    sectionTitle: '3.1 Density Operator',
    category: 'notes',
    pdfPageRef: 'p. 54',
    equationRefs: 'Section 3.1.4',
    summary:
      'Why a mixed-state density matrix alone does not uniquely identify the ensemble preparation procedure without extra preparation information.',
    problemStatement:
      'Understand why different classical ensembles of pure states can yield the exact same density matrix $\\hat{\\rho}$, making all measurement statistics indistinguishable.',
    lectureBlocks: [
      {
        id: 'lec314-prose',
        kind: 'prose',
        title: '3.1.4 Non-Uniqueness of Ensemble Decompositions',
        body: 'Given a mixed state density matrix, unless one knows that the system was prepared from a particular set of pure states $\\{|\\psi_i\\rangle\\}$ (with unknown index $i$), one cannot uniquely reconstruct a classical probability distribution of pure states. Without preparation details, $\\hat{\\rho}$ fixes the probability distribution of outcomes for all observables, but does not tell us which specific ensemble of pure states was prepared. Example 3.3 demonstrates this explicitly.',
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec314-sympy',
        label: 'SymPy Ensemble Ambiguity Check',
        engine: 'sympy',
        description:
          'Verify that three distinct preparation ensembles — {|0⟩, |1⟩}, {|+⟩, |−⟩}, and {|+i⟩, |−i⟩} — all produce the exact same maximally mixed density matrix I/2.',
        code: `ket_plus_i = (ket0 + I * ket1) / sqrt(2)
ket_minus_i = (ket0 - I * ket1) / sqrt(2)

rho_z = Rational(1, 2) * (ket0 * bra0 + ket1 * bra1)
rho_x = Rational(1, 2) * (ket_plus * ket_plus.H + ket_minus * ket_minus.H)
rho_y = Rational(1, 2) * (ket_plus_i * ket_plus_i.H + ket_minus_i * ket_minus_i.H)

show_latex("\\\\hat{\\\\rho}_z = \\\\hat{\\\\rho}_x = \\\\hat{\\\\rho}_y", rho_z)
verify("All three ensembles yield identical density matrix I/2",
       simplify(rho_z - I2/2) == zeros(2, 2) and simplify(rho_x - I2/2) == zeros(2, 2) and simplify(rho_y - I2/2) == zeros(2, 2))
`,
      },
    ],
  },
  {
    id: 'lec-3-2-a',
    numberLabel: 'Section 3.2 (Part 1)',
    title: 'Purity & Maximally Mixed States',
    sectionId: '3.2',
    sectionTitle: '3.2 Purity and Quantum Entropy',
    category: 'notes',
    pdfPageRef: 'pp. 54–55',
    equationRefs: 'Eq. (3.13)',
    summary:
      'Quantifying the degree of mixedness via purity ξ = Tr(ρ̂²) and characterizing maximally mixed states ρ̂ = I/d.',
    problemStatement:
      'Define the purity $\\xi \\equiv \\mathrm{Tr}(\\hat{\\rho}^2)$ and interpret maximally mixed states ($p_i = 1/d$) as states of maximum ignorance and information loss.',
    lectureBlocks: [
      {
        id: 'lec32a-purity-box',
        kind: 'theorem',
        label: 'Definition',
        title: 'Purity',
        body: 'The degree of mixedness (or purity) of a quantum state $\\hat{\\rho}$ is measured by the purity $\\xi$, defined as the trace of $\\hat{\\rho}^2$.',
        equations: [
          {
            number: 'Eq. (3.13)',
            latex: '\\xi \\equiv \\mathrm{Tr}(\\hat{\\rho}^2)',
          },
        ],
      },
      {
        id: 'lec32a-max-mixed',
        kind: 'prose',
        title: 'Maximally Mixed States and Ignorance',
        body: 'A completely mixed or maximally mixed state has uniform probabilities $p_i = 1/d$ across a $d$-dimensional orthonormal basis, so $\\hat{\\rho} = \\frac{1}{d}\\mathbb{I}$ and $\\xi = 1/d$. Whereas a pure state $\\hat{\\rho} = |\\psi_1\\rangle\\langle\\psi_1|$ represents zero ignorance ($\\xi = 1$), a 95%/5% mixture reflects slight uncertainty, and an equal-weight ensemble $\\mathbb{I}/d$ corresponds to maximum ignorance and information loss about which pure state was prepared.',
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec32a-sympy',
        label: 'SymPy Purity Bounds',
        engine: 'sympy',
        description:
          'Compare purity ξ = Tr(ρ̂²) across a pure state, a 95%/5% mixture, and the maximally mixed state I/d in dimensions d=2 and d=3.',
        code: `rho_pure = ket0 * bra0
rho_95_5 = Rational(95, 100) * (ket0 * bra0) + Rational(5, 100) * (ket1 * bra1)
rho_max2 = Rational(1, 2) * I2
rho_max3 = Rational(1, 3) * eye(3)

xi_pure = trace(rho_pure**2)
xi_95_5 = trace(rho_95_5**2)
xi_max2 = trace(rho_max2**2)
xi_max3 = trace(rho_max3**2)

show_latex("\\\\xi_{\\\\mathrm{95/5}}", xi_95_5)
verify("Pure state purity == 1", xi_pure == 1)
verify("95/5 mixture purity == 0.905 < 1", xi_95_5 == Rational(905, 1000))
verify("2D maximally mixed purity == 1/2", xi_max2 == Rational(1, 2))
verify("3D maximally mixed purity == 1/3", xi_max3 == Rational(1, 3))
`,
      },
    ],
  },
  {
    id: 'lec-3-2-b',
    numberLabel: 'Section 3.2 (Part 2)',
    title: 'von Neumann Entropy & Its Properties',
    sectionId: '3.2',
    sectionTitle: '3.2 Purity and Quantum Entropy',
    category: 'notes',
    pdfPageRef: 'pp. 55–56',
    equationRefs: 'Eq. (3.14)',
    summary:
      'von Neumann entropy S(ρ̂) = −Tr(ρ̂ log₂ ρ̂), eigenbasis evaluation, Taylor series of log₂(ρ̂), Shannon vs. von Neumann entropy, and additivity/sub-additivity properties.',
    problemStatement:
      'Introduce the von Neumann entropy $S(\\hat{\\rho}) := -\\mathrm{Tr}(\\hat{\\rho}\\log_2\\hat{\\rho})$, understand why diagonalization avoids operator Taylor series, and list its key algebraic properties.',
    lectureBlocks: [
      {
        id: 'lec32b-vn-box',
        kind: 'theorem',
        label: 'Definition',
        title: 'von Neumann Entropy',
        body: 'The von Neumann entropy generalizes statistical-mechanical entropy to quantum density operators and quantifies the information content (uncertainty) of a quantum state, with convention $0\\log_2(0) := 0$ so absent states do not contribute.',
        equations: [
          {
            number: 'Eq. (3.14)',
            latex: 'S(\\hat{\\rho}) := -\\mathrm{Tr}(\\hat{\\rho}\\log_2\\hat{\\rho}) = -\\sum_i \\lambda_i\\log_2\\lambda_i, \\qquad 0\\log_2(0) := 0',
          },
        ],
      },
      {
        id: 'lec32b-shannon-quote',
        kind: 'quote',
        title: 'Footnote 2 — Claude Shannon on Naming Entropy',
        body: 'My greatest concern was what to call it. I thought of calling it ‘information’, but the word was overly used, so I decided to call it ‘uncertainty’. When I discussed it with John von Neumann, he had a better idea. Von Neumann told me, ‘You should call it entropy, for two reasons. In the first place your uncertainty function has been used in statistical mechanics under that name, so it already has a name. In the second place, and more important, no one really knows what entropy really is, so in a debate you will always have the advantage.’',
        attribution: '— Claude Shannon (recounting John von Neumann’s advice)',
      },
      {
        id: 'lec32b-taylor-note',
        kind: 'note',
        title: 'Evaluating the Logarithm of a Density Matrix (Footnote 3)',
        body: 'Formally one can expand $\\log_2(x) = \\sum_{n=1}^\\infty (-1)^{n+1}\\frac{(x-1)^n}{n\\ln 2}$ about $x=1$ and substitute $x \\to \\hat{\\rho}$, giving $\\log_2(\\hat{\\rho}) = \\frac{1}{\\ln 2}\\sum_{n=1}^\\infty (-1)^{n+1}\\frac{(\\hat{\\rho}-\\hat{I})^n}{n}$, which is cumbersome. In practice, one diagonalizes $\\hat{\\rho}$ into its eigenbasis and simply takes $\\lambda_i\\log_2\\lambda_i$ of each eigenvalue as in Eq. (3.14). (Different texts use base $e$ or base $2$; they differ only by an overall multiplicative constant $\\ln 2$.)',
      },
      {
        id: 'lec32b-props',
        kind: 'callout',
        label: 'Summary',
        title: 'Properties of von Neumann entropy',
        bullets: [
          '$S(\\hat{\\rho}) = 0$ iff $\\hat{\\rho}$ represents a pure state.',
          '$S(\\hat{\\rho}) = \\log_2(d)$ is maximal if $\\hat{\\rho}$ represents a maximally mixed state, where $d$ is the dimension of the Hilbert space.',
          '$S(\\hat{\\rho})$ is invariant under change of basis of $\\hat{\\rho}$, i.e., $S(\\hat{\\rho}) = S(\\hat{U}^\\dagger\\hat{\\rho}\\hat{U})$.',
          '$S(\\hat{\\rho})$ is additive for independent systems, i.e., $S(\\hat{\\rho}_A \\otimes \\hat{\\rho}_B) = S(\\hat{\\rho}_A) + S(\\hat{\\rho}_B)$ (written shorthand as $S(\\hat{\\rho}_A + \\hat{\\rho}_B)$ in the lecture notes).',
          '$S(\\hat{\\rho})$ is sub-additive in general, i.e., $S(\\hat{\\rho}_{AB}) \\le S(\\hat{\\rho}_A) + S(\\hat{\\rho}_B)$, where $\\hat{\\rho}_A$ and $\\hat{\\rho}_B$ are reduced density matrices of the composite system $AB$.',
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec32b-sympy',
        label: 'SymPy Entropy Properties',
        engine: 'sympy',
        description:
          'Verify unitary invariance, additivity S(ρ_A ⊗ ρ_B) = S(ρ_A) + S(ρ_B), and sub-additivity S(ρ_AB) ≤ S(ρ_A) + S(ρ_B) using eigenvalues.',
        code: `from sympy import log, kronecker_product as kron

def vn_entropy(rho):
    evals = []
    for ev, mult in rho.eigenvals().items():
        evals.extend([simplify(ev)] * mult)
    total = sp.S(0)
    for lam in evals:
        if simplify(lam) != 0:
            total -= lam * log(lam, 2)
    return simplify(total)

rhoA = Rational(3, 4)*(ket0*bra0) + Rational(1, 4)*(ket1*bra1)
rhoB = Rational(1, 2)*I2
# Unitary rotation Hadamard
H_gate = Matrix([[1, 1], [1, -1]]) / sqrt(2)

verify("Unitary invariance S(U† ρA U) == S(ρA)",
       simplify(vn_entropy(H_gate.H * rhoA * H_gate) - vn_entropy(rhoA)) == 0)
verify("Additivity for product state S(ρA ⊗ ρB) == S(ρA) + S(ρB)",
       simplify(vn_entropy(kron(rhoA, rhoB)) - (vn_entropy(rhoA) + vn_entropy(rhoB))) == 0)

# Entangled Bell state violates additivity maximally (equality fails, sub-additivity holds!)
phi_p = (kron(ket0, ket0) + kron(ket1, ket1)) / sqrt(2)
rho_bell = phi_p * phi_p.H
S_bell = vn_entropy(rho_bell)
S_redA = vn_entropy(Rational(1, 2)*I2)
S_redB = vn_entropy(Rational(1, 2)*I2)
show_latex("S(\\\\hat{\\\\rho}_{\\\\mathrm{Bell}})", S_bell)
verify("Sub-additivity for Bell state: 0 <= 1 + 1", float(S_bell) <= float(S_redA + S_redB))
`,
      },
    ],
  },
  {
    id: 'lec-3-3-a',
    numberLabel: 'Section 3.3',
    title: 'Reduced Density Matrices & Partial Trace',
    sectionId: '3.3',
    sectionTitle: '3.3 Reduced Density Matrices and Partial Trace',
    category: 'notes',
    pdfPageRef: 'pp. 56–57',
    equationRefs: 'Eq. (3.15)–(3.20)',
    summary:
      'Constructing reduced density matrices ρ̂_A = Tr_B(ρ̂) to capture all local measurement statistics on a subsystem of an entangled composite state.',
    problemStatement:
      'When an experimenter only has access to subsystem $\\mathcal{A}$ of a composite system $\\mathcal{AB}$, derive the reduced density operator $\\hat{\\rho}_A \\equiv \\mathrm{Tr}_B(\\hat{\\rho})$ and generalize it to $N$ subsystems.',
    lectureBlocks: [
      {
        id: 'lec33a-setup',
        kind: 'prose',
        title: 'Local Observables on Bipartite Composite Systems',
        body: 'Just as a product state $|\\Psi\\rangle = |\\psi\\rangle_A |\\phi\\rangle_B$ is unentangled, a tensor-product density operator $\\hat{\\rho} = \\hat{\\rho}_A \\otimes \\hat{\\rho}_B$ has no quantum correlations. Now suppose an observer has no access to subsystem $\\mathcal{B}$ and can only measure local observables $\\hat{O} \\equiv \\hat{O}_A \\otimes \\hat{I}_B$ on $\\mathcal{A}$ in a general composite state such as Eq. (3.15). Evaluating $\\langle O\\rangle = \\mathrm{Tr}(\\hat{\\rho}\\hat{O})$ in orthonormal bases $\\{|\\psi_k\\rangle\\}$ of $\\mathcal{A}$ and $\\{|\\phi_l\\rangle\\}$ of $\\mathcal{B}$ naturally factors out the trace over $\\mathcal{B}$.',
        equations: [
          {
            number: 'Eq. (3.15)',
            latex: '|\\Psi\\rangle = \\frac{1}{\\sqrt{2}}\\left(|a_1\\rangle|b_1\\rangle + |a_2\\rangle|b_2\\rangle\\right)',
          },
          {
            number: 'Eq. (3.16)',
            latex: '\\hat{\\rho} = |\\Psi\\rangle\\langle\\Psi| = \\frac{1}{2}\\sum_{i,j=1}^2 |a_i\\rangle\\langle a_j| \\otimes |b_i\\rangle\\langle b_j|',
          },
          {
            number: 'Eq. (3.17)',
            latex: '\\langle O\\rangle = \\mathrm{Tr}(\\hat{\\rho}\\hat{O}) = \\sum_{k,l}\\langle\\phi_l|\\langle\\psi_k|\\hat{\\rho}(\\hat{O}_A\\otimes\\hat{I}_B)|\\psi_k\\rangle|\\phi_l\\rangle = \\sum_k \\langle\\psi_k|\\underbrace{\\left(\\sum_l\\langle\\phi_l|\\hat{\\rho}|\\phi_l\\rangle\\right)}_{\\mathrm{Tr}_B(\\hat{\\rho})\\equiv\\hat{\\rho}_A}\\hat{O}_A|\\psi_k\\rangle = \\mathrm{Tr}_A(\\hat{\\rho}_A\\hat{O}_A)',
          },
        ],
      },
      {
        id: 'lec33a-box',
        kind: 'theorem',
        label: 'Definition',
        title: 'Reduced density matrix',
        body: 'The mathematical object that encapsulates all possible measurement information accessible to an observer on $\\mathcal{A}$ is the reduced density matrix $\\hat{\\rho}_A$, obtained by taking a partial trace over all basis states of $\\mathcal{B}$ (averaging over the unobserved degrees of freedom of $\\mathcal{B}$).',
        equations: [
          {
            number: 'Eq. (3.18)',
            latex: '\\hat{\\rho}_A \\equiv \\mathrm{Tr}_B(\\hat{\\rho})',
          },
        ],
      },
      {
        id: 'lec33a-n-body',
        kind: 'prose',
        title: 'Generalization to N Subsystems',
        body: 'For any pure state $|\\psi\\rangle$ (with density operator $\\hat{\\rho} \\equiv |\\psi\\rangle\\langle\\psi|$) describing entanglement among $N$ subsystems, a local observable $\\hat{O}$ acting only on subsystem $i$ has identical measurement statistics under the full state $\\hat{\\rho}$ and the single-subsystem reduced density matrix $\\hat{\\rho}_i$.',
        equations: [
          {
            number: 'Eq. (3.19)',
            latex: '\\hat{O} = \\hat{I}_1 \\otimes \\hat{I}_2 \\otimes \\cdots \\otimes \\hat{I}_{i-1} \\otimes \\hat{O}_i \\otimes \\hat{I}_{i+1} \\otimes \\cdots \\otimes \\hat{I}_N',
          },
          {
            number: 'Eq. (3.20)',
            latex: '\\langle\\hat{O}\\rangle = \\mathrm{Tr}(\\hat{\\rho}\\hat{O}) = \\mathrm{Tr}_i(\\hat{\\rho}_i\\hat{O}_i), \\qquad \\hat{\\rho}_i = \\mathrm{Tr}_{1,\\dots,i-1,i+1,\\dots,N}(\\hat{\\rho})',
          },
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec33a-sympy',
        label: 'SymPy Partial Trace Verification',
        engine: 'sympy',
        description:
          'Verify Eq. (3.17) and Eq. (3.20): compute Tr(ρ (O_A ⊗ I_B)) vs. Tr_A(ρ_A O_A) for an entangled two-qubit state.',
        code: `from sympy import kronecker_product as kron

def partial_trace_B(rho_AB):
    # Compute 2x2 reduced density matrix Tr_B(rho_AB)
    res = zeros(2, 2)
    for k in range(2):
        ek = eye(2)[:, k]
        op = kron(I2, ek.H)
        res += op * rho_AB * op.H
    return simplify(res)

# Entangled state cos(pi/6)|00> + sin(pi/6)|11>
psi = (sqrt(3)/2)*kron(ket0, ket0) + Rational(1, 2)*kron(ket1, ket1)
rho_AB = psi * psi.H
rho_A = partial_trace_B(rho_AB)
show_latex("\\\\hat{\\\\rho}_A", rho_A)

# Test local observable O_A = sx + 2*sz
O_A = sx + 2*sz
exp_full = simplify(trace(rho_AB * kron(O_A, I2)))
exp_red = simplify(trace(rho_A * O_A))
verify("Eq. (3.17): Tr(rho_AB (O_A ⊗ I_B)) == Tr_A(rho_A O_A)", exp_full == exp_red)
`,
      },
    ],
  },
  {
    id: 'lec-3-3-b',
    numberLabel: 'Section 3.3 (cont.)',
    title: 'Local Measurability of Interference & Distinguishability',
    sectionId: '3.3',
    sectionTitle: '3.3 Reduced Density Matrices and Partial Trace',
    category: 'notes',
    pdfPageRef: 'p. 58',
    equationRefs: 'Eq. (3.22)',
    summary:
      'Generalizing Eq. (3.21) to N dimensions and linking off-diagonal coherence in ρ̂_A directly to environmental state overlaps ⟨b_j|b_i⟩.',
    problemStatement:
      'Relate the off-diagonal interference terms of $\\hat{\\rho}_A$ in an $N$-dimensional entangled state to the distinguishability (overlap) of the subsystem-$\\mathcal{B}$ states $|b_i\\rangle, |b_j\\rangle$.',
    lectureBlocks: [
      {
        id: 'lec33b-gen',
        kind: 'prose',
        title: 'N-Dimensional Generalization',
        body: 'Generalizing Example 3.6 to a composite system of dimensionality $N$ in the pure state $|\\Psi\\rangle = \\frac{1}{\\sqrt{N}}\\sum_{i=1}^N |a_i\\rangle|b_i\\rangle$, tracing out $\\mathcal{B}$ gives Eq. (3.22). This foundational result underpins the theory of quantum decoherence in Chapter 4.',
        equations: [
          {
            number: 'Eq. (3.22)',
            latex: '\\hat{\\rho}_A = \\frac{1}{N}\\sum_{i,j=1}^N |a_i\\rangle\\langle a_j|\\langle b_j|b_i\\rangle',
          },
        ],
      },
      {
        id: 'lec33b-callout',
        kind: 'callout',
        label: 'Key Result',
        title: 'Local Measureability of Interference and Distinguishability',
        body: 'The degree of interference of $\\hat{\\rho}_A$, represented by off-diagonal elements $|a_i\\rangle\\langle a_j|$ ($i \\neq j$), is quantified by the amount of overlap (or distinguishability) between corresponding states $|b_i\\rangle, |b_j\\rangle$, given by $\\langle b_j|b_i\\rangle$ (or $\\langle b_i|b_j\\rangle$). In the case of zero overlap ($\\langle b_i|b_j\\rangle = \\delta_{ij}$), the reduced density matrix is completely diagonal in the $\\{|a_i\\rangle\\}$ basis, and no local observable on $\\mathcal{A}$ can detect interference between $|a_i\\rangle$ and $|a_j\\rangle$.',
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec33b-sympy',
        label: 'SymPy Visibility vs. Overlap',
        engine: 'sympy',
        description:
          'Verify Eq. (3.22) for |b1⟩ = |0⟩ and |b2⟩ = cos(θ)|0⟩ + sin(θ)|1⟩: watch off-diagonal coherence in ρ̂_A vanish continuously as θ → π/2.',
        code: `from sympy import kronecker_product as kron

theta = symbols('theta', real=True)
b1 = ket0
b2 = cos(theta)*ket0 + sin(theta)*ket1

psi = (kron(ket0, b1) + kron(ket1, b2)) / sqrt(2)
rho_AB = psi * psi.H

rho_A = zeros(2, 2)
for k in range(2):
    ek = eye(2)[:, k]
    rho_A += kron(I2, ek.H) * rho_AB * kron(I2, ek)
rho_A = simplify(rho_A)

show_latex("\\\\hat{\\\\rho}_A(\\\\theta)", rho_A)
verify("Off-diagonal term equals <b2|b1>/2 = cos(theta)/2", simplify(rho_A[0, 1] - cos(theta)/2) == 0)
verify("At orthogonal states (theta=pi/2), rho_A becomes I/2",
       rho_A.subs(theta, pi/2) == Rational(1, 2)*I2)
`,
      },
    ],
  },
  {
    id: 'lec-3-4',
    numberLabel: 'Section 3.4',
    title: 'Reduced Density Matrices & Schmidt Decomposition',
    sectionId: '3.4',
    sectionTitle: '3.4 Reduced Density Matrices and Schmidt Decomposition',
    category: 'notes',
    pdfPageRef: 'pp. 58–59',
    equationRefs: 'Eq. (3.23)–(3.26)',
    summary:
      'Connecting the Schmidt decomposition of a bipartite pure state directly to the eigen-decompositions of its reduced density matrices ρ̂_A and ρ̂_B.',
    problemStatement:
      'Show that for any pure bipartite state $|\\psi\\rangle$, the reduced density operators $\\hat{\\rho}_A$ and $\\hat{\\rho}_B$ share identical non-zero eigenvalues $\\alpha_i^2$, providing a constructive algorithm for the Schmidt decomposition.',
    lectureBlocks: [
      {
        id: 'lec34-schmidt',
        kind: 'prose',
        title: 'Schmidt Basis as Eigenbasis of Reduced Density Matrices',
        body: 'In Chapter 2.2 we introduced the Schmidt decomposition theorem. Writing a pure state $|\\psi\\rangle$ of composite system $\\mathcal{AB}$ in Schmidt form Eq. (3.23) (with $d = \\min(d_A, d_B)$ and real positive Schmidt coefficients $\\alpha_i > 0$), forming $\\hat{\\rho} = |\\psi\\rangle\\langle\\psi|$ and taking partial traces yields diagonal spectral decompositions for both $\\hat{\\rho}_A$ and $\\hat{\\rho}_B$ with identical eigenvalues $\\alpha_i^2$ and eigenvectors $|\\chi_i\\rangle_A$, $|\\chi_i\\rangle_B$. Hence, any property determined solely by the eigenvalues of the reduced density operator (such as purity or von Neumann entropy) is identical for subsystems $\\mathcal{A}$ and $\\mathcal{B}$ when the joint state is pure.',
        equations: [
          {
            number: 'Eq. (3.23)',
            latex: '|\\psi\\rangle = \\sum_{i=1}^d \\alpha_i |\\chi_i\\rangle_A |\\chi_i\\rangle_B, \\qquad d = \\min(d_A, d_B),\\; \\alpha_i > 0,\\; \\alpha_i \\in \\mathbb{R}',
          },
          {
            number: 'Eq. (3.24)',
            latex: '\\hat{\\rho} = |\\psi\\rangle\\langle\\psi| = \\sum_{i=1}^d\\sum_{j=1}^d \\alpha_i\\alpha_j \\left(|\\chi_i\\rangle_A\\langle\\chi_j|\\right) \\otimes \\left(|\\chi_i\\rangle_B\\langle\\chi_j|\\right)',
          },
          {
            number: 'Eq. (3.25)',
            latex: '\\hat{\\rho}_A = \\sum_{i=1}^d \\alpha_i^2 |\\chi_i\\rangle_A\\langle\\chi_i|',
          },
          {
            number: 'Eq. (3.26)',
            latex: '\\hat{\\rho}_B = \\sum_{i=1}^d \\alpha_i^2 |\\chi_i\\rangle_B\\langle\\chi_i|',
          },
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec34-numpy',
        label: 'NumPy SVD vs. Eigen-Decomposition',
        engine: 'numpy',
        description:
          'Verify for a random bipartite pure state in C^3 ⊗ C^4 that eigenvalues of ρ_A and ρ_B match the squared singular values α_i² of the coefficient matrix.',
        code: `rng = np.random.default_rng(34)
dA, dB = 3, 4
C = rng.normal(size=(dA, dB)) + 1j * rng.normal(size=(dA, dB))
C /= np.linalg.norm(C)

rho_A = C @ dag(C)
rho_B = dag(C) @ C

eig_A = np.sort(np.real(np.linalg.eigvalsh(rho_A)))[::-1]
eig_B = np.sort(np.real(np.linalg.eigvalsh(rho_B)))[::-1]
_, svals, _ = np.linalg.svd(C, full_matrices=False)
alpha2 = np.sort(svals**2)[::-1]

print("Squared Schmidt coeffs:", np.round(alpha2, 6))
print("Eigenvalues of rho_A:  ", np.round(eig_A, 6))
print("Eigenvalues of rho_B:  ", np.round(eig_B, 6))

verify("Non-zero eigenvalues of rho_A match alpha_i^2", np.allclose(eig_A[:3], alpha2))
verify("Non-zero eigenvalues of rho_B match alpha_i^2", np.allclose(eig_B[:3], alpha2))
verify("Remaining eigenvalue of larger space B is 0", np.isclose(eig_B[3], 0.0))
`,
      },
    ],
  },
  {
    id: 'lec-3-4-1',
    numberLabel: 'Section 3.4.1–3.4.2',
    title: 'Decoherence & Conceptual Notes on Mixed States',
    sectionId: '3.4',
    sectionTitle: '3.4 Reduced Density Matrices and Schmidt Decomposition',
    category: 'notes',
    pdfPageRef: 'pp. 59–61',
    equationRefs: 'Eq. (3.27)–(3.31)',
    summary:
      'How system-environment entanglement produces decoherence in open systems, the distinction between proper and improper mixtures, and physical N-system ensembles vs. single-system mixed states.',
    problemStatement:
      'Examine the physical origin of decoherence via partial tracing over an inaccessible environment, distinguish “proper” vs. “improper” mixtures, and clarify why physical $N$-system ensembles are pure tensor-product states.',
    lectureBlocks: [
      {
        id: 'lec341-decoherence',
        kind: 'prose',
        title: '3.4.1 Reduced Density Matrices and Decoherence',
        body: 'Decoherence of an open quantum system arises from interactions with its environment (e.g., scattered photons or background nuclear spins), which generate system–environment entanglement. Because environmental degrees of freedom are vast or inaccessible, an experimenter probing only the system computes measurement statistics from the reduced density matrix obtained by tracing out the environment. Even if the system began in a pure coherent state, entanglement with the environment turns its reduced state into a mixed state with suppressed coherence terms — a mechanism examined further in Chapter 4.',
      },
      {
        id: 'lec342-proper-improper',
        kind: 'prose',
        title: '3.4.2 Proper vs. Improper Mixtures (Classical vs. Quantum Origin)',
        body: 'Mixed density matrices arise in two fundamentally distinct ways: (1) A “proper” mixture reflects subjective classical ignorance from a state preparation procedure that produces unknown pure states (retraceable in principle). (2) An “improper” mixture arises when a system $S$ is entangled with an environment $E$ so $\\hat{\\rho}_S = \\mathrm{Tr}_E(\\hat{\\rho}_{SE})$ is mixed; here the mixture is quantum-mechanical in origin and the system itself does not occupy an unknown pure state. As in Example 3.6 with $\\langle b_i|b_j\\rangle = \\delta_{ij}$, both give $\\hat{\\rho}_A = \\frac{1}{2}(|0\\rangle\\langle 0| + |1\\rangle\\langle 1|)$, proving that density matrices predict measurement probabilities without specifying physical preparation.',
      },
      {
        id: 'lec342-ensembles',
        kind: 'prose',
        title: 'Physical Ensembles vs. Single-System Mixed States',
        body: 'A physical ensemble of $N$ identical systems, with $N_i$ prepared in $|\\psi_i\\rangle$ ($p_i \\equiv N_i/N$), is often erroneously assigned Eq. (3.27). Properly, the $N$-body ensemble lives in the composite Hilbert space $\\mathcal{H} = \\bigotimes_{k=1}^N \\mathcal{H}_k$ as the pure tensor product state Eq. (3.28). Only for single-system ensemble-averaged observables $\\hat{O} = \\sum_i \\hat{O}_i$ does the average Eq. (3.30) equal the single-system trace rule Eq. (3.31); multi-system correlations require the full $N$-system pure state.',
        equations: [
          {
            number: 'Eq. (3.27)',
            latex: '\\hat{\\rho} = \\sum_i p_i |\\psi_i\\rangle\\langle\\psi_i|',
          },
          {
            number: 'Eq. (3.28)',
            latex: '|\\Psi\\rangle = \\left(\\prod_{j=1}^{N_1}|\\psi_1\\rangle\\right)\\left(\\prod_{j=1}^{N_2}|\\psi_2\\rangle\\right)\\cdots\\left(\\prod_{j=1}^{N_M}|\\psi_M\\rangle\\right)',
          },
          {
            number: 'Eq. (3.29)',
            latex: '\\mathcal{H} = \\bigotimes_{k=1}^N \\mathcal{H}_k',
          },
          {
            number: 'Eq. (3.30)',
            latex: '\\langle\\hat{O}\\rangle = \\frac{1}{N}\\sum_{i=1}^M N_i\\langle\\psi_i|\\hat{O}|\\psi_i\\rangle = \\sum_{i=1}^M p_i\\langle\\psi_i|\\hat{O}|\\psi_i\\rangle',
          },
          {
            number: 'Eq. (3.31)',
            latex: '\\langle\\hat{O}\\rangle = \\mathrm{Tr}(\\hat{\\rho}\\hat{O}) = \\sum_{i=1}^M p_i\\langle\\psi_i|\\hat{O}|\\psi_i\\rangle',
          },
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec342-sympy',
        label: 'SymPy Ensemble Average vs. Multi-Qubit Correlator',
        engine: 'sympy',
        description:
          'Compare a 2-qubit physical ensemble |Ψ⟩ = |0⟩⊗|1⟩ (p0=p1=1/2) against the single-qubit mixed state ρ = (|0⟩⟨0|+|1⟩⟨1|)/2: single-qubit averages agree, while 2-qubit correlator ⟨σz⊗σz⟩ requires the full state.',
        code: `from sympy import kronecker_product as kron

# N=2 physical ensemble: qubit 1 in |0>, qubit 2 in |1>
psi_ens = kron(ket0, ket1)
rho_ens = psi_ens * psi_ens.H

# Single-system average observable O_avg = (sz ⊗ I + I ⊗ sz)/2
O_avg = Rational(1, 2) * (kron(sz, I2) + kron(I2, sz))
avg_proper = simplify((psi_ens.H * O_avg * psi_ens)[0, 0])

# Single-qubit mixed description
rho_single = Rational(1, 2)*(ket0*bra0) + Rational(1, 2)*(ket1*bra1)
avg_mixed = simplify(trace(rho_single * sz))

verify("Eqs. (3.30)–(3.31): Single-system ensemble average matches mixed trace", avg_proper == avg_mixed == 0)

# Two-qubit correlation distinguishes |01> from an incoherent tensor product (I/2 ⊗ I/2)
corr_ens = (psi_ens.H * kron(sz, sz) * psi_ens)[0, 0]
corr_prod_mix = trace(kron(rho_single, rho_single) * kron(sz, sz))
show_latex("\\\\langle \\\\sigma_z^{(1)}\\\\sigma_z^{(2)} \\\\rangle_{\\\\mathrm{ensemble}}", corr_ens)
verify("Full N-system pure state captures multi-system correlation -1 != 0", corr_ens == -1 and corr_prod_mix == 0)
`,
      },
    ],
  },
  {
    id: 'lec-3-5',
    numberLabel: 'Section 3.5–3.5.1',
    title: 'Postulates of Quantum Mechanics (Revisited) & Bloch Sphere',
    sectionId: '3.5',
    sectionTitle: '3.5 Postulates of Quantum Mechanics (Revisited)',
    category: 'notes',
    pdfPageRef: 'pp. 61–62',
    equationRefs: 'Eq. (3.32)–(3.39)',
    summary:
      'Reformulating all four quantum postulates in Hilbert–Schmidt operator space and parameterizing general qubit density matrices via the Bloch vector v⃗.',
    problemStatement:
      'Restate the four postulates of quantum mechanics for density operators (following Lidar’s open-quantum-systems notes) and visualize single-qubit mixed states inside the Bloch ball $\\hat{\\rho} = \\frac{1}{2}(\\mathbb{I} + \\vec{v}\\cdot\\vec{\\sigma})$.',
    lectureBlocks: [
      {
        id: 'lec35-p1',
        kind: 'postulate',
        label: 'Postulate 1',
        title: 'Description of the state of a system',
        body: 'The state space is the Hilbert–Schmidt space of linear operators $\\hat{\\rho}$ satisfying $\\mathrm{Tr}(\\hat{\\rho}) = 1$ and $\\hat{\\rho} \\ge 0$ (non-negative eigenvalues). The Hilbert–Schmidt inner product $\\langle\\hat{A},\\hat{B}\\rangle := \\mathrm{Tr}(\\hat{A}^\\dagger\\hat{B})$ induces the norm $||\\hat{\\rho}|| = \\sqrt{\\xi} \\le 1$, where $\\xi \\equiv \\mathrm{Tr}(\\hat{\\rho}^2)$ is the purity ($\\xi = 1$ pure, $\\xi < 1$ mixed).',
        equations: [
          {
            number: 'Eq. (3.32)',
            latex: '\\langle\\hat{A},\\hat{B}\\rangle := \\mathrm{Tr}(\\hat{A}^\\dagger\\hat{B})',
          },
          {
            number: 'Eq. (3.33)',
            latex: '||\\hat{\\rho}|| = \\sqrt{\\langle\\hat{\\rho},\\hat{\\rho}\\rangle} = \\sqrt{\\mathrm{Tr}(\\hat{\\rho}^\\dagger\\hat{\\rho})} = \\sqrt{\\mathrm{Tr}(\\hat{\\rho}^2)} = \\sqrt{\\xi}',
          },
        ],
      },
      {
        id: 'lec35-p2',
        kind: 'postulate',
        label: 'Postulate 2',
        title: 'Combining quantum systems',
        body: 'State spaces of composite quantum systems are composed via the tensor product $\\otimes$.',
      },
      {
        id: 'lec35-p3',
        kind: 'postulate',
        label: 'Postulate 3',
        title: 'Time evolution (dynamics)',
        body: 'Density operators evolve under a Hamiltonian $\\hat{H}$ via the Liouville–von Neumann equation or unitarily via $\\hat{U}(t)$ (with $\\hat{U}(t) = e^{-i\\hat{H}t/\\hbar}$ when $\\hat{H}$ is time-independent; see Section 1.3 for time-dependent cases).',
        equations: [
          {
            number: 'Eq. (3.34)',
            latex: '\\frac{\\partial\\hat{\\rho}}{\\partial t} = -\\frac{i}{\\hbar}[\\hat{H},\\hat{\\rho}]',
          },
          {
            number: 'Eq. (3.35)',
            latex: '\\hat{\\rho}(t) = \\hat{U}(t)\\hat{\\rho}(0)\\hat{U}^\\dagger(t)',
          },
        ],
      },
      {
        id: 'lec35-p4',
        kind: 'postulate',
        label: 'Postulate 4',
        title: 'Generalized measurement',
        body: 'A general measurement operation defined by Kraus measurement elements $\\{\\hat{M}_k\\}$ yields the $k$-th outcome with probability $p_k$ ($\\sum_k p_k = 1$) and updates the density operator conditionally.',
        equations: [
          {
            number: 'Eq. (3.36)',
            latex: 'p_k = \\mathrm{Tr}(\\hat{\\rho}\\hat{M}_k^\\dagger\\hat{M}_k), \\qquad \\sum_k p_k = 1',
          },
          {
            number: 'Eq. (3.37)',
            latex: '\\hat{\\rho} \\to \\frac{\\hat{M}_k\\hat{\\rho}\\hat{M}_k^\\dagger}{p_k}',
          },
        ],
      },
      {
        id: 'lec35-bloch',
        kind: 'prose',
        title: '3.5.1 Visualizing the density matrix of a qubit on the Bloch sphere',
        body: 'Any $2\\times 2$ Hermitian unit-trace density matrix in $\\mathrm{span}\\{|0\\rangle, |1\\rangle\\}$ takes the form Eq. (3.38) with $a \\in \\mathbb{R}, b \\in \\mathbb{C}$. Expanding in the Pauli basis $\\{\\mathbb{I}, \\sigma_x, \\sigma_y, \\sigma_z\\}$ gives Eq. (3.39), with $a = (1+v_z)/2$, $b = (v_x - iv_y)/2$, and Bloch vector $\\vec{v} = (v_x, v_y, v_z)$. (Ref: Lidar, “Lecture notes on open quantum systems”, Section III.C, arXiv:1902.00967.)',
        equations: [
          {
            number: 'Eq. (3.38)',
            latex: '\\hat{\\rho} = \\begin{pmatrix} a & b \\\\ b^* & 1-a \\end{pmatrix}, \\qquad a \\in \\mathbb{R},\\; b \\in \\mathbb{C}',
          },
          {
            number: 'Eq. (3.39)',
            latex: '\\hat{\\rho} = \\frac{1}{2}\\left(\\mathbb{I} + \\sum_{i=x,y,z} v_i\\sigma_i\\right) = \\frac{1}{2}(\\mathbb{I} + \\vec{v}\\cdot\\vec{\\sigma}) = \\frac{1}{2}\\begin{pmatrix} 1+v_z & v_x-iv_y \\\\ v_x+iv_y & 1-v_z \\end{pmatrix}',
          },
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec35-sympy',
        label: 'SymPy Bloch Representation & Kraus Check',
        engine: 'sympy',
        description:
          'Verify Eq. (3.39), extract Bloch components via v_i = Tr(ρ̂ σ_i), and test Postulate 4 generalized measurement on a mixed state.',
        code: `vx, vy, vz = symbols('v_x v_y v_z', real=True)
rho_bloch = Rational(1, 2) * (I2 + vx*sx + vy*sy + vz*sz)
show_latex("\\\\hat{\\\\rho}(\\\\vec{v})", rho_bloch)

verify("v_x == Tr(rho * sx)", simplify(trace(rho_bloch * sx) - vx) == 0)
verify("v_y == Tr(rho * sy)", simplify(trace(rho_bloch * sy) - vy) == 0)
verify("v_z == Tr(rho * sz)", simplify(trace(rho_bloch * sz) - vz) == 0)

# Postulate 4: projective measurement M0 = |0><0|, M1 = |1><1|
M0 = ket0 * bra0
M1 = ket1 * bra1
p0 = simplify(trace(rho_bloch * M0.H * M0))
p1 = simplify(trace(rho_bloch * M1.H * M1))
verify("Probabilities sum to 1: p0 + p1 == 1", simplify(p0 + p1) == 1)
`,
      },
    ],
  },
  {
    id: 'lec-3-5-2',
    numberLabel: 'Section 3.5.2',
    title: 'Derivation of Time Evolution: Liouville–von Neumann Equation',
    sectionId: '3.5',
    sectionTitle: '3.5 Postulates of Quantum Mechanics (Revisited)',
    category: 'notes',
    pdfPageRef: 'p. 63',
    equationRefs: 'Eq. (3.41)–(3.46)',
    summary:
      'Deriving unitary density-matrix evolution ρ̂(t) = Û(t)ρ̂(0)Û†(t) and the Liouville–von Neumann equation in both the Schrödinger and interaction pictures.',
    problemStatement:
      'Derive Eq. (3.35) and Eq. (3.34) directly from the Schrödinger evolution of pure states $|\\psi_i(t)\\rangle$, and state the Liouville–von Neumann equation in both Schrödinger and interaction pictures.',
    lectureBlocks: [
      {
        id: 'lec352-deriv',
        kind: 'prose',
        title: '3.5.2 Derivation in the Schrödinger Picture',
        body: 'Because each member $|\\psi_i(t)\\rangle = \\hat{U}(t)|\\psi_i(0)\\rangle$ of the ensemble evolves unitarily under the Schrödinger equation $i\\hbar\\partial_t|\\psi_i(t)\\rangle = \\hat{H}(t)|\\psi_i(t)\\rangle$, differentiating $\\hat{\\rho}(t) = \\sum_i p_i|\\psi_i(t)\\rangle\\langle\\psi_i(t)|$ by the product rule and using $\\hat{H}^\\dagger(t) = \\hat{H}(t)$ directly yields the Liouville–von Neumann equation Eq. (3.42). Note the commonly confused commutator ordering $[\\hat{H},\\hat{\\rho}]$ on the RHS, opposite to the Heisenberg equation of motion Eq. (1.77).',
        equations: [
          {
            number: 'Eq. (3.41)',
            latex: '\\hat{\\rho}(t) = \\sum_i p_i \\left(\\hat{U}(t)|\\psi_i(0)\\rangle\\right)\\left(\\langle\\psi_i(0)|\\hat{U}^\\dagger(t)\\right) = \\hat{U}(t)\\left(\\sum_i p_i|\\psi_i(0)\\rangle\\langle\\psi_i(0)|\\right)\\hat{U}^\\dagger(t) = \\hat{U}(t)\\hat{\\rho}(0)\\hat{U}^\\dagger(t)',
          },
          {
            number: 'Eq. (3.42)',
            latex: '\\frac{\\partial\\hat{\\rho}(t)}{\\partial t} = \\sum_i p_i\\left(-\\frac{i}{\\hbar}\\hat{H}(t)|\\psi_i(t)\\rangle\\langle\\psi_i(t)| + \\frac{i}{\\hbar}|\\psi_i(t)\\rangle\\langle\\psi_i(t)|\\hat{H}^\\dagger(t)\\right) = -\\frac{i}{\\hbar}[\\hat{H}(t),\\hat{\\rho}(t)]',
          },
        ],
      },
      {
        id: 'lec352-box',
        kind: 'theorem',
        label: 'Fundamental Equations',
        title: 'Liouville–von Neumann Equation (Schrödinger & Interaction Pictures)',
        body: 'For a composite Hamiltonian $\\hat{H}(t) = \\hat{H}_0 + \\hat{V}(t)$, transforming into the interaction picture rotating with $\\hat{U}_0(t) = e^{-i\\hat{H}_0 t/\\hbar}$ defines $\\hat{\\rho}^I(t) = \\hat{U}_0^\\dagger(t)\\hat{\\rho}(t)\\hat{U}_0(t)$ and $\\hat{V}^I(t) = \\hat{U}_0^\\dagger(t)\\hat{V}(t)\\hat{U}_0(t)$.',
        equations: [
          {
            number: 'Eq. (3.43)',
            latex: '\\text{Schrödinger picture:} \\qquad \\frac{\\partial\\hat{\\rho}(t)}{\\partial t} = -\\frac{i}{\\hbar}[\\hat{H}(t),\\hat{\\rho}(t)]',
          },
          {
            number: 'Eq. (3.44)',
            latex: '\\hat{\\rho}(t) = \\hat{U}(t)\\hat{\\rho}(0)\\hat{U}^\\dagger(t), \\qquad i\\hbar\\frac{\\partial}{\\partial t}\\hat{U}(t) = \\hat{H}(t)\\hat{U}(t)',
          },
          {
            number: 'Eq. (3.45)',
            latex: '\\text{Interaction picture:} \\qquad \\frac{\\partial\\hat{\\rho}^I(t)}{\\partial t} = -\\frac{i}{\\hbar}[\\hat{V}^I(t),\\hat{\\rho}^I(t)]',
          },
          {
            number: 'Eq. (3.46)',
            latex: '\\hat{\\rho}^I(t) = \\hat{U}^I(t)\\hat{\\rho}^I(0)\\hat{U}^{I\\dagger}(t), \\qquad i\\hbar\\frac{\\partial}{\\partial t}\\hat{U}^I(t) = \\hat{V}^I(t)\\hat{U}^I(t)',
          },
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec352-sympy',
        label: 'SymPy Liouville–von Neumann Check',
        engine: 'sympy',
        description:
          'Verify Eq. (3.42) explicitly for a qubit evolving under H = (hbar ω / 2) σ_z: show dρ/dt == -(i/hbar)[H, ρ] and verify purity invariance Tr(ρ(t)²) == Tr(ρ(0)²).',
        code: `t, omega, vx, vy, vz = symbols('t omega v_x v_y v_z', real=True)
hbar = symbols('hbar', positive=True)

H = (hbar * omega / 2) * sz
U = Matrix([[exp(-I*omega*t/2), 0], [0, exp(I*omega*t/2)]])
rho0 = Rational(1, 2)*(I2 + vx*sx + vy*sy + vz*sz)
rho_t = simplify(U * rho0 * U.H)

lhs = simplify(diff(rho_t, t))
rhs = simplify((-I / hbar) * comm(H, rho_t))

show_latex("\\\\frac{\\\\partial\\\\hat{\\\\rho}(t)}{\\\\partial t}", lhs)
verify("Liouville-von Neumann Eq. (3.43): dρ/dt == (-i/hbar)[H, ρ]", simplify(lhs - rhs) == zeros(2, 2))
verify("Unitary evolution preserves purity: Tr(ρ(t)^2) == Tr(ρ(0)^2)",
       simplify(trace(rho_t**2) - trace(rho0**2)) == 0)
`,
      },
    ],
  },
];
