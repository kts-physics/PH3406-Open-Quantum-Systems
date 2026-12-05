import { NotebookItem } from '../types';

export const CH5_LECTURE_NOTES: NotebookItem[] = [
  {
    id: 'lec-5-1',
    numberLabel: 'Section 5.1',
    title: 'Open Systems Overview, Classical Noise & Markov Processes',
    sectionId: '5.1',
    sectionTitle: '5.1 Classical Noise & Markov Processes',
    category: 'notes',
    pdfPageRef: 'pp. 87–89',
    equationRefs: 'Eq. (5.1)–(5.7), Fig. 5.1–5.2',
    epigraph: [
      {
        quote:
          'All knowledge degenerates into probability; and this probability is greater or less, according to our experience of the veracity or deceitfulness of our understanding, and according to the simplicity or intricacy of the question.',
        attribution: '— David Hume, in “Of scepticism with regard to reason”',
      },
      {
        quote:
          'The correctness of the theory is judged by the degree of agreement between the conclusions of the theory and human experience. This experience, which alone enables us to make inferences about reality, in physics takes the form of experiment and measurement.',
        attribution:
          '— Einstein, Podolsky and Rosen, in their seminal paper “Can quantum-mechanical description of physical reality be considered complete?”',
      },
    ],
    summary:
      'Discrete-time quantum operations formalism versus differential master equations, the three equivalent descriptions of open-system dynamics (Fig. 5.1), classical bit-flip noise (Fig. 5.2), and Markov transition matrices.',
    problemStatement:
      'In reality, all systems interact with their environments and there are no perfectly closed systems; unwanted interactions appear as noise. The quantum operations formalism (also called Kraus operator formalism and operator-sum representation) describes discrete state changes without explicit time-dependence—contrasting with continuous-time differential master equations.',
    lectureBlocks: [
      {
        id: 'lec51-fig-5-1',
        kind: 'figure',
        label: 'Figure 5.1',
        title: 'Three Equivalent Approaches to Quantum Operations',
        imageUrl: '/assets/figures/ch5/fig-5-1-approaches.png',
        imageAlt:
          'Triangle diagram connecting physically motivated axioms, operator-sum representation, and system coupled to environment',
        imageCaption:
          'Figure 5.1: Three approaches to quantum operations which are equivalent, but offer different advantages depending upon the intended application (Nielsen & Chuang): (1) system–environment coupling via Hamiltonians and unitary evolution, (2) operator-sum representation for analytical and numerical calculations, and (3) physically motivated CPTP axioms.',
      },
      {
        id: 'lec51-approaches-prose',
        kind: 'prose',
        title: 'Comparing the Three Approaches',
        body: 'System–environment coupling models open dynamics via Hamiltonians and unitary evolution of $S+E$ followed by a partial trace; while concrete, it is mathematically inconvenient when the environment is large. The operator-sum representation is completely equivalent yet compact and tractable both numerically and analytically. Finally, the axiomatic approach derives quantum operations from physically motivated requirements on maps between density matrices—maximally general, though less convenient for explicit computation.',
      },
      {
        id: 'lec51-classical',
        kind: 'prose',
        title: '5.1 Noise and Markov Processes in Classical Systems',
        body: 'A classical bit ($0$ or $1$) realized as aligned magnetic domains on a hard disk or electric charge in a transistor can be scrambled by stray fields, flipping between $0$ and $1$ with probability $p$ and remaining unchanged with probability $1-p$ (Fig. 5.2). Defining initial probabilities $(p_0, p_1)^T$ and noisy final probabilities $(q_0, q_1)^T$, the law of total probability relates initial state $X$ to final state $Y$ through conditional transition probabilities.',
        equations: [
          {
            number: 'Eq. (5.1)',
            latex:
              '\\begin{cases} p_0 : & \\text{initial probability that the bit is in the state } 0. \\\\ p_1 : & \\text{initial probability that the bit is in the state } 1. \\end{cases}',
          },
          {
            number: 'Eq. (5.2)',
            latex:
              '\\begin{cases} q_0 : & \\text{final probability that the bit is in the state } 0, \\text{ after noise has occurred.} \\\\ q_1 : & \\text{final probability that the bit is in the state } 1, \\text{ after noise has occurred.} \\end{cases}',
          },
          {
            number: 'Eq. (5.3)',
            latex: 'P(Y = y) = \\sum_{x} P(Y = y \\mid X = x) P(X = x)',
          },
        ],
      },
      {
        id: 'lec51-fig-5-2',
        kind: 'figure',
        label: 'Figure 5.2',
        title: 'Classical Symmetric Bit-Flip Channel',
        imageUrl: '/assets/figures/ch5/fig-5-2-bit-flip.png',
        imageAlt:
          'Classical bit flip channel diagram with transitions 0 to 0 and 1 to 1 weighted by 1-p and 0 to 1, 1 to 0 weighted by p',
        imageCaption: 'Figure 5.2: Bit flip with probability $p$. Figure from Nielsen and Chuang.',
      },
      {
        id: 'lec51-matrix-markov',
        kind: 'prose',
        title: 'Transition Matrix & Markov Memoryless Chains',
        body: 'Writing out Eq. (5.3) for $y=0,1$ puts the classical noisy evolution into matrix form $\\vec{q} = E\\vec{p}$. Extended to a chain $X \\to Y \\to Z \\dots$, if $Y \\to Z$ depends only on $Y$ and is independent of $X$ and earlier history, the process is a memoryless **Markov process**. For $E$ to map any valid probability vector $\\vec{p}$ to a valid probability vector $\\vec{q}$, $E$ must satisfy two constraints (stochastic matrix conditions).',
        equations: [
          {
            number: 'Eq. (5.4)',
            latex:
              '\\underbrace{P(Y=0)}_{q_0} = \\underbrace{P(Y=0\\mid X=0)P(X=0)}_{(1-p)p_0} + \\underbrace{P(Y=0\\mid X=1)P(X=1)}_{(p)p_1}',
          },
          {
            number: 'Eq. (5.5)',
            latex:
              '\\underbrace{P(Y=1)}_{q_1} = \\underbrace{P(Y=1\\mid X=0)P(X=0)}_{(p)p_0} + \\underbrace{P(Y=1\\mid X=1)P(X=1)}_{(1-p)p_1}',
          },
          {
            number: 'Eq. (5.6)',
            latex:
              '\\begin{pmatrix} q_0 \\\\ q_1 \\end{pmatrix} = \\begin{pmatrix} 1 - p & p \\\\ p & 1 - p \\end{pmatrix} \\begin{pmatrix} p_0 \\\\ p_1 \\end{pmatrix}',
          },
          {
            number: 'Eq. (5.7)',
            latex: '\\vec{q} = E\\vec{p}',
          },
        ],
        bullets: [
          '**1. Positivity requirement:** All entries of $E$ must be non-negative ($E_{ij} \\ge 0$); otherwise $E\\vec{p}$ could yield negative probabilities.',
          '**2. Completeness requirement:** Every column of $E$ must sum to $1$ ($\\sum_i E_{ij} = 1$); otherwise $E\\vec{p}$ would fail to sum to unity.',
        ],
      },
    ],
    steps: [
      {
        id: 'l51-s1',
        title: 'Verify Stochastic Matrix Properties of Classical Bit Flip',
        explanation:
          'For $0 \\le p \\le 1$, each entry of $E$ in Eq. (5.6) is non-negative and both columns sum to $(1-p) + p = 1$. Iterating $n$ steps gives $E^n$, driving any initial bias $(p_0, p_1)^T$ exponentially toward the maximally mixed classical state $(1/2, 1/2)^T$ with eigenvalue $(1-2p)^n$ for $0 < p < 1$.',
        equationLatex:
          'E = \\begin{pmatrix} 1-p & p \\\\ p & 1-p \\end{pmatrix} \\implies E^n = \\frac{1}{2}\\begin{pmatrix} 1 + (1-2p)^n & 1 - (1-2p)^n \\\\ 1 - (1-2p)^n & 1 + (1-2p)^n \\end{pmatrix}',
      },
    ],
    solvers: [
      {
        id: 'l51-hybrid',
        label: 'SymPy + NumPy Plot: Markov Bit-Flip Relaxation',
        engine: 'hybrid',
        description:
          'Verify symbolically that Eq. (5.6) has eigenvalues 1 and 1 - 2p, preserves probability normalization, and plot the multi-step Markov relaxation q_0(n) toward 1/2.',
        code: `p, p0, p1 = symbols('p p_0 p_1', real=True)
n = symbols('n', integer=True, positive=True)

E = Matrix([[1 - p, p], [p, 1 - p]])
vec_p = Matrix([p0, p1])
vec_q = E * vec_p

show_latex("E\\\\vec{p}", vec_q)
verify("Column 1 sums to 1", simplify(E[0, 0] + E[1, 0]) == 1)
verify("Column 2 sums to 1", simplify(E[0, 1] + E[1, 1]) == 1)
verify("Total probability conserved: q0 + q1 == p0 + p1", simplify(vec_q[0] + vec_q[1] - (p0 + p1)) == 0)

# Plot discrete-time Markov trajectory for p = 0.15 starting from bit 0 (p0=1, p1=0)
p_flip = 0.15
E_num = np.array([[1 - p_flip, p_flip], [p_flip, 1 - p_flip]], dtype=float)
steps = np.arange(0, 21)
q0_vals = []
state = np.array([1.0, 0.0])
for k in steps:
    q0_vals.append(float(state[0]))
    state = E_num @ state

exact_q0 = 0.5 * (1.0 + (1.0 - 2*p_flip)**steps)
verify("Numerical trajectory matches analytical 0.5*(1 + (1-2p)^n)", np.allclose(q0_vals, exact_q0))

emit_plot(
    "Classical Markov Bit-Flip Channel: Decay of P(Y=0) for p = 0.15",
    "Markov step n",
    "Probability q_0(n)",
    [
        {"name": "P(bit = 0) after n flips", "x": steps.tolist(), "y": q0_vals, "color": "#2563eb"},
        {"name": "Stationary limit 0.5", "x": steps.tolist(), "y": [0.5]*len(steps), "color": "#64748b"},
    ]
)
`,
      },
    ],
  },
  {
    id: 'lec-5-2-a',
    numberLabel: 'Section 5.2 (Part 1)',
    title: 'Operator-Sum Representation from Mixed Environment Partial Trace',
    sectionId: '5.2',
    sectionTitle: '5.2 Operator-Sum Representation',
    category: 'notes',
    pdfPageRef: 'pp. 90–91',
    equationRefs: 'Eq. (5.9)–(5.15)',
    summary:
      'Deriving the Kraus operator-sum evolution ρ̂_S(t) = Σ_{i,j} Ê_{ij} ρ̂_S(0) Ê_{ij}† and the completeness relation Σ Ê_{ij}† Ê_{ij} = Î_S from unitary SE evolution of a factorized initial state.',
    problemStatement:
      'Replace classical transition matrices with maps on density operators by evolving an initially uncorrelated composite system–environment state $\\hat{\\rho}(0) = \\hat{\\rho}_S(0) \\otimes \\hat{\\rho}_E(0)$ unitarily and taking the partial trace over $\\mathcal{H}_E$.',
    lectureBlocks: [
      {
        id: 'lec52a-derivation',
        kind: 'prose',
        title: '5.2 Operator-Sum Representation for a General Environment',
        body: 'Consider a system $\\mathcal{S}$ and its environment $\\mathcal{E}$, assumed initially in a separable, uncorrelated state $\\hat{\\rho}(0) = \\hat{\\rho}_S(0) \\otimes \\hat{\\rho}_E(0)$ (Eq. 5.9, valid e.g. immediately after experimental state reset; Footnote 1). Expanding the possibly mixed initial environment state diagonally in an orthonormal basis $\\{|e_i\\rangle\\}$ of $\\mathcal{H}_E$ gives Eq. (5.10). Under joint time evolution $\\hat{U} = e^{-i\\hat{H}t/\\hbar}$, tracing out $\\mathcal{E}$ produces the double operator sum Eq. (5.13).',
        equations: [
          {
            number: 'Eq. (5.9)',
            latex: '\\hat{\\rho}(0) = \\hat{\\rho}_S(0) \\otimes \\hat{\\rho}_E(0)',
          },
          {
            number: 'Eq. (5.10)',
            latex: '\\hat{\\rho}_E(0) = \\sum_i p_i |e_i\\rangle\\langle e_i|, \\qquad \\sum_i p_i = 1',
          },
          {
            number: 'Eq. (5.11)',
            latex:
              '\\hat{\\rho}_S(t) = \\mathrm{Tr}_E\\left\\{\\hat{U}(t)\\hat{\\rho}(0)\\hat{U}^\\dagger(t)\\right\\} = \\mathrm{Tr}_E\\left\\{\\hat{U}(t)\\left[\\hat{\\rho}_S(0)\\otimes\\left(\\sum_i p_i |e_i\\rangle\\langle e_i|\\right)\\right]\\hat{U}^\\dagger(t)\\right\\}',
          },
          {
            number: 'Eq. (5.12)–(5.13)',
            latex:
              '\\hat{\\rho}_S(t) = \\sum_j \\langle e_j|\\hat{U}(t)\\left[\\hat{\\rho}_S(0)\\otimes\\left(\\sum_i p_i|e_i\\rangle\\langle e_i|\\right)\\right]\\hat{U}^\\dagger(t)|e_j\\rangle = \\sum_{i,j} \\underbrace{\\sqrt{p_i}\\langle e_j|\\hat{U}(t)|e_i\\rangle}_{\\equiv \\hat{E}_{ij}} \\hat{\\rho}_S(0) \\underbrace{\\sqrt{p_i}\\langle e_i|\\hat{U}^\\dagger(t)|e_j\\rangle}_{\\equiv \\hat{E}_{ij}^\\dagger} = \\sum_{i,j}\\hat{E}_{ij}\\hat{\\rho}_S(0)\\hat{E}_{ij}^\\dagger',
          },
          {
            number: 'Eq. (5.14)',
            latex: '\\hat{E}_{ij} \\equiv \\sqrt{p_i}\\,\\langle e_j|\\hat{U}(t)|e_i\\rangle',
          },
        ],
      },
      {
        id: 'lec52a-properties',
        kind: 'prose',
        title: 'Action Space, Non-Uniqueness & Completeness',
        body: 'Even though $|e_i\\rangle$ are environmental kets, sandwiching $\\hat{U}(t)$ between $\\langle e_j|$ and $|e_i\\rangle$ leaves an operator $\\hat{E}_{ij}$ acting purely on $\\mathcal{H}_S$ (Footnote 2: the indices $ij$ label distinct Kraus operators rather than matrix entries, and any transformation on a $d$-dimensional system can be modeled using an environment of dimension at most $d^2$ starting in a pure state). The Kraus operators are **not unique** because they depend on the basis $\\{|e_i\\rangle\\}$ chosen for the partial trace, and because $\\hat{U}$ is unitary they obey the completeness constraint Eq. (5.15).',
        equations: [
          {
            number: 'Eq. (5.15)',
            latex: '\\sum_{i,j} \\hat{E}_{ij}^\\dagger \\hat{E}_{ij} = \\hat{\\mathbb{I}}_S',
          },
        ],
      },
      {
        id: 'lec52a-footnotes',
        kind: 'note',
        label: 'Footnotes 1–2',
        bullets: [
          '**Footnote 1 (Factorized initial state):** Real systems constantly build up system–environment correlations, but assuming $\\hat{\\rho}(0) = \\hat{\\rho}_S(0)\\otimes\\hat{\\rho}_E(0)$ is physically well justified when a quantum system is freshly initialized or “reset” into a definite pure state.',
          '**Footnote 2 (d² environment sufficiency):** An infinite-dimensional physical environment need not be tracked in full: any valid quantum operation $\\hat{\\rho} \\to \\mathcal{E}(\\hat{\\rho})$ on a $d$-dimensional principal system can be simulated by an auxiliary environment of dimension $\\le d^2$ initialized in a pure state.',
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'l52a-sympy',
        label: 'SymPy: Partial Trace vs. Double Kraus Sum Eq. (5.13)',
        engine: 'sympy',
        description:
          'Verify explicitly for a CNOT-like system–environment interaction with a mixed thermal qubit environment that Tr_E(U (rho_S ⊗ rho_E) U†) matches Σ_{i,j} E_{ij} rho_S E_{ij}† and satisfies completeness Eq. (5.15).',
        code: `from sympy import kronecker_product as kron

p0, t = symbols('p_0 t', real=True)
r00, r11 = symbols('rho_00 rho_11', real=True)
r01 = symbols('rho_01', complex=True)
rho_S = Matrix([[r00, r01], [conjugate(r01), r11]])
rho_E = p0 * (ket0 * bra0) + (1 - p0) * (ket1 * bra1)

# Joint SE unitary U = cos(t) (I x I) - i sin(t) (sz x sx)
U = cos(t) * kron(I2, I2) - I * sin(t) * kron(sz, sx)

# 1. Exact reduced state via partial trace Eq. (5.11)
rho_SE_t = U * kron(rho_S, rho_E) * U.H
rho_S_pt = zeros(2, 2)
for j in range(2):
    ej = eye(2)[:, j]
    rho_S_pt += kron(I2, ej.H) * rho_SE_t * kron(I2, ej)
rho_S_pt = trigsimp(rho_S_pt)

# 2. Kraus operators E_{ij} from Eq. (5.14)
probs = [p0, 1 - p0]
basis = [ket0, ket1]
kraus_ops = []
for i in range(2):
    for j in range(2):
        E_ij = sqrt(probs[i]) * kron(I2, basis[j].H) * U * kron(I2, basis[i])
        kraus_ops.append(simplify(E_ij))

rho_S_kraus = trigsimp(sum((E * rho_S * E.H for E in kraus_ops), zeros(2, 2)))
comp = trigsimp(sum((E.H * E for E in kraus_ops), zeros(2, 2)))

show_latex("\\\\hat{E}_{01} = \\\\sqrt{p_0}\\\\langle 1_E|\\\\hat{U}|0_E\\\\rangle", kraus_ops[1])
verify("Eq. (5.13): Kraus sum reproduces exact Tr_E evolution", simplify(rho_S_pt - rho_S_kraus) == zeros(2, 2))
verify("Eq. (5.15): Completeness Σ E_{ij}† E_{ij} == I_S", comp == I2)
`,
      },
    ],
  },
  {
    id: 'lec-5-2-b',
    numberLabel: 'Sections 5.2.1–5.2.2',
    title: 'Pure Environment Assumption, Preservation Properties & Purification',
    sectionId: '5.2',
    sectionTitle: '5.2 Operator-Sum Representation',
    category: 'notes',
    pdfPageRef: 'pp. 91–92',
    equationRefs: 'Eq. (5.16)–(5.19)',
    summary:
      'Simplifying the operator-sum form via pure environment initialization, formal definition of Kraus operators, proof that Kraus maps preserve Hermiticity, unit trace, and positivity, and Schmidt purification.',
    problemStatement:
      'Without loss of generality, purify any mixed environment state into $|e_0\\rangle$ so the double sum collapses to a single index $\\alpha$, verify that all density-matrix axioms are preserved, and establish the purification identity Eq. (5.19).',
    lectureBlocks: [
      {
        id: 'lec52b-pure-env',
        kind: 'prose',
        title: '5.2.1 Pure Initial Environment State',
        body: 'To write the quantum operation in closed form without loss of generality, assume the initial environment state is pure: $\\hat{\\rho}_E = |e_0\\rangle\\langle e_0|$ (Eq. 5.16). Even if $\\hat{\\rho}_E$ is mixed, we can enlarge $\\mathcal{H}_E$ via **purification** (Section 5.2.2; Footnote 3: Nielsen & Chuang Chap. 2.5) so the enlarged environment starts in a pure state $|e_0\\rangle$.',
        equations: [
          {
            number: 'Eq. (5.16)',
            latex: '\\hat{\\rho}_E = |e_0\\rangle\\langle e_0|',
          },
        ],
      },
      {
        id: 'lec52b-kraus-def',
        kind: 'definition',
        label: 'Definition · Kraus Operator',
        title: 'Kraus Operator (Single-Index Form)',
        body: 'For a pure initial environment state $|e_0\\rangle$ and orthonormal environment basis $\\{|e_\\alpha\\rangle\\}$, each Kraus operator maps $\\mathcal{H}_S$ to $\\mathcal{H}_S$ via:',
        equations: [
          {
            number: 'Eq. (5.17)',
            latex: '\\hat{E}_{\\alpha} : \\mathcal{H}_S \\longrightarrow \\mathcal{H}_S, \\qquad \\hat{E}_{\\alpha} := \\langle e_{\\alpha}|\\hat{U}|e_0\\rangle',
          },
        ],
      },
      {
        id: 'lec52b-osr-box',
        kind: 'callout',
        label: 'Operator-Sum Representation',
        title: 'Kraus Operator-Sum Representation',
        body: 'A quantum operation $\\mathcal{E}$ is a linear map mapping a system density matrix $\\hat{\\rho}_S$ to a density matrix $\\hat{\\rho}’_S$ in the same space:',
        equations: [
          {
            number: 'Eq. (5.18)',
            latex: '\\mathcal{E}(\\hat{\\rho}_S) = \\hat{\\rho}’_S = \\sum_{\\alpha} \\hat{E}_{\\alpha}(t)\\hat{\\rho}_S\\hat{E}_{\\alpha}^\\dagger(t)',
          },
        ],
      },
      {
        id: 'lec52b-preservation',
        kind: 'prose',
        title: 'Preservation of Density-Matrix Properties & Arrow of Time',
        body: 'Every valid density matrix must be Hermitian, unit-trace, and non-negative. The Kraus map Eq. (5.18) automatically preserves all three properties. Moreover, if $\\{\\hat{E}_\\alpha\\}$ has only **one** operator, the map reduces to closed unitary evolution $\\hat{U}\\hat{\\rho}\\hat{U}^\\dagger$ and pure states stay pure; if more than one non-trivial Kraus operator is present, $S$ entangled with $E$, purity can drop, and the map is generally **not invertible**—introducing an irreversible arrow of time.',
        bullets: [
          '**1. Hermiticity:** $\\hat{\\rho}_S^\\dagger(t) = \\left(\\sum_\\alpha \\hat{E}_\\alpha \\hat{\\rho}_S(0)\\hat{E}_\\alpha^\\dagger\\right)^\\dagger = \\sum_\\alpha \\hat{E}_\\alpha \\hat{\\rho}_S^\\dagger(0)\\hat{E}_\\alpha^\\dagger = \\hat{\\rho}_S(t)$.',
          '**2. Unit trace:** $\\mathrm{Tr}\\hat{\\rho}_S(t) = \\sum_\\alpha \\mathrm{Tr}(\\hat{E}_\\alpha \\hat{\\rho}_S(0)\\hat{E}_\\alpha^\\dagger) = \\mathrm{Tr}\\left(\\hat{\\rho}_S(0)\\sum_\\alpha \\hat{E}_\\alpha^\\dagger\\hat{E}_\\alpha\\right) = \\mathrm{Tr}(\\hat{\\rho}_S(0)\\mathbb{I}) = 1$.',
          '**3. Non-negativity (PSD):** For any $|\phi\\rangle$, defining $|\\phi_\\alpha\\rangle = \\hat{E}_\\alpha^\\dagger|\\phi\\rangle$ gives $\\langle\\phi|\\hat{\\rho}_S(t)|\\phi\\rangle = \\sum_\\alpha \\langle\\phi_\\alpha|\\hat{\\rho}_S|\\phi_\\alpha\\rangle \\ge 0$ because $\\hat{\\rho}_S \\ge 0$.',
        ],
      },
      {
        id: 'lec52b-purification',
        kind: 'prose',
        title: '5.2.2 Purification',
        body: 'Suppose we are given a mixed state $\\hat{\\rho}_A = \\sum_i p_i |i_A\\rangle\\langle i_A|$ of system $A$. Introducing a fictitious reference system $R$ with orthonormal basis $\\{|i_R\\rangle\\}$ and defining the composite pure state $|AR\\rangle \\equiv \\sum_i \\sqrt{p_i}\\,|i_A\\rangle \\otimes |i_R\\rangle$ (permitted by the Schmidt decomposition theorem) recovers $\\hat{\\rho}_A$ upon tracing out $R$:',
        equations: [
          {
            number: 'Eq. (5.19)',
            latex:
              '\\mathrm{Tr}_R(|AR\\rangle\\langle AR|) = \\sum_{i,j}\\sqrt{p_i p_j}\\,|i_A\\rangle\\langle j_A|\\underbrace{\\mathrm{Tr}(|i_R\\rangle\\langle j_R|)}_{\\delta_{ij}} = \\sum_i p_i |i_A\\rangle\\langle i_A| = \\hat{\\rho}_A',
          },
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'l52b-sympy',
        label: 'SymPy: Purification Eq. (5.19) & Positivity Check',
        engine: 'sympy',
        description:
          'Verify Eq. (5.19) purification partial trace Tr_R(|AR><AR|) = rho_A for arbitrary mixed eigenvalues, and check Hermitian/trace/positivity preservation under a two-Kraus bit-flip map.',
        code: `from sympy import kronecker_product as kron

p0 = symbols('p_0', positive=True)
p1 = 1 - p0
# Mixed state rho_A = p0 |0><0| + p1 |1><1|
rho_A = p0*(ket0*bra0) + p1*(ket1*bra1)

# Purification |AR> = sqrt(p0)|0_A 0_R> + sqrt(p1)|1_A 1_R>
ket_AR = sqrt(p0)*kron(ket0, ket0) + sqrt(p1)*kron(ket1, ket1)
rho_AR = ket_AR * ket_AR.H

# Trace out reference system R
rho_A_rec = zeros(2, 2)
for k in range(2):
    ek = eye(2)[:, k]
    rho_A_rec += kron(I2, ek.H) * rho_AR * kron(I2, ek)

show_latex("\\\\mathrm{Tr}_R(|AR\\\\rangle\\\\langle AR|)", simplify(rho_A_rec))
verify("Global state |AR><AR| is pure (Tr = 1, Tr^2 = 1)", simplify(trace(rho_AR**2)) == 1)
verify("Eq. (5.19): Tr_R(|AR><AR|) reproduces mixed rho_A", simplify(rho_A_rec - rho_A) == zeros(2, 2))
`,
      },
    ],
  },
  {
    id: 'lec-5-3',
    numberLabel: 'Section 5.3',
    title: 'Completely Positive and Trace Preserving (CPTP) Maps',
    sectionId: '5.3',
    sectionTitle: '5.3 CPTP Maps',
    category: 'notes',
    pdfPageRef: 'pp. 92–93',
    equationRefs: 'Eq. (5.20)–(5.22)',
    summary:
      'Axiomatic formulation of quantum superoperators E: ρ̂ → ρ̂′ via linearity, trace preservation, Hermiticity preservation, and complete positivity—illustrated by the partial transpose counterexample.',
    problemStatement:
      'Define the four physical axioms required of a dynamical superoperator $\\mathcal{E} : \\hat{\\rho} \\longrightarrow \\hat{\\rho}’$, and show via the Peres partial transpose $\\hat{\\rho}^{PT}$ on a Bell state why mere positivity fails on composite entangled systems.',
    lectureBlocks: [
      {
        id: 'lec53-axioms',
        kind: 'prose',
        title: 'Four Physical Axioms for Quantum Superoperators',
        body: 'Abstractly, open-system evolution is described by a quantum superoperator (an operator acting on an operator; Footnote 4) mapping density matrices to density matrices:',
        equations: [
          {
            number: 'Eq. (5.20)',
            latex: '\\mathcal{E} : \\hat{\\rho} \\longrightarrow \\hat{\\rho}’',
          },
        ],
        bullets: [
          '**1. Linearity:** Ensures the ensemble interpretation of density matrices is preserved ($\\mathcal{E}(\\sum_i p_i \\hat{\\rho}_i) = \\sum_i p_i\\mathcal{E}(\\hat{\\rho}_i)$).',
          '**2. Trace preserving:** Preserves total probability $\\mathrm{Tr}(\\mathcal{E}(\\hat{\\rho})) = \\mathrm{Tr}(\\hat{\\rho}) = 1$ (note: non-selective time evolution preserves trace, whereas conditional post-measurement maps need not).',
          '**3. Hermiticity preserving:** Ensures eigenvalues of $\\hat{\\rho}’$ remain real probabilities.',
          '**4. Complete Positivity:** $\\mathcal{E}$ must map non-negative operators to non-negative operators not only on $\\mathcal{S}$ alone, but also when extended trivially as $\\mathcal{E} \\otimes \\mathcal{I}_A$ to any larger composite system $\\mathcal{S} \\otimes \\mathcal{A}$.',
        ],
      },
      {
        id: 'lec53-pt-counterexample',
        kind: 'prose',
        title: 'Why Positivity Is Not Enough: The Partial Transpose Counterexample',
        body: 'Consider the transpose map $T(\\hat{\\sigma}) = \\hat{\\sigma}^T$, which is linear, trace-preserving, Hermiticity-preserving, and positive on a single qubit (it merely flips $v_y \\to -v_y$ on the Bloch sphere). Yet applying partial transpose to subsystem $S$ of a Bell-entangled pair $(|0_S 0_A\\rangle + |1_S 1_A\\rangle)/\\sqrt{2}$ (Eq. 5.21) yields $\\hat{\\rho}^{PT}$ (Eq. 5.22), which has a **negative eigenvalue $-1/2$**—an unphysical density matrix!',
        equations: [
          {
            number: 'Eq. (5.21)',
            latex:
              '\\hat{\\rho} = \\frac{1}{2}\\left(|0_S 0_A\\rangle\\langle 0_S 0_A| + |0_S 0_A\\rangle\\langle 1_S 1_A| + |1_S 1_A\\rangle\\langle 0_S 0_A| + |1_S 1_A\\rangle\\langle 1_S 1_A|\\right)',
          },
          {
            number: 'Eq. (5.22)',
            latex:
              '\\hat{\\rho}^{PT} = \\frac{1}{2}\\left(|0_S 0_A\\rangle\\langle 0_S 0_A| + |1_S 0_A\\rangle\\langle 0_S 1_A| + |0_S 1_A\\rangle\\langle 1_S 0_A| + |1_S 1_A\\rangle\\langle 1_S 1_A|\\right)',
          },
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'l53-sympy',
        label: 'SymPy: Positivity vs. Complete Positivity (Partial Transpose)',
        engine: 'sympy',
        description:
          'Verify that single-qubit transpose preserves all qubit eigenvalues >= 0, while partial transpose (T ⊗ I) acting on the Bell state Eq. (5.21) creates negative eigenvalue -1/2 in Eq. (5.22).',
        code: `from sympy import kronecker_product as kron

# 1. Single-qubit transpose preserves eigenvalues of any valid qubit density matrix
r00, r11 = symbols('rho_00 rho_11', real=True)
rho_1q = Matrix([[Rational(1, 3), Rational(1, 4) - I*Rational(1, 5)],
                 [Rational(1, 4) + I*Rational(1, 5), Rational(2, 3)]])
rho_1q_T = rho_1q.T
verify("Single-qubit transpose stays positive semidefinite",
       all(float(ev.evalf()) >= 0 for ev in rho_1q_T.eigenvals()))

# 2. Bell state Eq. (5.21) -> Partial Transpose Eq. (5.22)
phi_p = (kron(ket0, ket0) + kron(ket1, ket1)) / sqrt(2)
rho_bell = phi_p * phi_p.H

# Apply partial transpose on first qubit S: swap indices (i, j) for S while keeping A fixed
rho_PT = zeros(4, 4)
for r in range(4):
    for c in range(4):
        s_r, a_r = divmod(r, 2)
        s_c, a_c = divmod(c, 2)
        rho_PT[2*s_c + a_r, 2*s_r + a_c] = rho_bell[r, c]

show_latex("\\\\hat{\\\\rho}^{PT}\\\\text{ Eq. (5.22)}", rho_PT)
evals_PT = sorted([float(ev.evalf()) for ev, mult in rho_PT.eigenvals().items() for _ in range(mult)])
print("Eigenvalues of rho^PT:", evals_PT)
verify("Partial transpose violates complete positivity (min eigenvalue == -0.5 < 0)", np.isclose(min(evals_PT), -0.5))
`,
      },
    ],
  },
  {
    id: 'lec-5-4-a',
    numberLabel: 'Section 5.4',
    title: 'Kraus Representation Theorem',
    sectionId: '5.4',
    sectionTitle: '5.4 Kraus Representation Theorem',
    category: 'notes',
    pdfPageRef: 'pp. 93–94',
    equationRefs: 'Eq. (5.23)',
    summary:
      'Choi–Kraus theorem unifying the axiomatic CPTP approach with the operator-sum representation and bounding the minimal Kraus rank by K ≤ d².',
    problemStatement:
      'State the Kraus Representation Theorem establishing the equivalence between abstract CPTP superoperators on a $d$-dimensional system and operator-sum decompositions with at most $K \\le d^2$ Kraus operators.',
    lectureBlocks: [
      {
        id: 'lec54a-thm',
        kind: 'theorem',
        label: 'Kraus Representation Theorem',
        title: 'Equivalence of CPTP Maps and Operator-Sum Representation',
        body: 'Any operator $\\hat{\\rho} \\longrightarrow \\mathcal{E}(\\hat{\\rho})$ in a space of dimensions $d^2$ that obeys the properties of **linearity**, **trace preservation**, **Hermiticity preservation**, and **complete positivity** can be written in the form:',
        equations: [
          {
            number: 'Eq. (5.23)',
            latex:
              '\\mathcal{E}(\\hat{\\rho}) = \\sum_{\\alpha=1}^{K} \\hat{E}_{\\alpha}\\hat{\\rho}\\hat{E}_{\\alpha}^{\\dagger}, \\qquad \\text{with} \\qquad \\sum_{\\alpha=1}^{K} \\hat{E}_{\\alpha}^{\\dagger}\\hat{E}_{\\alpha} = \\mathbb{I}',
          },
        ],
        bullets: [
          'Here $K \\le d^2$ is the **Kraus number** (Kraus rank) and $d$ is the Hilbert-space dimension of the system ($K \\le 4$ for a single qubit).',
        ],
      },
      {
        id: 'lec54a-bridge',
        kind: 'prose',
        title: 'Unifying the Physical and Axiomatic Frameworks',
        body: 'In Section 5.2 we started from unitary evolution of a composite system and environment, traced out the environment degrees of freedom, and arrived at the operator-sum representation. In Section 5.3 we wrote down four abstract physical axioms that any acceptable dynamical superoperator must obey. The Kraus representation theorem proves that these two descriptions are **completely equivalent**.',
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'l54a-sympy',
        label: 'SymPy: Verify Choi Matrix Rank ≤ d² & CPTP Equivalence',
        engine: 'sympy',
        description:
          'Construct the Choi state (E ⊗ I)(|Φ⁺⟩⟨Φ⁺|) for a single-qubit channel, verify it is positive semidefinite (CPTP), and recover K ≤ 4 Kraus operators via its non-zero eigenvalues.',
        code: `from sympy import kronecker_product as kron

# Test channel: combined bit-flip (p=0.2) and phase-flip (q=0.1) via 4 Pauli Kraus ops
K_ops = [sqrt(Rational(7, 10))*I2, sqrt(Rational(2, 10))*sx, sqrt(Rational(1, 10))*sz]

def apply_E(rho):
    return simplify(sum((E * rho * E.H for E in K_ops), zeros(2, 2)))

# Choi-Jamiolkowski state: J = (E x I)(|Phi+><Phi+|) * d -> positive iff E is CP!
phi_p = (kron(ket0, ket0) + kron(ket1, ket1)) / sqrt(2)
rho_bell = phi_p * phi_p.H

# Apply K_ops on first qubit only
J_choi = zeros(4, 4)
for E in K_ops:
    E_full = kron(E, I2)
    J_choi += E_full * rho_bell * E_full.H
J_choi = simplify(2 * J_choi)

show_latex("\\\\text{Choi matrix } J(\\\\mathcal{E})", J_choi)
evals = [float(ev.evalf()) for ev in J_choi.eigenvals().keys()]
print("Distinct Choi eigenvalues:", evals)
verify("All Choi eigenvalues >= 0 (Completely Positive!)", all(v >= -1e-12 for v in evals))
verify("Completeness Σ E_α† E_α == I", simplify(sum((E.H * E for E in K_ops), zeros(2, 2))) == I2)
`,
      },
    ],
  },
  {
    id: 'lec-5-4-b',
    numberLabel: 'Section 5.4.1',
    title: 'Unitary Freedom in Kraus Operators',
    sectionId: '5.4',
    sectionTitle: '5.4 Kraus Representation Theorem',
    category: 'notes',
    pdfPageRef: 'p. 94',
    equationRefs: 'Eq. (5.25)–(5.26)',
    summary:
      'Non-uniqueness of Kraus decompositions: any two Kraus sets related by a unitary transformation B_i = Σ_j u_{ij} A_j generate the exact same quantum operation.',
    problemStatement:
      'Prove that two sets of Kraus operators $\\{A_k\\}$ and $\\{B_k\\}$ related by a unitary matrix $u_{ij}$ yield the identical reduced state transformation $\\mathcal{E}(\\hat{\\rho})$ (Eqs. 5.25–5.26), and explain its physical origin in the environment measurement basis.',
    lectureBlocks: [
      {
        id: 'lec54b-proof',
        kind: 'prose',
        title: '5.4.1 Unitary Freedom in Kraus Operators',
        body: 'The Kraus operators appearing in an operator-sum representation are **not unique**. Two representations $\\sum_{k=1}^K \\hat{A}_k\\hat{\\rho}\\hat{A}_k^\\dagger$ and $\\sum_{k=1}^K \\hat{B}_k\\hat{\\rho}\\hat{B}_k^\\dagger$ describe the exact same quantum operation if their Kraus operators are related by a unitary matrix $u$ (padding the smaller set with zero operators if needed):',
        equations: [
          {
            number: 'Eq. (5.25)',
            latex: 'B_i = \\sum_{j=1}^K u_{ij} A_j',
          },
          {
            number: 'Eq. (5.26)',
            latex:
              '\\sum_{k=1}^K \\hat{B}_k\\hat{\\rho}\\hat{B}_k^\\dagger = \\sum_{k=1}^K \\left(\\sum_{j=1}^K u_{kj} A_j\\right)\\hat{\\rho}\\left(\\sum_{i=1}^K u_{ki}^* A_i^\\dagger\\right) = \\sum_{i,j} \\underbrace{\\left(\\sum_k u_{ki}^* u_{kj}\\right)}_{(u^\\dagger u)_{ij} = \\delta_{ij}} A_j\\hat{\\rho}A_i^\\dagger = \\sum_{j=1}^K A_j\\hat{\\rho}A_j^\\dagger',
          },
        ],
      },
      {
        id: 'lec54b-origin',
        kind: 'note',
        label: 'Physical Origin',
        title: 'Environment Basis Independence of the Partial Trace',
        body: 'This unitary freedom arises directly from taking the partial trace over the environment in Eq. (5.12). Because the partial trace is independent of which orthonormal environment basis $\\{|e_i\\rangle\\}$ or $\\{|f_i\\rangle\\}$ is chosen—and any two orthonormal bases are connected by a unitary matrix—different bases produce different Kraus operators representing the exact same reduced dynamics on $\\mathcal{S}$.',
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'l54b-sympy',
        label: 'SymPy: Unitary Mixing Invariance Eq. (5.26)',
        engine: 'sympy',
        description:
          'Verify symbolically that mixing any Kraus set {A₁, A₂} via an arbitrary SU(2) unitary U(θ, φ) leaves E(ρ̂) completely invariant.',
        code: `theta, phi = symbols('theta phi', real=True)
r00, r11 = symbols('rho_00 rho_11', real=True)
r01 = symbols('rho_01', complex=True)
rho = Matrix([[r00, r01], [conjugate(r01), r11]])

# Example Kraus operators A1 = sqrt(p)*I, A2 = sqrt(1-p)*sz
p = symbols('p', positive=True)
A1 = sqrt(p) * I2
A2 = sqrt(1 - p) * sz

# General 2x2 unitary u
u = Matrix([[cos(theta), sin(theta)*exp(I*phi)], [-sin(theta)*exp(-I*phi), cos(theta)]])
verify("u is unitary (u† u = I)", trigsimp(u.H * u - I2) == zeros(2, 2))

# Eq. (5.25): B_i = Σ_j u_{ij} A_j
B1 = u[0, 0]*A1 + u[0, 1]*A2
B2 = u[1, 0]*A1 + u[1, 1]*A2

map_A = simplify(A1*rho*A1.H + A2*rho*A2.H)
map_B = trigsimp(B1*rho*B1.H + B2*rho*B2.H)

show_latex("\\\\mathcal{E}_A(\\\\hat{\\\\rho}) = \\\\mathcal{E}_B(\\\\hat{\\\\rho})", map_A)
verify("Eq. (5.26): B1 ρ B1† + B2 ρ B2† == A1 ρ A1† + A2 ρ A2†", simplify(map_A - map_B) == zeros(2, 2))
`,
      },
    ],
  },
  {
    id: 'lec-5-5-a',
    numberLabel: 'Sections 5.5–5.5.1',
    title: 'Noisy Quantum Channels & Phase Damping (Dephasing)',
    sectionId: '5.5',
    sectionTitle: '5.5 Noisy Quantum Channels',
    category: 'notes',
    pdfPageRef: 'pp. 95–97',
    equationRefs: 'Eq. (5.27)–(5.33), Fig. 5.3–5.4',
    summary:
      'Effective environment models for quantum channels; derivation of the phase-damping (dephasing) Kraus operators, exponential coherence decay exp(−Γt), Bloch disk contraction (Fig. 5.3), and Preskill’s dust-grain decoherence model (Fig. 5.4).',
    problemStatement:
      'Explore minimal environment models of noisy quantum channels starting with pure phase damping (dephasing), where environmental scattering leaves qubit energy populations untouched while destroying off-diagonal quantum phase coherence at rate $\\Gamma = 1/T_2$.',
    lectureBlocks: [
      {
        id: 'lec55a-intro',
        kind: 'prose',
        title: '5.5 Minimal Environment Models for Noisy Quantum Channels',
        body: 'In quantum communication and open-system dynamics, the operator-sum evolution of $\\hat{\\rho}_S$ acts as a **quantum channel** transmitting quantum information with some loss of fidelity. Directly diagonalizing a full macroscopic $S+E$ Hamiltonian is intractable; instead, we construct a *minimal effective model* using a small ancillary environment that evolves unitarily and yields the exact Kraus operators upon partial trace.',
      },
      {
        id: 'lec55a-phase-damping',
        kind: 'prose',
        title: '5.5.1 Phase Damping or Dephasing Channel',
        body: 'In phase damping, weak environmental collisions (such as background photons scattering off a heavier system) alter the state of the environment with probability $p$ without inducing energy transitions between $|0_S\\rangle$ and $|1_S\\rangle$, while depositing different energies ($|1_E\\rangle$ vs. $|2_E\\rangle$) into the scattered photon (Eqs. 5.27–5.28). Writing the unitary $\\hat{U}_{SE}$ (Eq. 5.29) yields three Kraus operators (Eq. 5.30) satisfying completeness Eq. (5.33).',
        equations: [
          {
            number: 'Eq. (5.27)',
            latex:
              '|0_S 0_E\\rangle \\longrightarrow \\underbrace{\\sqrt{1-p}\\,|0_S 0_E\\rangle + \\sqrt{p}\\,|0_S 1_E\\rangle}_{\\equiv |A\\rangle}',
          },
          {
            number: 'Eq. (5.28)',
            latex:
              '|1_S 0_E\\rangle \\longrightarrow \\underbrace{\\sqrt{1-p}\\,|1_S 0_E\\rangle + \\sqrt{p}\\,|1_S 2_E\\rangle}_{\\equiv |B\\rangle}',
          },
          {
            number: 'Eq. (5.29)',
            latex: '\\hat{U}_{SE} = |A\\rangle\\langle 0_S 0_E| + |B\\rangle\\langle 1_S 0_E|',
          },
          {
            number: 'Eq. (5.30)',
            latex:
              '\\begin{cases} \\hat{E}_0 = \\langle 0_E|\\hat{U}_{SE}|0_E\\rangle = \\sqrt{1-p}\\,|0_S\\rangle\\langle 0_S| + \\sqrt{1-p}\\,|1_S\\rangle\\langle 1_S| = \\sqrt{1-p}\\,\\mathbb{I}_S \\\\ \\hat{E}_1 = \\langle 1_E|\\hat{U}_{SE}|0_E\\rangle = \\sqrt{p}\\,|0_S\\rangle\\langle 0_S| \\\\ \\hat{E}_2 = \\langle 2_E|\\hat{U}_{SE}|0_E\\rangle = \\sqrt{p}\\,|1_S\\rangle\\langle 1_S| \\end{cases}',
          },
          {
            number: 'Eq. (5.31)',
            latex:
              '\\mathcal{E}(\\hat{\\rho}) = \\sum_{\\alpha=0}^{2}\\hat{E}_\\alpha\\hat{\\rho}\\hat{E}_\\alpha^\\dagger = (1-p)\\hat{\\rho} + p|0_S\\rangle\\langle 0_S|\\hat{\\rho}|0_S\\rangle\\langle 0_S| + p|1_S\\rangle\\langle 1_S|\\hat{\\rho}|1_S\\rangle\\langle 1_S| = \\begin{pmatrix} \\rho_{00} & (1-p)\\rho_{01} \\\\ (1-p)\\rho_{10} & \\rho_{11} \\end{pmatrix}',
          },
        ],
      },
      {
        id: 'lec55a-fig-5-3',
        kind: 'figure',
        label: 'Figure 5.3',
        title: 'Effect of Phase Damping on the Bloch Sphere',
        imageUrl: '/assets/figures/ch5/fig-5-3-phase-damping.png',
        imageAlt:
          'Bloch sphere before and after phase damping showing contraction in the x-y plane while z remains invariant',
        imageCaption:
          'Figure 5.3: Effect of phase damping on the Bloch sphere. Transverse $(x,y)$ components are reduced over time, while the longitudinal $(z)$ component is unaffected. Figure from Nielsen and Chuang.',
      },
      {
        id: 'lec55a-time',
        kind: 'prose',
        title: 'Continuous Time Dephasing Rate & Completeness',
        body: 'In Bloch vector coordinates $(n_x, n_y, n_z)^T \\to ((1-p)n_x, (1-p)n_y, n_z)^T$. Taking $p = \\Gamma\\Delta t$ for $n = t/\\Delta t$ independent scattering steps gives $(1-p)^n = (1 - \\Gamma t/n)^n \\approx e^{-\\Gamma t}$, where $1/\\Gamma \\equiv T_2$ is the NMR dephasing time (Eq. 5.32). Completeness Eq. (5.33) holds identically.',
        equations: [
          {
            number: 'Eq. (5.32)',
            latex:
              '\\mathcal{E}(\\hat{\\rho}) = \\begin{pmatrix} \\rho_{00} & \\rho_{01}e^{-\\Gamma t} \\\\ \\rho_{10}e^{-\\Gamma t} & \\rho_{11} \\end{pmatrix}',
          },
          {
            number: 'Eq. (5.33)',
            latex:
              '\\hat{E}_0^\\dagger\\hat{E}_0 + \\hat{E}_1^\\dagger\\hat{E}_1 + \\hat{E}_2^\\dagger\\hat{E}_2 = (1-p)\\mathbb{I} + p|0\\rangle_S\\langle 0|_S + p|1\\rangle_S\\langle 1|_S = \\mathbb{I}',
          },
        ],
      },
      {
        id: 'lec55a-fig-5-4',
        kind: 'figure',
        label: 'Figure 5.4',
        title: 'Interstellar Dust Grain Scattering Background Photons',
        imageUrl: '/assets/figures/ch5/fig-5-4-dust-photons.png',
        imageAlt: 'Diagram showing a heavy particle surrounded by scattering background photons',
        imageCaption:
          'Figure 5.4: Example of a physical process described by phase damping (from John Preskill): a heavy particle (e.g., an interstellar dust grain) prepared in $(|x\\rangle + |-x\\rangle)/\\sqrt{2}$ scattering a gas of 3 K cosmic microwave background photons.',
      },
      {
        id: 'lec55a-preskill-box',
        kind: 'callout',
        label: 'Physical Connection · John Preskill',
        title: 'Connection to Decoherence (from John Preskill’s notes)',
        body: 'For a heavy dust grain scattering photons at rate $\\Gamma$, off-diagonal spatial coherence decays as $\\exp(-\\Gamma t)$ and vanishes completely for $t \\gg \\Gamma^{-1}$, destroying any double-slit interference. Because of the grain’s large inertia, two widely separated timescales emerge: a very slow momentum-damping timescale$^a$ and a vastly faster decoherence timescale $\\sim 1/\\Gamma$ (the time to scatter a single photon). Even when scattered photons cannot fully resolve the grain separation ($\\langle E_+|E_-\\rangle = \\epsilon \\neq 0$), decoherence still proceeds at $\\Gamma_{\\text{decoherence}} = \\epsilon\\Gamma_{\\text{scattering}}$. Because photon interactions are spatially localized, phase damping selects spatially localized states ($|x\\rangle$, or $|\\text{dead}\\rangle, |\\text{alive}\\rangle$ for Schrödinger’s cat) as the preferred basis.',
        bullets: [
          'Footnote $^a$: *Preskill uses “damping” here to mean energy/momentum transfer from system to environment, not phase damping used earlier in this chapter to mean decoherence.*',
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'l55a-hybrid',
        label: 'SymPy + NumPy Plot: Phase Damping & Eq. (5.32)',
        engine: 'hybrid',
        description:
          'Verify Eq. (5.31) and completeness Eq. (5.33) symbolically, confirm Bloch vector contraction ((1-p)n_x, (1-p)n_y, n_z), and plot the discrete-to-continuous exponential convergence (1 - Γt/n)^n → exp(-Γt).',
        code: `p, r00, r11 = symbols('p rho_00 rho_11', real=True)
r01 = symbols('rho_01', complex=True)
rho = Matrix([[r00, r01], [conjugate(r01), r11]])

E0 = sqrt(1 - p) * I2
E1 = sqrt(p) * (ket0 * bra0)
E2 = sqrt(p) * (ket1 * bra1)

rho_out = simplify(E0*rho*E0.H + E1*rho*E1.H + E2*rho*E2.H)
comp = simplify(E0.H*E0 + E1.H*E1 + E2.H*E2)

show_latex("\\\\mathcal{E}(\\\\hat{\\\\rho})\\\\text{ Eq. (5.31)}", rho_out)
verify("Eq. (5.31): diagonal unchanged, off-diagonal scaled by (1-p)",
       rho_out == Matrix([[r00, (1 - p)*r01], [(1 - p)*conjugate(r01), r11]]))
verify("Eq. (5.33): completeness holds", comp == I2)

# Verify Bloch vector contraction
nx, ny, nz = symbols('n_x n_y n_z', real=True)
rho_b = Rational(1, 2)*(I2 + nx*sx + ny*sy + nz*sz)
rho_b_out = simplify(E0*rho_b*E0.H + E1*rho_b*E1.H + E2*rho_b*E2.H)
nx_out = simplify(trace(rho_b_out * sx))
ny_out = simplify(trace(rho_b_out * sy))
nz_out = simplify(trace(rho_b_out * sz))
verify("Bloch vector maps to ((1-p)nx, (1-p)ny, nz)", nx_out == (1-p)*nx and ny_out == (1-p)*ny and nz_out == nz)

# Plot Eq. (5.32) exponential limit
gt = np.linspace(0.0, 5.0, 200)
emit_plot(
    "Phase Damping Off-Diagonal Coherence Decay: Eq. (5.32)",
    "Dimensionless time Gamma * t = t / T_2",
    "|rho_01(t) / rho_01(0)|",
    [
        {"name": "Exact exp(-Gamma t)", "x": gt.tolist(), "y": np.exp(-gt).tolist(), "color": "#2563eb"},
        {"name": "Discrete steps n = 10", "x": gt.tolist(), "y": ((1 - gt/10.0)**10).clip(0, 1).tolist(), "color": "#0d9488"},
    ]
)
`,
      },
    ],
  },
  {
    id: 'lec-5-5-b',
    numberLabel: 'Section 5.5.2',
    title: 'Amplitude Damping Channel (Energy Dissipation)',
    sectionId: '5.5',
    sectionTitle: '5.5 Noisy Quantum Channels',
    category: 'notes',
    pdfPageRef: 'pp. 98–99',
    equationRefs: 'Eq. (5.34)–(5.42), Fig. 5.5',
    summary:
      'Spontaneous emission of a two-level atom into the electromagnetic vacuum: amplitude-damping Kraus operators, asymptotic purification to |0⟩⟨0|, T₁ vs. T₂ = 2T₁, and Bloch sphere contraction to the north pole (Fig. 5.5).',
    problemStatement:
      'Model energy dissipation via spontaneous photon emission from $|1_S\\rangle$ to $|0_S\\rangle$ into an initially vacuum electromagnetic field $|0_E\\rangle$ (Eqs. 5.34–5.42) and derive the relation $T_2 = 2T_1$.',
    lectureBlocks: [
      {
        id: 'lec55b-deriv',
        kind: 'prose',
        title: '5.5.2 Amplitude Damping Channel',
        body: 'Consider a two-level atom with ground state $|0_S\\rangle$ and excited state $|1_S\\rangle$ coupled to the electromagnetic field initially in the $0$-photon vacuum $|0_E\\rangle$. In a small time interval $\\Delta t$, an excited atom spontaneously emits a photon ($|1_E\\rangle$) with probability $p$ and remains excited with probability $1-p$, while $|0_S\\rangle$ stays in the ground state (Eqs. 5.34–5.36). Tracing out $E$ yields two Kraus operators $\\hat{E}_0, \\hat{E}_1$ (Eqs. 5.37–5.38), density-matrix map Eq. (5.39), and completeness Eq. (5.42).',
        equations: [
          {
            number: 'Eq. (5.34)–(5.35)',
            latex:
              '|0_S 0_E\\rangle \\longrightarrow |0_S 0_E\\rangle, \\qquad |1_S 0_E\\rangle \\longrightarrow \\sqrt{p}\\,|0_S 1_E\\rangle + \\sqrt{1-p}\\,|1_S 0_E\\rangle',
          },
          {
            number: 'Eq. (5.36)',
            latex:
              'U_{SE} = |0_S 0_E\\rangle\\langle 0_S 0_E| + \\sqrt{p}\\,|0_S 1_E\\rangle\\langle 1_S 0_E| + \\sqrt{1-p}\\,|1_S 0_E\\rangle\\langle 1_S 0_E|',
          },
          {
            number: 'Eq. (5.37)–(5.38)',
            latex:
              '\\hat{E}_0 = |0_S\\rangle\\langle 0_S| + \\sqrt{1-p}\\,|1_S\\rangle\\langle 1_S| = \\begin{pmatrix} 1 & 0 \\\\ 0 & \\sqrt{1-p} \\end{pmatrix}, \\qquad \\hat{E}_1 = \\sqrt{p}\\,|0_S\\rangle\\langle 1_S| = \\begin{pmatrix} 0 & \\sqrt{p} \\\\ 0 & 0 \\end{pmatrix}',
          },
          {
            number: 'Eq. (5.39)',
            latex:
              '\\mathcal{E}(\\hat{\\rho}) = \\hat{E}_0\\hat{\\rho}\\hat{E}_0^\\dagger + \\hat{E}_1\\hat{\\rho}\\hat{E}_1^\\dagger = \\begin{pmatrix} \\rho_{00} + p\\rho_{11} & \\sqrt{1-p}\\,\\rho_{01} \\\\ \\sqrt{1-p}\\,\\rho_{10} & (1-p)\\rho_{11} \\end{pmatrix}',
          },
          {
            number: 'Eq. (5.42)',
            latex:
              '\\hat{E}_0^\\dagger\\hat{E}_0 + \\hat{E}_1^\\dagger\\hat{E}_1 = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1-p \\end{pmatrix} + \\begin{pmatrix} 0 & 0 \\\\ 0 & p \\end{pmatrix} = \\mathbb{I}',
          },
        ],
      },
      {
        id: 'lec55b-limit',
        kind: 'prose',
        title: 'Asymptotic Purification to Ground State',
        body: 'Applying the channel $n = t/\\Delta t$ times with $p = \\Gamma\\Delta t$ yields exponential decay of both excited-state population $\\rho_{11}$ and off-diagonal coherence $\\rho_{01}$ (Eq. 5.40). As $t \\to \\infty$, any initial state—even a maximally mixed state—relaxes into the pure ground state $|0\\rangle\\langle 0|$ (Eq. 5.41): zero-temperature dissipation cools and *purifies* the atom.',
        equations: [
          {
            number: 'Eq. (5.40)',
            latex:
              '\\begin{cases} \\rho_{11} \\longrightarrow \\rho_{11}(1-p)^n = \\rho_{11}\\left(1 - \\Gamma\\frac{t}{n}\\right)^n \\approx \\rho_{11}e^{-\\Gamma t} \\\\ \\rho_{01} \\longrightarrow \\rho_{01}(1-p)^{n/2} = \\rho_{01}\\left(1 - \\Gamma\\frac{t}{n}\\right)^{n/2} \\approx \\rho_{01}e^{-\\Gamma t/2} \\end{cases}',
          },
          {
            number: 'Eq. (5.41)',
            latex:
              '\\lim_{t\\to\\infty}\\mathcal{E}(\\hat{\\rho}) = \\begin{pmatrix} \\rho_{00} + \\rho_{11} & 0 \\\\ 0 & 0 \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}',
          },
        ],
      },
      {
        id: 'lec55b-times-box',
        kind: 'callout',
        label: 'Timescales · T₁ & T₂',
        title: 'Relaxation and Dephasing Times',
        bullets: [
          'The characteristic energy-decay time $T_1 \\equiv 1/\\Gamma$ is called the **relaxation time**.',
          'For pure amplitude damping, the off-diagonal decoherence time $T_2$ satisfies $T_2 = 2/\\Gamma = 2T_1$.',
          'Note that this model is not universal—many physical qubits experience extra pure dephasing so $T_2 \\ll T_1$.',
        ],
      },
      {
        id: 'lec55b-fig-5-5',
        kind: 'figure',
        label: 'Figure 5.5',
        title: 'Effect of Amplitude Damping Channel on the Bloch Sphere',
        imageUrl: '/assets/figures/ch5/fig-5-5-amplitude-damping.png',
        imageAlt:
          'Bloch sphere before and after amplitude damping shrinking upward toward the north pole |0>',
        imageCaption:
          'Figure 5.5: Effect of amplitude damping channel. The Bloch sphere shrinks towards the north pole ($|0\\rangle$). Figure from Nielsen and Chuang.',
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'l55b-hybrid',
        label: 'SymPy + NumPy Plot: T₁ Population vs. T₂ = 2T₁ Coherence Decay',
        engine: 'hybrid',
        description:
          'Verify Eq. (5.39) and Eq. (5.42) symbolically, and plot excited population exp(-Γt) versus coherence amplitude exp(-Γt/2) for amplitude damping.',
        code: `p, r00, r11 = symbols('p rho_00 rho_11', real=True)
r01 = symbols('rho_01', complex=True)
rho = Matrix([[r00, r01], [conjugate(r01), r11]])

E0 = Matrix([[1, 0], [0, sqrt(1 - p)]])
E1 = Matrix([[0, sqrt(p)], [0, 0]])

rho_out = simplify(E0*rho*E0.H + E1*rho*E1.H)
show_latex("\\\\mathcal{E}(\\\\hat{\\\\rho})\\\\text{ Eq. (5.39)}", rho_out)
verify("Eq. (5.39) verified", rho_out == Matrix([[r00 + p*r11, sqrt(1 - p)*r01], [sqrt(1 - p)*conjugate(r01), (1 - p)*r11]]))
verify("Eq. (5.42): E0† E0 + E1† E1 == I", simplify(E0.H*E0 + E1.H*E1) == I2)

gt = np.linspace(0.0, 5.0, 200)
pop_11 = np.exp(-gt)
coh_01 = np.exp(-gt / 2.0)

emit_plot(
    "Amplitude Damping Timescales: T_1 = 1/Gamma vs. T_2 = 2/Gamma = 2 T_1",
    "Dimensionless time Gamma * t = t / T_1",
    "Normalized decay factor",
    [
        {"name": "Population rho_11(t)/rho_11(0) = exp(-t/T_1)", "x": gt.tolist(), "y": pop_11.tolist(), "color": "#e11d48"},
        {"name": "Coherence |rho_01(t)/rho_01(0)| = exp(-t/2T_1)", "x": gt.tolist(), "y": coh_01.tolist(), "color": "#2563eb"},
    ]
)
`,
      },
    ],
  },
  {
    id: 'lec-5-5-c',
    numberLabel: 'Section 5.5.3',
    title: 'Depolarizing Channel',
    sectionId: '5.5',
    sectionTitle: '5.5 Noisy Quantum Channels',
    category: 'notes',
    pdfPageRef: 'pp. 99–100',
    equationRefs: 'Eq. (5.43)–(5.46), Fig. 5.6',
    summary:
      'Symmetric Pauli error channel with equal probability p/4 of X, Y, or Z errors, 4-dimensional ancilla dilation, uniform Bloch sphere deflation (Fig. 5.6), and asymptotic approach to I/2.',
    problemStatement:
      'Model an isotropic depolarizing channel in which $X$, $Y$, and $Z$ errors each occur with probability $p/4$ via a 4-dimensional environment (Eqs. 5.43–5.46), and visualize its uniform contraction of the Bloch sphere.',
    lectureBlocks: [
      {
        id: 'lec55c-model',
        kind: 'prose',
        title: '5.5.3 Symmetric Pauli-Error Model & Kraus Operators',
        body: 'In the depolarizing channel, a qubit suffers an $X$ (bit-flip), $Z$ (phase-flip), or $Y$ (combined bit-and-phase-flip, $\\hat{\\sigma}_y = i\\hat{\\sigma}_x\\hat{\\sigma}_z$) error, each with probability $p/4$, and remains untouched with probability $1 - 3p/4$. Coupling to a 4-dimensional environment initialized in $|0_E\\rangle$ sends $|\\psi\\rangle_S|0_E\\rangle \\to \\sqrt{1-3p/4}|\\psi\\rangle_S|0_E\\rangle + \\sqrt{p/4}(\\hat{\\sigma}_x|\\psi\\rangle_S|1_E\\rangle + \\hat{\\sigma}_y|\\psi\\rangle_S|2_E\\rangle + \\hat{\\sigma}_z|\\psi\\rangle_S|3_E\\rangle)$, directly yielding the four Kraus operators Eq. (5.43) and matrix evolution Eqs. (5.44)–(5.45).',
        equations: [
          {
            number: 'Eq. (5.43)',
            latex:
              '\\hat{E}_0 = \\sqrt{1 - 3p/4}\\,\\mathbb{I}, \\quad \\hat{E}_1 = \\sqrt{p/4}\\,\\hat{\\sigma}_x, \\quad \\hat{E}_2 = \\sqrt{p/4}\\,\\hat{\\sigma}_y, \\quad \\hat{E}_3 = \\sqrt{p/4}\\,\\hat{\\sigma}_z',
          },
          {
            number: 'Eq. (5.44)–(5.45)',
            latex:
              '\\mathcal{E}(\\hat{\\rho}) = (1 - 3p/4)\\hat{\\rho} + \\frac{p}{4}\\left(\\hat{\\sigma}_x\\hat{\\rho}\\hat{\\sigma}_x + \\hat{\\sigma}_y\\hat{\\rho}\\hat{\\sigma}_y + \\hat{\\sigma}_z\\hat{\\rho}\\hat{\\sigma}_z\\right) = \\begin{pmatrix} \\frac{p}{2} + (1-p)\\rho_{00} & (1-p)\\rho_{01} \\\\ (1-p)\\rho_{10} & 1 - \\frac{p}{2} - (1-p)\\rho_{00} \\end{pmatrix}',
          },
        ],
      },
      {
        id: 'lec55c-fig-5-6',
        kind: 'figure',
        label: 'Figure 5.6',
        title: 'Effect of Depolarizing Channel on the Bloch Sphere',
        imageUrl: '/assets/figures/ch5/fig-5-6-depolarizing.png',
        imageAlt: 'Bloch sphere contracting uniformly toward the origin under depolarizing noise',
        imageCaption:
          'Figure 5.6: Effect of depolarizing channel on the Bloch sphere. Figure from Nielsen and Chuang.',
      },
      {
        id: 'lec55c-steady',
        kind: 'prose',
        title: 'Long-Time Limit Toward the Maximally Mixed State',
        body: 'In Eq. (5.45), taking $p=1$ (or applying the channel repeatedly for many small steps so $(1-p)^n \\to 0$ with single-step $p \\to 1$ asymptotic behavior in Eq. 5.46) drives every qubit density matrix toward the maximally mixed center of the Bloch ball $\\mathbb{I}/2$ when $p=1$ (note Eq. 5.46 exhibits the asymptotic diagonal state after off-diagonals vanish).',
        equations: [
          {
            number: 'Eq. (5.46)',
            latex: '\\hat{\\rho} \\longrightarrow \\begin{pmatrix} p/2 & 0 \\\\ 0 & 1 - p/2 \\end{pmatrix}',
          },
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'l55c-sympy',
        label: 'SymPy: Depolarizing Matrix Eqs. (5.44)–(5.45) & Completeness',
        engine: 'sympy',
        description:
          'Verify Eq. (5.44) equals Eq. (5.45) and also equals the alternative convex mixture (p/2)I + (1-p)ρ̂.',
        code: `p, r00 = symbols('p rho_00', real=True)
r01 = symbols('rho_01', complex=True)
rho = Matrix([[r00, r01], [conjugate(r01), 1 - r00]])

E_ops = [sqrt(1 - 3*p/4)*I2, sqrt(p/4)*sx, sqrt(p/4)*sy, sqrt(p/4)*sz]
rho_544 = simplify(sum((E * rho * E.H for E in E_ops), zeros(2, 2)))
rho_545 = Matrix([[p/2 + (1 - p)*r00, (1 - p)*r01],
                  [(1 - p)*conjugate(r01), 1 - p/2 - (1 - p)*r00]])
rho_conv = simplify((p / 2) * I2 + (1 - p) * rho)

show_latex("\\\\mathcal{E}(\\\\hat{\\\\rho})\\\\text{ Eq. (5.45)}", rho_544)
verify("Eq. (5.44) matches Eq. (5.45)", simplify(rho_544 - rho_545) == zeros(2, 2))
verify("Eq. (5.44) also equals (p/2)I + (1-p)ρ", simplify(rho_544 - rho_conv) == zeros(2, 2))
verify("Completeness Σ E_k† E_k == I", simplify(sum((E.H * E for E in E_ops), zeros(2, 2))) == I2)
`,
      },
    ],
  },
  {
    id: 'lec-5-6-a',
    numberLabel: 'Section 5.6 (Part 1)',
    title: 'Quantum Measurement as a Quantum Operation',
    sectionId: '5.6',
    sectionTitle: '5.6 Quantum Measurement as a Quantum Operation',
    category: 'notes',
    pdfPageRef: 'p. 100',
    equationRefs: 'Eq. (5.47)–(5.48)',
    summary:
      'Framing conditional quantum measurement collapse ρ̂ → M_k ρ̂ M_k† / p_k as an unnormalized quantum operation E_k(ρ̂) followed by trace renormalization.',
    problemStatement:
      'Connect Postulate 4 (generalized measurement from Section 3.5) to the quantum operations formalism by defining the conditional measurement map $\\mathcal{E}_k(\\hat{\\rho}) \\equiv \\hat{M}_k\\hat{\\rho}\\hat{M}_k^\\dagger$.',
    lectureBlocks: [
      {
        id: 'lec56a-meas',
        kind: 'prose',
        title: '5.6 Conditional State Update via Measurement Operations',
        body: 'Recall Postulate 4 (Section 3.5): upon obtaining outcome $k$ under measurement operator $\\hat{M}_k$, the density operator transforms via Eq. (5.47). Defining the single-outcome quantum operation $\\mathcal{E}_k(\\hat{\\rho}) \\equiv \\hat{M}_k\\hat{\\rho}\\hat{M}_k^\\dagger$ makes clear that quantum measurement is itself a (trace-decreasing, conditional) quantum operation normalized by $\\mathrm{Tr}(\\mathcal{E}_k(\\hat{\\rho})) = p_k$ (Eq. 5.48).',
        equations: [
          {
            number: 'Eq. (5.47)',
            latex:
              '\\hat{\\rho} \\to \\frac{\\hat{M}_k\\hat{\\rho}\\hat{M}_k^\\dagger}{p_k}, \\qquad \\text{where } p_k = \\mathrm{Tr}(\\hat{\\rho}\\hat{M}_k^\\dagger\\hat{M}_k)',
          },
          {
            number: 'Eq. (5.48)',
            latex: '\\hat{\\rho} \\to \\frac{\\mathcal{E}_k(\\hat{\\rho})}{\\mathrm{Tr}(\\mathcal{E}_k(\\hat{\\rho}))}',
          },
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'l56a-sympy',
        label: 'SymPy: Generalized Measurement Map Eq. (5.48)',
        engine: 'sympy',
        description:
          'Verify Eq. (5.48) for weak-measurement (POVM) operators M_0 = diag(1, sqrt(1-p)) and M_1 = diag(0, sqrt(p)) on an arbitrary qubit density matrix.',
        code: `p, r00 = symbols('p rho_00', positive=True)
r01 = symbols('rho_01', complex=True)
rho = Matrix([[r00, r01], [conjugate(r01), 1 - r00]])

M0 = Matrix([[1, 0], [0, sqrt(1 - p)]])
M1 = Matrix([[0, 0], [0, sqrt(p)]])

E0_rho = M0 * rho * M0.H
E1_rho = M1 * rho * M1.H
p0_val = simplify(trace(E0_rho))
p1_val = simplify(trace(E1_rho))

show_latex("p_0 = \\\\mathrm{Tr}(\\\\mathcal{E}_0(\\\\hat{\\\\rho}))", p0_val)
show_latex("\\\\hat{\\\\rho}'_{\\\\text{outcome }0}", simplify(E0_rho / p0_val))
verify("Outcome probabilities sum to 1: p0 + p1 == 1", simplify(p0_val + p1_val) == 1)
verify("Completeness M0†M0 + M1†M1 == I", simplify(M0.H*M0 + M1.H*M1) == I2)
`,
      },
    ],
  },
  {
    id: 'lec-5-6-b',
    numberLabel: 'Section 5.6 (Part 2)',
    title: 'Projective Collapse, Non-Selective Measurements & Kraus Interpretation',
    sectionId: '5.6',
    sectionTitle: '5.6 Quantum Measurement as a Quantum Operation',
    category: 'notes',
    pdfPageRef: 'p. 101',
    equationRefs: 'Eq. (5.50)–(5.53)',
    summary:
      'Reducing Eqs. (5.48)–(5.49) to projective measurements, averaging over unread measurement outcomes to obtain Eq. (5.53), and interpreting noisy quantum channels as unmonitored environmental measurements.',
    problemStatement:
      'Specialize the measurement formalism to projective measurements (Eqs. 5.50–5.52) and show how ignoring the outcome of a generalized measurement produces the Kraus operator-sum statistical mixture Eq. (5.53).',
    lectureBlocks: [
      {
        id: 'lec56b-proj',
        kind: 'prose',
        title: 'Projective Measurements & Unread Outcomes',
        body: 'For projective measurements (Chapter 1.2.1) with $\\hat{M}_k = |k\\rangle\\langle k|$, Eqs. (5.48)–(5.49) recover standard basis completeness, Born probabilities, and collapse (Eqs. 5.50–5.52). Now suppose the measurement is performed *without recording the outcome $k$*: our best state assignment is the probability-weighted statistical mixture over all outcomes, yielding Eq. (5.53).',
        equations: [
          {
            number: 'Eq. (5.50)–(5.52)',
            latex:
              '\\sum_k |k\\rangle\\langle k| = \\hat{\\mathbb{I}}, \\qquad p_k = \\langle k|\\hat{\\rho}|k\\rangle, \\qquad \\hat{\\rho} \\longrightarrow |k\\rangle\\langle k|',
          },
          {
            number: 'Eq. (5.53)',
            latex:
              '\\hat{\\rho}’ = \\sum_k p_k \\frac{\\hat{M}_k\\hat{\\rho}\\hat{M}_k^\\dagger}{p_k} = \\sum_k \\hat{M}_k\\hat{\\rho}\\hat{M}_k^\\dagger',
          },
        ],
      },
      {
        id: 'lec56b-callout',
        kind: 'callout',
        label: 'Physical Interpretation',
        title: 'Physical Interpretation of Operator Sum Representation',
        body: 'This gives a deep physical interpretation of quantum operations: they are **statistical mixtures of the results of measurements made on a quantum state when the measurement outcomes are unknown** (Eq. 5.53). Seen in this light, noisy quantum channels make immediate physical sense: the environment continuously monitors ("measures") the system, and because we do not observe the environmental outcomes, we obtain the statistical mixture described by the operator-sum representation Eq. (5.18).',
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'l56b-sympy',
        label: 'SymPy: Non-Selective Measurement Equals Dephasing',
        engine: 'sympy',
        description:
          'Verify Eq. (5.53) for an unrecorded projective measurement in {|0>, |1>} vs. {|+>, |->}: non-selective measurement wipes out off-diagonal coherence in the measured basis.',
        code: `r00, r01 = symbols('rho_00 rho_01', real=True)
rho = Matrix([[r00, r01], [r01, 1 - r00]])

# Unrecorded Z measurement: Eq. (5.53) with P0 = |0><0|, P1 = |1><1|
P0, P1 = ket0*bra0, ket1*bra1
rho_unrec_z = simplify(P0*rho*P0 + P1*rho*P1)
show_latex("\\\\hat{\\\\rho}'_{\\\\text{unrecorded } Z}", rho_unrec_z)
verify("Unrecorded Z measurement erases off-diagonal coherence", rho_unrec_z[0, 1] == 0)

# Unrecorded X measurement: P+ = |+><+|, P- = |-><-|
Pp, Pm = ket_plus*ket_plus.H, ket_minus*ket_minus.H
rho_unrec_x = simplify(Pp*rho*Pp + Pm*rho*Pm)
show_latex("\\\\hat{\\\\rho}'_{\\\\text{unrecorded } X}", rho_unrec_x)
verify("Unrecorded X measurement sets Z polarization to 0 (rho_00' == rho_11' == 1/2)",
       rho_unrec_x[0, 0] == Rational(1, 2) and rho_unrec_x[1, 1] == Rational(1, 2))
`,
      },
    ],
  },
  {
    id: 'lec-5-7',
    numberLabel: 'Section 5.7',
    title: 'Quantum State Tomography (Single & Multi-Qubit)',
    sectionId: '5.7',
    sectionTitle: '5.7 Quantum State Tomography',
    category: 'notes',
    pdfPageRef: 'pp. 101–105',
    equationRefs: 'Eq. (5.54)–(5.68), Fig. 5.7–5.9',
    summary:
      'Experimental state reconstruction from repeated Pauli measurements: direct inversion (Eq. 5.64), binomial-to-Gaussian likelihood approximations (Fig. 5.7), Maximum Likelihood Estimation with Hilbert–Schmidt prior (Fig. 5.8), Kullback–Leibler divergence minimization (Fig. 5.9), and n-qubit Pauli expansion.',
    problemStatement:
      'Reconstruct an unknown quantum state $\\hat{\\rho}$ from finite ensembles of identically prepared copies via Direct Inversion and Maximum Likelihood Estimation (MLE) with KL-divergence projection onto the physical Bloch ball.',
    lectureBlocks: [
      {
        id: 'lec57-single',
        kind: 'prose',
        title: '5.7.1 Single Qubit State Tomography & Binomial Statistics',
        body: 'Because a single copy of $\\hat{\\rho}$ cannot distinguish non-orthogonal states like $|0\\rangle$ and $|+\\rangle$, state tomography repeats preparation and measures along the three Bloch axes using $\\hat{\\sigma}_m = \\vec{\\sigma}\\cdot\\vec{m}$ (Eqs. 5.54–5.58). Measuring $N_m = N_{m+} + N_{m-}$ copies yields sample mean $\\langle\\langle\\hat{\\sigma}_m\\rangle\\rangle$ (Eq. 5.59) and binomial statistical uncertainty Eq. (5.60). Across all three axes, exact measurement counts follow the product binomial likelihood Eq. (5.61), which for large $N$ with $Np(1-p)$ large approaches a Gaussian (Eqs. 5.62–5.63; Footnote 5; Fig. 5.7).',
        equations: [
          {
            number: 'Eq. (5.54)–(5.55)',
            latex:
              'v_i = \\langle\\sigma_i\\rangle = \\mathrm{Tr}(\\hat{\\rho}\\hat{\\sigma}_i), \\qquad \\hat{\\rho} = \\frac{1}{2}\\left(\\mathrm{Tr}(\\hat{\\rho})\\mathbb{I} + \\mathrm{Tr}(\\hat{\\rho}\\hat{\\sigma}_x)\\hat{\\sigma}_x + \\mathrm{Tr}(\\hat{\\rho}\\hat{\\sigma}_y)\\hat{\\sigma}_y + \\mathrm{Tr}(\\hat{\\rho}\\hat{\\sigma}_z)\\hat{\\sigma}_z\\right)',
          },
          {
            number: 'Eq. (5.56)–(5.58)',
            latex:
              '\\langle\\hat{\\sigma}_m\\rangle = \\mathrm{Tr}(\\hat{\\sigma}_m\\hat{\\rho}) = \\vec{m}\\cdot\\vec{v}, \\qquad p_{\\vec{m}\\pm} = \\frac{1}{2}(1 \\pm \\vec{m}\\cdot\\vec{v})',
          },
          {
            number: 'Eq. (5.59)–(5.60)',
            latex:
              '\\langle\\langle\\hat{\\sigma}_m\\rangle\\rangle = \\frac{N_{m+} - N_{m-}}{N_m}, \\qquad \\Delta\\langle\\langle\\hat{\\sigma}_m\\rangle\\rangle = \\frac{2\\sqrt{N_{m+}N_{m-}}}{N_m^{3/2}}',
          },
          {
            number: 'Eq. (5.61)',
            latex:
              '\\mathcal{P}(N_{x+},N_{x-},N_{y+},N_{y-},N_{z+},N_{z-}\\mid\\hat{\\rho}) = \\prod_{i\\in\\{x,y,z\\}}\\binom{N_i}{N_{i+}}\\left(\\frac{1+v_i}{2}\\right)^{N_{i+}}\\left(\\frac{1-v_i}{2}\\right)^{N_{i-}}',
          },
          {
            number: 'Eq. (5.62)–(5.63)',
            latex:
              '\\mathcal{P}(r) = \\binom{N}{r}p^r(1-p)^{N-r} \\approx \\frac{1}{\\sqrt{2\\pi\\sigma^2}}\\exp\\!\\left\\{-\\frac{(r-\\mu)^2}{2\\sigma^2}\\right\\}, \\qquad \\mathcal{P}(\\dots\\mid\\hat{\\rho}) \\propto \\prod_{i\\in\\{x,y,z\\}}\\exp\\!\\left\\{-\\frac{(N_{i+}-\\mu_{i+})^2}{2\\sigma_{i+}^2}\\right\\}',
          },
        ],
      },
      {
        id: 'lec57-fig-5-7',
        kind: 'figure',
        label: 'Figure 5.7',
        title: 'Binomial Distribution vs. Gaussian Approximation',
        imageUrl: '/assets/figures/ch5/fig-5-7-binomial-gaussian.png',
        imageAlt:
          'Side-by-side comparison of binomial B(N, 0.5) and Gaussian N(Np, Np(1-p)) for N=5 and N=40',
        imageCaption:
          'Figure 5.7: Binomial distribution (blue) approximates Gaussian distribution (red, dashed) as $N$ increases. Plots shown for $p = 0.5$ (left $N=5$, right $N=40$).',
      },
      {
        id: 'lec57-di-mle',
        kind: 'prose',
        title: 'Direct Inversion vs. Maximum Likelihood Estimation (MLE)',
        body: 'In **Direct Inversion**, each axis expectation is estimated directly as $\\vec{v}_{\\text{DI}}$ (Eq. 5.64), which globally maximizes Eq. (5.61). However, statistical noise for small sample sizes can push $\\|\\vec{v}_{\\text{DI}}\\| > 1$, generating an unphysical density matrix with negative eigenvalues! **Maximum Likelihood Estimation** remedies this via Bayes’ theorem (Eq. 5.65) and the flat Hilbert–Schmidt prior $\\mathcal{M}(\\hat{\\rho})$ (Eq. 5.66; Fig. 5.8). When $\\|\\vec{v}_{\\text{DI}}\\| > 1$, maximizing the log-likelihood within $\\|\\vec{v}\\| \\le 1$ is equivalent to minimizing the Kullback–Leibler divergence $\\mathcal{D}_{\\text{KL}}(\\vec{v}_{\\text{DI}}, \\vec{v})$ (Eq. 5.67; Fig. 5.9).',
        equations: [
          {
            number: 'Eq. (5.64)',
            latex:
              '\\vec{v}_{\\text{DI}} = \\left(\\frac{N_{x+} - N_{x-}}{N_x},\\; \\frac{N_{y+} - N_{y-}}{N_y},\\; \\frac{N_{z+} - N_{z-}}{N_z}\\right)^T',
          },
          {
            number: 'Eq. (5.65)–(5.66)',
            latex:
              '\\mathcal{L}(\\hat{\\rho}\\mid N_{x+},\\dots,N_{z-}) \\propto \\mathcal{M}(\\hat{\\rho})\\mathcal{P}(N_{x+},\\dots,N_{z-}\\mid\\hat{\\rho}), \\qquad \\mathcal{M}(\\hat{\\rho}) = \\begin{cases} \\text{const.} & \\text{if } \\|\\vec{v}\\| \\le 1, \\\\ 0 & \\text{if } \\|\\vec{v}\\| > 1. \\end{cases}',
          },
          {
            number: 'Eq. (5.67)',
            latex:
              '\\mathcal{D}_{\\text{KL}}(\\vec{v}_{\\text{DI}},\\vec{v}) = \\ln\\left(\\frac{\\mathcal{L}(\\vec{v}_{\\text{DI}})}{\\mathcal{L}(\\vec{v})}\\right) = \\sum_{i\\in\\{x,y,z\\}}\\left[N_{i+}\\ln\\left(\\frac{1 + v_{\\text{DI},i}}{1 + v_i}\\right) + N_{i-}\\ln\\left(\\frac{1 - v_{\\text{DI},i}}{1 - v_i}\\right)\\right]',
          },
        ],
      },
      {
        id: 'lec57-fig-5-8',
        kind: 'figure',
        label: 'Figure 5.8',
        title: 'Likelihood Function & Physical Bloch Ball Boundary',
        imageUrl: '/assets/figures/ch5/fig-5-8-likelihood-surface.png',
        imageAlt:
          '3D likelihood surface plotted over (vx, vy) showing unconstrained direct inversion peak outside the red Bloch sphere circle and constrained MLE point on the boundary',
        imageCaption:
          'Figure 5.8: Likelihood function Eq. (5.65) with Gaussian approximation Eq. (5.63) plotted against $(v_x, v_y)$. Red curve marks the physically valid Bloch sphere boundary $\\|\\vec{v}\\| \\le 1$: direct inversion peaks outside, while the Hilbert–Schmidt prior forces MLE onto the blue boundary point.',
      },
      {
        id: 'lec57-fig-5-9',
        kind: 'figure',
        label: 'Figure 5.9',
        title: 'Quantum State Tomography via D_KL Minimization',
        imageUrl: '/assets/figures/ch5/fig-5-9-tomography-dkl.png',
        imageAlt:
          '2D schematic of valid Bloch disk inside red boundary showing direct inversion vector outside and valid MLE vector minimizing D_KL inside',
        imageCaption:
          'Figure 5.9: Quantum state tomography when direct inversion $\\vec{v}_{\\text{DI}}$ falls outside the valid Bloch disk: find a valid $\\vec{v}$ minimizing $\\mathcal{D}_{\\text{KL}}(\\vec{v}_{\\text{DI}}, \\vec{v})$.',
      },
      {
        id: 'lec57-multi',
        kind: 'prose',
        title: '5.7.2 Multi-Qubit State Tomography',
        body: 'An arbitrary $n$-qubit density matrix expands in the $4^n$ tensor products of Pauli operators $\\hat{\\sigma}_0 = \\mathbb{I}, \\hat{\\sigma}_1 = \\hat{\\sigma}_x, \\hat{\\sigma}_2 = \\hat{\\sigma}_y, \\hat{\\sigma}_3 = \\hat{\\sigma}_z$ (Eq. 5.68). Because the number of required observables grows exponentially as $4^n - 1$, full state tomography becomes demanding even for a few qubits.',
        equations: [
          {
            number: 'Eq. (5.68)',
            latex:
              '\\hat{\\rho} = \\frac{1}{2^n}\\sum_{v_1,\\dots,v_n \\in \\{0,1,2,3\\}} \\mathrm{Tr}\\left(\\hat{\\sigma}_{v_1}\\otimes\\hat{\\sigma}_{v_2}\\otimes\\cdots\\otimes\\hat{\\sigma}_{v_n}\\,\\hat{\\rho}\\right)\\hat{\\sigma}_{v_1}\\otimes\\hat{\\sigma}_{v_2}\\otimes\\cdots\\otimes\\hat{\\sigma}_{v_n}',
          },
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'l57-numpy',
        label: 'NumPy + Plot: Direct Inversion vs. MLE KL-Minimization',
        engine: 'numpy',
        description:
          'Demonstrate an unphysical Direct Inversion vector ||v_DI|| > 1 from finite noisy counts and solve Eq. (5.67) by projected gradient optimization onto the unit Bloch ball ||v|| ≤ 1, plus compare Binomial vs. Gaussian curves (Fig. 5.7).',
        code: `# Example experimental counts along x, y, z with N=40 each near pure state (1/sqrt(3), 1/sqrt(3), 1/sqrt(3))
Nx, Ny, Nz = 40, 40, 40
Nxp, Nyp, Nzp = 34, 33, 35  # slightly inflated by finite sampling noise!
Nxm, Nym, Nzm = Nx - Nxp, Ny - Nyp, Nz - Nzp

v_DI = np.array([(Nxp - Nxm)/Nx, (Nyp - Nym)/Ny, (Nzp - Nzm)/Nz], dtype=float)
print("Direct inversion Bloch vector v_DI =", np.round(v_DI, 4), "norm =", round(np.linalg.norm(v_DI), 4))
verify("v_DI lies outside physical Bloch ball (||v_DI|| > 1)", np.linalg.norm(v_DI) > 1.0)

def d_kl(v):
    # Eq. (5.67) up to constant (negative log-likelihood to minimize)
    eps = 1e-12
    loss = 0.0
    for (Np, Nm, vdi, vi) in [(Nxp, Nxm, v_DI[0], v[0]), (Nyp, Nym, v_DI[1], v[1]), (Nzp, Nzm, v_DI[2], v[2])]:
        if Np > 0:
            loss += Np * np.log((1 + vdi) / max(eps, 1 + vi))
        if Nm > 0:
            loss += Nm * np.log((1 - vdi) / max(eps, 1 - vi))
    return float(loss)

# Projected gradient descent minimizing D_KL over ||v|| <= 1 - 1e-7
v = v_DI / (np.linalg.norm(v_DI) + 1e-6)
lr = 0.002
for _ in range(400):
    grad = np.array([
        -Nxp/(1 + v[0]) + Nxm/(1 - v[0]),
        -Nyp/(1 + v[1]) + Nym/(1 - v[1]),
        -Nzp/(1 + v[2]) + Nzm/(1 - v[2]),
    ])
    v = v - lr * grad
    nrm = np.linalg.norm(v)
    if nrm > 1.0 - 1e-9:
        v = v * (1.0 - 1e-9) / nrm

print("Constrained MLE vector v_MLE =", np.round(v, 4), "norm =", round(np.linalg.norm(v), 6))
verify("MLE satisfies physical Bloch constraint ||v_MLE|| <= 1", np.linalg.norm(v) <= 1.0 + 1e-8)

# Reconstruct Fig. 5.7 Binomial vs Gaussian for N=40, p=0.5
from math import comb
N_plot = 40
p_plot = 0.5
r_vals = np.arange(0, N_plot + 1)
binom_probs = np.array([comb(N_plot, int(r)) * (p_plot**r) * ((1-p_plot)**(N_plot-r)) for r in r_vals])
mu = N_plot * p_plot
sig = np.sqrt(N_plot * p_plot * (1 - p_plot))
gauss_probs = (1.0 / (np.sqrt(2*np.pi)*sig)) * np.exp(-((r_vals - mu)**2) / (2*sig**2))

emit_plot(
    "Fig. 5.7 Reproduction: Binomial B(N=40, p=0.5) vs. Gaussian Approximation",
    "r, number of '+' outcomes",
    "Probability P(r)",
    [
        {"name": "Binomial B(40, 0.5)", "x": r_vals.tolist(), "y": binom_probs.tolist(), "color": "#2563eb"},
        {"name": "Gaussian N(mu=20, sigma^2=10)", "x": r_vals.tolist(), "y": gauss_probs.tolist(), "color": "#e11d48"},
    ]
)
`,
      },
    ],
  },
  {
    id: 'lec-5-8',
    numberLabel: 'Section 5.8',
    title: 'Quantum Process Tomography & the χ-Matrix Representation',
    sectionId: '5.8',
    sectionTitle: '5.8 Quantum Process Tomography',
    category: 'notes',
    pdfPageRef: 'pp. 105–107',
    equationRefs: 'Eq. (5.69)–(5.80)',
    summary:
      'Characterizing an unknown quantum process E via the d²×d² Hermitian positive-semidefinite χ matrix, solving the linear inversion β χ = λ (d⁴−d² parameters), and diagonalizing χ to extract Kraus operators Ê_i.',
    problemStatement:
      'Fix a complete operator basis $\\{\\hat{A}_m\\}_{m=0}^{d^2-1}$ and an input density-matrix basis $\\{\\hat{\\rho}_j\\}_{j=1}^{d^2}$ to reconstruct the complex process matrix $\\chi$ from state tomography data and extract an explicit Kraus representation $\\{\\hat{E}_i\\}$.',
    lectureBlocks: [
      {
        id: 'lec58-chi-rep',
        kind: 'prose',
        title: '5.8 From Unknown Kraus Operators to the Measurable χ Matrix',
        body: 'Given a $d$-dimensional system ($d=2$ for a qubit), prepare $d^2$ linearly independent basis states $\\{\\hat{\\rho}_j\\}$, evolve each through the unknown channel $\\mathcal{E}(\\hat{\\rho}) = \\sum_i \\hat{E}_i\\hat{\\rho}\\hat{E}_i^\\dagger$ (Eq. 5.69), and reconstruct each output $\\mathcal{E}(\\hat{\\rho}_j)$ via state tomography. Expanding unknown Kraus operators in a fixed basis $\\{\\hat{A}_m\\}$ (e.g. $\\{\\mathbb{I}, \\hat{X}, \\hat{Y}, \\hat{Z}\\}$ for a qubit) turns Eq. (5.69) into the **chi-matrix representation** Eq. (5.71), governed by $d^4 - d^2$ real parameters after imposing the $d^2$ completeness constraints Eq. (5.72).',
        equations: [
          {
            number: 'Eq. (5.69)–(5.70)',
            latex: '\\mathcal{E}(\\hat{\\rho}) = \\sum_i \\hat{E}_i\\hat{\\rho}\\hat{E}_i^\\dagger, \\qquad \\hat{E}_i = \\sum_m a_{im}\\hat{A}_m',
          },
          {
            number: 'Eq. (5.71)',
            latex:
              '\\mathcal{E}(\\hat{\\rho}) = \\sum_m\\sum_n \\hat{A}_m\\hat{\\rho}\\hat{A}_n^\\dagger \\underbrace{\\left(\\sum_i a_{im}a_{in}^*\\right)}_{\\chi_{mn}} = \\sum_m\\sum_n \\hat{A}_m\\hat{\\rho}\\hat{A}_n^\\dagger \\chi_{mn}',
          },
          {
            number: 'Eq. (5.72)',
            latex: '\\mathbb{I} = \\sum_i \\hat{E}_i^\\dagger\\hat{E}_i = \\sum_{j,k} \\chi_{jk}\\hat{A}_k\\hat{A}_j',
          },
        ],
        bullets: [
          '**Footnote 6 (Hermiticity):** $\\chi_{mn} = \\sum_i a_{im}a_{in}^* = \\chi_{nm}^*$, so $\\chi^\\dagger = \\chi$.',
          '**Footnote 7 (Positive semidefiniteness):** For any $\\vec{v}\\in\\mathbb{C}^{d^2}$, $\\vec{v}^\\dagger\\chi\\vec{v} = \\sum_i |\\sum_m a_{im} v_m^*|^2 \\ge 0$.',
        ],
      },
      {
        id: 'lec58-determine-chi-e',
        kind: 'prose',
        title: 'Determining χ Experimentally & Extracting Ê_i',
        body: 'Expand both the measured outputs $\\mathcal{E}(\\hat{\\rho}_j) = \\sum_k \\lambda_{jk}\\hat{\\rho}_k$ (Eq. 5.73) and the known basis actions $\\hat{A}_m\\hat{\\rho}_j\\hat{A}_n^\\dagger = \\sum_k \\beta_{jk}^{mn}\\hat{\\rho}_k$ (Eq. 5.74). Linear independence gives the $d^4 \\times d^4$ linear system $\\sum_{m,n}\\beta_{jk}^{mn}\\chi_{mn} = \\lambda_{jk}$ (Eq. 5.75), inverted via $\\kappa = \\beta^{-1}$ (Eq. 5.76). Once $\\chi$ is found, diagonalizing $\\chi = U D U^\\dagger$ (Eqs. 5.77–5.79) immediately constructs the Kraus operators Eq. (5.80).',
        equations: [
          {
            number: 'Eq. (5.73)–(5.74)',
            latex:
              '\\mathcal{E}(\\hat{\\rho}_j) = \\sum_k \\lambda_{jk}\\hat{\\rho}_k, \\qquad \\hat{A}_m\\hat{\\rho}_j\\hat{A}_n^\\dagger = \\sum_k \\beta_{jk}^{mn}\\hat{\\rho}_k',
          },
          {
            number: 'Eq. (5.75)–(5.76)',
            latex:
              '\\sum_{m,n}\\beta_{jk}^{mn}\\chi_{mn} = \\lambda_{jk} \\implies \\chi_{mn} \\equiv \\sum_{j,k}\\kappa_{jk}^{mn}\\lambda_{jk} \\quad (\\kappa = \\beta^{-1})',
          },
          {
            number: 'Eq. (5.77)–(5.80)',
            latex:
              '\\chi_{mn} = \\sum_i U_{mi}d_i U_{ni}^* \\implies \\hat{E}_i = \\sqrt{d_i}\\sum_m U_{mi}\\hat{A}_m',
          },
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'l58-numpy',
        label: 'NumPy: Full 1-Qubit QPT Inversion & Kraus Extraction',
        engine: 'numpy',
        description:
          'Build the 16x16 beta superoperator matrix for Pauli basis {I, X, Y, Z} and density basis {|0><0|, |0><1|, |1><0|, |1><1|}, invert Eq. (5.76) on an amplitude-damping black box, and recover Kraus operators via Eq. (5.80).',
        code: `# Fixed operator basis A_m = {I, X, Y, Z} and matrix basis rho_k = E_{ab}
A_basis = [np_I2, np_sx, np_sy, np_sz]
rho_basis = [
    np.array([[1, 0], [0, 0]], dtype=complex),  # |0><0|
    np.array([[0, 1], [0, 0]], dtype=complex),  # |0><1|
    np.array([[0, 0], [1, 0]], dtype=complex),  # |1><0|
    np.array([[0, 0], [0, 1]], dtype=complex),  # |1><1|
]

# Assemble 16x16 beta matrix: row = (j, k), col = (m, n) in Eq. (5.74)
beta = np.zeros((16, 16), dtype=complex)
for j in range(4):
    for m in range(4):
        for n in range(4):
            M = A_basis[m] @ rho_basis[j] @ dag(A_basis[n])
            vec_M = M.reshape(4)  # directly coefficients in {|0><0|, |0><1|, |1><0|, |1><1|}
            for k in range(4):
                beta[4*j + k, 4*m + n] = vec_M[k]

kappa = np.linalg.inv(beta)

# True test channel: Amplitude damping with p = 0.36
p_val = 0.36
E0_true = np.array([[1, 0], [0, np.sqrt(1 - p_val)]], dtype=complex)
E1_true = np.array([[0, np.sqrt(p_val)], [0, 0]], dtype=complex)
lam_vec = np.zeros(16, dtype=complex)
for j in range(4):
    out_j = E0_true @ rho_basis[j] @ dag(E0_true) + E1_true @ rho_basis[j] @ dag(E1_true)
    lam_vec[4*j : 4*(j+1)] = out_j.reshape(4)

chi = (kappa @ lam_vec).reshape(4, 4)
print("Reconstructed chi matrix:\\n", np.round(chi, 4))
verify("chi is Hermitian", np.allclose(chi, dag(chi)))

evals, U = np.linalg.eigh(chi)
verify("chi is positive semidefinite", np.min(evals) > -1e-10)

# Extract Kraus operators Eq. (5.80)
kraus_rec = []
for i, d_i in enumerate(evals):
    if d_i > 1e-9:
        E_i = np.sqrt(d_i) * sum(U[m, i] * A_basis[m] for m in range(4))
        kraus_rec.append(E_i)

# Verify reconstructed Kraus operators reproduce channel action on random state
rng = np.random.default_rng(5)
psi_test = rng.normal(size=2) + 1j*rng.normal(size=2)
psi_test /= np.linalg.norm(psi_test)
rho_test = np.outer(psi_test, psi_test.conj())

out_true = E0_true @ rho_test @ dag(E0_true) + E1_true @ rho_test @ dag(E1_true)
out_rec = sum(E @ rho_test @ dag(E) for E in kraus_rec)
verify("Reconstructed Kraus operators Eq. (5.80) match true channel exactly", np.allclose(out_true, out_rec))
`,
      },
    ],
  },
  {
    id: 'lec-5-9',
    numberLabel: 'Section 5.9',
    title: 'References for Quantum Operations Formalism',
    sectionId: '5.9',
    sectionTitle: '5.9 References & Process Tomography Recipe',
    category: 'notes',
    pdfPageRef: 'p. 107',
    equationRefs: 'Literature Sources',
    summary:
      'Primary textbook and research references for operator-sum representations, quantum channels, quantum state tomography, and quantum process tomography.',
    problemStatement:
      'Primary textbook chapters, lecture notes, and research literature referenced in Chapter 5.',
    lectureBlocks: [
      {
        id: 'lec59-refs',
        kind: 'references',
        label: '5.9 References',
        title: 'Primary Sources for Chapter 5',
        bullets: [
          '1. **Operator Sum Representation, Quantum State and Process Tomography:** Nielsen and Chuang, Chapter 8.',
          '2. **Quantum Channels:** John Preskill’s Lecture Notes, Chapter 3 — http://theory.caltech.edu/~preskill/ph229/',
          '3. **Quantum State Tomography:** Roman Schmied, *Quantum state tomography of a single qubit: comparison of methods*, Journal of Modern Optics, 2016 Vol. 63, No. 18, 1744–1758 — http://dx.doi.org/10.1080/09500340.2016.1142018',
        ],
      },
    ],
    steps: [],
    solvers: [],
  },
];
