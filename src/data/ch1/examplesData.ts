import { NotebookItem } from '../types';

export const WORKED_EXAMPLES: NotebookItem[] = [
  {
    id: 'ex-1-1',
    numberLabel: 'Example 1.1',
    title: 'Matrix Action on a Vector',
    sectionId: '1.1',
    sectionTitle: '1.1 Mathematical Preliminaries',
    category: 'example',
    pdfPageRef: 'p. 9',
    equationRefs: 'Eq. (1.4)–(1.7)',
    summary: 'Compute the expansion coefficients b_i after an operator matrix A acts on a vector v.',
    problemStatement:
      'An operator in matrix representation is given by $$A = \\begin{pmatrix} -1 & 0 & 1 \\\\ 0 & 0 & 0 \\\\ 1 & 0 & 1 \\end{pmatrix}.$$ It acts on the vector $$v = \\begin{pmatrix} 1/\\sqrt{3} \\\\ 1/\\sqrt{3} \\\\ -1/\\sqrt{3} \\end{pmatrix}$$ to give $Av = b_1\\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix} + b_2\\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix} + b_3\\begin{pmatrix}0\\\\0\\\\1\\end{pmatrix}$. Find the coefficients $b_i$.',
    steps: [
      {
        id: 'ex11-s1',
        title: 'Apply Matrix Multiplication b_i = Σ A_ij a_j',
        explanation:
          'Using Eq. (1.4), each coefficient $b_i$ is computed by taking the dot product of row $i$ of $A$ with the column vector $v$.',
        equationLatex:
          'b_1 = (-1)\\frac{1}{\\sqrt{3}} + 0\\cdot\\frac{1}{\\sqrt{3}} + 1\\cdot\\left(-\\frac{1}{\\sqrt{3}}\\right) = -\\frac{2}{\\sqrt{3}}',
      },
      {
        id: 'ex11-s2',
        title: 'Compute Remaining Components b_2 and b_3',
        explanation:
          'Row 2 of $A$ is all zeros, and Row 3 cancels the first and third entries of $v$.',
        equationLatex:
          'b_2 = 0, \\qquad b_3 = 1\\cdot\\frac{1}{\\sqrt{3}} + 0 + 1\\cdot\\left(-\\frac{1}{\\sqrt{3}}\\right) = 0',
      },
    ],
    solvers: [
      {
        id: 'ex11-sympy',
        label: 'SymPy Symbolic',
        engine: 'sympy',
        description: 'Exact symbolic matrix multiplication in SymPy.',
        code: `A = Matrix([
    [-1, 0, 1],
    [ 0, 0, 0],
    [ 1, 0, 1]
])
v = Matrix([1/sqrt(3), 1/sqrt(3), -1/sqrt(3)])

Av = simplify(A * v)
show_latex("Av", Av)

b1, b2, b3 = Av[0], Av[1], Av[2]
print(f"b1 = {b1}, b2 = {b2}, b3 = {b3}")

verify("b1 equals -2/sqrt(3)", simplify(b1 + 2/sqrt(3)) == 0)
verify("b2 equals 0", b2 == 0)
verify("b3 equals 0", b3 == 0)
`,
      },
      {
        id: 'ex11-numpy',
        label: 'NumPy Numerical',
        engine: 'numpy',
        description: 'Floating-point verification with NumPy arrays.',
        code: `A = np.array([[-1, 0, 1], [0, 0, 0], [1, 0, 1]], dtype=float)
v = np.array([1, 1, -1], dtype=float) / np.sqrt(3)
b = A @ v
expected = np.array([-2/np.sqrt(3), 0.0, 0.0])

print("v =", np.round(v, 6))
print("A @ v =", np.round(b, 6))
verify("||v|| = 1 (normalized)", np.isclose(np.linalg.norm(v), 1.0))
verify("A @ v matches [-2/sqrt(3), 0, 0]", np.allclose(b, expected, atol=1e-12))
`,
      },
    ],
  },
  {
    id: 'ex-1-2',
    numberLabel: 'Example 1.2',
    title: 'Real Eigenvalues of Hermitian Operators',
    sectionId: '1.1',
    sectionTitle: '1.1 Mathematical Preliminaries',
    category: 'example',
    pdfPageRef: 'p. 10',
    equationRefs: 'Note 1.1.9',
    summary: 'Prove that every Hermitian operator has purely real eigenvalues.',
    problemStatement:
      'Show that Hermitian operators ($\\hat{A} = \\hat{A}^\\dagger$) have real eigenvalues (Property 1).',
    steps: [
      {
        id: 'ex12-s1',
        title: 'Write the Eigenvalue Equation and Take Inner Product',
        explanation:
          'Let $|\\lambda\\rangle$ be a non-zero eigenvector of $\\hat{A}$ with eigenvalue $\\lambda$, so $\\hat{A}|\\lambda\\rangle = \\lambda|\\lambda\\rangle$. Left-multiply by $\\langle\\lambda|$.',
        equationLatex: '\\langle\\lambda|\\hat{A}|\\lambda\\rangle = \\lambda\\langle\\lambda|\\lambda\\rangle',
      },
      {
        id: 'ex12-s2',
        title: 'Take Complex Conjugate Using Hermiticity',
        explanation:
          'Using $\\langle\\lambda|\\hat{A}|\\lambda\\rangle^* = \\langle\\lambda|\\hat{A}^\\dagger|\\lambda\\rangle$ and $\\hat{A}^\\dagger = \\hat{A}$, equate the two expressions.',
        equationLatex:
          '\\lambda^*\\langle\\lambda|\\lambda\\rangle = \\langle\\lambda|\\hat{A}^\\dagger|\\lambda\\rangle = \\langle\\lambda|\\hat{A}|\\lambda\\rangle = \\lambda\\langle\\lambda|\\lambda\\rangle \\implies (\\lambda - \\lambda^*)\\langle\\lambda|\\lambda\\rangle = 0',
      },
      {
        id: 'ex12-s3',
        title: 'Conclude λ = λ*',
        explanation:
          'Since an eigenvector is non-zero, $\\langle\\lambda|\\lambda\\rangle > 0$, forcing $\\lambda = \\lambda^* \\in \\mathbb{R}$.',
        equationLatex: '\\lambda \\in \\mathbb{R}',
      },
    ],
    solvers: [
      {
        id: 'ex12-sympy',
        label: 'SymPy Symbolic',
        engine: 'sympy',
        description: 'Compute eigenvalues of a general 2×2 symbolic Hermitian matrix and verify zero imaginary part.',
        code: `a, b, x, y = symbols('a b x y', real=True)
H = Matrix([
    [a, x - I*y],
    [x + I*y, b]
])
show_latex("H", H)

evals = list(H.eigenvals().keys())
for idx, lam in enumerate(evals, 1):
    show_latex(f"\\\\lambda_{idx}", simplify(lam))
    # Inside sqrt is (a - b)^2 + 4*(x^2 + y^2) >= 0, so imag part is 0
    discriminant = simplify((a - b)**2 + 4*(x**2 + y**2))
    print(f"Discriminant under sqrt: {discriminant}")

verify("H is Hermitian", simplify(H - dag(H)) == zeros(2, 2))
# Numeric spot check with random complex entries
rng = np.random.default_rng(42)
M = rng.normal(size=(5, 5)) + 1j * rng.normal(size=(5, 5))
H_num = (M + dag(M)) / 2
num_evals = np.linalg.eigvals(H_num)
max_imag = np.max(np.abs(np.imag(num_evals)))
print("Max |Im(eigenvalue)| for 5x5 Hermitian matrix:", max_imag)
verify("All eigenvalues have zero imaginary part (<1e-14)", max_imag < 1e-14)
`,
      },
    ],
  },
  {
    id: 'ex-1-3',
    numberLabel: 'Example 1.3',
    title: 'Adjoint of Scalar Multiplication',
    sectionId: '1.1',
    sectionTitle: '1.1 Mathematical Preliminaries',
    category: 'example',
    pdfPageRef: 'p. 10',
    equationRefs: 'Eq. (1.8)–(1.9)',
    summary: 'Prove the anti-linear property of the Hermitian adjoint: (cÂ)† = c* Â†.',
    problemStatement: 'Prove that $(c\\hat{A})^\\dagger = c^*\\hat{A}^\\dagger$ for any complex scalar $c$ and linear operator $\\hat{A}$.',
    steps: [
      {
        id: 'ex13-s1',
        title: 'Use the Defining Inner Product of the Adjoint',
        explanation:
          'By Eq. (1.8), $\\langle (c\\hat{A})^\\dagger \\psi | \\phi \\rangle = \\langle \\psi | (c\\hat{A})\\phi \\rangle$ for all $|\\psi\\rangle, |\\phi\\rangle$.',
        equationLatex:
          '\\langle (c\\hat{A})^\\dagger \\psi | \\phi \\rangle = \\langle \\psi | c(\\hat{A}\\phi) \\rangle = c \\langle \\psi | \\hat{A}\\phi \\rangle = c \\langle \\hat{A}^\\dagger \\psi | \\phi \\rangle',
      },
      {
        id: 'ex13-s2',
        title: 'Apply Anti-Linearity of the Bra',
        explanation:
          'Pulling the scalar $c$ into the bra slot introduces complex conjugation: $c\\langle \\chi | \\phi \\rangle = \\langle c^* \\chi | \\phi \\rangle$.',
        equationLatex:
          'c \\langle \\hat{A}^\\dagger \\psi | \\phi \\rangle = \\langle c^* \\hat{A}^\\dagger \\psi | \\phi \\rangle \\implies (c\\hat{A})^\\dagger = c^* \\hat{A}^\\dagger',
      },
    ],
    solvers: [
      {
        id: 'ex13-sympy',
        label: 'SymPy Matrix Proof',
        engine: 'sympy',
        description: 'Symbolic verification on an arbitrary complex 2×2 matrix.',
        code: `c_re, c_im = symbols('c_r c_i', real=True)
c = c_re + I*c_im
a11, a12, a21, a22 = symbols('a11 a12 a21 a22')
A = Matrix([[a11, a12], [a21, a22]])

lhs = dag(c * A)
rhs = conjugate(c) * dag(A)

show_latex("(cA)^\\\\dagger", lhs)
show_latex("c^* A^\\\\dagger", rhs)
verify("(cA)† == c* A† symbolically", simplify(lhs - rhs) == zeros(2, 2))
`,
      },
    ],
  },
  {
    id: 'ex-1-4',
    numberLabel: 'Example 1.4',
    title: 'Adjoint of an Operator Product',
    sectionId: '1.1',
    sectionTitle: '1.1 Mathematical Preliminaries',
    category: 'example',
    pdfPageRef: 'p. 10',
    equationRefs: 'Eq. (1.8)–(1.9)',
    summary: 'Prove that the adjoint reverses the order of operator multiplication: (ÂB̂)† = B̂†Â†.',
    problemStatement: 'Prove that $(\\hat{A}\\hat{B})^\\dagger = \\hat{B}^\\dagger\\hat{A}^\\dagger$.',
    steps: [
      {
        id: 'ex14-s1',
        title: 'Shift Operators from Ket to Bra Sequentially',
        explanation:
          'For arbitrary states $|\\psi\\rangle, |\\phi\\rangle$, apply the adjoint definition twice.',
        equationLatex:
          '\\langle (\\hat{A}\\hat{B})^\\dagger \\psi | \\phi \\rangle = \\langle \\psi | \\hat{A}(\\hat{B}\\phi) \\rangle = \\langle \\hat{A}^\\dagger \\psi | \\hat{B}\\phi \\rangle = \\langle \\hat{B}^\\dagger(\\hat{A}^\\dagger\\psi) | \\phi \\rangle',
      },
      {
        id: 'ex14-s2',
        title: 'Conclude Operator Equality',
        explanation:
          'Since this holds for every pair $|\\psi\\rangle, |\\phi\\rangle \\in \\mathcal{H}$, we obtain $(\\hat{A}\\hat{B})^\\dagger = \\hat{B}^\\dagger\\hat{A}^\\dagger$.',
        equationLatex: '(\\hat{A}\\hat{B})^\\dagger = \\hat{B}^\\dagger\\hat{A}^\\dagger',
      },
    ],
    solvers: [
      {
        id: 'ex14-sympy',
        label: 'SymPy & NumPy Check',
        engine: 'hybrid',
        description: 'Verify (AB)† = B†A† and show that A†B† fails when A and B do not commute.',
        code: `A = Matrix([[1, I], [2 - I, 3]])
B = Matrix([[0, 1 + 2*I], [-I, 4]])

lhs = dag(A * B)
rhs = dag(B) * dag(A)
wrong_order = dag(A) * dag(B)

show_latex("(AB)^\\\\dagger", lhs)
show_latex("B^\\\\dagger A^\\\\dagger", rhs)

verify("(AB)† == B† A†", simplify(lhs - rhs) == zeros(2, 2))
verify("(AB)† != A† B† (order matters!)", simplify(lhs - wrong_order) != zeros(2, 2))
`,
      },
    ],
  },
  {
    id: 'ex-1-5',
    numberLabel: 'Example 1.5',
    title: 'Hermiticity of the Anticommutator',
    sectionId: '1.1',
    sectionTitle: '1.1 Mathematical Preliminaries',
    category: 'example',
    pdfPageRef: 'p. 10',
    equationRefs: 'Note 1.1.9',
    summary: 'Prove (ÂB̂ + B̂Â)† = B̂†Â† + Â†B̂† = B̂Â + ÂB̂ for Hermitian Â, B̂.',
    problemStatement:
      'Prove that $(\\hat{A}\\hat{B} + \\hat{B}\\hat{A})^\\dagger = \\hat{B}^\\dagger\\hat{A}^\\dagger + \\hat{A}^\\dagger\\hat{B}^\\dagger = \\hat{B}\\hat{A} + \\hat{A}\\hat{B}$ (for Hermitian operators $\\hat{A}$ and $\\hat{B}$).',
    steps: [
      {
        id: 'ex15-s1',
        title: 'Apply Linearity and Product Rule of Adjoint',
        explanation:
          'Using $(\\hat{X} + \\hat{Y})^\\dagger = \\hat{X}^\\dagger + \\hat{Y}^\\dagger$ and Example 1.4:',
        equationLatex:
          '(\\hat{A}\\hat{B} + \\hat{B}\\hat{A})^\\dagger = (\\hat{A}\\hat{B})^\\dagger + (\\hat{B}\\hat{A})^\\dagger = \\hat{B}^\\dagger\\hat{A}^\\dagger + \\hat{A}^\\dagger\\hat{B}^\\dagger',
      },
      {
        id: 'ex15-s2',
        title: 'Substitute Hermiticity Â† = Â, B̂† = B̂',
        explanation:
          'For Hermitian observables, the anticommutator $\\{\\hat{A}, \\hat{B}\\} = \\hat{A}\\hat{B} + \\hat{B}\\hat{A}$ is itself Hermitian (unlike $\\hat{A}\\hat{B}$ alone when $[\\hat{A},\\hat{B}]\\ne 0$).',
        equationLatex: '\\hat{B}^\\dagger\\hat{A}^\\dagger + \\hat{A}^\\dagger\\hat{B}^\\dagger = \\hat{B}\\hat{A} + \\hat{A}\\hat{B}',
      },
    ],
    solvers: [
      {
        id: 'ex15-sympy',
        label: 'SymPy Symbolic',
        engine: 'sympy',
        description: 'Verify with two non-commuting Hermitian matrices (e.g. Pauli-like observables).',
        code: `a1, a2, b1, b2 = symbols('a1 a2 b1 b2', real=True)
A = Matrix([[a1, 1 - I], [1 + I, a2]])
B = Matrix([[b1, 2 + I], [2 - I, b2]])

anticomm_AB = A * B + B * A
lhs = dag(anticomm_AB)
rhs_daggers = dag(B)*dag(A) + dag(A)*dag(B)
rhs_herm = B*A + A*B

verify("A and B are Hermitian", simplify(A - dag(A)) == zeros(2,2) and simplify(B - dag(B)) == zeros(2,2))
verify("(AB + BA)† == B†A† + A†B†", simplify(lhs - rhs_daggers) == zeros(2,2))
verify("(AB + BA)† == BA + AB", simplify(lhs - rhs_herm) == zeros(2,2))
verify("Product AB alone is NOT Hermitian", simplify(A*B - dag(A*B)) != zeros(2,2))
`,
      },
    ],
  },
  {
    id: 'ex-1-6',
    numberLabel: 'Example 1.6',
    title: 'Unitary Diagonalization of a Hermitian Matrix',
    sectionId: '1.1',
    sectionTitle: '1.1 Mathematical Preliminaries',
    category: 'example',
    pdfPageRef: 'p. 12',
    equationRefs: 'Eq. (1.16)–(1.20)',
    summary: 'Find the characteristic polynomial, eigenvalues, normalized eigenvectors, and diagonalizing unitary U.',
    problemStatement:
      'In Example 1.1, the operator $A$ is given in matrix form by $$A = \\begin{pmatrix} -1 & 0 & 1 \\\\ 0 & 0 & 0 \\\\ 1 & 0 & 1 \\end{pmatrix}.$$ Diagonalize this matrix following the 4-step procedure: (1) characteristic polynomial, (2) eigenvalues, (3) orthonormal eigenvectors, (4) unitary transformation $U$ such that $U^\\dagger A U = \\Lambda$.',
    steps: [
      {
        id: 'ex16-s1',
        title: 'Step 1 & 2: Characteristic Polynomial and Eigenvalues',
        explanation:
          'Expand $\\det(A - \\lambda I) = 0$ along the second row/column.',
        equationLatex:
          '\\det(A - \\lambda I) = (-\\lambda)\\big((-1-\\lambda)(1-\\lambda) - 1\\big) = -\\lambda(\\lambda^2 - 2) = 0 \\implies \\lambda \\in \\{0, \\sqrt{2}, -\\sqrt{2}\\}',
      },
      {
        id: 'ex16-s2',
        title: 'Step 3: Solve for Normalized Eigenvectors',
        explanation:
          'Solve $(A - \\lambda_i I)|\\lambda_i\\rangle = 0$ and normalize each eigenvector to unit length.',
        equationLatex:
          '|0\\rangle = \\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix}, \\quad |\\pm\\sqrt{2}\\rangle = \\frac{1}{\\sqrt{4 \\pm 2\\sqrt{2}}} \\begin{pmatrix}1 \\\\ 0 \\\\ 1 \\pm \\sqrt{2}\\end{pmatrix}',
      },
      {
        id: 'ex16-s3',
        title: 'Step 4: Construct Unitary U and Diagonalize',
        explanation:
          'Arrange the orthonormal eigenvectors column-wise: $U = (|0\\rangle \\; |\\sqrt{2}\\rangle \\; |-\\sqrt{2}\\rangle)$. Then $U^\\dagger A U = \\text{diag}(0, \\sqrt{2}, -\\sqrt{2})$.',
        equationLatex:
          '\\Lambda = U^\\dagger A U = \\begin{pmatrix} 0 & 0 & 0 \\\\ 0 & \\sqrt{2} & 0 \\\\ 0 & 0 & -\\sqrt{2} \\end{pmatrix}',
      },
    ],
    solvers: [
      {
        id: 'ex16-sympy',
        label: 'SymPy Exact',
        engine: 'sympy',
        description: 'Symbolic characteristic polynomial, exact radical eigenvalues/eigenvectors, and U† A U.',
        code: `lam = symbols('lambda')
A = Matrix([
    [-1, 0, 1],
    [ 0, 0, 0],
    [ 1, 0, 1]
])

char_poly = factor(A.charpoly(lam).as_expr())
show_latex("p(\\\\lambda) = \\\\det(\\\\lambda I - A)", char_poly)

eig_vecs = []
evals = []
for val, mult, vecs in A.eigenvects():
    for v in vecs:
        evals.append(simplify(val))
        eig_vecs.append(simplify(v / v.norm()))

U = Matrix.hstack(*eig_vecs)
Lambda = simplify(dag(U) * A * U)

show_latex("U", U)
show_latex("U^\\\\dagger A U", Lambda)

verify("U is unitary (U† U = I)", simplify(dag(U) * U - eye(3)) == zeros(3, 3))
verify("U† A U is diagonal", Lambda.is_diagonal())
verify("Eigenvalues are {0, sqrt(2), -sqrt(2)}", set(evals) == {0, sqrt(2), -sqrt(2)})
`,
      },
      {
        id: 'ex16-numpy',
        label: 'NumPy Numerical',
        engine: 'numpy',
        description: 'Use np.linalg.eigh for Hermitian spectral decomposition.',
        code: `A = np.array([[-1, 0, 1], [0, 0, 0], [1, 0, 1]], dtype=float)
evals, U = np.linalg.eigh(A)
Lambda = U.conj().T @ A @ U

print("Eigenvalues:", np.round(evals, 8))
print("Unitary U:\\n", np.round(U, 6))
print("U† A U:\\n", np.round(Lambda, 10))

verify("U† U = I within 1e-14", np.allclose(U.conj().T @ U, np.eye(3), atol=1e-14))
verify("U Λ U† reconstructs A", np.allclose(U @ np.diag(evals) @ U.conj().T, A, atol=1e-14))
`,
      },
    ],
  },
  {
    id: 'ex-1-7',
    numberLabel: 'Example 1.7',
    title: 'Exponential of the Diagonal Pauli-z Operator',
    sectionId: '1.1',
    sectionTitle: '1.1 Mathematical Preliminaries',
    category: 'example',
    pdfPageRef: 'p. 13',
    equationRefs: 'Eq. (1.25)',
    summary: 'Compute exp(iθ σ̂_z) using spectral decomposition of a diagonal operator.',
    problemStatement:
      'The Pauli-$z$ operator is given by $\\hat{\\sigma}_z = |0\\rangle\\langle 0| - |1\\rangle\\langle 1|$, which is diagonal. Compute $\\exp(i\\theta\\hat{\\sigma}_z)$.',
    steps: [
      {
        id: 'ex17-s1',
        title: 'Apply Function-of-Operator Rule Eq. (1.25)',
        explanation:
          'Because $\\hat{\\sigma}_z$ is diagonal with eigenvalues $\\lambda_0 = +1$ and $\\lambda_1 = -1$, $f(\\hat{\\sigma}_z)$ applies $f(x) = e^{i\\theta x}$ directly to each eigenvalue.',
        equationLatex:
          '\\exp(i\\theta\\hat{\\sigma}_z) = e^{i\\theta}|0\\rangle\\langle 0| + e^{-i\\theta}|1\\rangle\\langle 1| = \\begin{pmatrix} e^{i\\theta} & 0 \\\\ 0 & e^{-i\\theta} \\end{pmatrix}',
      },
      {
        id: 'ex17-s2',
        title: 'Express in Trigonometric / Pauli Form',
        explanation:
          'Using Euler’s formula $e^{\\pm i\\theta} = \\cos\\theta \\pm i\\sin\\theta$, we recover the rotation identity.',
        equationLatex: '\\exp(i\\theta\\hat{\\sigma}_z) = \\cos\\theta\\,\\mathbb{I} + i\\sin\\theta\\,\\hat{\\sigma}_z',
      },
    ],
    solvers: [
      {
        id: 'ex17-sympy',
        label: 'SymPy Symbolic',
        engine: 'sympy',
        description: 'Verify matrix exponential exp(i θ σ_z) against cos(θ)I + i sin(θ)σ_z.',
        code: `theta = symbols('theta', real=True)
exp_z = simplify(exp(I * theta * sz))
pauli_form = cos(theta)*I2 + I*sin(theta)*sz

show_latex("\\\\exp(i\\\\theta\\\\hat{\\\\sigma}_z)", exp_z)
verify("Matches cos(θ)I + i sin(θ)σ_z", simplify(exp_z - pauli_form) == zeros(2, 2))
verify("Unitary: U† U = I", simplify(dag(exp_z) * exp_z - I2) == zeros(2, 2))
`,
      },
    ],
  },
  {
    id: 'ex-1-8',
    numberLabel: 'Example 1.8',
    title: 'Exponential of Pauli-x via Unitary Similarity',
    sectionId: '1.1',
    sectionTitle: '1.1 Mathematical Preliminaries',
    category: 'example',
    pdfPageRef: 'p. 14',
    equationRefs: 'Eq. (1.28)',
    summary: 'Compute exp(iθ σ̂_x) using σ̂_x = U σ̂_z U† and Example 1.7.',
    problemStatement:
      'The Pauli-$x$ operator is not diagonal: $\\hat{\\sigma}_x = |0\\rangle\\langle 1| + |1\\rangle\\langle 0|$. It is related to $\\hat{\\sigma}_z$ by a unitary transformation $\\hat{\\sigma}_x = \\hat{U}\\hat{\\sigma}_z\\hat{U}^\\dagger$, where $\\hat{U} = \\frac{1}{\\sqrt{2}}(|0\\rangle\\langle 0| + |0\\rangle\\langle 1| + |1\\rangle\\langle 0| - |1\\rangle\\langle 1|)$. Clearly $\\hat{U}^\\dagger = \\hat{U}$. Compute $\\exp(i\\theta\\hat{\\sigma}_x)$.',
    steps: [
      {
        id: 'ex18-s1',
        title: 'Use Similarity Transformation Eq. (1.28)',
        explanation:
          'Since $\\hat{\\sigma}_x = \\hat{U}\\hat{\\sigma}_z\\hat{U}^\\dagger$, we have $f(\\hat{\\sigma}_x) = \\hat{U} f(\\hat{\\sigma}_z)\\hat{U}^\\dagger$.',
        equationLatex:
          '\\exp(i\\theta\\hat{\\sigma}_x) = \\hat{U}\\exp(i\\theta\\hat{\\sigma}_z)\\hat{U}^\\dagger = \\frac{1}{2}\\begin{pmatrix}1 & 1\\\\1 & -1\\end{pmatrix}\\begin{pmatrix}e^{i\\theta} & 0\\\\0 & e^{-i\\theta}\\end{pmatrix}\\begin{pmatrix}1 & 1\\\\1 & -1\\end{pmatrix}',
      },
      {
        id: 'ex18-s2',
        title: 'Multiply Out to Obtain Matrix Form',
        explanation:
          'Simplifying $(e^{i\\theta} + e^{-i\\theta})/2 = \\cos\\theta$ and $(e^{i\\theta} - e^{-i\\theta})/2 = i\\sin\\theta$ yields:',
        equationLatex:
          '\\exp(i\\theta\\hat{\\sigma}_x) = \\begin{pmatrix}\\cos\\theta & i\\sin\\theta \\\\ i\\sin\\theta & \\cos\\theta\\end{pmatrix} = \\cos\\theta\\,\\mathbb{I} + i\\sin\\theta\\,\\hat{\\sigma}_x',
      },
    ],
    solvers: [
      {
        id: 'ex18-sympy',
        label: 'SymPy Symbolic',
        engine: 'sympy',
        description: 'Verify σ_x = U σ_z U† and compute U exp(iθ σ_z) U†.',
        code: `theta = symbols('theta', real=True)
U = Matrix([[1, 1], [1, -1]]) / sqrt(2)

verify("U is Hermitian & Unitary (U† = U = U^-1)", simplify(U * dag(U) - I2) == zeros(2, 2))
verify("U σ_z U† == σ_x", simplify(U * sz * dag(U) - sx) == zeros(2, 2))

exp_x_via_U = simplify(U * exp(I * theta * sz) * dag(U))
exp_x_direct = simplify(exp(I * theta * sx))
pauli_form = cos(theta)*I2 + I*sin(theta)*sx

show_latex("U \\\\exp(i\\\\theta \\\\sigma_z) U^\\\\dagger", exp_x_via_U)
verify("Similarity transform matches direct exp(iθ σ_x)", simplify(exp_x_via_U - exp_x_direct) == zeros(2, 2))
verify("Matches cos(θ)I + i sin(θ)σ_x", simplify(exp_x_via_U - pauli_form) == zeros(2, 2))
`,
      },
    ],
  },
  {
    id: 'ex-1-9',
    numberLabel: 'Example 1.9',
    title: 'Computational Basis Measurement of a Qubit',
    sectionId: '1.2',
    sectionTitle: '1.2 Postulates of Quantum Mechanics',
    category: 'example',
    pdfPageRef: 'p. 16',
    equationRefs: 'Eq. (1.34)–(1.40)',
    summary: 'Use Postulate 4 to compute measurement probabilities and post-measurement states for |ψ⟩ = a|0⟩ + b|1⟩.',
    problemStatement:
      'Measurement in the computational basis is defined by $\\hat{M}_0 = |0\\rangle\\langle 0|$ and $\\hat{M}_1 = |1\\rangle\\langle 1|$. Suppose the state being measured is $|\\psi\\rangle = a|0\\rangle + b|1\\rangle$ (with $|a|^2 + |b|^2 = 1$). Use the fourth postulate to find the probabilities of measuring $|0\\rangle$ and $|1\\rangle$ and the states after the measurement.',
    steps: [
      {
        id: 'ex19-s1',
        title: 'Verify Completeness Relation',
        explanation:
          'Since $\\hat{M}_k^\\dagger = \\hat{M}_k$ and $\\hat{M}_k^2 = \\hat{M}_k$, the completeness relation holds:',
        equationLatex: '\\hat{M}_0^\\dagger\\hat{M}_0 + \\hat{M}_1^\\dagger\\hat{M}_1 = |0\\rangle\\langle 0| + |1\\rangle\\langle 1| = \\mathbb{I}',
      },
      {
        id: 'ex19-s2',
        title: 'Compute Probabilities p_0 and p_1',
        explanation:
          'Apply $p_k = \\langle\\psi|\\hat{M}_k^\\dagger\\hat{M}_k|\\psi\\rangle = \\langle\\psi|\\hat{M}_k|\\psi\\rangle$.',
        equationLatex: 'p_0 = (a^*\\langle 0| + b^*\\langle 1|)|0\\rangle\\langle 0|(a|0\\rangle + b|1\\rangle) = |a|^2, \\qquad p_1 = |b|^2',
      },
      {
        id: 'ex19-s3',
        title: 'Find Post-Measurement Collapsed States',
        explanation:
          'Apply $|\\psi\\rangle \\to \\hat{M}_k|\\psi\\rangle / \\sqrt{p_k}$. Note that $a/|a|$ and $b/|b|$ are global phase factors that do not affect physical observables.',
        equationLatex:
          '|\\psi_{\\text{after},0}\\rangle = \\frac{a}{|a|}|0\\rangle \\equiv |0\\rangle, \\qquad |\\psi_{\\text{after},1}\\rangle = \\frac{b}{|b|}|1\\rangle \\equiv |1\\rangle',
      },
    ],
    solvers: [
      {
        id: 'ex19-sympy',
        label: 'SymPy Symbolic',
        engine: 'sympy',
        description: 'Verify completeness, probabilities |a|² and |b|², and wavefunction collapse.',
        code: `a_r, a_i, b_r, b_i = symbols('a_r a_i b_r b_i', real=True)
a = a_r + I*a_i
b = b_r + I*b_i
psi = a*ket0 + b*ket1

M0 = ket0 * bra0
M1 = ket1 * bra1

verify("Completeness M0†M0 + M1†M1 = I", dag(M0)*M0 + dag(M1)*M1 == I2)

p0 = simplify((dag(psi) * dag(M0) * M0 * psi)[0, 0])
p1 = simplify((dag(psi) * dag(M1) * M1 * psi)[0, 0])
post0 = simplify(M0 * psi / sqrt(p0))
post1 = simplify(M1 * psi / sqrt(p1))

show_latex("p_0", p0)
show_latex("p_1", p1)
show_latex("|\\\\psi_{\\\\text{after},0}\\\\rangle", post0)
show_latex("|\\\\psi_{\\\\text{after},1}\\\\rangle", post1)

verify("p0 = |a|^2", simplify(p0 - (a_r**2 + a_i**2)) == 0)
verify("p1 = |b|^2", simplify(p1 - (b_r**2 + b_i**2)) == 0)
verify("Post-measurement state 0 has unit norm", simplify((dag(post0)*post0)[0, 0] - 1) == 0)
`,
      },
    ],
  },
  {
    id: 'ex-1-10',
    numberLabel: 'Example 1.10',
    title: 'Pauli Matrices & Algebraic Identities',
    sectionId: '1.3',
    sectionTitle: '1.3 Time Evolution & Spin-1/2',
    category: 'example',
    pdfPageRef: 'p. 19',
    equationRefs: 'Eq. (1.53)–(1.63)',
    summary: 'Write the Pauli operators in the {|0⟩, |1⟩} basis and verify all commutation/anticommutation laws.',
    problemStatement:
      'Write the Pauli operators $\\sigma_x, \\sigma_y, \\sigma_z$ (and spin operators $S_i = \\frac{\\hbar}{2}\\sigma_i$) as matrices in the $\\{|0\\rangle, |1\\rangle\\}$ basis, and verify properties (1.56)–(1.63).',
    steps: [
      {
        id: 'ex110-s1',
        title: 'Evaluate Matrix Elements σ_ij = ⟨i|σ|j⟩',
        explanation:
          'Using $\\sigma_x = |0\\rangle\\langle 1| + |1\\rangle\\langle 0|$, $\\sigma_y = i(|1\\rangle\\langle 0| - |0\\rangle\\langle 1|)$ (note: PDF Eq. 1.54 has $-i|0\\rangle\\langle 1| + i|1\\rangle\\langle 0|$? Check Eq. 1.54 vs Eq. 1.96: Eq. 1.96 has $\\sigma_y = \\begin{pmatrix}0 & -i \\\\ i & 0\\end{pmatrix}$, wait—PDF Eq. 1.54 wrote $i(|0\\rangle\\langle 1|-|1\\rangle\\langle 0|)$ which has $+i$ top-right, whereas Eq. 1.96 & footnote 6 use standard $\\sigma_y = \\begin{pmatrix}0 & -i\\\\ i & 0\\end{pmatrix}$ so that $[\\sigma_x, \\sigma_y] = 2i\\sigma_z$ holds! Let us explicitly check this in Python!).',
        equationLatex:
          '\\sigma_x = \\begin{pmatrix}0 & 1\\\\1 & 0\\end{pmatrix}, \\quad \\sigma_y = \\begin{pmatrix}0 & -i\\\\i & 0\\end{pmatrix}, \\quad \\sigma_z = \\begin{pmatrix}1 & 0\\\\0 & -1\\end{pmatrix}',
      },
      {
        id: 'ex110-s2',
        title: 'Verify Closure Relation σ_i σ_j = δ_ij I + i ε_ijk σ_k',
        explanation:
          'Combining $\\{\\sigma_i, \\sigma_j\\} = 2\\delta_{ij}\\mathbb{I}$ and $[\\sigma_i, \\sigma_j] = 2i\\epsilon_{ijk}\\sigma_k$ gives the closure identity Eq. (1.63).',
        equationLatex: '\\sigma_i\\sigma_j = \\delta_{ij}\\mathbb{I} + i\\epsilon_{ijk}\\sigma_k',
      },
    ],
    solvers: [
      {
        id: 'ex110-sympy',
        label: 'SymPy Pauli Algebra',
        engine: 'sympy',
        description: 'Verify all 8 Pauli matrix identities (1.56)–(1.63) simultaneously.',
        code: `paulis = [sx, sy, sz]
names = ['x', 'y', 'z']

for name, s in zip(names, paulis):
    show_latex(f"\\\\sigma_{name}", s)

# 1. Squares, Hermiticity, Unitarity, Trace, Determinant
all_sq = all(s*s == I2 for s in paulis)
all_herm = all(dag(s) == s for s in paulis)
all_unit = all(dag(s)*s == I2 for s in paulis)
all_tr0 = all(trace(s) == 0 for s in paulis)
all_det = all(det(s) == -1 for s in paulis)

verify("σ_i^2 = I (Eq. 1.56)", all_sq)
verify("Hermitian σ_i† = σ_i (Eq. 1.59)", all_herm)
verify("Unitary σ_i† = σ_i^-1 (Eq. 1.60)", all_unit)
verify("Traceless Tr(σ_i) = 0 (Eq. 1.61)", all_tr0)
verify("Determinant Det(σ_i) = -1 (Eq. 1.62)", all_det)

# 2. Anticommutation, Commutation, and Closure
anticomm_ok = True
comm_ok = True
closure_ok = True
eps = {(0,1,2): 1, (1,2,0): 1, (2,0,1): 1, (2,1,0): -1, (1,0,2): -1, (0,2,1): -1}

for i in range(3):
    for j in range(3):
        delta = 1 if i == j else 0
        if anticomm(paulis[i], paulis[j]) != 2 * delta * I2:
            anticomm_ok = False
        rhs_comm = zeros(2, 2)
        for k in range(3):
            e = eps.get((i, j, k), 0)
            if e:
                rhs_comm += 2 * I * e * paulis[k]
        if comm(paulis[i], paulis[j]) != rhs_comm:
            comm_ok = False
        if paulis[i]*paulis[j] != delta*I2 + rhs_comm/2:
            closure_ok = False

verify("{σ_i, σ_j} = 2 δ_ij I (Eq. 1.57)", anticomm_ok)
verify("[σ_i, σ_j] = 2i ε_ijk σ_k (Eq. 1.58)", comm_ok)
verify("Closure σ_i σ_j = δ_ij I + i ε_ijk σ_k (Eq. 1.63)", closure_ok)
`,
      },
    ],
  },
  {
    id: 'ex-1-11',
    numberLabel: 'Example 1.11',
    title: 'Discrete Rotations via Pauli Operators',
    sectionId: '1.3',
    sectionTitle: '1.3 Time Evolution & Spin-1/2',
    category: 'example',
    pdfPageRef: 'p. 20',
    equationRefs: 'Sec. 1.3.4',
    summary: 'Determine the action of σ_x, σ_y, σ_z on a general qubit state |ψ⟩ = a|0⟩ + b|1⟩ and interpret on the Bloch sphere.',
    problemStatement:
      'What is the action of the Pauli operators $\\sigma_x, \\sigma_y, \\sigma_z$ on the qubit state $|\\psi\\rangle = a|0\\rangle + b|1\\rangle$?',
    visualizer: {
      type: 'bloch-sphere',
      initialTheta: Math.PI / 3,
      initialPhi: Math.PI / 4,
      hamiltonianPreset: 'static-bloch',
      caption: 'Explore a qubit state on the Bloch sphere and observe how π-rotations (σ_x, σ_y, σ_z) reflect Bloch vector components.',
    },
    steps: [
      {
        id: 'ex111-s1',
        title: 'Action of σ_x (Bit Flip / π-Rotation about x)',
        explanation:
          '$\\sigma_x$ swaps $|0\\rangle \\leftrightarrow |1\\rangle$, mapping $(r_x, r_y, r_z) \\to (r_x, -r_y, -r_z)$.',
        equationLatex: '\\sigma_x(a|0\\rangle + b|1\\rangle) = b|0\\rangle + a|1\\rangle',
      },
      {
        id: 'ex111-s2',
        title: 'Action of σ_y (Bit+Phase Flip / π-Rotation about y)',
        explanation:
          '$\\sigma_y|0\\rangle = i|1\\rangle$ and $\\sigma_y|1\\rangle = -i|0\\rangle$, mapping $(r_x, r_y, r_z) \\to (-r_x, r_y, -r_z)$.',
        equationLatex: '\\sigma_y(a|0\\rangle + b|1\\rangle) = -ib|0\\rangle + ia|1\\rangle',
      },
      {
        id: 'ex111-s3',
        title: 'Action of σ_z (Phase Flip / π-Rotation about z)',
        explanation:
          '$\\sigma_z$ leaves $|0\\rangle$ unchanged and flips the sign of $|1\\rangle$, mapping $(r_x, r_y, r_z) \\to (-r_x, -r_y, r_z)$.',
        equationLatex: '\\sigma_z(a|0\\rangle + b|1\\rangle) = a|0\\rangle - b|1\\rangle',
      },
    ],
    solvers: [
      {
        id: 'ex111-sympy',
        label: 'SymPy & Bloch Map',
        engine: 'sympy',
        description: 'Compute σ_i|ψ⟩ and verify the corresponding π-rotation on the Bloch vector.',
        code: `a, b = symbols('a b')
psi = a*ket0 + b*ket1

show_latex("\\\\sigma_x |\\\\psi\\\\rangle", sx * psi)
show_latex("\\\\sigma_y |\\\\psi\\\\rangle", sy * psi)
show_latex("\\\\sigma_z |\\\\psi\\\\rangle", sz * psi)

# Verify Bloch vector transformations numerically
th, ph = np.pi/3, np.pi/5
psi_num = np.array([[np.cos(th/2)], [np.exp(1j*ph)*np.sin(th/2)]])
def bloch(st):
    return np.array([
        np.real((dag(st) @ np_sx @ st)[0, 0]),
        np.real((dag(st) @ np_sy @ st)[0, 0]),
        np.real((dag(st) @ np_sz @ st)[0, 0]),
    ])

r0 = bloch(psi_num)
rx = bloch(np_sx @ psi_num)
ry = bloch(np_sy @ psi_num)
rz = bloch(np_sz @ psi_num)

print("Initial Bloch r =", np.round(r0, 4))
print("After σ_x:     ", np.round(rx, 4))
print("After σ_y:     ", np.round(ry, 4))
print("After σ_z:     ", np.round(rz, 4))

verify("σ_x reflects y and z", np.allclose(rx, [r0[0], -r0[1], -r0[2]]))
verify("σ_y reflects x and z", np.allclose(ry, [-r0[0], r0[1], -r0[2]]))
verify("σ_z reflects x and y", np.allclose(rz, [-r0[0], -r0[1], r0[2]]))
`,
      },
    ],
  },
  {
    id: 'ex-1-12',
    numberLabel: 'Example 1.12',
    title: 'Continuous Rotations on the Bloch Sphere',
    sectionId: '1.3',
    sectionTitle: '1.3 Time Evolution & Spin-1/2',
    category: 'example',
    pdfPageRef: 'p. 20',
    equationRefs: 'Eq. (1.65)–(1.72)',
    summary: 'Compute qubit time evolution under σ_z, σ_x, and σ_y Hamiltonians.',
    problemStatement:
      'Calculate the time-evolution of a qubit starting in $|\\psi(0)\\rangle = \\cos\\frac{\\theta}{2}|0\\rangle + e^{i\\phi}\\sin\\frac{\\theta}{2}|1\\rangle$ when subjected to:\n(i) $H = \\hbar\\frac{\\omega}{2}\\sigma_z$, for $\\theta = \\pi/2, \\phi = 0$.\n(ii) $H = \\hbar\\lambda\\sigma_x$, for $\\theta = 0, \\phi = 0$.\n(iii) $H = \\hbar\\lambda\\sigma_y$, for $\\theta = 0, \\phi = 0$.',
    visualizer: {
      type: 'bloch-sphere',
      initialTheta: Math.PI / 2,
      initialPhi: 0,
      hamiltonianPreset: 'sz',
      caption: 'Switch between H ∝ σ_z, σ_x, and σ_y and press Play to watch the state vector precess on the Bloch sphere.',
    },
    steps: [
      {
        id: 'ex112-s1',
        title: 'Case (i): H = (ħω/2)σ_z with |ψ(0)⟩ = |+⟩',
        explanation:
          'At $\\theta=\\pi/2, \\phi=0$, $|\\psi(0)\\rangle = \\frac{1}{\\sqrt{2}}(|0\\rangle + |1\\rangle)$. Applying $U(t) = \\exp(-i\\frac{\\omega t}{2}\\sigma_z)$ yields precession around the $z$-axis on the equator at angular frequency $\\omega$.',
        equationLatex:
          '|\\psi(t)\\rangle = \\frac{1}{\\sqrt{2}}\\left(e^{-i\\omega t/2}|0\\rangle + e^{i\\omega t/2}|1\\rangle\\right) = e^{-i\\omega t/2}\\frac{1}{\\sqrt{2}}\\left(|0\\rangle + e^{i\\omega t}|1\\rangle\\right)',
      },
      {
        id: 'ex112-s2',
        title: 'Case (ii): H = ħλσ_x with |ψ(0)⟩ = |0⟩',
        explanation:
          'Using Eq. (1.70), $U(t) = \\exp(-i\\lambda t \\sigma_x) = \\cos(\\lambda t)\\mathbb{I} - i\\sin(\\lambda t)\\sigma_x$. Acting on $|0\\rangle$ rotates the Bloch vector in the $y$–$z$ plane.',
        equationLatex: '|\\psi(t)\\rangle = \\cos(\\lambda t)|0\\rangle - i\\sin(\\lambda t)|1\\rangle',
      },
      {
        id: 'ex112-s3',
        title: 'Case (iii): H = ħλσ_y with |ψ(0)⟩ = |0⟩',
        explanation:
          'Similarly, $U(t) = \\cos(\\lambda t)\\mathbb{I} - i\\sin(\\lambda t)\\sigma_y$ maps $|0\\rangle$ into the $x$–$z$ plane with real amplitudes.',
        equationLatex: '|\\psi(t)\\rangle = \\cos(\\lambda t)|0\\rangle + \\sin(\\lambda t)|1\\rangle',
      },
    ],
    solvers: [
      {
        id: 'ex112-sympy',
        label: 'SymPy Symbolic',
        engine: 'sympy',
        description: 'Compute U(t)|ψ(0)⟩ and Bloch coordinates (⟨σ_x⟩, ⟨σ_y⟩, ⟨σ_z⟩) for all three Hamiltonians.',
        code: `t, w, lam = symbols('t omega lambda', real=True)

# Case (i): H/hbar = (omega/2) * sz, initial |+>
U_z = exp(-I * (w/2) * t * sz)
psi_i = simplify(U_z * ket_plus)
show_latex("(i)\\\\ |\\\\psi(t)\\\\rangle", psi_i)

# Case (ii): H/hbar = lam * sx, initial |0>
U_x = exp(-I * lam * t * sx)
psi_ii = simplify(U_x * ket0)
show_latex("(ii)\\\\ |\\\\psi(t)\\\\rangle", psi_ii)

# Case (iii): H/hbar = lam * sy, initial |0>
U_y = exp(-I * lam * t * sy)
psi_iii = simplify(U_y * ket0)
show_latex("(iii)\\\\ |\\\\psi(t)\\\\rangle", psi_iii)

# Verify Bloch vectors
def bloch_sym(st):
    return [trigsimp((dag(st) * s * st)[0, 0]) for s in (sx, sy, sz)]

b_i = bloch_sym(psi_i)
b_ii = bloch_sym(psi_ii)
b_iii = bloch_sym(psi_iii)

print("(i) Bloch(t):", b_i)
print("(ii) Bloch(t):", b_ii)
print("(iii) Bloch(t):", b_iii)

verify("(i) Equatorial precession [cos(ωt), sin(ωt), 0]", b_i == [cos(w*t), sin(w*t), 0])
verify("(ii) y-z rotation [0, -sin(2λt), cos(2λt)]", b_ii == [0, -sin(2*lam*t), cos(2*lam*t)])
verify("(iii) x-z rotation [sin(2λt), 0, cos(2λt)]", b_iii == [sin(2*lam*t), 0, cos(2*lam*t)])
`,
      },
    ],
  },
  {
    id: 'ex-1-13',
    numberLabel: 'Example 1.13',
    title: 'Schrödinger Picture State & Expectation Evolution',
    sectionId: '1.4',
    sectionTitle: '1.4 Three Pictures of Quantum Mechanics',
    category: 'example',
    pdfPageRef: 'p. 22',
    equationRefs: 'Eq. (1.73)',
    summary: 'Find |ψ(t)⟩ and ⟨A(t)⟩ in the Schrödinger picture for a time-independent Hamiltonian.',
    problemStatement:
      'Using Eq. (1.73), $U(t) = \\sum_k e^{-i\\varphi_k(t)}|k\\rangle\\langle k|$ with $\\varphi_k(t) = \\omega_k t = \\epsilon_k t/\\hbar$, find (i) the time-evolution of a system initially in state $|\\psi\\rangle = \\sum_k c_k|k\\rangle$ where $|k\\rangle$ are energy eigenkets, and (ii) the time-evolution of the expectation value of an observable $\\langle A(t)\\rangle$.',
    steps: [
      {
        id: 'ex113-s1',
        title: 'Part (i): Apply U(t) to Initial Superposition',
        explanation:
          'Using orthonormality $\\langle j|k\\rangle = \\delta_{jk}$ of the energy eigenbasis:',
        equationLatex:
          '|\\psi(t)\\rangle = U(t)|\\psi(0)\\rangle = \\sum_j e^{-i\\epsilon_j t/\\hbar}|j\\rangle\\langle j|\\sum_k c_k|k\\rangle = \\sum_k c_k e^{-i\\omega_k t}|k\\rangle',
      },
      {
        id: 'ex113-s2',
        title: 'Part (ii): Expectation Value ⟨A(t)⟩',
        explanation:
          'Sandwiching observable $A$ between $\\langle\\psi(t)|$ and $|\\psi(t)\\rangle$ produces Bohr transition frequencies $\\omega_{jk} = (\\epsilon_k - \\epsilon_j)/\\hbar$.',
        equationLatex:
          '\\langle A(t)\\rangle = \\langle\\psi(t)|A|\\psi(t)\\rangle = \\sum_{j,k} c_j^* c_k e^{-i(\\omega_k - \\omega_j)t}\\langle j|A|k\\rangle = \\langle\\psi(0)|U^\\dagger(t)AU(t)|\\psi(0)\\rangle',
      },
    ],
    solvers: [
      {
        id: 'ex113-sympy',
        label: 'SymPy Verification',
        engine: 'sympy',
        description: 'Compare Schrödinger-picture ⟨ψ(t)|A|ψ(t)⟩ with Heisenberg-picture ⟨ψ(0)|U†AU|ψ(0)⟩.',
        code: `t, e0, e1 = symbols('t epsilon_0 epsilon_1', real=True)
c0, c1 = symbols('c_0 c_1', real=True)
H = Matrix([[e0, 0], [0, e1]])
A = Matrix([[1, 2], [2, -1]]) # general Hermitian observable not commuting with H
psi0 = Matrix([[c0], [c1]])

U = exp(-I * H * t) # hbar = 1 units
psi_t = simplify(U * psi0)
exp_schrodinger = simplify((dag(psi_t) * A * psi_t)[0, 0])

A_H = simplify(dag(U) * A * U)
exp_heisenberg = simplify((dag(psi0) * A_H * psi0)[0, 0])

show_latex("|\\\\psi(t)\\\\rangle", psi_t)
show_latex("\\\\langle A(t) \\\\rangle", exp_schrodinger)

verify("Schrödinger and Heisenberg <A(t)> are identical", simplify(exp_schrodinger - exp_heisenberg) == 0)
`,
      },
    ],
  },
  {
    id: 'ex-1-14',
    numberLabel: 'Example 1.14',
    title: 'Heisenberg Picture for the Harmonic Oscillator',
    sectionId: '1.4',
    sectionTitle: '1.4 Three Pictures of Quantum Mechanics',
    category: 'example',
    pdfPageRef: 'p. 25',
    equationRefs: 'Eq. (1.88)–(1.90)',
    summary: 'Derive and solve Heisenberg equations of motion for creation and annihilation operators.',
    problemStatement:
      'The Hamiltonian of a simple harmonic oscillator is $H = \\hbar\\omega\\left(\\hat{a}^\\dagger\\hat{a} + \\frac{1}{2}\\right)$ where $[\\hat{a}, \\hat{a}^\\dagger] = 1$. Determine the Heisenberg equations of motion for $\\hat{a}$ and $\\hat{a}^\\dagger$ and solve for $\\hat{a}(t)$ and $\\hat{a}^\\dagger(t)$ in the Heisenberg picture.',
    steps: [
      {
        id: 'ex114-s1',
        title: 'Evaluate Commutators [â, H] and [â†, H]',
        explanation:
          'Using $[A, BC] = [A, B]C + B[A, C]$ and $[\\hat{a}, \\hat{a}^\\dagger] = 1$:',
        equationLatex:
          '[\\hat{a}, H] = \\hbar\\omega[\\hat{a}, \\hat{a}^\\dagger\\hat{a}] = \\hbar\\omega\\hat{a}, \\qquad [\\hat{a}^\\dagger, H] = -\\hbar\\omega\\hat{a}^\\dagger',
      },
      {
        id: 'ex114-s2',
        title: 'Solve Heisenberg Equations of Motion',
        explanation:
          'Insert into Eq. (1.77): $\\frac{d\\hat{a}^H}{dt} = -\\frac{i}{\\hbar}[\\hat{a}^H, H] = -i\\omega\\hat{a}^H(t)$, and similarly for $\\hat{a}^\\dagger$.',
        equationLatex:
          '\\hat{a}(t) = \\hat{a}(0)e^{-i\\omega t}, \\qquad \\hat{a}^\\dagger(t) = \\hat{a}^\\dagger(0)e^{i\\omega t}',
      },
      {
        id: 'ex114-s3',
        title: 'Cross-Check via Baker-Hausdorff Lemma (Eq. 1.88)',
        explanation:
          'With $s = i\\omega t$ and $A = \\hat{a}^\\dagger\\hat{a}$, nested commutators satisfy $[A, \\hat{a}] = -\\hat{a}$, $[A, [A, \\hat{a}]] = (-1)^2\\hat{a}$, summing to $e^{-i\\omega t}\\hat{a}(0)$.',
        equationLatex:
          'e^{iHt/\\hbar}\\hat{a}e^{-iHt/\\hbar} = \\hat{a}\\sum_{n=0}^\\infty \\frac{(-i\\omega t)^n}{n!} = \\hat{a}e^{-i\\omega t}',
      },
    ],
    solvers: [
      {
        id: 'ex114-sympy',
        label: 'SymPy ODE + Truncated Fock Check',
        engine: 'sympy',
        description: 'Solve the Heisenberg ODE with SymPy dsolve and verify U† a U = a e^(-iωt) on a 5-level truncated Fock space.',
        code: `t, w = symbols('t omega', real=True)
a_fn = Function('a')
ode = Eq(diff(a_fn(t), t), -I * w * a_fn(t))
sol = dsolve(ode)
show_latex("\\\\text{Heisenberg ODE solution}", sol)

# Verify on N=5 truncated number basis |0>,...,|4> (ignore boundary level 4)
N = 5
a_mat = zeros(N, N)
for n in range(1, N):
    a_mat[n - 1, n] = sqrt(n)
adag_mat = dag(a_mat)
H_mat = w * (adag_mat * a_mat + Rational(1, 2) * eye(N)) # hbar = 1

U_dag = exp(I * H_mat * t)
U = exp(-I * H_mat * t)
a_t = simplify(U_dag * a_mat * U)
expected_a_t = exp(-I * w * t) * a_mat

# Check interior matrix elements (rows/cols < N-1)
diff_interior = simplify(a_t[:N-1, :N-1] - expected_a_t[:N-1, :N-1])
show_latex("a(t) = U^\\\\dagger a U", a_t[:4, :4])
verify("U† a U == a e^(-iωt) in truncated Fock space", diff_interior == zeros(N-1, N-1))
`,
      },
    ],
  },
];
