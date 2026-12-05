import { NotebookItem } from '../types';

export const LECTURE_NOTES: NotebookItem[] = [
  {
    id: 'lec-1-1-1',
    numberLabel: 'Section 1.1.1',
    title: 'Linear Vector Space, Basis & Hilbert Space',
    sectionId: '1.1',
    sectionTitle: '1.1 Mathematical Preliminaries',
    category: 'notes',
    pdfPageRef: 'pp. 7–8',
    equationRefs: 'Note 1.1.1–1.1.6, Eq. (1.1)',
    summary:
      'Dirac ket/bra notation, linear independence, basis expansion, Hilbert space inner product axioms, norm, global vs relative phase, and orthonormal sets.',
    problemStatement:
      'A physical state is represented mathematically by a vector in a Hilbert space. Physical observables are represented by operators acting in the space of states. Here we recap the essential properties of Hilbert spaces in the case of finite dimension.',
    epigraph: {
      quote: '“Quantum phenomena do not occur in a Hilbert space, they occur in a laboratory.”',
      attribution: '— Asher Peres, Quantum Theory: Concepts and Methods',
    },
    lectureBlocks: [
      {
        id: 'b-111',
        kind: 'note',
        label: 'Note 1.1.1',
        title: 'Linear vector spaces',
        body: 'A linear vector space is a set of elements, called vectors, which is closed under addition and multiplication by scalars. Using Dirac notation, the vectors are denoted by kets: $|\\psi\\rangle$. We can associate to each ket a vector in the dual space called bra: $\\langle\\psi|$. If $|\\psi\\rangle$ and $|\\phi\\rangle$ are part of a vector space, then $|\\psi\\rangle + |\\phi\\rangle$ and $\\alpha|\\psi\\rangle$ (for complex scalar $\\alpha$) also belong to the space. The bra dual to $c|\\psi\\rangle$ is $c^*\\langle\\psi|$.',
        bullets: [
          'A set of linearly independent vectors $\\{|\\psi_i\\rangle\\}$ satisfies $\\sum_k c_k|\\psi_k\\rangle = 0$ if and only if $c_k = 0,\\; \\forall k$.',
          'The dimension of the space $d$ is the maximum number of linearly independent vectors (also the smallest number of vectors that span the space).',
        ],
      },
      {
        id: 'b-112',
        kind: 'note',
        label: 'Note 1.1.2',
        title: 'Basis',
        body: 'A maximal set of linearly independent vectors in the space is called a basis (e.g. $\\{|\\phi_k\\rangle, k = 1,\\dots,d\\}$). Any vector in the space can be written as a linear superposition of the basis vectors: $|\\psi\\rangle = \\sum_k a_k|\\phi_k\\rangle$. To any vector we can associate a column vector of $d$ complex numbers $(a_1, a_2, \\dots, a_d)^T$. We restrict ourselves to bounded, finite-dimensional spaces.',
      },
      {
        id: 'b-113',
        kind: 'note',
        label: 'Note 1.1.3',
        title: 'Hilbert space',
        body: 'The Hilbert space is a linear vector space over complex numbers with an inner product.',
      },
      {
        id: 'b-114',
        kind: 'note',
        label: 'Note 1.1.4',
        title: 'Inner product',
        body: 'An inner product is an ordered mapping from a ket and a bra to a complex number $c = \\langle\\psi|\\phi\\rangle$ with the following properties (for $|\\phi\\rangle = c_1|\\phi_1\\rangle + c_2|\\phi_2\\rangle$):',
        bullets: [
          'Positivity: $\\langle\\psi|\\psi\\rangle \\ge 0$. Equality holds only for the zero vector $|\\psi\\rangle = 0$.',
          'Skew symmetry: $\\langle\\psi|\\phi\\rangle = \\langle\\phi|\\psi\\rangle^*$.',
          'Linearity (of kets): $\\langle\\psi|\\phi\\rangle = c_1\\langle\\psi|\\phi_1\\rangle + c_2\\langle\\psi|\\phi_2\\rangle$.',
          'Anti-linearity (of bras): $\\langle\\phi|\\psi\\rangle = c_1^*\\langle\\phi_1|\\psi\\rangle + c_2^*\\langle\\phi_2|\\psi\\rangle$.',
        ],
      },
      {
        id: 'b-115',
        kind: 'note',
        label: 'Note 1.1.5',
        title: 'Norm & Geometric Inequalities',
        body: 'The norm of a vector is $||\\,|\\psi\\rangle|| = \\sqrt{\\langle\\psi|\\psi\\rangle}$. Vectors are defined up to a global phase: if $|\\phi\\rangle = e^{i\\theta}|\\psi\\rangle$, then $\\langle\\phi|\\phi\\rangle = \\langle\\psi|\\psi\\rangle$ and $|\\phi\\rangle, |\\psi\\rangle$ are indistinguishable. Instead, relative phase is physically crucial: $|\\phi\\rangle + e^{i\\theta}|\\psi\\rangle \\ne |\\phi\\rangle + |\\psi\\rangle$.',
        bullets: [
          'Schwartz inequality: $|\\langle\\psi|\\phi\\rangle|^2 \\le \\langle\\psi|\\psi\\rangle\\langle\\phi|\\phi\\rangle$.',
          'Triangular inequality: $||\\,|\\psi\\rangle + |\\phi\\rangle|| \\le ||\\,|\\psi\\rangle|| + ||\\,|\\phi\\rangle||$ (equality holds iff $|\\psi\\rangle = c|\\phi\\rangle$).',
        ],
      },
      {
        id: 'b-116',
        kind: 'note',
        label: 'Note 1.1.6',
        title: 'Orthonormal set',
        body: 'A set of vectors $\\{|\\psi_k\\rangle\\}$ is orthonormal if for each pair the inner product $\\langle\\psi_i|\\psi_j\\rangle = \\delta_{ij}$, where the Kronecker delta is:',
        equations: [
          {
            number: '(1.1)',
            latex: '\\delta_{ij} = \\begin{cases} 1 & \\text{if } i = j, \\\\ 0 & \\text{if } i \\neq j. \\end{cases}',
          },
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec111-sympy',
        label: 'SymPy & NumPy: Inner Product & Inequalities',
        engine: 'hybrid',
        description:
          'Verify bra-ket inner product axioms, global vs relative phase norms, and the Schwartz & Triangular inequalities.',
        code: `# Test Notes 1.1.4 & 1.1.5 in 3D complex Hilbert space
psi = np.array([[1 + 1j], [2 - 0.5j], [-1j]], dtype=np.complex128)
phi = np.array([[0.5 - 1j], [1 + 2j], [2 + 0j]], dtype=np.complex128)

inner_psi_phi = (dag(psi) @ phi)[0, 0]
inner_phi_psi = (dag(phi) @ psi)[0, 0]
norm_psi = np.linalg.norm(psi)
norm_phi = np.linalg.norm(phi)

print(f"<psi|phi> = {inner_psi_phi:.4f}")
print(f"<phi|psi>* = {np.conj(inner_phi_psi):.4f}")

verify("Skew symmetry: <psi|phi> == <phi|psi>*", np.isclose(inner_psi_phi, np.conj(inner_phi_psi)))
verify("Schwartz inequality: |<psi|phi>|^2 <= <psi|psi><phi|phi>",
       np.abs(inner_psi_phi)**2 <= (norm_psi**2) * (norm_phi**2) + 1e-12)
verify("Triangular inequality: ||psi + phi|| <= ||psi|| + ||phi||",
       np.linalg.norm(psi + phi) <= norm_psi + norm_phi + 1e-12)

# Global vs relative phase
theta = 1.23
psi_global = np.exp(1j * theta) * psi
verify("Global phase preserves norm", np.isclose(np.linalg.norm(psi_global), norm_psi))

super_0 = (ket0 + ket1) / sqrt(2)
super_rel = (ket0 + exp(I * symbols('theta', real=True)) * ket1) / sqrt(2)
# Overlap with |+> depends on relative phase theta!
overlap_rel = trigsimp(Abs((dag(super_0) * super_rel)[0, 0])**2)
show_latex("|\\\\langle + | (|0\\\\rangle + e^{i\\\\theta}|1\\\\rangle)/\\\\sqrt{2} |^2", overlap_rel)
`,
      },
    ],
  },
  {
    id: 'lec-1-1-2',
    numberLabel: 'Section 1.1.2',
    title: 'Linear Operators & Matrix Representation',
    sectionId: '1.1',
    sectionTitle: '1.1 Mathematical Preliminaries',
    category: 'notes',
    pdfPageRef: 'pp. 8–9',
    equationRefs: 'Note 1.1.7, Eq. (1.2)–(1.4)',
    summary:
      'Linear operators as mappings on Hilbert space and constructing their d×d matrix elements A_ij = ⟨v_i|Â|v_j⟩.',
    problemStatement:
      'Because of linearity, an operator is completely characterized by its action on a basis, allowing us to associate a d×d square matrix of complex numbers with every linear operator.',
    lectureBlocks: [
      {
        id: 'b-117',
        kind: 'note',
        label: 'Note 1.1.7',
        title: 'Operator & Matrix Representation',
        body: 'An operator $\\hat{A}$ on a vector space is a mapping between two vectors in that space: $\\hat{A}|\\psi\\rangle = |\\phi\\rangle$. A linear operator satisfies:',
        equations: [
          {
            number: '(1.2)',
            latex: '\\hat{A}(c_1|\\psi_1\\rangle + c_2|\\psi_2\\rangle) = c_1\\hat{A}|\\psi_1\\rangle + c_2\\hat{A}|\\psi_2\\rangle.',
          },
        ],
      },
      {
        id: 'b-117-mat',
        kind: 'prose',
        body: 'Given an orthonormal basis $\\{|v_k\\rangle\\}$, the matrix representation of $\\hat{A}$ is a $d\\times d$ square matrix whose elements (in the $i$-th row and $j$-th column) are $A_{ij} = \\langle v_i|\\hat{A}|v_j\\rangle$. Writing $|\\psi\\rangle = \\sum_{j=1}^d a_j|v_j\\rangle$ and $|\\phi\\rangle = \\sum_{k=1}^d b_k|v_k\\rangle$, the action $\\hat{A}|\\psi\\rangle = |\\phi\\rangle$ gives:',
        equations: [
          {
            number: '(1.3)',
            latex: '\\sum_{j=1}^d \\hat{A} a_j |v_j\\rangle = \\sum_{k=1}^d b_k |v_k\\rangle.',
          },
          {
            number: '(1.4)',
            latex: '\\sum_{j=1}^d a_j \\underbrace{\\langle v_i|\\hat{A}|v_j\\rangle}_{A_{ij}} = \\sum_{k=1}^d b_k \\underbrace{\\langle v_i|v_k\\rangle}_{\\delta_{ik}} \\implies \\sum_{j=1}^d A_{ij} a_j = b_i.',
          },
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec112-sympy',
        label: 'SymPy: Basis Change & Matrix Elements',
        engine: 'sympy',
        description:
          'Compute matrix elements A_ij = ⟨v_i|Â|v_j⟩ in the Hadamard basis {|+⟩, |−⟩} and verify Eq. (1.4).',
        code: `# Operator A_hat = |0><0| + 2|0><1| + 3|1><0| - |1><1|
A_comp = Matrix([[1, 2], [3, -1]])
basis = [ket_plus, ket_minus]

# Matrix representation in {|+>, |->} basis using A_ij = <v_i | A | v_j>
A_had = Matrix(2, 2, lambda i, j: simplify((dag(basis[i]) * A_comp * basis[j])[0, 0]))
show_latex("A_{\\\\text{comp}}", A_comp)
show_latex("A_{\\\\text{Hadamard}}", A_had)

# Verify action on |psi> = a|+> + b|->
a, b = symbols('a b')
psi_comp = a * ket_plus + b * ket_minus
phi_comp = simplify(A_comp * psi_comp)
coeffs_had = simplify(A_had * Matrix([[a], [b]]))
phi_reconstructed = simplify(coeffs_had[0, 0] * ket_plus + coeffs_had[1, 0] * ket_minus)

verify("Eq. (1.4) matrix multiplication matches operator action", simplify(phi_comp - phi_reconstructed) == zeros(2, 1))
`,
      },
    ],
  },
  {
    id: 'lec-1-1-3',
    numberLabel: 'Section 1.1.3',
    title: 'Hermitian Operators & the Adjoint Operation',
    sectionId: '1.1',
    sectionTitle: '1.1 Mathematical Preliminaries',
    category: 'notes',
    pdfPageRef: 'pp. 9–10',
    equationRefs: 'Note 1.1.8–1.1.9, Eq. (1.8)–(1.9)',
    summary:
      'Definition of the Hermitian adjoint (dagger), matrix conjugate transpose, self-adjoint operators, and properties of Hermitian eigenvalues & eigenvectors.',
    problemStatement:
      'Observables in quantum mechanics correspond to Hermitian (self-adjoint) operators, which guarantee real measurement outcomes and complete orthonormal eigenbases.',
    lectureBlocks: [
      {
        id: 'b-118',
        kind: 'note',
        label: 'Note 1.1.8',
        title: 'Adjoint operation',
        body: 'The adjoint of an operator $\\hat{A}$ is denoted $\\hat{A}^\\dagger$. Acting on the dual space, it satisfies $\\langle(\\hat{A}^\\dagger\\psi)|\\phi\\rangle = \\langle\\psi|(\\hat{A}\\phi)\\rangle$ for all $|\\psi\\rangle, |\\phi\\rangle$. Using $\\langle\\phi|\\psi\\rangle = \\langle\\psi|\\phi\\rangle^*$, we write $\\langle\\phi|(\\hat{A}\\psi)\\rangle = \\langle\\phi|\\hat{A}|\\psi\\rangle$ and $\\langle(\\hat{A}\\phi)|\\psi\\rangle = \\langle\\phi|\\hat{A}^\\dagger|\\psi\\rangle$. In matrix representation, the adjoint is the conjugate transpose:',
        equations: [
          {
            number: '(1.8)',
            latex: '\\langle(\\hat{A}^\\dagger\\psi)|\\phi\\rangle = \\langle\\psi|(\\hat{A}\\phi)\\rangle, \\quad \\forall |\\psi\\rangle, |\\phi\\rangle.',
          },
          {
            number: '(1.9)',
            latex: '(\\hat{A}^\\dagger)_{ij} = \\langle i|\\hat{A}^\\dagger|j\\rangle = \\langle j|\\hat{A}|i\\rangle^* = (\\hat{A}^*)_{ji}.',
          },
        ],
      },
      {
        id: 'b-119',
        kind: 'note',
        label: 'Note 1.1.9',
        title: 'Self-adjoint or Hermitian',
        body: 'A self-adjoint or Hermitian operator operates on the same domain as $\\hat{A}^\\dagger$ with $\\langle\\psi|\\hat{A}|\\phi\\rangle = \\langle\\phi|\\hat{A}|\\psi\\rangle^*$, or in matrix representation $A_{ij} = A_{ji}^*$. In short, $\\hat{A} = \\hat{A}^\\dagger$.',
      },
      {
        id: 'b-herm-props',
        kind: 'callout',
        label: 'Properties of Hermitian operators',
        body: 'Every Hermitian operator on a $d$-dimensional Hilbert space satisfies two foundational spectral properties:',
        bullets: [
          '1. Every Hermitian operator of dimension $d$ always has $d$ (not necessarily distinct) real eigenvalues.',
          '2. The corresponding $d$ eigenvectors can always be chosen to form an orthonormal basis.',
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec113-sympy',
        label: 'SymPy: Adjoint Identity & Orthonormal Basis',
        engine: 'sympy',
        description:
          'Verify Eq. (1.8) ⟨A†ψ|φ⟩ = ⟨ψ|Aφ⟩ for an arbitrary non-Hermitian matrix, and Property 2 for a degenerate Hermitian matrix.',
        code: `# Verify Eq. (1.8) for a general non-Hermitian matrix A
A = Matrix([[1, 2*I], [-3, 4 - I]])
psi = Matrix([[1 + I], [2]])
phi = Matrix([[I], [1 - 2*I]])

lhs_18 = (dag(dag(A) * psi) * phi)[0, 0]
rhs_18 = (dag(psi) * (A * phi))[0, 0]
show_latex("\\\\langle A^\\\\dagger \\\\psi | \\\\phi \\\\rangle", simplify(lhs_18))
show_latex("\\\\langle \\\\psi | A \\\\phi \\\\rangle", simplify(rhs_18))
verify("Eq. (1.8) holds: <A†ψ|φ> == <ψ|Aφ>", simplify(lhs_18 - rhs_18) == 0)

# Property 2: Degenerate 3x3 Hermitian matrix still has 3 orthonormal eigenvectors
H_deg = Matrix([[2, 0, 0], [0, 1, I], [0, -I, 1]])
# Eigenvalues are 2, 2, 0!
evecs = []
for val, mult, vecs in H_deg.eigenvects():
    # Gram-Schmidt orthogonalization within eigenspace
    orth_vecs = sp.Matrix.orthogonalize(*vecs, normalize=True)
    evecs.extend(orth_vecs)

U = Matrix.hstack(*evecs)
verify("Degenerate Hermitian H has full orthonormal eigenbasis (U†U = I)", simplify(dag(U) * U - eye(3)) == zeros(3, 3))
`,
      },
    ],
  },
  {
    id: 'lec-1-1-4',
    numberLabel: 'Sections 1.1.4–1.1.5',
    title: 'Outer Products, Spectral Theorem & Unitary Diagonalization',
    sectionId: '1.1',
    sectionTitle: '1.1 Mathematical Preliminaries',
    category: 'notes',
    pdfPageRef: 'pp. 10–12',
    equationRefs: 'Note 1.1.10–1.1.12, Eq. (1.10)–(1.19)',
    summary:
      'Projectors, completeness relation, basis-independent trace, Spectral Theorem, commuting Hermitian theorem, and unitary diagonalization.',
    problemStatement:
      'Outer products define projection operators and spectral decompositions. Unitary operators preserve norms and transform Hermitian operators into diagonal form.',
    lectureBlocks: [
      {
        id: 'b-1110',
        kind: 'note',
        label: 'Note 1.1.10',
        title: 'Outer Product & Completeness',
        body: 'The outer product $|\\psi\\rangle\\langle\\phi|$ is an operator acting on kets: $(|\\psi\\rangle\\langle\\phi|)|\\alpha\\rangle = |\\psi\\rangle(\\langle\\phi|\\alpha\\rangle)$. A projection operator is defined as $\\hat{P}_i = |i\\rangle\\langle i|$ and obeys $\\hat{P}_i\\hat{P}_j = \\delta_{ij}\\hat{P}_i$. For any orthonormal basis, summing over all projectors yields the identity:',
        equations: [
          {
            number: '(1.10)–(1.11)',
            latex: '\\hat{P}_i = |i\\rangle\\langle i|, \\qquad \\sum_i |i\\rangle\\langle i| = \\mathbb{I}.',
          },
        ],
      },
      {
        id: 'b-1111',
        kind: 'note',
        label: 'Note 1.1.11',
        title: 'Trace',
        body: 'The trace of an operator is the sum of its diagonal elements, $\\mathrm{Tr}(\\hat{A}) = \\sum_i A_{ii}$ (Eq. 1.12), and is independent of the choice of basis.',
      },
      {
        id: 'b-1112',
        kind: 'theorem',
        label: 'Note 1.1.12 · Spectral Theorem',
        title: 'Spectral Decomposition of Hermitian Operators',
        body: 'Given a self-adjoint (Hermitian) operator $\\hat{A}$ on $\\mathcal{H}$, there exists an orthonormal basis of $\\mathcal{H}$ consisting of eigenvectors of $\\hat{A}$. Consequently, $\\hat{A}$ can be written as a linear combination of pairwise orthogonal projections (in this basis $\\hat{A}$ is diagonal):',
        equations: [
          {
            number: '(1.13)',
            latex: '\\hat{A} = \\sum_j a_j |v_j\\rangle\\langle v_j|, \\quad \\text{where } \\hat{A}|v_j\\rangle = a_j |v_j\\rangle.',
          },
        ],
      },
      {
        id: 'b-comm-thm',
        kind: 'theorem',
        label: 'Theorem',
        title: 'Commuting Self-Adjoint Operators Share Eigenvectors',
        body: 'If two self-adjoint (Hermitian) operators $\\hat{A}, \\hat{B}$ commute ($[\\hat{A}, \\hat{B}] = 0$), then they share a common set of eigenvectors. Proof: for eigenvectors $|a\\rangle, |a\'\\rangle$ of $\\hat{A}$ with eigenvalues $a, a\'$, evaluating $\\langle a|(\\hat{A}\\hat{B} - \\hat{B}\\hat{A})|a\'\\rangle = 0$ gives $(a - a\')\\langle a|\\hat{B}|a\'\\rangle = 0$. Whenever $a \\ne a\'$, off-diagonal elements $\\langle a|\\hat{B}|a\'\\rangle = 0$ vanish (Eq. 1.14).',
      },
      {
        id: 'b-115-unitary',
        kind: 'callout',
        label: '1.1.5 Unitary operators',
        body: 'An operator $\\hat{U}$ is unitary if $\\hat{U}\\hat{U}^\\dagger = \\hat{U}^\\dagger\\hat{U} = \\mathbb{I}$ (Eq. 1.15). Unitary operators preserve vector norms ($||\\hat{U}|\\psi\\rangle|| = ||\\,|\\psi\\rangle||$) and act as complex rotations. Arranging the orthonormal eigenvectors $\\{|\\lambda_i\\rangle\\}$ of a Hermitian operator $\\hat{A}$ column-wise gives $\\hat{U} = \\sum_{i=1}^d |\\lambda_i\\rangle\\langle i|$ (Eqs. 1.16–1.17), which diagonalizes $\\hat{A}$:',
        equations: [
          {
            number: '(1.18)–(1.19)',
            latex: '\\hat{\\Lambda} \\equiv \\hat{U}^\\dagger\\hat{A}\\hat{U} = \\mathrm{diag}(\\lambda_1, \\lambda_2, \\dots, \\lambda_d) \\iff \\hat{A} = \\hat{U}\\hat{\\Lambda}\\hat{U}^\\dagger.',
          },
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec114-sympy',
        label: 'SymPy: Trace, Spectral Theorem & Commutators',
        engine: 'sympy',
        description:
          'Verify basis invariance of Trace, Spectral Decomposition, and simultaneous diagonalization of commuting operators.',
        code: `A = Matrix([[2, 1 - I], [1 + I, 3]])
B = A**2 - 3*A + 2*I2  # commutes with A

# 1. Spectral decomposition
A_spec = zeros(2, 2)
P_sum = zeros(2, 2)
evecs = []
for val, mult, vecs in A.eigenvects():
    for v in vecs:
        u = v / v.norm()
        evecs.append(u)
        P = u * dag(u)
        P_sum += P
        A_spec += val * P

U = Matrix.hstack(*evecs)
A_diag = simplify(dag(U) * A * U)
B_diag = simplify(dag(U) * B * U)

show_latex("U^\\\\dagger A U", A_diag)
show_latex("U^\\\\dagger B U", B_diag)

verify("Completeness Σ |v_i><v_i| = I", simplify(P_sum - I2) == zeros(2, 2))
verify("Spectral theorem reproduces A", simplify(A_spec - A) == zeros(2, 2))
verify("Trace invariance Tr(A) == Tr(U†AU)", simplify(trace(A) - trace(A_diag)) == 0)
verify("Commuting B is simultaneously diagonal in U", B_diag.is_diagonal())
`,
      },
    ],
  },
  {
    id: 'lec-1-1-6',
    numberLabel: 'Section 1.1.6 (Part 1)',
    title: 'Function of a Diagonal Operator',
    sectionId: '1.1',
    sectionTitle: '1.1 Mathematical Preliminaries',
    category: 'notes',
    pdfPageRef: 'p. 13',
    equationRefs: 'Eq. (1.21)–(1.25)',
    summary:
      'Power-series definition of f(Â) and proof that for a diagonal Hermitian operator, f acts directly on its eigenvalues.',
    problemStatement:
      'Let $f(x)$ be an arbitrary analytic function with Taylor expansion $f(x) = \\sum_n c_n x^n$. Applying $f$ to an operator $\\hat{A}$ is defined via its power series:',
    lectureBlocks: [
      {
        id: 'b-116-def',
        kind: 'prose',
        body: 'We define the application of the function $f$ on an operator $\\hat{A}$ by:',
        equations: [
          {
            number: '(1.21)',
            latex: 'f(\\hat{A}) := \\sum_{n=0}^\\infty c_n \\hat{A}^n.',
          },
        ],
      },
      {
        id: 'b-116-diag',
        kind: 'prose',
        body: 'Using the spectral decomposition $\\hat{A} = \\sum_i \\lambda_i |\\lambda_i\\rangle\\langle\\lambda_i|$ and orthonormality $\\langle\\lambda_i|\\lambda_j\\rangle = \\delta_{ij}$, powers simplify cleanly to $\\hat{A}^n = \\sum_i \\lambda_i^n |\\lambda_i\\rangle\\langle\\lambda_i|$ (Eqs. 1.22–1.24). Substituting into Eq. (1.21) shows that $f$ acts solely on the eigenvalues in its eigenbasis:',
        equations: [
          {
            number: '(1.25)',
            latex: 'f(\\hat{A}) = \\sum_i \\left(\\sum_{n=0}^\\infty c_n \\lambda_i^n\\right)|\\lambda_i\\rangle\\langle\\lambda_i| = \\sum_i f(\\lambda_i)|\\lambda_i\\rangle\\langle\\lambda_i|.',
          },
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec116-sympy',
        label: 'SymPy & NumPy: Taylor Series vs Eigenvalue Action',
        engine: 'hybrid',
        description:
          'Verify Eq. (1.25) by comparing f(D) applied to diagonal entries against a truncated Taylor series.',
        code: `lam1, lam2 = symbols('lambda_1 lambda_2')
D = Matrix([[lam1, 0], [0, lam2]])
exp_D = exp(D)
show_latex("\\\\exp(D)", exp_D)
verify("exp(diag(λ₁, λ₂)) == diag(e^λ₁, e^λ₂)", exp_D == Matrix([[exp(lam1), 0], [0, exp(lam2)]]))

# Numeric Taylor series convergence check for D = diag(0.7, -1.2)
D_num = np.diag([0.7, -1.2])
taylor_sum = np.zeros((2, 2))
term = np.eye(2)
for n in range(25):
    taylor_sum += term
    term = term @ D_num / (n + 1)

exact = np.diag(np.exp([0.7, -1.2]))
print("Max |Taylor_25 - exact|:", np.max(np.abs(taylor_sum - exact)))
verify("25-term Taylor series matches exp(λ_i) (< 1e-14)", np.allclose(taylor_sum, exact, atol=1e-14))
`,
      },
    ],
  },
  {
    id: 'lec-1-1-6b',
    numberLabel: 'Section 1.1.6 (Part 2)',
    title: 'Function of a Non-Diagonal Operator via Unitary Similarity',
    sectionId: '1.1',
    sectionTitle: '1.1 Mathematical Preliminaries',
    category: 'notes',
    pdfPageRef: 'pp. 13–14',
    equationRefs: 'Eq. (1.26)–(1.28)',
    summary:
      'Computing f(Â) when Â = ÛB̂Û† is related to a diagonal operator B̂ by a unitary transformation.',
    problemStatement:
      'Eq. (1.25) applies directly only when the operator is diagonal. For a general non-diagonal Hermitian operator $\\hat{A}$ related to a diagonal operator $\\hat{B}$ via $\\hat{A} = \\hat{U}\\hat{B}\\hat{U}^\\dagger$, unitary invariance reduces $f(\\hat{A})$ to $\\hat{U}f(\\hat{B})\\hat{U}^\\dagger$.',
    lectureBlocks: [
      {
        id: 'b-116b-deriv',
        kind: 'prose',
        body: 'Because $\\hat{U}^\\dagger\\hat{U} = \\mathbb{I}$, every power satisfies $\\hat{A}^2 = (\\hat{U}\\hat{B}\\hat{U}^\\dagger)(\\hat{U}\\hat{B}\\hat{U}^\\dagger) = \\hat{U}\\hat{B}^2\\hat{U}^\\dagger$, and by induction $\\hat{A}^n = \\hat{U}\\hat{B}^n\\hat{U}^\\dagger$ (Eqs. 1.26–1.27). Summing the Taylor series yields:',
        equations: [
          {
            number: '(1.28)',
            latex: 'f(\\hat{A}) = \\sum_{n=0}^\\infty c_n \\hat{U}\\hat{B}^n\\hat{U}^\\dagger = \\hat{U}\\left(\\sum_{n=0}^\\infty c_n\\hat{B}^n\\right)\\hat{U}^\\dagger = \\hat{U}f(\\hat{B})\\hat{U}^\\dagger.',
          },
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec116b-sympy',
        label: 'SymPy: Unitary Similarity Identity Eq. (1.28)',
        engine: 'sympy',
        description:
          'Verify f(U B U†) = U f(B) U† symbolically for both exp(iθA) and A^5.',
        code: `theta = symbols('theta', real=True)
# Diagonal B = sz, U_y maps sz -> sy
U2 = Matrix([[1, 1], [I, -I]]) / sqrt(2)
A = simplify(U2 * sz * dag(U2))
show_latex("A = U_2 \\\\sigma_z U_2^\\\\dagger", A)
verify("U2 σ_z U2† equals σ_y (footnote 6)", A == sy)

lhs = simplify(exp(I * theta * A))
rhs = simplify(U2 * exp(I * theta * sz) * dag(U2))
show_latex("U_2 \\\\exp(i\\\\theta \\\\sigma_z) U_2^\\\\dagger", rhs)
verify("Eq. (1.28) holds: exp(iθ σ_y) == U2 exp(iθ σ_z) U2†", simplify(lhs - rhs) == zeros(2, 2))
`,
      },
    ],
  },
  {
    id: 'lec-1-2',
    numberLabel: 'Sections 1.2–1.2.1',
    title: 'The Four Postulates of Quantum Mechanics & Projective Measurements',
    sectionId: '1.2',
    sectionTitle: '1.2 Postulates of Quantum Mechanics',
    category: 'notes',
    pdfPageRef: 'pp. 14–16',
    equationRefs: 'Postulates 1–4, Eq. (1.29)–(1.40)',
    summary:
      'State representation, composite tensor-product systems, Schrödinger time evolution, von Neumann generalized measurement, and projective measurements.',
    problemStatement:
      'There are four main postulates that pure-state quantum mechanics is built upon, bridging Hilbert space vectors, composite systems, unitary dynamics, and laboratory measurement statistics.',
    lectureBlocks: [
      {
        id: 'b-post1',
        kind: 'postulate',
        label: 'Postulate 1',
        title: 'Description of the state of a system',
        body: 'To any physical system we can associate an abstract, complex vector space with an inner product, known as a Hilbert space $\\mathcal{H}$, such that the state of the system at any given instant in time $t$ can be described by a vector $|\\psi(t)\\rangle$ in this space. Vectors can be expanded in an orthonormal basis $|v\\rangle \\equiv \\sum_k v_k|k\\rangle$, have dual vectors $\\langle v| = |v\\rangle^\\dagger$, and are normalized $||\\,|v\\rangle|| = \\sqrt{\\langle v|v\\rangle} = 1$.',
      },
      {
        id: 'b-post2',
        kind: 'postulate',
        label: 'Postulate 2',
        title: 'Combining quantum systems',
        body: 'Given two quantum systems with respective Hilbert spaces $\\mathcal{H}_1$ and $\\mathcal{H}_2$, the combined quantum system has a Hilbert space $\\mathcal{H} = \\mathcal{H}_1 \\otimes \\mathcal{H}_2$ of dimension $d = d_1 \\times d_2$. Product vectors are denoted $|v_i\\rangle \\otimes |w_j\\rangle$ (or $|v_i, w_j\\rangle$), with inner product $\\langle v_i, w_j | v_k, w_l\\rangle = \\langle v_i|v_k\\rangle\\langle w_j|w_l\\rangle$.',
      },
      {
        id: 'b-post3',
        kind: 'postulate',
        label: 'Postulate 3',
        title: 'Time evolution (dynamics)',
        body: 'The time evolution of a closed system is described by a unitary transformation $\\hat{U}(t, t_0)$ on $|\\psi(t_0)\\rangle$, satisfying the Schrödinger equation with Hamiltonian $\\hat{H}$:',
        equations: [
          {
            number: '(1.29)–(1.31)',
            latex: '|\\psi(t)\\rangle = \\hat{U}(t,t_0)|\\psi(t_0)\\rangle, \\qquad i\\hbar\\frac{\\partial}{\\partial t}\\hat{U}(t,t_0) = \\hat{H}\\hat{U}(t,t_0), \\qquad i\\hbar\\frac{\\partial|\\psi(t)\\rangle}{\\partial t} = \\hat{H}|\\psi(t)\\rangle.',
          },
        ],
      },
      {
        id: 'b-post4-motiv',
        kind: 'prose',
        body: 'Motivating Postulate 4: given $|\\psi\\rangle = a|0\\rangle + b|1\\rangle$ (Eq. 1.32), the Born rule gives $|a|^2$ and $|b|^2$ in the computational basis, or $\\frac{1}{2}|a\\pm b|^2$ in the $|\\pm\\rangle$ basis (Eq. 1.33). The von Neumann measurement formalism generalizes this cleanly to arbitrary measurement operators.',
      },
      {
        id: 'b-post4',
        kind: 'postulate',
        label: 'Postulate 4',
        title: 'Measurement (von Neumann scheme)',
        body: 'Quantum measurements are described by a collection $\\{\\hat{M}_k\\}$ of measurement operators indexed by outcome $k$. Immediately before measurement in state $|\\psi\\rangle$, the outcome probability and post-measurement collapsed state are:',
        equations: [
          {
            number: '(1.34)–(1.36)',
            latex: 'p_k = \\langle\\psi|\\hat{M}_k^\\dagger\\hat{M}_k|\\psi\\rangle = ||\\hat{M}_k|\\psi\\rangle||^2 \\ge 0, \\qquad |\\psi\\rangle \\to \\frac{\\hat{M}_k|\\psi\\rangle}{\\sqrt{\\langle\\psi|\\hat{M}_k^\\dagger\\hat{M}_k|\\psi\\rangle}}, \\qquad \\sum_k \\hat{M}_k^\\dagger\\hat{M}_k = \\mathbb{I}.',
          },
        ],
      },
      {
        id: 'b-121',
        kind: 'note',
        label: 'Section 1.2.1',
        title: 'Special case: Projective Measurements',
        body: 'A projective measurement is described by a Hermitian observable $\\hat{M} = \\sum_k k\\hat{P}_k$ (Eq. 1.38), where $\\hat{P}_k \\equiv |k\\rangle\\langle k|$ projects onto the eigenspace with eigenvalue $k$. Outcome probabilities and post-measurement states simplify to:',
        equations: [
          {
            number: '(1.39)–(1.40)',
            latex: 'p_k = \\langle\\psi|\\hat{P}_k|\\psi\\rangle, \\qquad |\\psi\\rangle \\to \\frac{\\hat{P}_k|\\psi\\rangle}{\\sqrt{p_k}}.',
          },
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec12-sympy',
        label: 'SymPy: |±⟩ Basis Measurement & Tensor Inner Product',
        engine: 'sympy',
        description:
          'Verify Eq. (1.33) probabilities ½|a ± b|² via projective operators P_+ and P_−, plus Postulate 2 tensor inner products.',
        code: `a, b = symbols('a b')
psi = a*ket0 + b*ket1
P_plus = ket_plus * dag(ket_plus)
P_minus = ket_minus * dag(ket_minus)

p_plus = simplify((dag(psi) * P_plus * psi)[0, 0])
p_minus = simplify((dag(psi) * P_minus * psi)[0, 0])
show_latex("P_+", P_plus)
show_latex("p_+ = \\\\langle\\\\psi|P_+|\\\\psi\\\\rangle", p_plus)

verify("Completeness P_+ + P_- = I", simplify(P_plus + P_minus - I2) == zeros(2, 2))
verify("p_+ == (a*+b*)(a+b)/2", simplify(p_plus - conjugate(a + b)*(a + b)/2) == 0)
verify("p_- == (a*-b*)(a-b)/2", simplify(p_minus - conjugate(a - b)*(a - b)/2) == 0)

# Postulate 2 check: <v1, w1 | v2, w2> == <v1|v2><w1|w2>
from sympy.physics.quantum import TensorProduct
v1, v2 = ket_plus, ket0
w1, w2 = ket_minus, ket1
lhs_tp = simplify((dag(TensorProduct(v1, w1)) * TensorProduct(v2, w2))[0, 0])
rhs_tp = simplify((dag(v1) * v2)[0, 0] * (dag(w1) * w2)[0, 0])
verify("Postulate 2 tensor product inner product factorization", lhs_tp == rhs_tp)
`,
      },
    ],
  },
  {
    id: 'lec-1-2-2',
    numberLabel: 'Section 1.2.2',
    title: 'Measurement Statistics, Variance & Uncertainty Relations',
    sectionId: '1.2',
    sectionTitle: '1.2 Postulates of Quantum Mechanics',
    category: 'notes',
    pdfPageRef: 'p. 17',
    equationRefs: 'Eq. (1.41)–(1.42)',
    summary:
      'Expectation value, compatible observables, degeneracy, operator variance, and the Robertson–Heisenberg uncertainty relation.',
    problemStatement:
      'Although individual quantum measurement outcomes are indeterminate, we can compute exact expectation values, variances, and fundamental uncertainty bounds.',
    lectureBlocks: [
      {
        id: 'b-122-exp',
        kind: 'prose',
        body: 'The average or expectation value of an observable $\\hat{A}$ measured on a system in state $|\\psi\\rangle$ is:',
        equations: [
          {
            number: '(1.41)',
            latex: '\\langle\\hat{A}\\rangle = \\langle\\psi|\\hat{A}|\\psi\\rangle.',
          },
        ],
      },
      {
        id: 'b-122-unc',
        kind: 'callout',
        label: 'Uncertainty and Commutation Relations',
        bullets: [
          'Compatible Observables: Two observables $\\hat{A}, \\hat{B}$ are compatible if they commute, $[\\hat{A}, \\hat{B}] = 0$, and incompatible otherwise.',
          'Degeneracy: Two (or more) linearly independent eigenstates of $\\hat{A}$ with the same eigenvalue are called degenerate.',
          'Variance: Defining $\\Delta\\hat{A} = \\hat{A} - \\langle\\hat{A}\\rangle$, its variance is $\\langle\\Delta\\hat{A}^2\\rangle = \\langle\\hat{A}^2\\rangle - \\langle\\hat{A}\\rangle^2$.',
        ],
        equations: [
          {
            number: '(1.42)',
            latex: '\\langle\\Delta\\hat{A}^2\\rangle\\langle\\Delta\\hat{B}^2\\rangle \\ge \\frac{1}{4}\\left|\\langle[\\hat{A}, \\hat{B}]\\rangle\\right|^2.',
          },
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec122-sympy',
        label: 'SymPy: Variance & Uncertainty Bound Check',
        engine: 'sympy',
        description:
          'Verify ⟨Δσ_x²⟩⟨Δσ_y²⟩ ≥ ¼|⟨[σ_x, σ_y]⟩|² for any qubit state |ψ(θ, φ)⟩.',
        code: `theta, phi = symbols('theta phi', real=True)
psi = cos(theta/2)*ket0 + exp(I*phi)*sin(theta/2)*ket1

def exp_val(op):
    return trigsimp((dag(psi) * op * psi)[0, 0])

var_x = trigsimp(exp_val(sx**2) - exp_val(sx)**2)
var_y = trigsimp(exp_val(sy**2) - exp_val(sy)**2)
comm_xy_val = trigsimp(exp_val(comm(sx, sy)))
bound = trigsimp(Rational(1, 4) * Abs(comm_xy_val)**2)

show_latex("\\\\langle \\\\Delta \\\\sigma_x^2 \\\\rangle \\\\langle \\\\Delta \\\\sigma_y^2 \\\\rangle", trigsimp(var_x * var_y))
show_latex("\\\\frac{1}{4}|\\\\langle [\\\\sigma_x, \\\\sigma_y] \\\\rangle|^2", bound)

# Check across 25 random states on the Bloch sphere
rng = np.random.default_rng(7)
all_ok = True
for _ in range(25):
    th, ph = rng.uniform(0, np.pi), rng.uniform(0, 2*np.pi)
    lhs_num = float((var_x * var_y).subs({theta: th, phi: ph}).evalf())
    rhs_num = float(bound.subs({theta: th, phi: ph}).evalf())
    if lhs_num + 1e-12 < rhs_num:
        all_ok = False
verify("Uncertainty inequality Eq. (1.42) holds across all tested states", all_ok)
`,
      },
    ],
  },
  {
    id: 'lec-1-3',
    numberLabel: 'Sections 1.3–1.3.2',
    title: 'Time Evolution, Angular Momentum & Spin-1/2 Pauli Operators',
    sectionId: '1.3',
    sectionTitle: '1.3 Time Evolution & Spin-1/2',
    category: 'notes',
    pdfPageRef: 'pp. 17–19',
    equationRefs: 'Eq. (1.43)–(1.55)',
    summary:
      'Three formal cases of U(t,t₀) including the Dyson series, quantum angular momentum as the generator of rotations, and Spin-1/2 operators.',
    problemStatement:
      'Time evolution of a closed quantum system is governed by a unitary propagator U(t, t₀), classified into three Hamiltonian cases. Connecting unitary transformations to rotations yields the angular momentum commutation algebra and spin-1/2 Pauli operators.',
    lectureBlocks: [
      {
        id: 'b-13-cases',
        kind: 'callout',
        label: 'Time Evolution of Closed Quantum Systems',
        body: 'The unitary propagator satisfies $|\\psi(t)\\rangle = \\hat{U}(t,t_0)|\\psi(t_0)\\rangle$ (Eq. 1.43), $i\\hbar\\partial_t\\hat{U} = \\hat{H}\\hat{U}$ (Eq. 1.44), and composition $\\hat{U}(t,t_0) = \\hat{U}(t,t_1)\\hat{U}(t_1,t_0)$ (Eq. 1.45). Its formal solution falls into three cases:',
        equations: [
          {
            number: '(1.46) Case 1 (Time-independent H)',
            latex: '\\hat{U}(t,t_0) = \\exp\\left\\{-\\frac{i}{\\hbar}\\hat{H}(t - t_0)\\right\\}',
          },
          {
            number: '(1.47) Case 2 (Commuting H(t))',
            latex: '\\hat{U}(t,t_0) = \\exp\\left\\{-\\frac{i}{\\hbar}\\int_{t_0}^t \\hat{H}(t\')dt\'\\right\\}',
          },
          {
            number: '(1.48) Case 3 (Dyson series)',
            latex: '\\hat{U}(t,t_0) = \\mathbb{I} + \\sum_{n=1}^\\infty \\left(-\\frac{i}{\\hbar}\\right)^n \\int_{t_0}^t dt_1 \\int_{t_0}^{t_1} dt_2 \\cdots \\int_{t_0}^{t_{n-1}} dt_n\\, \\hat{H}(t_1)\\hat{H}(t_2)\\cdots\\hat{H}(t_n)',
          },
        ],
      },
      {
        id: 'b-131-rot',
        kind: 'prose',
        label: '1.3.1 QM angular momentum as the generator of rotation',
        body: 'Defining an infinitesimal rotation of angle $\\delta\\phi$ around axis $\\hat{n}$ as $U_n(\\delta\\phi) = \\mathbb{I} - \\frac{i}{\\hbar}\\delta\\phi\\,\\vec{J}\\cdot\\hat{n}$ (Eq. 1.49), repeating $N\\to\\infty$ steps of $\\delta\\phi = \\phi/N$ yields a finite rotation (Eq. 1.50): $U_z(\\phi) = \\lim_{N\\to\\infty}(\\mathbb{I} - \\frac{i}{\\hbar}\\frac{\\phi}{N}J_z)^N = \\exp(-\\frac{i}{\\hbar}J_z\\phi)$. Matching $U_x(\\epsilon)U_y(\\epsilon) - U_y(\\epsilon)U_x(\\epsilon) = U_z(\\epsilon^2) - \\mathbb{I}$ (Eq. 1.51) yields the angular momentum commutation relations:',
        equations: [
          {
            number: '(1.52)',
            latex: '[J_i, J_j] = i\\hbar\\epsilon_{ijk}J_k.',
          },
        ],
      },
      {
        id: 'b-131-props',
        kind: 'callout',
        label: 'Rotation properties',
        bullets: [
          'Identity: $\\exists\\, I$ such that $IU = UI = U$.',
          'Closure: $U_1 U_2$ is also a rotation $U_3$.',
          'Inverse: $\\exists\\, U^{-1}$ such that $UU^{-1} = I$.',
          'Associativity: $(U_1 U_2)U_3 = U_1(U_2 U_3)$.',
        ],
      },
      {
        id: 'b-132-spin',
        kind: 'prose',
        label: '1.3.2 Spin 1/2 and Pauli Operators',
        body: 'The lowest non-trivial dimension satisfying Eq. (1.52) is $d = 2$. Spin angular momentum $\\vec{S}$ for a two-level system is represented by $S_{x,y,z} = \\frac{\\hbar}{2}\\sigma_{x,y,z}$ (Eqs. 1.53–1.55), where $|0\\rangle, |1\\rangle$ are eigenstates of $S_z$ with eigenvalues $\\pm\\hbar/2$.',
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec13-numpy',
        label: 'NumPy & SymPy: Rotation Limit & [S_i, S_j]',
        engine: 'hybrid',
        description:
          'Verify Eq. (1.50) finite rotation limit (I - iφ J_z/(Nħ))^N → exp(-iφ J_z/ħ) and Eq. (1.52) commutation.',
        code: `# Verify Eq. (1.50) finite rotation limit numerically for phi = pi/3
phi_val = np.pi / 3
Jz_over_hbar = 0.5 * np_sz
exact_Uz = np.cos(phi_val/2)*np_I2 - 1j*np.sin(phi_val/2)*np_sz

for N in [10, 100, 2000]:
    step = np_I2 - 1j * (phi_val / N) * Jz_over_hbar
    approx_Uz = np.linalg.matrix_power(step, N)
    err = np.max(np.abs(approx_Uz - exact_Uz))
    print(f"N = {N:4d} -> max error vs exp(-i φ J_z/ħ): {err:.3e}")

verify("N=2000 infinitesimal steps converge (< 1e-3)", err < 1e-3)

# Verify Eq. (1.52) for S_i = (hbar/2) * sigma_i (hbar = 1)
Sx, Sy, Sz = sx/2, sy/2, sz/2
verify("[Sx, Sy] == i * Sz", comm(Sx, Sy) == I * Sz)
verify("[Sy, Sz] == i * Sx", comm(Sy, Sz) == I * Sx)
verify("[Sz, Sx] == i * Sy", comm(Sz, Sy) == -I * Sx and comm(Sz, Sx) == I * Sy)
`,
      },
    ],
  },
  {
    id: 'lec-1-3-3',
    numberLabel: 'Section 1.3.3',
    title: 'Pauli Operator Properties, Two-Level Systems & Bloch Sphere',
    sectionId: '1.3',
    sectionTitle: '1.3 Time Evolution & Spin-1/2',
    category: 'notes',
    pdfPageRef: 'pp. 19–20',
    equationRefs: 'Eq. (1.56)–(1.65), Fig. 1.1',
    summary:
      'Summary of Pauli operator identities, computational qubit basis vectors, Bloch sphere parametrization (θ, φ), and pure vs mixed states.',
    problemStatement:
      'After defining the Pauli matrices in Example 1.10, we summarize their algebraic identities and introduce the geometric Bloch sphere representation of any pure two-level state.',
    visualizer: {
      type: 'bloch-sphere',
      initialTheta: Math.PI / 3,
      initialPhi: Math.PI / 4,
      hamiltonianPreset: 'static-bloch',
      caption: 'Figure 1.1 Interactive Bloch Sphere: Polar angle θ and azimuthal phase φ map every pure qubit state to the unit sphere surface.',
    },
    lectureBlocks: [
      {
        id: 'b-pauli-box',
        kind: 'callout',
        label: 'Pauli Operators Summary',
        body: 'The Pauli operators obey the following fundamental identities (Eqs. 1.56–1.63):',
        equations: [
          {
            number: '(1.56)–(1.58)',
            latex: '\\sigma_i^2 = \\mathbb{I}, \\qquad \\{\\sigma_i, \\sigma_j\\} = 2\\delta_{ij}\\mathbb{I}, \\qquad [\\sigma_i, \\sigma_j] = 2i\\epsilon_{ijk}\\sigma_k',
          },
          {
            number: '(1.59)–(1.63)',
            latex: '\\sigma_i^\\dagger = \\sigma_i = \\sigma_i^{-1}, \\quad \\mathrm{Tr}(\\sigma_i) = 0, \\quad \\det(\\sigma_i) = -1, \\quad \\sigma_i\\sigma_j = \\delta_{ij}\\mathbb{I} + i\\epsilon_{ijk}\\sigma_k.',
          },
        ],
      },
      {
        id: 'b-133-qubit',
        kind: 'prose',
        label: '1.3.3 Two level systems',
        body: 'The computational basis states of a qubit are $|0\\rangle = \\binom{1}{0}$ and $|1\\rangle = \\binom{0}{1}$ (Eq. 1.64). For any normalized state $|\\psi\\rangle = \\alpha|0\\rangle + \\beta|1\\rangle$ with $|\\alpha|^2 + |\\beta|^2 = 1$, factoring away the unmeasurable global phase lets us write without loss of generality:',
        equations: [
          {
            number: '(1.65)',
            latex: '|\\psi\\rangle = \\cos\\frac{\\theta}{2}|0\\rangle + e^{i\\phi}\\sin\\frac{\\theta}{2}|1\\rangle.',
          },
        ],
      },
      {
        id: 'b-133-fig-1-1',
        kind: 'figure',
        label: 'Figure 1.1',
        title: 'Bloch Sphere Representation',
        imageUrl: '/assets/figures/ch1/fig-1-1-bloch-sphere.png',
        imageAlt:
          'Bloch sphere diagram with |0⟩ at north pole, |1⟩ at south pole, state |ψ⟩, polar angle θ, and azimuthal angle φ',
        imageCaption:
          'Figure 1.1: Bloch sphere. The Bloch sphere is of unit radius, and a pure state is represented by a Bloch vector pointing from the centre to the surface. Logical states $|0\\rangle / |1\\rangle$ are on the North/South poles. Polar angle $\\theta$ and azimuthal (phase) angle $\\phi$ are as given in Eq. (1.65).',
      },
      {
        id: 'b-133-bloch',
        kind: 'prose',
        body: 'This gives the Bloch sphere representation (Fig. 1.1), where $(\\theta, \\phi)$ define a point on the sphere of radius 1. Every point on the surface represents a pure state, reachable from any other surface point via a single-qubit unitary rotation. Points inside the sphere represent mixed states (studied in open quantum systems).',
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec133-sympy',
        label: 'SymPy: Qubit Normalization & Bloch Vector',
        engine: 'sympy',
        description: 'Verify normalization of Eq. (1.65) and single-qubit basis representation Eq. (1.64).',
        code: `theta, phi = symbols('theta phi', real=True)
psi = cos(theta/2)*ket0 + exp(I*phi)*sin(theta/2)*ket1

norm_sq = trigsimp((dag(psi) * psi)[0, 0])
show_latex("|\\\\psi(\\\\theta, \\\\phi)\\\\rangle", psi)
verify("Normalization <ψ|ψ> == 1 for all θ, φ", norm_sq == 1)

# Confirm |0> and |1> are eigenstates of S_z with eigenvalues +hbar/2, -hbar/2
verify("σ_z |0> == +|0>", sz * ket0 == ket0)
verify("σ_z |1> == -|1>", sz * ket1 == -ket1)
`,
      },
    ],
  },
  {
    id: 'lec-1-3-4b',
    numberLabel: 'Section 1.3.4 (cont.)',
    title: 'General Qubit Evolution & Pauli Exponentiation Formula',
    sectionId: '1.3',
    sectionTitle: '1.3 Time Evolution & Spin-1/2',
    category: 'notes',
    pdfPageRef: 'pp. 21–22',
    equationRefs: 'Eq. (1.67)–(1.72)',
    summary:
      'Derivation of exp(-iθ σ⃗·n̂) = cos(θ)I - i sin(θ)σ⃗·n̂ and the closed-form 2×2 evolution matrix for any qubit Hamiltonian.',
    problemStatement:
      'Because any Hermitian operator on a 2-level system can be expanded in Pauli operators, knowing how to exponentiate σ⃗·n̂ yields an exact closed-form propagator U(t) for any single-qubit Hamiltonian.',
    lectureBlocks: [
      {
        id: 'b-134-id',
        kind: 'prose',
        body: 'For any unit vector $\\hat{n} = (n_x, n_y, n_z)^T$, anticommutation kills all cross terms (Eq. 1.67), giving $(\\vec{\\sigma}\\cdot\\hat{n})^2 = (n_x^2 + n_y^2 + n_z^2)\\mathbb{I} = \\mathbb{I}$ and $(\\vec{\\sigma}\\cdot\\hat{n})^3 = \\vec{\\sigma}\\cdot\\hat{n}$ (Eq. 1.68). Separating even and odd powers in the Taylor series (Eq. 1.69) gives:',
        equations: [
          {
            number: '(1.70)',
            latex: 'e^{-i\\theta\\vec{\\sigma}\\cdot\\hat{n}} = \\cos\\theta\\,\\mathbb{I} - i\\sin\\theta\\,\\vec{\\sigma}\\cdot\\hat{n}.',
          },
        ],
      },
      {
        id: 'b-134-gen',
        kind: 'prose',
        body: 'For a general qubit Hamiltonian $H = \\hbar(\\omega_x\\sigma_x + \\omega_y\\sigma_y + \\omega_z\\sigma_z)$ with $\\omega = \\sqrt{\\omega_x^2 + \\omega_y^2 + \\omega_z^2}$ and $\\hat{\\omega} = \\vec{\\omega}/\\omega$, the time-evolution operator $U(t) = \\exp(-it\\vec{\\omega}\\cdot\\vec{\\sigma})$ (Eq. 1.71) becomes in matrix form:',
        equations: [
          {
            number: '(1.72)',
            latex: 'U(t) = \\begin{pmatrix} \\cos(\\omega t) - i\\frac{\\omega_z}{\\omega}\\sin(\\omega t) & \\left(-i\\frac{\\omega_x}{\\omega} - \\frac{\\omega_y}{\\omega}\\right)\\sin(\\omega t) \\\\ \\left(-i\\frac{\\omega_x}{\\omega} + \\frac{\\omega_y}{\\omega}\\right)\\sin(\\omega t) & \\cos(\\omega t) + i\\frac{\\omega_z}{\\omega}\\sin(\\omega t) \\end{pmatrix}.',
          },
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec134b-sympy',
        label: 'SymPy: Verify Eq. (1.70) & Matrix Eq. (1.72)',
        engine: 'sympy',
        description:
          'Verify (σ⃗·n̂)² = I and confirm Eq. (1.72) matches matrix exponentiation exp(-it ω⃗·σ⃗).',
        code: `t, wx, wy, wz = symbols('t omega_x omega_y omega_z', real=True)
w = sqrt(wx**2 + wy**2 + wz**2)
H_over_hbar = wx*sx + wy*sy + wz*sz

# Verify (sigma . n_hat)^2 == I
sigma_dot_n = H_over_hbar / w
verify("(σ · ω̂)^2 == I (Eq. 1.67)", trigsimp(sigma_dot_n * sigma_dot_n) == I2)

# Compare Eq. (1.72) matrix against direct cos(wt)I - i sin(wt) (sigma . w_hat)
U_172 = Matrix([
    [cos(w*t) - I*(wz/w)*sin(w*t), (-I*(wx/w) - (wy/w))*sin(w*t)],
    [(-I*(wx/w) + (wy/w))*sin(w*t), cos(w*t) + I*(wz/w)*sin(w*t)]
])
U_170 = cos(w*t)*I2 - I*sin(w*t)*sigma_dot_n

show_latex("U(t)\\\\ \\\\text{Eq. (1.72)}", U_172)
verify("Matrix Eq. (1.72) matches Eq. (1.70)", simplify(U_172 - U_170) == zeros(2, 2))
verify("U(t) is unitary (U† U = I)", trigsimp(dag(U_172) * U_172 - I2) == zeros(2, 2))
`,
      },
    ],
  },
  {
    id: 'lec-1-4-1',
    numberLabel: 'Sections 1.4–1.4.1',
    title: 'Three Pictures of Quantum Mechanics & Schrödinger Picture',
    sectionId: '1.4',
    sectionTitle: '1.4 Three Pictures of Quantum Mechanics',
    category: 'notes',
    pdfPageRef: 'p. 22',
    equationRefs: 'Eq. (1.73)',
    summary:
      'Comparison of the Schrödinger, Interaction (Dirac), and Heisenberg dynamical pictures, plus spectral time-evolution in the Schrödinger picture.',
    problemStatement:
      'There are three equivalent dynamical pictures (representations) to formulate quantum dynamics: the Schrödinger, Heisenberg, and interaction (Dirac) pictures.',
    lectureBlocks: [
      {
        id: 'b-14-table',
        kind: 'table',
        label: 'Comparison of the Three Dynamical Pictures',
        table: {
          headers: ['', 'Schrödinger picture', 'Interaction picture', 'Heisenberg picture'],
          rows: [
            ['State ket', 'Evolution determined by $H$', 'Evolution determined by $V^I$', 'No change'],
            ['Observable', 'No change', 'Evolution determined by $H_0$', 'Evolution determined by $H$'],
          ],
        },
      },
      {
        id: 'b-141-sch',
        kind: 'prose',
        label: '1.4.1 Schrödinger Picture',
        body: 'In the Schrödinger picture, state vectors evolve via $|\\psi(t)\\rangle = U(t)|\\psi(0)\\rangle$ while operators stay fixed. For a time-independent Hamiltonian with spectral decomposition $H = \\sum_k \\epsilon_k |k\\rangle\\langle k|$, defining eigen-phases $\\varphi_k(t) \\equiv \\omega_k t$ with $\\hbar\\omega_k \\equiv \\epsilon_k$ yields:',
        equations: [
          {
            number: '(1.73)',
            latex: 'U(t) = \\exp\\left\\{-\\frac{i}{\\hbar}Ht\\right\\} = \\sum_k e^{-i\\varphi_k(t)} |k\\rangle\\langle k|.',
          },
        ],
      },
      {
        id: 'b-141-rev',
        kind: 'prose',
        body: 'For a time-independent Hamiltonian, $U^\\dagger(t) = U(-t)$, which implies that the closed-system dynamics are time-reversible.',
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec141-sympy',
        label: 'SymPy: Spectral Propagator & Time Reversibility',
        engine: 'sympy',
        description: 'Verify Eq. (1.73) and time-reversibility U†(t) = U(-t) for a 3-level Hamiltonian.',
        code: `t, e1, e2, e3 = symbols('t epsilon_1 epsilon_2 epsilon_3', real=True)
H = Matrix.diag(e1, e2, e3)
U_t = exp(-I * H * t)
U_neg_t = exp(-I * H * (-t))

show_latex("U(t)", U_t)
verify("Time-reversibility U†(t) == U(-t)", simplify(dag(U_t) - U_neg_t) == zeros(3, 3))
verify("U(-t) U(t) == I", simplify(U_neg_t * U_t - eye(3)) == zeros(3, 3))
`,
      },
    ],
  },
  {
    id: 'lec-1-4-2',
    numberLabel: 'Sections 1.4.2–1.4.4',
    title: 'Heisenberg Picture, Interaction Picture & BCH Formula',
    sectionId: '1.4',
    sectionTitle: '1.4 Three Pictures of Quantum Mechanics',
    category: 'notes',
    pdfPageRef: 'pp. 23–25',
    equationRefs: 'Eq. (1.74)–(1.88)',
    summary:
      'Derivations of the Heisenberg equation of motion, Interaction picture state & operator equations, and the Baker–Campbell–Hausdorff (BCH) & Baker–Hausdorff lemma.',
    problemStatement:
      'Shifting time dependence from states to operators (Heisenberg) or splitting a solvable H₀ from a perturbation V(t) (Interaction picture) simplifies many dynamical problems, aided by the BCH formula.',
    lectureBlocks: [
      {
        id: 'b-142-heis',
        kind: 'callout',
        label: '1.4.2 Heisenberg Picture & Equation of Motion',
        body: 'Observables evolve as $A^H(t) = U^\\dagger(t)A^S U(t)$ (Eq. 1.74) while states stay fixed $|\\psi\\rangle^H = |\\psi(0)\\rangle^S$ (Eq. 1.75). Differentiating $U^\\dagger A^S U$ and noting $H^H = U^\\dagger H U = H$ for time-independent $H$ (Eq. 1.76) gives:',
        equations: [
          {
            number: '(1.77)',
            latex: '\\frac{dA^H}{dt} = -\\frac{i}{\\hbar}[A^H, H] + \\left(\\frac{\\partial A^S}{\\partial t}\\right)^H.',
          },
        ],
      },
      {
        id: 'b-143-int',
        kind: 'callout',
        label: '1.4.3 Interaction (Dirac) Picture',
        body: 'For $H = H_0 + V(t)$ (Eq. 1.78) with $U_0(t) \\equiv e^{-iH_0 t/\\hbar}$, states and operators are defined by $|\\psi\\rangle^I = U_0^\\dagger(t)|\\psi\\rangle^S$ (Eq. 1.79) and $A^I = U_0^\\dagger(t)A^S U_0(t)$ (Eq. 1.80). Differentiating yields the coupled intermediate dynamics (Eqs. 1.81–1.83):',
        equations: [
          {
            number: '(1.82)–(1.83)',
            latex: 'i\\hbar\\frac{\\partial|\\psi\\rangle^I}{\\partial t} = V^I |\\psi\\rangle^I, \\qquad \\frac{dA^I}{dt} = -\\frac{i}{\\hbar}[A^I, H_0] + \\left(\\frac{\\partial A^S}{\\partial t}\\right)^I.',
          },
        ],
      },
      {
        id: 'b-144-bch',
        kind: 'theorem',
        label: '1.4.4 Baker-Campbell-Hausdorf (BCH) Formula',
        title: 'BCH Formula & Baker-Hausdorff Lemma',
        body: 'In general, $e^{A+B} \\ne e^A e^B$ whenever $[A, B] \\ne 0$ (Eqs. 1.84–1.86). If $e^C = e^A e^B$, then:',
        equations: [
          {
            number: '(1.87)',
            latex: 'C = A + B + \\frac{1}{2}[A, B] + \\frac{1}{12}\\big([A,[A,B]] - [B,[A,B]]\\big) - \\frac{1}{24}[B,[A,[A,B]]] + \\cdots',
          },
          {
            number: '(1.88) Baker-Hausdorff lemma',
            latex: 'e^{sA} B e^{-sA} = B + s[A, B] + \\frac{s^2}{2!}[A,[A,B]] + \\frac{s^3}{3!}[A,[A,[A,B]]] + \\cdots',
          },
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec142-sympy',
        label: 'SymPy: Baker-Hausdorff Lemma & Non-Commuting Exponentials',
        engine: 'sympy',
        description:
          'Verify Eq. (1.84) exp(A+B) != exp(A)exp(B) and test the Baker-Hausdorff lemma Eq. (1.88) for s = iθ, A = σ_z, B = σ_x.',
        code: `s = symbols('s', real=True)
# 1. Verify exp(sx + sz) != exp(sx) * exp(sz)
verify("e^(σx + σz) != e^σx e^σz since [σx, σz] != 0",
       simplify(exp(sx + sz) - exp(sx) * exp(sz)) != zeros(2, 2))

# 2. Baker-Hausdorff lemma: exp(i s sz) * sx * exp(-i s sz)
exact_bh = simplify(exp(I * s * sz) * sx * exp(-I * s * sz))

# Nested commutators [sz, sx] = 2i sy, [sz, [sz, sx]] = 4 sx, ...
series_bh = zeros(2, 2)
term = sx
for n in range(10):
    series_bh += ((I * s)**n / sp.factorial(n)) * term
    term = comm(sz, term)

# Closed form: cos(2s) sx - sin(2s) sy
closed_bh = cos(2*s)*sx - sin(2*s)*sy
show_latex("e^{is\\\\sigma_z}\\\\sigma_x e^{-is\\\\sigma_z}", closed_bh)

verify("Exact exp matches closed form cos(2s)σx - sin(2s)σy", simplify(exact_bh - closed_bh) == zeros(2, 2))

# Numerical check at s = 0.4 between 10-term BCH series and exact
diff_num = np.max(np.abs(np.array((series_bh - exact_bh).subs(s, 0.4).evalf(), dtype=np.complex128)))
print("Max |10-term BCH series - exact| at s=0.4:", diff_num)
verify("Baker-Hausdorff series converges (< 1e-8 at s=0.4)", diff_num < 1e-8)
`,
      },
    ],
  },
  {
    id: 'lec-1-5',
    numberLabel: 'Sections 1.5 & 1.6',
    title: 'Stern-Gerlach Experiment, Quantum Reality & References',
    sectionId: '1.5',
    sectionTitle: '1.5–1.6 Stern-Gerlach & References',
    category: 'lab',
    pdfPageRef: 'pp. 25–29',
    equationRefs: 'Eq. (1.91)–(1.100), Fig. 1.2–1.3',
    summary:
      'Experimental confirmation of spin quantization, sequential Stern-Gerlach erasure of incompatible observables, Quantum Concepts, foundational quotes, and chapter references.',
    problemStatement:
      'Finally, after much mathematical formalism, we return to Asher Peres’s observation that quantum phenomena occur in a laboratory—illustrated by the Stern-Gerlach experiment and sequential measurements.',
    visualizer: {
      type: 'stern-gerlach',
      caption: 'Figure 1.3 Interactive Sequential Stern-Gerlach Simulator: Observe how inserting SG-x between two SG-z apparatuses restores the z− beam.',
    },
    lectureBlocks: [
      {
        id: 'b-151-fig-1-2',
        kind: 'figure',
        label: 'Figure 1.2',
        title: 'Stern–Gerlach Experiment (1922)',
        imageUrl: '/assets/figures/ch1/fig-1-2-stern-gerlach.png',
        imageAlt:
          'Gerlach 1922 postcard to Niels Bohr on the left and labeled Stern-Gerlach silver beam magnet apparatus schematic on the right',
        imageCaption:
          'Figure 1.2: Stern–Gerlach Experiment. Left (from Physics Today): Gerlach’s postcard, dated 8 February 1922, to Niels Bohr showing the experimental proof of directional quantization. Right (from Wikipedia): Silver atoms travelling through an inhomogeneous magnetic field; (1) furnace, (2) beam of silver atoms, (3) inhomogeneous magnetic field, (4) classically expected result, (5) observed result.',
      },
      {
        id: 'b-151-sg',
        kind: 'prose',
        label: '1.5.1 Stern-Gerlach Experiment',
        body: 'Otto Stern and Walther Gerlach measured the deflection of neutral silver atoms (47 electrons, with spin angular momentum solely from the 47th 5s electron) through an inhomogeneous magnetic field. Classically, $H = \\frac{\\vec{p}^2}{2m} - \\vec{\\mu}\\cdot\\vec{B}$ (Eq. 1.91) gives force $F_z \\approx \\mu_z \\frac{\\partial B_z}{\\partial z}$ (Eq. 1.92), predicting a continuous smear. Instead, silver atoms landed at only two discrete spots corresponding to $S_z = \\pm\\frac{\\hbar}{2}$.',
      },
      {
        id: 'b-152-fig-1-3',
        kind: 'figure',
        label: 'Figure 1.3',
        title: 'Sequential Stern–Gerlach Experiment',
        imageUrl: '/assets/figures/ch1/fig-1-3-sequential-sg.png',
        imageAlt:
          'Three-row schematic of sequential Stern-Gerlach analyzers along z and x axes with beam blockers',
        imageCaption: 'Figure 1.3: Sequential Stern–Gerlach Experiment. Figure from Wikipedia.',
      },
      {
        id: 'b-152-seq',
        kind: 'prose',
        label: '1.5.2 Sequential Stern-Gerlach Experiments',
        body: 'In Fig. 1.3: (Top) blocking $z_-$ after SG-$\\vec{z}$ and passing $z_+$ into a second SG-$\\vec{z}$ yields only $z_+$. (Middle) passing $z_+$ into SG-$\\vec{x}$ splits into 50% $x_+$ and 50% $x_-$. (Bottom) blocking $x_-$ and passing $x_+$ into a third SG-$\\vec{z}$ restores BOTH $z_+$ and $z_-$—demonstrating that measuring $S_x$ erased prior knowledge of $S_z$.',
      },
      {
        id: 'b-153-qm',
        kind: 'prose',
        label: '1.5.3 Quantum-mechanical treatment',
        body: 'In the $|z;\\pm\\rangle$ basis (Eqs. 1.93–1.94), $S_x, S_y$, and an arbitrary axis operator $S_n = \\vec{S}\\cdot\\hat{n}$ take the matrix forms (Eqs. 1.95–1.100):',
        equations: [
          {
            number: '(1.97)',
            latex: 'S_n = \\frac{\\hbar}{2}\\begin{pmatrix}\\cos\\theta & \\sin\\theta e^{-i\\phi} \\\\ \\sin\\theta e^{i\\phi} & -\\cos\\theta\\end{pmatrix},',
          },
          {
            number: '(1.98)–(1.100)',
            latex: '|x;\\pm\\rangle = \\frac{1}{\\sqrt{2}}(|z;+\\rangle \\pm |z;-\\rangle), \\quad |y;\\pm\\rangle = \\frac{1}{\\sqrt{2}}(|z;+\\rangle \\pm i|z;-\\rangle), \\quad |n;\\pm\\rangle = \\cos\\frac{\\theta}{2}|z;+\\rangle \\pm \\sin\\frac{\\theta}{2}e^{i\\phi}|z;-\\rangle.',
          },
        ],
      },
      {
        id: 'b-qconcepts',
        kind: 'callout',
        label: 'Quantum Concepts',
        bullets: [
          '1. Quantization: Spin angular momentum along any axis $\\hat{n}$ is quantized into two discrete outcomes $S_n = \\pm\\frac{\\hbar}{2}$.',
          '2. Incompatible observables: It is impossible to obtain simultaneous definite values for any two orthogonal spin components ($S_x$ and $S_z$).',
          '3. Fundamental randomness: Given a spin prepared in $z_+$, a measurement along $x$ yields $x_+$ or $x_-$ with fundamental indeterminacy; Bob cannot determine the preparation of an unknown single spin sent by Alice.',
        ],
      },
      {
        id: 'b-quotes',
        kind: 'quote',
        body: '“There is no quantum world. There is only an abstract quantum physical description. It is wrong to think that the task of physics is to find out how nature is. Physics concerns what we can say about Nature.”',
        attribution: '— Niels Bohr (with foundational commentary in the notes from Asher Peres, P. A. M. Dirac, and E. C. Kemble)',
      },
      {
        id: 'b-refs',
        kind: 'references',
        label: '1.6 References',
        bullets: [
          '1. Linear Algebra: Nielsen and Chuang, Chap 2.1, or Sakurai, Chap 1.',
          '2. Postulates: Nielsen and Chuang, Chap 2.2.',
          '3. Angular Momentum: Sakurai, Chap 3.1 and 3.2.',
          '4. Stern-Gerlach Experiment: Sakurai, Chap 1.1.',
          '5. Three pictures: Sakurai, Chap 2.2 and 5.5.',
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec15-sympy',
        label: 'SymPy: S_n Eigenstates & Sequential Collapse',
        engine: 'sympy',
        description:
          'Verify Eq. (1.97)–(1.100) eigenstates of S_n and compute sequential SG transition probabilities.',
        code: `theta, phi = symbols('theta phi', real=True)
n_plus = cos(theta/2)*ket0 + sin(theta/2)*exp(I*phi)*ket1
n_minus = sin(theta/2)*ket0 - cos(theta/2)*exp(I*phi)*ket1

Sn_half = cos(theta)*sz + sin(theta)*cos(phi)*sx + sin(theta)*sin(phi)*sy
show_latex("2 S_n / \\\\hbar", Sn_half)

verify("|n;+> is +ħ/2 eigenstate of S_n", trigsimp(Sn_half * n_plus - n_plus) == zeros(2, 1))
verify("|n;-> is -ħ/2 eigenstate of S_n", trigsimp(Sn_half * n_minus + n_minus) == zeros(2, 1))

# Sequential SG probabilities: z+ -> n+ -> z-
p_n_plus = trigsimp(Abs((dag(n_plus) * ket0)[0, 0])**2)
p_z_minus_given_n_plus = trigsimp(Abs((bra1 * n_plus)[0, 0])**2)
show_latex("P(n_+ | z_+)", p_n_plus)
show_latex("P(z_- | n_+)", p_z_minus_given_n_plus)

verify("For SG-x (θ=π/2), P(x+|z+) = 1/2", p_n_plus.subs(theta, pi/2) == Rational(1, 2))
verify("For SG-x (θ=π/2), P(z-|x+) = 1/2", p_z_minus_given_n_plus.subs(theta, pi/2) == Rational(1, 2))
`,
      },
    ],
  },
];
