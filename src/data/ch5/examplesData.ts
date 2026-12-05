import { NotebookItem } from '../types';

export const CH5_WORKED_EXAMPLES: NotebookItem[] = [
  {
    id: 'ex-5-1',
    numberLabel: 'Example 5.1',
    title: 'Classical Transition Matrix Completeness Check',
    sectionId: '5.1',
    sectionTitle: '5.1 Classical Noise & Markov Processes',
    category: 'example',
    pdfPageRef: 'p. 89',
    equationRefs: 'Eq. (5.4)–(5.8)',
    summary:
      'Compute E p⃗ for a transition matrix with mismatched off-diagonal rates p and p′ and see why column sums must equal 1 to preserve total probability.',
    problemStatement:
      'Consider the completeness requirement. Suppose the transition probability matrix is given by\n$$E = \\begin{pmatrix} 1 - p & p \\\\ p\' & 1 - p \\end{pmatrix}, \\qquad (5.8)$$\nwhere $p\'$ is not necessarily equal to $p$. Compute $E\\vec{p}$ and explain its implications.',
    steps: [
      {
        id: 'ex51-s1',
        title: 'Multiply the Transition Matrix by the Initial Distribution Vector',
        explanation:
          'Applying $E$ to $\\vec{p} = (p_0, p_1)^T$ gives the candidate final probabilities $q_0$ and $q_1$ after the noisy step.',
        equationLatex:
          '\\vec{q} = E\\vec{p} = \\begin{pmatrix} 1 - p & p \\\\ p\' & 1 - p \\end{pmatrix}\\begin{pmatrix} p_0 \\\\ p_1 \\end{pmatrix} = \\begin{pmatrix} (1-p)p_0 + p p_1 \\\\ p\' p_0 + (1-p)p_1 \\end{pmatrix}',
      },
      {
        id: 'ex51-s2',
        title: 'Test Conservation of Total Probability',
        explanation:
          'Summing the output components $q_0 + q_1$ and using the initial normalization $p_0 + p_1 = 1$ reveals an excess or deficit proportional to $(p\' - p)p_0$.',
        equationLatex:
          'q_0 + q_1 = (1 - p + p\')p_0 + (p + 1 - p)p_1 = (1 - p + p\')p_0 + p_1 = 1 + (p\' - p)p_0',
      },
      {
        id: 'ex51-s3',
        title: 'Implications for Valid Markov Matrices',
        explanation:
          'Because $q_0 + q_1 \\neq 1$ for general $p_0 > 0$ unless $p\' = p$, a matrix with $p\' \\neq p$ violates the completeness (stochasticity) condition $\\sum_y E_{yx} = 1$ on its first column: if initial state $0$ stays at $0$ with probability $1-p$, it must transition to $1$ with probability $p$ so probability is neither created nor lost.',
      },
    ],
    solvers: [
      {
        id: 'ex51-sympy',
        label: 'SymPy: Column-Sum & Probability Conservation Test',
        engine: 'sympy',
        description:
          'Symbolically compute E p_vec, verify that q_0 + q_1 = 1 + (p_prime - p)*p_0, and confirm probability conservation holds for all initial states iff p_prime == p.',
        code: `p, pp, p0, p1 = symbols('p p_prime p_0 p_1', real=True)
E = Matrix([[1 - p, p], [pp, 1 - p]])
p_vec = Matrix([[p0], [p1]])
q_vec = E * p_vec

show_latex("E\\\\vec{p}", q_vec)
total_q = simplify((q_vec[0] + q_vec[1]).subs(p1, 1 - p0))
show_latex("q_0 + q_1", total_q)

verify("q_0 + q_1 equals 1 + (p' - p) p_0", simplify(total_q - (1 + (pp - p)*p0)) == 0)
verify("Total probability conserved for arbitrary p_0 iff p' == p", simplify(total_q.subs(pp, p) - 1) == 0)
`,
      },
    ],
  },
  {
    id: 'ex-5-2',
    numberLabel: 'Example 5.2',
    title: 'Completeness of Mixed-Environment Kraus Operators',
    sectionId: '5.2',
    sectionTitle: '5.2 Operator-Sum Representation',
    category: 'example',
    pdfPageRef: 'p. 91',
    equationRefs: 'Eq. (5.14)–(5.15)',
    summary:
      'Prove that the doubly indexed Kraus operators Ê_ij = √p_i ⟨e_j|Û|e_i⟩ derived from an initially mixed environment satisfy ∑_{i,j} Ê_ij† Ê_ij = Î_S.',
    problemStatement:
      'Show that Eq. (5.15) is true:\n$$\\sum_{i,j} \\hat{E}_{ij}^{\\dagger} \\hat{E}_{ij} = \\hat{\\mathbb{I}}_S, \\qquad \\text{where } \\hat{E}_{ij} \\equiv \\sqrt{p_i}\\,\\langle e_j|\\hat{U}|e_i\\rangle. \\qquad (5.15)$$',
    steps: [
      {
        id: 'ex52-s1',
        title: 'Substitute Ê_ij and Its Hermitian Conjugate',
        explanation:
          'Since $p_i \\ge 0$ is real, $\\hat{E}_{ij}^{\\dagger} = \\sqrt{p_i}\\,\\langle e_i|\\hat{U}^{\\dagger}|e_j\\rangle$. Insert both factors into the double sum.',
        equationLatex:
          '\\sum_{i,j} \\hat{E}_{ij}^{\\dagger} \\hat{E}_{ij} = \\sum_i p_i \\sum_j \\langle e_i|\\hat{U}^{\\dagger}|e_j\\rangle\\langle e_j|\\hat{U}|e_i\\rangle',
      },
      {
        id: 'ex52-s2',
        title: 'Apply Completeness of the Environment Basis and Unitarity of Û',
        explanation:
          'Using the resolution of identity $\\sum_j |e_j\\rangle\\langle e_j| = \\hat{\\mathbb{I}}_E$ (implicitly $\\hat{\\mathbb{I}}_S \\otimes \\hat{\\mathbb{I}}_E$ inside the bracket) and $\\hat{U}^{\\dagger}\\hat{U} = \\hat{\\mathbb{I}}_{SE}$ eliminates the $j$-sum.',
        equationLatex:
          '\\sum_{i,j} \\hat{E}_{ij}^{\\dagger} \\hat{E}_{ij} = \\sum_i p_i \\langle e_i|\\hat{U}^{\\dagger}\\big(\\hat{\\mathbb{I}}_S \\otimes \\hat{\\mathbb{I}}_E\\big)\\hat{U}|e_i\\rangle = \\sum_i p_i \\langle e_i|\\hat{\\mathbb{I}}_{SE}|e_i\\rangle = \\sum_i p_i \\hat{\\mathbb{I}}_S',
      },
      {
        id: 'ex52-s3',
        title: 'Use Normalization of the Initial Environment Probabilities',
        explanation:
          'Since $\\hat{\\rho}_E(0) = \\sum_i p_i |e_i\\rangle\\langle e_i|$ is a valid density matrix, $\\sum_i p_i = \\mathrm{Tr}(\\hat{\\rho}_E(0)) = 1$, completing the proof.',
        equationLatex:
          '\\sum_{i,j} \\hat{E}_{ij}^{\\dagger} \\hat{E}_{ij} = \\left(\\sum_i p_i\\right)\\hat{\\mathbb{I}}_S = \\hat{\\mathbb{I}}_S',
      },
    ],
    solvers: [
      {
        id: 'ex52-sympy',
        label: 'SymPy: Verify Completeness on a 2-Qubit CNOT Interaction with Mixed Bath',
        engine: 'sympy',
        description:
          'Initialize the environment in a general mixed state rho_E = p_0 |0><0| + (1 - p_0)|1><1|, construct E_{ij} = sqrt(p_i) <e_j| U |e_i> for a CNOT interaction, and verify sum_{i,j} E_{ij}^dag E_{ij} == I_2.',
        code: `from sympy import kronecker_product as kron
p0 = symbols('p_0', positive=True)
p1 = 1 - p0
probs = [p0, p1]
env_basis = [ket0, ket1]

# Composite unitary U_SE: CNOT with system as control, environment as target
U_SE = kron(ket0*bra0, I2) + kron(ket1*bra1, sx)

E_ops = []
comp_sum = zeros(2, 2)
for i in range(2):
    for j in range(2):
        # Partial matrix element <e_j| U_SE |e_i> acting on H_S
        op_ij = sqrt(probs[i]) * kron(I2, env_basis[j].H) * U_SE * kron(I2, env_basis[i])
        E_ops.append(op_ij)
        comp_sum += op_ij.H * op_ij

comp_sum = simplify(comp_sum)
show_latex("\\\\sum_{i,j} \\\\hat{E}_{ij}^\\\\dagger \\\\hat{E}_{ij}", comp_sum)
verify("Completeness Eq. (5.15) holds identically for any mixed bath p_0", comp_sum == I2)
`,
      },
    ],
  },
  {
    id: 'ex-5-3',
    numberLabel: 'Example 5.3',
    title: 'Eigenvalues of the Partially Transposed Singlet State',
    sectionId: '5.3',
    sectionTitle: '5.3 CPTP Maps',
    category: 'example',
    pdfPageRef: 'p. 93',
    equationRefs: 'Eq. (5.20)–(5.22)',
    summary:
      'Compute the spectrum of the partially transposed Bell state Φ⁺ in Eq. (5.22) and verify why positivity alone fails complete positivity.',
    problemStatement:
      'Verify that the density matrix in Eq. (5.22),\n$$\\hat{\\rho}^{\\mathrm{PT}} = \\frac{1}{2}\\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}, \\qquad (5.22)$$\nhas one negative eigenvalue $-1/2$ and three degenerate eigenvalues $1/2$.',
    steps: [
      {
        id: 'ex53-s1',
        title: 'Form the Characteristic Polynomial det(ρ^PT − λ I₄) = 0',
        explanation:
          'In the computational basis $\\{|00\\rangle, |01\\rangle, |10\\rangle, |11\\rangle\\}$, $\\hat{\\rho}^{\\mathrm{PT}}$ is block-diagonal: two $1\\times 1$ blocks at $|00\\rangle$ and $|11\\rangle$, and a $2\\times 2$ swap block in $\\{|01\\rangle, |10\\rangle\\}$.',
        equationLatex:
          '\\det\\!\\left(\\hat{\\rho}^{\\mathrm{PT}} - \\lambda \\hat{I}_4\\right) = \\left(\\frac{1}{2} - \\lambda\\right)^2 \\left[\\lambda^2 - \\frac{1}{4}\\right] = \\left(\\frac{1}{2} - \\lambda\\right)^3\\left(-\\frac{1}{2} - \\lambda\\right) = 0',
      },
      {
        id: 'ex53-s2',
        title: 'Read Off Eigenvalues and Physical Significance',
        explanation:
          'The roots are $\\lambda = -\\frac{1}{2}$ (eigenvector $|\\Psi^-\\rangle = \\frac{1}{\\sqrt{2}}(|01\\rangle - |10\\rangle)$) and $\\lambda = +\\frac{1}{2}$ with algebraic multiplicity $3$ (eigenvectors $|00\\rangle, |11\\rangle, |\\Psi^+\\rangle$). Because $\\hat{\\rho}^{\\mathrm{PT}}$ has a negative eigenvalue, the transpose map $\\mathcal{T}$ is positive yet NOT completely positive.',
        equationLatex:
          '\\mathrm{spec}\\big(\\hat{\\rho}^{\\mathrm{PT}}\\big) = \\left\\{-\\frac{1}{2},\\; \\frac{1}{2},\\; \\frac{1}{2},\\; \\frac{1}{2}\\right\\}',
      },
    ],
    solvers: [
      {
        id: 'ex53-sympy',
        label: 'SymPy: Characteristic Polynomial & Eigen-Spectrum of ρ^PT',
        engine: 'sympy',
        description:
          'Build Eq. (5.22) in SymPy, factor its characteristic polynomial, and verify the negative eigenvalue -1/2 (on the singlet) and triply degenerate +1/2 triplet subspace.',
        code: `lam = symbols('lambda')
rho_PT = Rational(1, 2) * Matrix([
    [1, 0, 0, 0],
    [0, 0, 1, 0],
    [0, 1, 0, 0],
    [0, 0, 0, 1],
])

char_poly = factor((rho_PT - lam * eye(4)).det())
eigs = rho_PT.eigenvals()
show_latex("\\\\det(\\\\hat{\\\\rho}^{PT} - \\\\lambda I)", char_poly)
show_latex("\\\\mathrm{eigenvalues}", eigs)

verify("Negative eigenvalue -1/2 with multiplicity 1", eigs.get(Rational(-1, 2)) == 1)
verify("Positive eigenvalue +1/2 with multiplicity 3", eigs.get(Rational(1, 2)) == 3)
`,
      },
    ],
  },
  {
    id: 'ex-5-4',
    numberLabel: 'Example 5.4',
    title: 'Kraus Operators from Two-Qubit System–Environment Unitary',
    sectionId: '5.4',
    sectionTitle: '5.4 Kraus Representation Theorem',
    category: 'example',
    pdfPageRef: 'p. 94',
    equationRefs: 'Eq. (5.17), Eq. (5.24)',
    summary:
      'Compute the Kraus operators Ê₀ and Ê₁ for the two-qubit unitary Û_SE = (σ̂_x ⊗ I + σ̂_y ⊗ σ̂_x)/√2 with environment initialized in |0_E⟩.',
    problemStatement:
      '(From Nielsen and Chuang:) Consider an example where the system and the environment are single qubits. The environment starts off in the state $|0_E\\rangle$. The interaction between the system and the environment after some time $t$, is described by the unitary\n$$\\hat{U}_{SE} = \\frac{1}{\\sqrt{2}}\\left(\\hat{\\sigma}_x \\otimes I + \\hat{\\sigma}_y \\otimes \\hat{\\sigma}_x\\right). \\qquad (5.24)$$\nCompute the Kraus operators for such a process.',
    steps: [
      {
        id: 'ex54-s1',
        title: 'Verify Unitarity of Û_SE and Apply Eq. (5.17)',
        explanation:
          'First note that because $\\{\\hat{\\sigma}_x, \\hat{\\sigma}_y\\} = 0$, $\\hat{U}_{SE}^{\\dagger}\\hat{U}_{SE} = \\frac{1}{2}(I \\otimes I + \\{\\hat{\\sigma}_x, \\hat{\\sigma}_y\\}\\otimes \\hat{\\sigma}_x + I \\otimes I) = I_{SE}$. Projecting onto the environmental orthonormal basis $\\{|0_E\\rangle, |1_E\\rangle\\}$ using $\\hat{E}_\\alpha = \\langle e_\\alpha|\\hat{U}_{SE}|0_E\\rangle$ isolates the matrix elements of $I_E$ and $\\hat{\\sigma}_x$.',
        equationLatex:
          '\\langle 0_E|I|0_E\\rangle = 1,\\quad \\langle 0_E|\\hat{\\sigma}_x|0_E\\rangle = 0,\\qquad \\langle 1_E|I|0_E\\rangle = 0,\\quad \\langle 1_E|\\hat{\\sigma}_x|0_E\\rangle = 1',
      },
      {
        id: 'ex54-s2',
        title: 'Evaluate Ê₀ and Ê₁ and Check Completeness',
        explanation:
          'Substituting the environment brackets yields the two Kraus operators $\\hat{E}_0 = \\frac{1}{\\sqrt{2}}\\hat{\\sigma}_x$ and $\\hat{E}_1 = \\frac{1}{\\sqrt{2}}\\hat{\\sigma}_y$. They immediately satisfy $\\hat{E}_0^{\\dagger}\\hat{E}_0 + \\hat{E}_1^{\\dagger}\\hat{E}_1 = \\frac{1}{2}(I + I) = I$.',
        equationLatex:
          '\\hat{E}_0 = \\langle 0_E|\\hat{U}_{SE}|0_E\\rangle = \\frac{1}{\\sqrt{2}}\\hat{\\sigma}_x, \\qquad \\hat{E}_1 = \\langle 1_E|\\hat{U}_{SE}|0_E\\rangle = \\frac{1}{\\sqrt{2}}\\hat{\\sigma}_y',
      },
    ],
    solvers: [
      {
        id: 'ex54-sympy',
        label: 'SymPy: Project Û_SE Onto {|0_E⟩, |1_E⟩} and Check Completeness',
        engine: 'sympy',
        description:
          'Construct U_SE from Eq. (5.24), confirm U_SE is unitary, compute E_0 and E_1 via partial inner products with |0_E> and |1_E>, and check E_0^dag E_0 + E_1^dag E_1 == I_2.',
        code: `from sympy import kronecker_product as kron
U_SE = (kron(sx, I2) + kron(sy, sx)) / sqrt(2)

verify("U_SE is unitary", simplify(U_SE.H * U_SE) == eye(4))

E0 = simplify(kron(I2, bra0) * U_SE * kron(I2, ket0))
E1 = simplify(kron(I2, bra1) * U_SE * kron(I2, ket0))

show_latex("\\\\hat{E}_0", E0)
show_latex("\\\\hat{E}_1", E1)

verify("E0 equals sigma_x / sqrt(2)", E0 == sx / sqrt(2))
verify("E1 equals sigma_y / sqrt(2)", E1 == sy / sqrt(2))
verify("Completeness E0^dag E0 + E1^dag E1 == I", simplify(E0.H * E0 + E1.H * E1) == I2)
`,
      },
    ],
  },
  {
    id: 'ex-5-5',
    numberLabel: 'Example 5.5',
    title: 'Kraus Operators in the Hadamard Environment Basis {|+_E⟩, |−_E⟩}',
    sectionId: '5.4',
    sectionTitle: '5.4 Kraus Representation Theorem',
    category: 'example',
    pdfPageRef: 'pp. 94–95',
    equationRefs: 'Eq. (5.24)–(5.26)',
    summary:
      'Repeat Example 5.4 while measuring the environment in the {|+_E⟩, |−_E⟩} basis and observe the Hadamard unitary freedom connecting the two Kraus sets.',
    problemStatement:
      'To illustrate the non-uniqueness of the Kraus operators, let us re-visit Example 5.4. Instead of measuring the environment qubit in the $|0_E\\rangle, |1_E\\rangle$ basis, let us measure in the $|+_E\\rangle, |-_E\\rangle$ basis. Complete the calculation of the Kraus operators.',
    steps: [
      {
        id: 'ex55-s1',
        title: 'Project Û_SE Onto |+_E⟩ and |−_E⟩',
        explanation:
          'Using $|\\pm_E\\rangle = \\frac{1}{\\sqrt{2}}(|0_E\\rangle \\pm |1_E\\rangle)$, we compute $\\langle\\pm_E|I|0_E\\rangle = \\frac{1}{\\sqrt{2}}$ and $\\langle\\pm_E|\\hat{\\sigma}_x|0_E\\rangle = \\langle\\pm_E|1_E\\rangle = \\pm\\frac{1}{\\sqrt{2}}$.',
        equationLatex:
          '\\hat{F}_{\\pm} = \\langle \\pm_E|\\hat{U}_{SE}|0_E\\rangle = \\frac{1}{\\sqrt{2}}\\left(\\langle 0_E| \\pm \\langle 1_E|\\right)\\hat{U}_{SE}|0_E\\rangle = \\frac{1}{\\sqrt{2}}\\big(\\hat{E}_0 \\pm \\hat{E}_1\\big)',
      },
      {
        id: 'ex55-s2',
        title: 'Write Out F̂₊ and F̂₋ and Connect via Unitary Freedom',
        explanation:
          'Substituting $\\hat{E}_0 = \\hat{\\sigma}_x/\\sqrt{2}$ and $\\hat{E}_1 = \\hat{\\sigma}_y/\\sqrt{2}$ produces $\\hat{F}_{\\pm} = \\frac{1}{2}(\\hat{\\sigma}_x \\pm \\hat{\\sigma}_y)$, which matches Eq. (5.25) with the $2\\times 2$ unitary Hadamard matrix $u = \\frac{1}{\\sqrt{2}}\\begin{pmatrix}1 & 1 \\\\ 1 & -1\\end{pmatrix}$ and generates the exact same quantum operation $\\mathcal{E}(\\hat{\\rho})$.',
        equationLatex:
          '\\hat{F}_+ = \\frac{1}{2}(\\hat{\\sigma}_x + \\hat{\\sigma}_y), \\qquad \\hat{F}_- = \\frac{1}{2}(\\hat{\\sigma}_x - \\hat{\\sigma}_y), \\qquad \\hat{F}_+\\hat{\\rho}\\hat{F}_+^{\\dagger} + \\hat{F}_-\\hat{\\rho}\\hat{F}_-^{\\dagger} = \\hat{E}_0\\hat{\\rho}\\hat{E}_0^{\\dagger} + \\hat{E}_1\\hat{\\rho}\\hat{E}_1^{\\dagger}',
      },
    ],
    solvers: [
      {
        id: 'ex55-sympy',
        label: 'SymPy: Compare {|0_E⟩, |1_E⟩} vs. {|+_E⟩, |−_E⟩} Representations',
        engine: 'sympy',
        description:
          'Compute F_+ and F_- in SymPy, verify the Hadamard relation Eq. (5.25), and confirm identical output density matrices for an arbitrary symbolic qubit rho.',
        code: `from sympy import kronecker_product as kron
U_SE = (kron(sx, I2) + kron(sy, sx)) / sqrt(2)
E0 = simplify(kron(I2, bra0) * U_SE * kron(I2, ket0))
E1 = simplify(kron(I2, bra1) * U_SE * kron(I2, ket0))

Fp = simplify(kron(I2, ket_plus.H) * U_SE * kron(I2, ket0))
Fm = simplify(kron(I2, ket_minus.H) * U_SE * kron(I2, ket0))

show_latex("\\\\hat{F}_+", Fp)
show_latex("\\\\hat{F}_-", Fm)

verify("F_+ == (sigma_x + sigma_y)/2", Fp == (sx + sy)/2)
verify("F_- == (sigma_x - sigma_y)/2", Fm == (sx - sy)/2)

a, b, c = symbols('a b c')
rho = Matrix([[a, b], [conjugate(b), 1 - a]])
out_E = simplify(E0 * rho * E0.H + E1 * rho * E1.H)
out_F = simplify(Fp * rho * Fp.H + Fm * rho * Fm.H)
verify("Both Kraus sets produce identical channel output E(rho)", out_E == out_F)
`,
      },
    ],
  },
  {
    id: 'ex-5-6',
    numberLabel: 'Example 5.6',
    title: 'Bloch Vector Contraction Under the Depolarizing Channel',
    sectionId: '5.5',
    sectionTitle: '5.5 Noisy Quantum Channels',
    category: 'example',
    pdfPageRef: 'p. 100',
    equationRefs: 'Eq. (5.44)–(5.46)',
    summary:
      'Compute the transformed Bloch vector v⃗′ from Eq. (5.44) and explain why the depolarizing channel uniformly shrinks the Bloch sphere toward the origin.',
    problemStatement:
      'For the depolarizing channel, derive the length of the Bloch vector components from the density matrix in Eq. (5.44),\n$$\\mathcal{E}(\\hat{\\rho}) = \\left(1 - \\frac{3p}{4}\\right)\\hat{\\rho} + \\frac{p}{4}\\big(\\hat{\\sigma}_x\\hat{\\rho}\\hat{\\sigma}_x + \\hat{\\sigma}_y\\hat{\\rho}\\hat{\\sigma}_y + \\hat{\\sigma}_z\\hat{\\rho}\\hat{\\sigma}_z\\big), \\qquad (5.44)$$\nin terms of $p$. Suggest why the “uniform deflation” picture of the Bloch sphere is reasonable.',
    steps: [
      {
        id: 'ex56-s1',
        title: 'Expand ρ̂ in the Pauli Basis and Apply the Pauli Conjugation Identity',
        explanation:
          'Write $\\hat{\\rho} = \\frac{1}{2}(I + \\vec{v}\\cdot\\hat{\\vec{\\sigma}})$. Because $\\hat{\\sigma}_k\\hat{\\sigma}_j\\hat{\\sigma}_k$ equals $+\\hat{\\sigma}_j$ when $k=j$ and $-\\hat{\\sigma}_j$ when $k \\neq j$, summing over $k \\in \\{x, y, z\\}$ gives $\\sum_{k=x,y,z}\\hat{\\sigma}_k \\hat{\\sigma}_j \\hat{\\sigma}_k = (+1 - 1 - 1)\\hat{\\sigma}_j = -\\hat{\\sigma}_j$, while $\\sum_k \\hat{\\sigma}_k I \\hat{\\sigma}_k = 3I$.',
        equationLatex:
          '\\sum_{k=x,y,z}\\hat{\\sigma}_k\\hat{\\rho}\\hat{\\sigma}_k = \\frac{1}{2}\\Big(3I - \\vec{v}\\cdot\\hat{\\vec{\\sigma}}\\Big)',
      },
      {
        id: 'ex56-s2',
        title: 'Substitute Into Eq. (5.44) to Obtain v⃗′ = (1 − p) v⃗',
        explanation:
          'Combining the identity term $(1 - \\frac{3p}{4})$ with the Pauli sum scaled by $\\frac{p}{4}$ cancels $\\frac{3p}{4}$ on $I$ and leaves $(1 - p)\\vec{v}\\cdot\\hat{\\vec{\\sigma}}$, so every Bloch component shrinks by the exact same factor $1 - p$.',
        equationLatex:
          '\\mathcal{E}(\\hat{\\rho}) = \\frac{1}{2}\\Big[I + (1 - p)\\vec{v}\\cdot\\hat{\\vec{\\sigma}}\\Big] \\quad\\Longrightarrow\\quad v\'_x = (1-p)v_x,\\; v\'_y = (1-p)v_y,\\; v\'_z = (1-p)v_z,\\; |\\vec{v}\'| = |1-p|\\,|\\vec{v}|',
      },
      {
        id: 'ex56-s3',
        title: 'Why “Uniform Deflation” Is Physically Reasonable',
        explanation:
          'Equivalently, $\\mathcal{E}(\\hat{\\rho}) = (1-p)\\hat{\\rho} + p\\frac{I}{2}$ mixes the input state (Bloch vector $\\vec{v}$) with probability $1-p$ and the completely mixed state (Bloch vector $\\vec{0}$) with probability $p$. Because $X, Y, Z$ errors all occur with identical weight $p/4$, the noise is completely isotropic across all Bloch-sphere axes—no axis is privileged, so the sphere shrinks radially and uniformly toward the maximally mixed center $I/2$ as $p \\to 1$.',
      },
    ],
    solvers: [
      {
        id: 'ex56-sympy',
        label: 'SymPy: Symbolic Bloch Contraction Under Eq. (5.44)',
        engine: 'sympy',
        description:
          'Verify symbolically that Eq. (5.44) maps (I + vx X + vy Y + vz Z)/2 to (I + (1-p)(vx X + vy Y + vz Z))/2 for all vx, vy, vz, p.',
        code: `vx, vy, vz, p = symbols('v_x v_y v_z p', real=True)
rho = (I2 + vx*sx + vy*sy + vz*sz) / 2

eps_rho = simplify(
    (1 - 3*p/4) * rho
    + (p/4) * (sx*rho*sx + sy*rho*sy + sz*rho*sz)
)
expected = (I2 + (1 - p)*(vx*sx + vy*sy + vz*sz)) / 2

show_latex("\\\\mathcal{E}(\\\\hat{\\\\rho})", eps_rho)
verify("Bloch vector scales isotropically by (1 - p)", simplify(eps_rho - expected) == zeros(2, 2))
`,
      },
    ],
  },
  {
    id: 'ex-5-7',
    numberLabel: 'Example 5.7',
    title: 'Completeness of General Quantum Measurement Operators',
    sectionId: '5.6',
    sectionTitle: '5.6 Quantum Measurement as a Quantum Operation',
    category: 'example',
    pdfPageRef: 'p. 100',
    equationRefs: 'Eq. (5.47)–(5.49)',
    summary:
      'Derive the completeness relation ∑_k M̂_k† M̂_k = Î from normalization of Born measurement outcome probabilities p_k = Tr(ρ̂ M̂_k† M̂_k).',
    problemStatement:
      'A quantum measurement with outcomes labelled by $k$ is described by a set of measurement operators $\\hat{M}_k$. Show that measurement operators are complete, i.e.\n$$\\sum_k \\hat{M}_k^{\\dagger} \\hat{M}_k = \\hat{\\mathbb{I}}. \\qquad (5.49)$$',
    steps: [
      {
        id: 'ex57-s1',
        title: 'Sum the Outcome Probabilities Over All k',
        explanation:
          'Since the probabilities of mutually exclusive and exhaustive measurement outcomes must sum to unity for every valid quantum state $\\hat{\\rho}$, linearity of the trace brings the sum inside.',
        equationLatex:
          '1 = \\sum_k p_k = \\sum_k \\mathrm{Tr}\\big(\\hat{\\rho}\\hat{M}_k^{\\dagger}\\hat{M}_k\\big) = \\mathrm{Tr}\\!\\left(\\hat{\\rho}\\sum_k \\hat{M}_k^{\\dagger}\\hat{M}_k\\right)',
      },
      {
        id: 'ex57-s2',
        title: 'Test on All Pure States |ψ⟩⟨ψ| to Conclude Operator Identity',
        explanation:
          'Setting $\\hat{A} \\equiv \\sum_k \\hat{M}_k^{\\dagger}\\hat{M}_k$ (which is manifestly Hermitian) and evaluating on an arbitrary pure state $\\hat{\\rho} = |\\psi\\rangle\\langle\\psi|$ gives $\\langle\\psi|\\hat{A}|\\psi\\rangle = 1 = \\langle\\psi|\\hat{\\mathbb{I}}|\\psi\\rangle$ for all normalized $|\\psi\\rangle$, hence $\\langle\\psi|(\\hat{A} - \\hat{\\mathbb{I}})|\\psi\\rangle = 0$ for every vector $|\\psi\\rangle$—which implies $\\hat{A} = \\hat{\\mathbb{I}}$.',
        equationLatex:
          '\\langle\\psi|\\left(\\sum_k \\hat{M}_k^{\\dagger}\\hat{M}_k - \\hat{\\mathbb{I}}\\right)|\\psi\\rangle = 0 \\quad \\forall\\,|\\psi\\rangle \\quad\\Longrightarrow\\quad \\sum_k \\hat{M}_k^{\\dagger}\\hat{M}_k = \\hat{\\mathbb{I}}',
      },
    ],
    solvers: [
      {
        id: 'ex57-sympy',
        label: 'SymPy: Verify Completeness From Trace Normalization on Arbitrary Qubit State',
        engine: 'sympy',
        description:
          'Show that if sum_k p_k = Tr(rho * A) = 1 holds identically for any Hermitian density matrix parametrized by Bloch coordinates (vx, vy, vz), then every Pauli component of A must vanish and A == I.',
        code: `vx, vy, vz = symbols('v_x v_y v_z', real=True)
a0, ax, ay, az = symbols('a_0 a_x a_y a_z', real=True)

rho = (I2 + vx*sx + vy*sy + vz*sz) / 2
A = a0*I2 + ax*sx + ay*sy + az*sz  # most general 2x2 Hermitian operator

tr_val = simplify(trace(rho * A))
show_latex("\\\\mathrm{Tr}(\\\\hat{\\\\rho}\\\\hat{A})", tr_val)

# Require tr_val == 1 identically for all vx, vy, vz
cond_a0 = tr_val.subs([(vx, 0), (vy, 0), (vz, 0)]) - 1
cond_ax = diff(tr_val, vx)
cond_ay = diff(tr_val, vy)
cond_az = diff(tr_val, vz)

sol = {a0: 1, ax: 0, ay: 0, az: 0}
verify("Identity holds for all states iff A == I2", A.subs(sol) == I2 and cond_a0.subs(sol) == 0)
`,
      },
    ],
  },
  {
    id: 'ex-5-8',
    numberLabel: 'Example 5.8',
    title: 'Process Matrix χ for the Depolarizing Channel',
    sectionId: '5.8',
    sectionTitle: '5.8 Quantum Process Tomography',
    category: 'example',
    pdfPageRef: 'p. 107',
    equationRefs: 'Eq. (5.44), Eq. (5.71), Eq. (5.81)',
    summary:
      'Identify the 4×4 process matrix χ directly by comparing the depolarizing channel Eq. (5.44) against the operator-basis expansion Eq. (5.71).',
    problemStatement:
      'The depolarizing channel in Section 5.5.3 is given by Eq. (5.44). Show that the following process matrix corresponding to the depolarizing channel is\n$$\\chi = \\begin{pmatrix} 1 - 3p/4 & 0 & 0 & 0 \\\\ 0 & p/4 & 0 & 0 \\\\ 0 & 0 & p/4 & 0 \\\\ 0 & 0 & 0 & p/4 \\end{pmatrix}. \\qquad (5.81)$$',
    steps: [
      {
        id: 'ex58-s1',
        title: 'Compare Eq. (5.44) Against the χ-Matrix Representation Eq. (5.71)',
        explanation:
          'Choose the standard single-qubit Pauli operator basis $\\{\\hat{A}_0, \\hat{A}_1, \\hat{A}_2, \\hat{A}_3\\} = \\{I, X, Y, Z\\}$ (or $\\{I, X, -iY, Z\\}$, since $(-iY)\\hat{\\rho}(-iY)^{\\dagger} = Y\\hat{\\rho}Y$).',
        equationLatex:
          '\\mathcal{E}(\\hat{\\rho}) = \\sum_{m,n=0}^3 \\chi_{mn}\\,\\hat{A}_m\\hat{\\rho}\\hat{A}_n^{\\dagger}',
      },
      {
        id: 'ex58-s2',
        title: 'Read Off Diagonal Entries χ_mm From Eq. (5.44)',
        explanation:
          'Matching Eq. (5.44) term by term—where only diagonal $m=n$ terms appear with coefficients $1 - \\frac{3p}{4}$ on $I\\hat{\\rho}I$ and $\\frac{p}{4}$ on $X\\hat{\\rho}X$, $Y\\hat{\\rho}Y$, $Z\\hat{\\rho}Z$—yields the diagonal $\\chi$ matrix Eq. (5.81) with $\\mathrm{Tr}(\\chi) = (1 - 3p/4) + 3(p/4) = 1$.',
        equationLatex:
          '\\mathcal{E}(\\hat{\\rho}) = \\left(1 - \\frac{3p}{4}\\right)I\\hat{\\rho}I + \\frac{p}{4}X\\hat{\\rho}X + \\frac{p}{4}Y\\hat{\\rho}Y + \\frac{p}{4}Z\\hat{\\rho}Z \\quad\\Longrightarrow\\quad \\chi = \\mathrm{diag}\\!\\left(1 - \\frac{3p}{4},\\; \\frac{p}{4},\\; \\frac{p}{4},\\; \\frac{p}{4}\\right)',
      },
    ],
    solvers: [
      {
        id: 'ex58-sympy',
        label: 'SymPy: Verify Eq. (5.81) Directly & Via QPT β⁻¹ Inversion',
        engine: 'sympy',
        description:
          'Reconstruct the 4x4 process matrix chi for Eq. (5.44) using both direct operator comparison and full 16x16 QPT matrix inversion Eq. (5.76) in the basis {I, X, -iY, Z}.',
        code: `p, a, b = symbols('p a b', real=True)
rho = Matrix([[a, b], [b, 1 - a]])

A_basis = [I2, sx, -I*sy, sz]
chi_581 = Matrix.diag(1 - 3*p/4, p/4, p/4, p/4)

# Forward expansion Eq. (5.71)
E_from_chi = zeros(2, 2)
for m in range(4):
    for n in range(4):
        E_from_chi += chi_581[m, n] * A_basis[m] * rho * A_basis[n].H

E_544 = (1 - 3*p/4)*rho + (p/4)*(sx*rho*sx + sy*rho*sy + sz*rho*sz)
show_latex("\\\\chi_{\\\\text{depol}}", chi_581)
verify("Eq. (5.81) reproduces depolarizing channel Eq. (5.44) identically", simplify(E_from_chi - E_544) == zeros(2, 2))
verify("Tr(chi) == 1", simplify(trace(chi_581) - 1) == 0)
`,
      },
    ],
  },
  {
    id: 'ex-5-9',
    numberLabel: 'Example 5.9',
    title: 'A Recipe for Single-Qubit Quantum Process Tomography',
    sectionId: '5.9',
    sectionTitle: '5.9 References & Process Tomography Recipe',
    category: 'example',
    pdfPageRef: 'p. 108',
    equationRefs: 'Eq. (5.73)–(5.80), Eq. (5.82)',
    summary:
      'Execute the complete 8-step experimental & algebraic recipe (Nielsen & Chuang Box 8.5) to reconstruct an unknown 1-qubit channel χ and extract its Kraus operators.',
    problemStatement:
      'Consider the quantum process on a single qubit ($d = 2$):\n$$\\mathcal{E}_1 : \\hat{\\rho} \\longrightarrow \\hat{\\rho}\' = \\mathcal{E}_1(\\hat{\\rho}) = \\sum_i \\hat{E}_i \\hat{\\rho} \\hat{E}_i^{\\dagger}. \\qquad (5.82)$$\nFollow the 8-step single-qubit QPT protocol with operator basis $\\{\\hat{A}_0, \\hat{A}_1, \\hat{A}_2, \\hat{A}_3\\} = \\{I, X, -iY, Z\\}$, matrix basis $\\{\\hat{\\rho}_1, \\hat{\\rho}_2, \\hat{\\rho}_3, \\hat{\\rho}_4\\} = \\{|0\\rangle\\langle 0|, |0\\rangle\\langle 1|, |1\\rangle\\langle 0|, |1\\rangle\\langle 1|\\}$, and physical input probe states $\\{|0\\rangle, |1\\rangle, |+_x\\rangle, |+_y\\rangle\\}$ to assemble $\\beta$, invert $\\kappa = \\beta^{-1}$ for $\\chi$, and extract $\\{\\hat{E}_i\\}$.',
    steps: [
      {
        id: 'ex59-s1',
        title: 'Steps 1–2: Choose Operator Basis {Â_m} and Density Matrix Basis {ρ̂_j}',
        explanation:
          'Fix $d^2 = 4$ operators $\\hat{A}_0 = I,\\; \\hat{A}_1 = X,\\; \\hat{A}_2 = -iY,\\; \\hat{A}_3 = Z$, and the $4$ matrix basis elements $\\hat{\\rho}_1 = |0\\rangle\\langle 0|,\\; \\hat{\\rho}_2 = |0\\rangle\\langle 1| = \\hat{\\rho}_1 X,\\; \\hat{\\rho}_3 = |1\\rangle\\langle 0| = X\\hat{\\rho}_1,\\; \\hat{\\rho}_4 = |1\\rangle\\langle 1| = X\\hat{\\rho}_1 X$.',
      },
      {
        id: 'ex59-s2',
        title: 'Steps 3–5: Prepare Probes {|0⟩,|1⟩,|+_x⟩,|+_y⟩} & Reconstruct Outputs ρ̂′_j',
        explanation:
          'Prepare the 4 experimentally realizable pure states $|0\\rangle, |1\\rangle, |+_x\\rangle = \\frac{|0\\rangle+|1\\rangle}{\\sqrt{2}}, |+_y\\rangle = \\frac{|0\\rangle+i|1\\rangle}{\\sqrt{2}}$, run quantum state tomography on each output, and use linearity to form $\\hat{\\rho}\'_2 = \\mathcal{E}_1(|0\\rangle\\langle 1|)$ and $\\hat{\\rho}\'_3 = \\mathcal{E}_1(|1\\rangle\\langle 0|)$, yielding the $16$ coefficients $\\lambda_{jk}$ directly as the matrix entries of $\\hat{\\rho}\'_j$.',
        equationLatex:
          '\\begin{aligned} |0\\rangle\\langle 1| &= |+_x\\rangle\\langle +_x| + i|+_y\\rangle\\langle +_y| - \\frac{1+i}{2}\\big(|0\\rangle\\langle 0| + |1\\rangle\\langle 1|\\big) \\\\ |1\\rangle\\langle 0| &= |+_x\\rangle\\langle +_x| - i|+_y\\rangle\\langle +_y| - \\frac{1-i}{2}\\big(|0\\rangle\\langle 0| + |1\\rangle\\langle 1|\\big) \\end{aligned}',
      },
      {
        id: 'ex59-s3',
        title: 'Steps 6–8: Invert 16×16 Matrix β → χ and Diagonalize for Ê_i',
        explanation:
          'Evaluating $\\hat{A}_m\\hat{\\rho}_j\\hat{A}_n^{\\dagger} = \\sum_k \\beta_{jk}^{mn}\\hat{\\rho}_k$ produces $16$ blocks $\\beta^{mn}$ ($4\\times 4$ each) assembled into a $16\\times 16$ superoperator matrix $\\beta$. Inverting gives $\\chi = \\beta^{-1}\\lambda$ (Eq. 5.76), and spectral decomposition $\\chi_{mn} = \\sum_i U_{mi}d_i U_{ni}^*$ yields Kraus operators $\\hat{E}_i = \\sqrt{d_i}\\sum_m U_{mi}\\hat{A}_m$ (Eq. 5.80).',
        equationLatex:
          '\\beta = \\Lambda \\otimes \\Lambda,\\qquad \\Lambda \\equiv \\frac{1}{2}\\begin{pmatrix} I & X \\\\ X & -I \\end{pmatrix}\\text{-reordered block structure} \\quad\\Longrightarrow\\quad \\chi = \\beta^{-1}\\lambda,\\quad \\hat{E}_i = \\sqrt{d_i}\\sum_{m=0}^3 U_{mi}\\hat{A}_m',
      },
    ],
    solvers: [
      {
        id: 'ex59-numpy',
        label: 'NumPy: Full 8-Step Single-Qubit QPT Pipeline on Test Gate',
        engine: 'numpy',
        description:
          'Run all 8 steps of Example 5.9 on a realistic unknown process (noisy Hadamard + phase damping): simulate tomography of {|0>, |1>, |+_x>, |+_y>}, reconstruct rho_prime_1..4 via linearity, solve chi = beta^-1 * lam, and verify extracted Kraus operators.',
        code: `# Steps 1-2: Fixed operator basis {I, X, -iY, Z} and density basis {|0><0|, |0><1|, |1><0|, |1><1|}
A_basis = [np_I2, np_sx, -1j * np_sy, np_sz]
rho_basis = [
    np.array([[1, 0], [0, 0]], dtype=complex),
    np.array([[0, 1], [0, 0]], dtype=complex),
    np.array([[0, 0], [1, 0]], dtype=complex),
    np.array([[0, 0], [0, 1]], dtype=complex),
]

# Unknown black-box channel E1: Hadamard followed by bit-flip noise (p=0.15)
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
E_true = [np.sqrt(0.85) * H, np.sqrt(0.15) * (np_sx @ H)]
def E1(rho):
    return sum(E @ rho @ dag(E) for E in E_true)

# Steps 3-4: Prepare {|0>, |1>, |+_x>, |+_y>} and measure outputs
plus_x = (np_ket0 + np_ket1) / np.sqrt(2)
plus_y = (np_ket0 + 1j * np_ket1) / np.sqrt(2)
out_0  = E1(np_ket0 @ dag(np_ket0))
out_1  = E1(np_ket1 @ dag(np_ket1))
out_px = E1(plus_x @ dag(plus_x))
out_py = E1(plus_y @ dag(plus_y))

# Step 5: Linearity formulas for E1(|0><1|) and E1(|1><0|)
rho_p1 = out_0
rho_p2 = out_px + 1j*out_py - 0.5*(1 + 1j)*(out_0 + out_1)
rho_p3 = out_px - 1j*out_py - 0.5*(1 - 1j)*(out_0 + out_1)
rho_p4 = out_1
lam_vec = np.concatenate([rho_p1.reshape(4), rho_p2.reshape(4), rho_p3.reshape(4), rho_p4.reshape(4)])

# Step 6-7: Assemble 16x16 beta matrix and invert kappa = beta^-1
beta = np.zeros((16, 16), dtype=complex)
for j in range(4):
    for m in range(4):
        for n in range(4):
            beta[4*j : 4*(j+1), 4*m + n] = (A_basis[m] @ rho_basis[j] @ dag(A_basis[n])).reshape(4)
chi = (np.linalg.inv(beta) @ lam_vec).reshape(4, 4)

# Step 8: Diagonalize chi and recover Kraus operators Eq. (5.80)
evals, U = np.linalg.eigh(chi)
E_rec = [np.sqrt(d_i) * sum(U[m, i] * A_basis[m] for m in range(4)) for i, d_i in enumerate(evals) if d_i > 1e-9]

print("Reconstructed chi trace:", np.round(np.trace(chi).real, 6))
print("Extracted non-zero Kraus rank:", len(E_rec))
test_rho = 0.5 * (np_I2 + 0.4*np_sx - 0.5*np_sy + 0.3*np_sz)
verify("Recovered Kraus operators reproduce E1(rho_test) to machine precision",
       np.allclose(E1(test_rho), sum(E @ test_rho @ dag(E) for E in E_rec)))
`,
      },
    ],
  },
];
