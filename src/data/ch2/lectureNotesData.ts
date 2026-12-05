import { NotebookItem } from '../types';

export const CH2_LECTURE_NOTES: NotebookItem[] = [
  {
    id: 'lec-2-1-1',
    numberLabel: 'Section 2.1.1',
    title: 'Composite Systems & Tensor Product of Hilbert Spaces',
    sectionId: '2.1',
    sectionTitle: '2.1 Composite Systems',
    category: 'notes',
    pdfPageRef: 'pp. 35–37',
    equationRefs: 'Eq. (2.1)–(2.6)',
    epigraph: [
      {
        quote:
          'Bohr was inconsistent, unclear, willfully obscure and right. Einstein was consistent, clear, down-to-earth and wrong.',
        attribution: '— John S. Bell',
      },
      {
        quote:
          'I told Wheeler that I had had a number of conversations with Bell about quantum theory. “He’s a wonderful fellow,” Wheeler noted. “Did he say to you,” Wheeler asked, laughing, “ ‘I’d rather be clear and wrong, than foggy and right’?” I told Wheeler that Bell had not used exactly those words, but that it certainly sounded like him. I also told Wheeler that from the time that Bell began to study the quantum theory, he had conceptual problems with it, and that I had asked Bell if, at that time, he thought that the theory might simply be wrong — to which Bell had answered, “I hesitated to think it might be wrong, but I knew that it was rotten.”',
        attribution: '— Jeremy Bernstein',
      },
    ],
    summary:
      'Constructing higher-dimensional bipartite Hilbert spaces via the tensor (Kronecker) product, basis vectors, operator expansions, and inner products.',
    problemStatement:
      'We have been studying two-level systems so far, and will now start studying higher-dimensional systems. In quantum computing, $n$ qubits live in an $N = 2^n$-dimensional Hilbert space; in quantum sensing (e.g. NV centres), a central electron spin interacts with a bath of nuclear spins in a solid-state lattice.',
    lectureBlocks: [
      {
        id: 'lec211-subspaces',
        kind: 'prose',
        title: '2.1.1 Tensor product of Hilbert spaces',
        body: 'Consider two two-level systems in Hilbert spaces $\\mathcal{H}_A$ and $\\mathcal{H}_B$, spanned by $\\{|0\\rangle_A, |1\\rangle_A\\}$ and $\\{|0\\rangle_B, |1\\rangle_B\\}$ respectively. Operators of one space act only on vectors of that space and leave vectors of the other space untouched: $\\sigma_A^x |0\\rangle_A = |1\\rangle_A$, while $\\sigma_A^x |0\\rangle_B = |0\\rangle_B$. The joint Hilbert space is the tensor product $\\mathcal{H}_{AB} = \\mathcal{H}_A \\otimes \\mathcal{H}_B$ with dimension $d_{AB} = d_A \\times d_B$ ($d_{AB} = 4$ for two qubits).',
        equations: [
          {
            number: 'Eq. (2.1)',
            latex:
              'A \\otimes B = \\begin{pmatrix} A_{11}\\times B & A_{12}\\times B \\\\ A_{21}\\times B & A_{22}\\times B \\end{pmatrix} = \\begin{pmatrix} A_{11}B_{11} & A_{11}B_{12} & A_{12}B_{11} & A_{12}B_{12} \\\\ A_{11}B_{21} & A_{11}B_{22} & A_{12}B_{21} & A_{12}B_{22} \\\\ A_{21}B_{11} & A_{21}B_{12} & A_{22}B_{11} & A_{22}B_{12} \\\\ A_{21}B_{21} & A_{21}B_{22} & A_{22}B_{21} & A_{22}B_{22} \\end{pmatrix}',
          },
        ],
      },
      {
        id: 'lec211-basis',
        kind: 'prose',
        title: 'Two-Qubit Computational Basis & Linearity',
        body: 'The order of joining spaces fixes the ordering of the four computational basis vectors $|0\\rangle_A\\otimes|0\\rangle_B = (1,0,0,0)^T$, $|0\\rangle_A\\otimes|1\\rangle_B = (0,1,0,0)^T$, $|1\\rangle_A\\otimes|0\\rangle_B = (0,0,1,0)^T$, and $|1\\rangle_A\\otimes|1\\rangle_B = (0,0,0,1)^T$. By linearity, arbitrary bipartite states obey Eqs. (2.2)–(2.3). (Note: Kronecker product refers to matrices; tensor product refers to linear maps between vector spaces.)',
        equations: [
          {
            number: 'Eq. (2.2)',
            latex: '(|a_1\\rangle + |a_2\\rangle) \\otimes |b\\rangle = |a_1\\rangle \\otimes |b\\rangle + |a_2\\rangle \\otimes |b\\rangle',
          },
          {
            number: 'Eq. (2.3)',
            latex: 'c(|a\\rangle \\otimes |b\\rangle) = (c|a\\rangle) \\otimes |b\\rangle = |a\\rangle \\otimes (c|b\\rangle)',
          },
        ],
      },
      {
        id: 'lec211-operators',
        kind: 'prose',
        title: 'Operator Basis, Factorized Action & Inner Product',
        body: 'The joint Hilbert space $\\mathcal{H}_{AB}$ is spanned by $d_{AB}^2 = 16$ operator products $\\{\\mathbb{I}_A\\otimes\\mathbb{I}_B, \\sigma_A^x\\otimes\\mathbb{I}_B, \\dots, \\sigma_A^z\\otimes\\sigma_B^z\\}$. Any bipartite operator $C$ expands in this basis, tensor-product operators act factorwise on product states, and inner products multiply subsystem inner products. Shorthand notations $|0\\rangle_A\\otimes|1\\rangle_B$, $|0\\rangle_A|1\\rangle_B$, $|0_A,1_B\\rangle$, $|01\\rangle_{AB}$ and $\\sigma_A^x \\equiv \\sigma_A^x\\otimes\\mathbb{I}_B$ are used interchangeably.',
        equations: [
          {
            number: 'Eq. (2.4)',
            latex: 'C = \\sum_{i,j} c_{i,j} A_i \\otimes B_j',
          },
          {
            number: 'Eq. (2.5)',
            latex: '(\\sigma_A^z \\otimes \\sigma_B^x)(|0\\rangle_A \\otimes |1\\rangle_B) = (\\sigma_A^z |0\\rangle_A) \\otimes (\\sigma_B^x |1\\rangle_B)',
          },
          {
            number: 'Eq. (2.6)',
            latex: '(\\langle a_1| \\otimes \\langle b_1|)(|a_2\\rangle \\otimes |b_2\\rangle) = \\langle a_1|a_2\\rangle\\langle b_1|b_2\\rangle',
          },
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec211-sympy',
        label: 'SymPy Kronecker Algebra',
        engine: 'sympy',
        description:
          'Verify two-qubit basis kets, factorized operator action Eq. (2.5), inner product Eq. (2.6), and the 16-element Pauli operator basis Eq. (2.4).',
        code: `from sympy import kronecker_product as kron

ket00 = kron(ket0, ket0)
ket01 = kron(ket0, ket1)
ket10 = kron(ket1, ket0)
ket11 = kron(ket1, ket1)

show_latex("|01\\\\rangle_{AB}", ket01)
verify("|00>,|01>,|10>,|11> equal standard basis e1..e4",
       [ket00, ket01, ket10, ket11] == [eye(4)[:, i] for i in range(4)])

# Verify Eq. (2.5): factorized action (sz x sx)(|0> x |1>) == (sz|0>) x (sx|1>)
lhs = kron(sz, sx) * kron(ket0, ket1)
rhs = kron(sz * ket0, sx * ket1)
verify("Eq. (2.5) factorized action holds", lhs == rhs)
verify("(sz ⊗ sx)|01⟩ == |00⟩", lhs == ket00)

# Verify Eq. (2.6): inner product of factorized states
a1, a2, b1, b2 = symbols('a1 a2 b1 b2')
psi1 = kron(Matrix([a1, 1]), Matrix([b1, 2]))
psi2 = kron(Matrix([a2, 3]), Matrix([b2, 4]))
ip_joint = (psi1.T * psi2)[0, 0]
ip_prod = (Matrix([a1, 1]).T * Matrix([a2, 3]))[0, 0] * (Matrix([b1, 2]).T * Matrix([b2, 4]))[0, 0]
verify("Eq. (2.6) inner product identity", simplify(ip_joint - ip_prod) == 0)

# Verify 16 Pauli tensor products are orthogonal under Hilbert-Schmidt trace
paulis = [I2, sx, sy, sz]
basis_16 = [kron(A, B) for A in paulis for B in paulis]
gram = Matrix([[simplify(trace(P.H * Q)) for Q in basis_16] for P in basis_16])
verify("16 Pauli products form orthogonal basis (Tr = 4 δ_ij)", gram == 4 * eye(16))
`,
      },
    ],
  },
  {
    id: 'lec-2-1-2',
    numberLabel: 'Section 2.1.2',
    title: 'Local and Non-Local Operations on Two Qubits',
    sectionId: '2.1',
    sectionTitle: '2.1 Composite Systems',
    category: 'notes',
    pdfPageRef: 'p. 37',
    equationRefs: 'Eq. (2.7)–(2.8)',
    summary:
      'Distinguishing factorizable local gates from non-local two-qubit gates: CNOT (entangling) vs SWAP (non-factorizable yet non-entangling).',
    problemStatement:
      'Local operations of the form $A \\otimes B$ act independently on their component subspaces and cannot generate entanglement. Only non-local operations (which cannot be factored as $A \\otimes B$) can generate entanglement—yet non-factorizability is necessary, not sufficient.',
    lectureBlocks: [
      {
        id: 'lec212-cnot-swap',
        kind: 'prose',
        title: 'CNOT vs. SWAP Two-Qubit Gates',
        body: 'The controlled-NOT (CNOT) gate flips target qubit $B$ conditioned on control qubit $A$ being $|1\\rangle$ and generates entanglement (e.g., mapping $|+\\rangle_A|0\\rangle_B \\to |\\Phi^+\\rangle$). In contrast, the SWAP gate exchanges the two qubits: it cannot be factored into $A \\otimes B$, yet it merely permutes product states into product states and is not entangling.',
        equations: [
          {
            number: 'Eq. (2.7)',
            latex:
              'U_{\\mathrm{CNOT}} = \\frac{1}{2}\\left(\\mathbb{I}_A\\otimes\\mathbb{I}_B + \\sigma_A^z\\otimes\\mathbb{I}_B + \\mathbb{I}_A\\otimes\\sigma_B^x - \\sigma_A^z\\otimes\\sigma_B^x\\right) = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
          },
          {
            number: 'Eq. (2.8)',
            latex:
              'U_{\\mathrm{SWAP}} = \\frac{1}{2}\\left(\\mathbb{I}_A\\otimes\\mathbb{I}_B + \\sigma_A^x\\otimes\\sigma_B^x + \\sigma_A^y\\otimes\\sigma_B^y + \\sigma_A^z\\otimes\\sigma_B^z\\right) = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}',
          },
        ],
      },
      {
        id: 'lec212-note',
        kind: 'note',
        label: 'Sign Note on Eq. (2.7)',
        body: 'In the printed lecture notes, the final term inside the expansion of Eq. (2.7) appears as $+\\sigma_A^z\\otimes\\sigma_B^x$, whereas $|0\\rangle\\langle 0|\\otimes\\mathbb{I}_B + |1\\rangle\\langle 1|\\otimes\\sigma_B^x = \\frac{\\mathbb{I}+\\sigma_z}{2}\\otimes\\mathbb{I} + \\frac{\\mathbb{I}-\\sigma_z}{2}\\otimes\\sigma_x$ requires the minus sign $-\\sigma_A^z\\otimes\\sigma_B^x$ to produce the exact CNOT matrix $\\mathrm{diag}(1,1,\\sigma_x)$ printed on the right-hand side.',
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec212-sympy',
        label: 'SymPy CNOT & SWAP Verification',
        engine: 'sympy',
        description:
          'Verify Eqs. (2.7) and (2.8), prove CNOT generates Bell states from |+⟩|0⟩, and confirm SWAP preserves separability.',
        code: `from sympy import kronecker_product as kron

U_CNOT = Rational(1, 2) * (
    kron(I2, I2) + kron(sz, I2) + kron(I2, sx) - kron(sz, sx)
)
U_SWAP = Rational(1, 2) * (
    kron(I2, I2) + kron(sx, sx) + kron(sy, sy) + kron(sz, sz)
)

show_latex("U_{\\\\mathrm{CNOT}}", U_CNOT)
show_latex("U_{\\\\mathrm{SWAP}}", U_SWAP)

verify("U_CNOT is unitary", U_CNOT.H * U_CNOT == eye(4))
verify("U_SWAP is unitary", U_SWAP.H * U_SWAP == eye(4))

# CNOT entangles |+>_A |0>_B into Bell state |Phi+>
psi_in = kron(ket_plus, ket0)
psi_out = simplify(U_CNOT * psi_in)
phi_plus = (kron(ket0, ket0) + kron(ket1, ket1)) / sqrt(2)
verify("CNOT(|+⟩|0⟩) == |Φ+⟩", psi_out == phi_plus)

# Check determinant of reshaped 2x2 coefficient matrix (0 <=> product state)
def is_product(state):
    M = Matrix([[state[0], state[1]], [state[2], state[3]]])
    return simplify(det(M)) == 0

verify("CNOT(|+⟩|0⟩) is entangled (det != 0)", not is_product(psi_out))

# SWAP on arbitrary product state |a⟩|b⟩ remains a product state
a1, a2, b1, b2 = symbols('a1 a2 b1 b2')
prod_ab = kron(Matrix([a1, a2]), Matrix([b1, b2]))
swapped = simplify(U_SWAP * prod_ab)
verify("SWAP(|a⟩|b⟩) == |b⟩|a⟩", swapped == kron(Matrix([b1, b2]), Matrix([a1, a2])))
verify("SWAP(|a⟩|b⟩) remains unentangled", is_product(swapped))
`,
      },
    ],
  },
  {
    id: 'lec-2-2',
    numberLabel: 'Section 2.2',
    title: 'Schmidt Decomposition & SVD Proof',
    sectionId: '2.2',
    sectionTitle: '2.2 Schmidt Decomposition',
    category: 'notes',
    pdfPageRef: 'pp. 37–38',
    equationRefs: 'Eq. (2.9)–(2.14)',
    summary:
      'Every pure bipartite state admits an orthonormal Schmidt expansion whose non-zero Schmidt coefficients classify product, entangled, and maximally entangled states.',
    problemStatement:
      'An important characterization of the states of a bipartite composite quantum system is obtained with the help of the Schmidt decomposition theorem.',
    lectureBlocks: [
      {
        id: 'lec22-theorem',
        kind: 'theorem',
        label: 'Schmidt Decomposition Theorem',
        title: 'Bipartite Canonical Form',
        body: 'For any pure state $|\\psi\\rangle \\in \\mathcal{H}_A \\otimes \\mathcal{H}_B$, there exist orthonormal Schmidt bases $\\{|\\chi_i\\rangle_A\\} \\subset \\mathcal{H}_A$ and $\\{|\\chi_i\\rangle_B\\} \\subset \\mathcal{H}_B$ such that $\\alpha_i \\ge 0$ are real non-negative Schmidt coefficients and $d = \\min(d_A, d_B)$. The number of non-zero $\\alpha_i$ is the Schmidt number, which is invariant under local unitaries $U_A \\otimes U_B$.',
        equations: [
          {
            number: 'Eq. (2.9)',
            latex: '|\\psi\\rangle = \\sum_{i=1}^{d} \\alpha_i |\\chi_i\\rangle_A \\otimes |\\chi_i\\rangle_B',
          },
          {
            number: 'Eq. (2.10)–(2.11)',
            latex: '1 = \\langle\\psi|\\psi\\rangle = \\sum_i |\\alpha_i|^2 = \\sum_i \\alpha_i^2',
          },
        ],
      },
      {
        id: 'lec22-properties',
        kind: 'callout',
        title: 'Three Classification Properties of Schmidt Coefficients',
        bullets: [
          '**Product state:** If $|\\psi\\rangle \\in \\mathcal{H}_A\\otimes\\mathcal{H}_B$ can be written as $|\\phi\\rangle_A\\otimes|\\phi\\rangle_B$, it is un-entangled (Schmidt number $= 1$).',
          '**Entangled state:** $|\\psi\\rangle$ cannot be written as a tensor product if and only if its Schmidt number is strictly greater than $1$.',
          '**Maximally entangled state:** If all non-vanishing Schmidt coefficients have equal magnitude (e.g. $\\alpha_i = 1/\\sqrt{d}$), the state is maximally entangled.',
        ],
      },
      {
        id: 'lec22-proof',
        kind: 'prose',
        title: '2.2.1 Proof via Singular Value Decomposition (SVD)',
        body: 'For equal-dimensional subsystems with fixed orthonormal bases $|j\\rangle$ and $|k\\rangle$, write $|\\psi\\rangle = \\sum_{j,k} a_{jk}|j\\rangle|k\\rangle$. Applying SVD $a = udv$ (where $d$ is diagonal with non-negative real entries and $u, v$ are unitary) defines $|\\chi_i\\rangle_A \\equiv \\sum_j u_{ji}|j\\rangle$, $|\\chi_i\\rangle_B \\equiv \\sum_k v_{ik}|k\\rangle$, and $\\alpha_i \\equiv d_{ii}$. (An equivalent method via eigen-decomposition of reduced density matrices will be developed in the density matrix chapter.)',
        equations: [
          {
            number: 'Eq. (2.12)',
            latex: '|\\psi\\rangle = \\sum_{j,k} a_{jk}|j\\rangle|k\\rangle',
          },
          {
            number: 'Eq. (2.13)',
            latex: '|\\psi\\rangle = \\sum_{j,k} a_{jk}|j\\rangle|k\\rangle = \\sum_{i,j,k} u_{ji} d_{ii} v_{ik} |j\\rangle|k\\rangle',
          },
          {
            number: 'Eq. (2.14)',
            latex: '|\\psi\\rangle = \\sum_i \\alpha_i |\\chi_i\\rangle_A |\\chi_i\\rangle_B',
          },
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec22-numpy',
        label: 'NumPy SVD Schmidt Test',
        engine: 'numpy',
        description:
          'Compute Schmidt coefficients via numpy.linalg.svd for a product state, a partially entangled state, and a Bell state, and verify local unitary invariance.',
        code: `def schmidt_analysis(psi_vec, label):
    A = psi_vec.reshape(2, 2)
    U, s, Vh = np.linalg.svd(A)
    rank = int(np.sum(s > 1e-10))
    print(f"{label}: Schmidt coeffs = {np.round(s, 6)}, Schmidt number = {rank}")
    return s, rank

# 1. Product state |+> x (sqrt(0.3)|0> + sqrt(0.7)|1>)
a = np.array([1, 1], dtype=complex) / np.sqrt(2)
b = np.array([np.sqrt(0.3), np.sqrt(0.7)], dtype=complex)
s_prod, r_prod = schmidt_analysis(np.kron(a, b), "Product state")
verify("Product state has Schmidt number 1", r_prod == 1 and np.isclose(s_prod[0], 1.0))

# 2. Partially entangled state sqrt(0.8)|00> + sqrt(0.2)|11>
psi_part = np.array([np.sqrt(0.8), 0, 0, np.sqrt(0.2)], dtype=complex)
s_part, r_part = schmidt_analysis(psi_part, "Partially entangled")
verify("Partially entangled has Schmidt number 2", r_part == 2)
verify("Normalization sum(alpha_i^2) == 1", np.isclose(np.sum(s_part**2), 1.0))

# 3. Bell singlet |Psi-> under arbitrary local unitary (U_A x U_B)
psi_singlet = np.array([0, 1, -1, 0], dtype=complex) / np.sqrt(2)
U_A = np.array([[np.cos(0.4), -np.sin(0.4)*1j], [-np.sin(0.4)*1j, np.cos(0.4)]])
U_B = (np_I2 + 1j*np_sx) / np.sqrt(2)
psi_rot = np.kron(U_A, U_B) @ psi_singlet
s_bell, r_bell = schmidt_analysis(psi_rot, "Local-unitary rotated |Ψ⁻⟩")
verify("Maximally entangled has equal Schmidt coeffs 1/sqrt(2)",
       np.allclose(s_bell, [1/np.sqrt(2), 1/np.sqrt(2)]))
`,
      },
    ],
  },
  {
    id: 'lec-2-3',
    numberLabel: 'Section 2.3',
    title: 'Entanglement & the Four Bell States',
    sectionId: '2.3',
    sectionTitle: '2.3 Entanglement',
    category: 'notes',
    pdfPageRef: 'pp. 38–39',
    equationRefs: 'Eq. (2.15)–(2.16)',
    summary:
      'Schrödinger’s concept of “Verschränkung”, non-separability of composite systems, and the four maximally entangled two-qubit Bell states.',
    problemStatement:
      'The term “entanglement” (“Verschränkung” in German) was first coined by Schrödinger in 1935, who immediately emphasized its decisive departure from classical physics and its central role in the “second quantum revolution” (quantum computing and quantum cryptography).',
    lectureBlocks: [
      {
        id: 'lec23-schrodinger',
        kind: 'quote',
        body: '“When two systems, of which we know the states by their respective representatives, enter into temporary physical interaction due to known forces between them, and when after a time of mutual influence the systems separate again, then they can no longer be described in the same way as before, viz. by endowing each of them with a representative of its own. I would not call that one but rather the characteristic trait of quantum mechanics, the one that enforces its entire departure from classical lines of thought.”',
        attribution: '— Erwin Schrödinger (1935)',
      },
      {
        id: 'lec23-bell-states',
        kind: 'prose',
        title: 'Bipartite Separability & the Four Bell States',
        body: 'Suppose $\\mathcal{S} = \\mathcal{S}_1 \\otimes \\mathcal{S}_2$. If $|\\Psi\\rangle$ cannot be written as $|\\psi\\rangle_1 \\otimes |\\phi\\rangle_2$ for any $|\\psi\\rangle_1 \\in \\mathcal{S}_1$ and $|\\phi\\rangle_2 \\in \\mathcal{S}_2$, then $\\mathcal{S}_1$ and $\\mathcal{S}_2$ are entangled. For two spin-1/2 particles ($|\\uparrow\\rangle/|\\downarrow\\rangle$ or $|0\\rangle/|1\\rangle$), the four canonical maximally entangled Bell states are given by Eqs. (2.15)–(2.16).',
        equations: [
          {
            number: 'Eq. (2.15)',
            latex: '|\\Phi^{\\pm}\\rangle = \\frac{1}{\\sqrt{2}}\\left(|0\\rangle_A|0\\rangle_B \\pm |1\\rangle_A|1\\rangle_B\\right)',
          },
          {
            number: 'Eq. (2.16)',
            latex: '|\\Psi^{\\pm}\\rangle = \\frac{1}{\\sqrt{2}}\\left(|0\\rangle_A|1\\rangle_B \\pm |1\\rangle_A|0\\rangle_B\\right)',
          },
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec23-sympy',
        label: 'SymPy Bell Basis Check',
        engine: 'sympy',
        description:
          'Verify that the four Bell states form a complete orthonormal maximally entangled basis of the 4-dimensional two-qubit Hilbert space.',
        code: `from sympy import kronecker_product as kron

k00, k01, k10, k11 = kron(ket0, ket0), kron(ket0, ket1), kron(ket1, ket0), kron(ket1, ket1)

Phi_p = (k00 + k11) / sqrt(2)
Phi_m = (k00 - k11) / sqrt(2)
Psi_p = (k01 + k10) / sqrt(2)
Psi_m = (k01 - k10) / sqrt(2)

bells = [Phi_p, Phi_m, Psi_p, Psi_m]
B_mat = Matrix.hstack(*bells)

show_latex("\\\\{|\\\\Phi^+\\\\rangle, |\\\\Phi^-\\\\rangle, |\\\\Psi^+\\\\rangle, |\\\\Psi^-\\\\rangle\\\\}", B_mat)
verify("Bell states are orthonormal (B† B = I4)", simplify(B_mat.H * B_mat) == eye(4))
verify("Bell basis satisfies completeness (B B† = I4)", simplify(B_mat * B_mat.H) == eye(4))
`,
      },
    ],
  },
  {
    id: 'lec-2-4',
    numberLabel: 'Section 2.4 & 2.4.1',
    title: 'Einstein–Bohr Debates & the EPR Argument',
    sectionId: '2.4',
    sectionTitle: '2.4 Einstein-Bohr Debates',
    category: 'notes',
    pdfPageRef: 'pp. 39–43',
    equationRefs: 'Eq. (2.17)–(2.18)',
    summary:
      'EPR’s completeness and reality criteria, hidden variables and Bohm’s spin singlet, Bertlmann’s socks, locality vs. realism vs. Copenhagen, and the 6-step EPR argument.',
    problemStatement:
      'In 1935, Einstein, Podolsky, and Rosen (EPR) argued that quantum mechanics provides an incomplete description of physical reality. David Bohm reformulated their argument in 1951 using a pair of spin-1/2 particles in the singlet state.',
    lectureBlocks: [
      {
        id: 'lec24-epr-criteria',
        kind: 'callout',
        label: 'EPR Criteria (1935)',
        title: 'EPR criteria for theory',
        bullets: [
          '**Completeness:** A complete theory is one in which *“every element of the physical reality must have a counterpart in the physical theory”*.',
          '**Physical Reality:** *“If, without in any way disturbing a system, we can predict with certainty (i.e., with probability equal to unity) the value of a physical quantity, then there exists an element of physical reality corresponding to this physical quantity.”*',
        ],
      },
      {
        id: 'lec24-quantum-box',
        kind: 'postulate',
        label: 'Classical vs. Quantum State',
        title: 'Quantum theory',
        bullets: [
          '**1. Statistical predictions:** For $|\\psi\\rangle = \\cos(\\theta/2)|0\\rangle + e^{i\\phi}\\sin(\\theta/2)|1\\rangle$, $\\sigma_z$ outcomes $+1, -1$ occur with probabilities $|\\cos(\\theta/2)|^2$ and $|\\sin(\\theta/2)|^2$; individual outcomes cannot be predicted.',
          '**2. State collapse:** Measuring $\\sigma_z = +1$ collapses the state to $|0\\rangle$, erasing the prior parameters $\\theta, \\phi$. Unless already an eigenstate, post-measurement state $\\neq$ prior state.',
        ],
      },
      {
        id: 'lec24-bohm',
        kind: 'prose',
        title: 'Hidden Variables & Bohm’s Spin-Singlet Experiment',
        body: 'Just as missing mechanical details turn a deterministic coin toss into a probability distribution, hidden-variable theories (most famously de Broglie–Bohm pilot wave / Bohmian mechanics) propose underlying parameters making measurement fundamentally deterministic. In Bohm’s 1951 discrete-outcome EPR variant, a spin-0 source decays into two spin-1/2 particles flying in opposite directions in the singlet Bell state—for instance the rare decay of an $\\eta$ meson (mass $549\\text{ MeV}/c^2$) into a muon pair, or low-energy proton–proton scattering forced into spin singlet by the Pauli exclusion principle.',
        equations: [
          {
            number: 'Eq. (2.17)',
            latex: '|\\Psi^-\\rangle = \\frac{1}{\\sqrt{2}}\\left(|\\uparrow\\rangle_A|\\downarrow\\rangle_B - |\\downarrow\\rangle_A|\\uparrow\\rangle_B\\right)',
          },
          {
            number: 'Eq. (2.18)',
            latex: '\\eta \\longrightarrow \\mu^+ + \\mu^-',
          },
        ],
      },
      {
        id: 'lec24-bertlmann',
        kind: 'quote',
        body: '“Dr. Bertlmann likes to wear two socks of different colours. Which colour he will have on a given foot on a given day is quite unpredictable. But when you see that the first sock is pink (Fig. 2.1) you can already be sure that the second sock will not be pink. Observation of the first, and experience of Bertlmann, gives immediate information about the second. There is no accounting for tastes, but apart from that there is no mystery here. And is not the EPR business the same?”',
        attribution: '— John S. Bell, “Bertlmann’s socks and the nature of reality” (Fig. 2.1)',
      },
      {
        id: 'lec24-fig-2-1',
        kind: 'figure',
        label: 'Figure 2.1',
        title: 'Bertlmann’s Socks',
        imageUrl: '/assets/figures/ch2/fig-2-1-bertlmann-socks.png',
        imageAlt:
          'Cartoon of Dr. Bertlmann walking past a screen showing one pink sock while the other is guaranteed not pink',
        imageCaption:
          'Figure 2.1: Bertlmann’s socks. Fig. 1 of John Bell’s essay “Bertlmann’s socks and the nature of reality.”',
      },
      {
        id: 'lec24-epr-assumptions',
        kind: 'callout',
        label: 'Local Realism',
        title: 'EPR assumptions',
        bullets: [
          '**Locality:** An object is influenced directly only by its immediate surroundings. An event at A cannot cause a result at B faster than light can travel from A to B (no instantaneous “action at a distance”).',
          '**Realism (Counterfactual Definiteness):** Objects and their properties exist independently of measurement, allowing unmeasured results to be treated meaningfully on an equal footing with measured results.',
        ],
      },
      {
        id: 'lec24-bohr-jordan',
        kind: 'quote',
        body: '“There is no quantum world. There is only an abstract quantum mechanical description. It is wrong to think that the task of physics is to find out how Nature is. Physics concerns what we can say about Nature.” — Niels Bohr  |  “... observations not only disturb what has to be measured, they produce it... we ourselves produce the results of measurement.” — Pascual Jordan',
        attribution: 'Copenhagen Interpretation',
      },
      {
        id: 'lec24-epr-steps',
        kind: 'prose',
        title: '2.4.1 EPR Argument (6 Steps on the Singlet State)',
        bullets: [
          '**1.** Two spin-1/2 particles in distant regions A and B share the entangled singlet $|\\Psi^-\\rangle = \\frac{1}{\\sqrt{2}}(|\\uparrow\\rangle_A|\\downarrow\\rangle_B - |\\downarrow\\rangle_A|\\uparrow\\rangle_B)$.',
          '**2.** Observer A measures $S_z$ and obtains spin-up; by wavefunction collapse, the joint state becomes $|\\uparrow\\rangle_A|\\downarrow\\rangle_B$.',
          '**3.** Without disturbing particle 2 (realism), observer A predicts with certainty that particle 2 is spin-down along $z$—so $S_z^{(2)}$ is an element of physical reality.',
          '**4.** By **locality**, the measurement at A could not have created this element of reality at B; particle 2 possessed definite $S_z$ beforehand.',
          '**5.** Observer A could instead have measured $S_x$, similarly concluding that particle 2 possessed definite $S_x$ beforehand—simultaneous definite values for incompatible observables $S_z$ and $S_x$.',
          '**6.** Because quantum mechanics forbids simultaneous definite values for non-commuting observables ($[\\sigma_z, \\sigma_x] \\neq 0$), EPR concludes that quantum mechanics is incomplete.',
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec24-sympy',
        label: 'SymPy Singlet Collapse & Anti-Correlation',
        engine: 'sympy',
        description:
          'Check singlet anti-correlation in z, non-commutativity of σz and σx, and perfect projection collapse.',
        code: `from sympy import kronecker_product as kron

psi_singlet = (kron(ket0, ket1) - kron(ket1, ket0)) / sqrt(2)

# Expectation values on singlet
sz_A = kron(sz, I2)
sz_B = kron(I2, sz)
corr_zz = simplify((psi_singlet.H * (sz_A * sz_B) * psi_singlet)[0, 0])
exp_zA = simplify((psi_singlet.H * sz_A * psi_singlet)[0, 0])
exp_zB = simplify((psi_singlet.H * sz_B * psi_singlet)[0, 0])

verify("Single-qubit marginals vanish: <σz_A> = <σz_B> = 0", exp_zA == 0 and exp_zB == 0)
verify("Perfect z anti-correlation: <σz_A σz_B> = -1", corr_zz == -1)

# Incompatible observables in EPR step 5
verify("σz and σx do not commute ([σz, σx] != 0)", comm(sz, sx) != zeros(2, 2))
show_latex("[\\\\sigma_z, \\\\sigma_x]", comm(sz, sx))
`,
      },
    ],
  },
  {
    id: 'lec-2-4-2',
    numberLabel: 'Section 2.4.2–2.4.3',
    title: 'Bohr’s Response & Quantum Measurement Statistics',
    sectionId: '2.4',
    sectionTitle: '2.4 Einstein-Bohr Debates',
    category: 'notes',
    pdfPageRef: 'pp. 43–44',
    equationRefs: 'Eq. (2.19)',
    summary:
      'Bohr’s 1935 reply to EPR and the quantum mechanical calculation of ⟨Ψ⁻|σ_z^A σ_b^B|Ψ⁻⟩ = −cos θ.',
    problemStatement:
      'Five months after the EPR paper, Niels Bohr published a response in Physical Review (48, 696, 1935) with the exact same title, challenging EPR’s criterion of physical reality before we turn to the quantitative measurement statistics predicted by quantum mechanics.',
    lectureBlocks: [
      {
        id: 'lec242-bohr-reply',
        kind: 'quote',
        title: '2.4.2 Bohr’s response to EPR',
        body: '“The statement of the criterion in question is ambiguous with regard to the expression ‘without disturbing the system in any way’. Naturally, in this case no mechanical disturbance of the system under examination can take place in the crucial stage of the process of measurement. But even in this stage there arises the essential problem of an influence on the precise conditions which define the possible types of prediction which regard the subsequent behaviour of the system ... their arguments do not justify their conclusion that the quantum description turns out to be essentially incomplete ... This description can be characterized as a rational use of the possibilities of an unambiguous interpretation of the process of measurement compatible with the finite and uncontrollable interaction between the object and the instrument of measurement in the context of quantum theory.”',
        attribution: '— Niels Bohr, Phys. Rev. 48, 696 (1935)',
      },
      {
        id: 'lec243-stats',
        kind: 'prose',
        title: '2.4.3 Measurement Statistics from Quantum Mechanics',
        body: 'Suppose Alice measures along the $z$-axis while Bob measures along unit vector $\\hat{b} = (\\sin\\theta\\cos\\phi, \\sin\\theta\\sin\\phi, \\cos\\theta)^T$. Bob’s spin observable is $\\sigma_b = \\vec{\\sigma}\\cdot\\hat{b} = \\cos\\theta\\,\\sigma_z + \\sin\\theta(\\cos\\phi\\,\\sigma_x + \\sin\\phi\\,\\sigma_y)$. Setting $\\phi = 0$ without loss of generality gives $\\sigma_b = \\cos\\theta\\,\\sigma_z + \\sin\\theta\\,\\sigma_x$. Evaluating $\\langle\\Psi^-|\\sigma_z^A \\sigma_b^B|\\Psi^-\\rangle$ kills the cross terms via $\\langle\\uparrow_A|\\sigma_z^A|\\downarrow_A\\rangle = 0$ and leaves $\\frac{1}{2}(\\langle\\downarrow_B|\\sigma_b^B|\\downarrow_B\\rangle - \\langle\\uparrow_B|\\sigma_b^B|\\uparrow_B\\rangle)$.',
        equations: [
          {
            number: 'Eq. (2.19)',
            latex:
              '\\langle\\sigma_z^A\\sigma_b^B\\rangle = \\langle\\Psi^-|\\sigma_z^A\\sigma_b^B|\\Psi^-\\rangle = \\frac{1}{2}\\left(\\langle\\downarrow_B|\\sigma_b^B|\\downarrow_B\\rangle - \\langle\\uparrow_B|\\sigma_b^B|\\uparrow_B\\rangle\\right) = \\frac{1}{2}(-\\cos\\theta - \\cos\\theta) = -\\cos\\theta',
          },
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec243-sympy',
        label: 'SymPy Eq. (2.19) Verification',
        engine: 'sympy',
        description:
          'Verify ⟨Ψ⁻|σ_z^A σ_b^B|Ψ⁻⟩ = −cos(θ) for general spherical direction (θ, φ).',
        code: `from sympy import kronecker_product as kron

theta, phi = symbols('theta phi', real=True)
psi_singlet = (kron(ket0, ket1) - kron(ket1, ket0)) / sqrt(2)

sigma_b = sin(theta)*cos(phi)*sx + sin(theta)*sin(phi)*sy + cos(theta)*sz
corr_zb = simplify((psi_singlet.H * kron(sz, sigma_b) * psi_singlet)[0, 0])

show_latex("\\\\langle \\\\Psi^- | \\\\sigma_z^A \\\\sigma_b^B | \\\\Psi^- \\\\rangle", corr_zb)
verify("Eq. (2.19) holds for all theta, phi: ⟨σz_A σb_B⟩ == -cos(θ)", simplify(corr_zb + cos(theta)) == 0)
`,
      },
    ],
  },
  {
    id: 'lec-2-5',
    numberLabel: 'Section 2.5',
    title: 'Bell’s Inequality (CHSH Version)',
    sectionId: '2.5',
    sectionTitle: '2.5 Bell’s Inequality (CHSH Version)',
    category: 'notes',
    pdfPageRef: 'pp. 45–46',
    equationRefs: 'Eq. (2.21)–(2.29)',
    summary:
      'Derivation of the Clauser–Horne–Shimony–Holt (CHSH) inequality |⟨S⟩_LHV| ≤ 2 from locality and realism, contrasted with the quantum prediction ⟨S⟩_QM.',
    problemStatement:
      'In 1964 John Bell turned the philosophical Einstein–Bohr debate into an experimentally falsifiable test. In 1969, Clauser, Horne, Shimony, and Holt (CHSH) formulated the correlation inequality used in modern Bell experiments.',
    lectureBlocks: [
      {
        id: 'lec25-fig-2-2',
        kind: 'figure',
        label: 'Figure 2.2',
        title: 'Schematic Diagram of EPR Experiment',
        imageUrl: '/assets/figures/ch2/fig-2-2-epr-schematic.png',
        imageAlt:
          'EPR schematic with central entangled pair source sending spin particles to Alice SA (axes a, a prime) and Bob SB (axes b, b prime) with +1 and -1 detectors',
        imageCaption: 'Figure 2.2: Schematic diagram of EPR experiment.',
      },
      {
        id: 'lec25-setup',
        kind: 'prose',
        title: 'CHSH Experimental Setup & Binary Outcomes',
        body: 'Alice measures along either axis $a$ or $a\'$, and Bob measures along either axis $b$ or $b\'$ (Fig. 2.2), obtaining binary outcomes $a, a\', b, b\' = \\pm 1$. Assigning definite simultaneous values $\\pm 1$ to incompatible observables $\\{a, a\'\\}$ or $\\{b, b\'\\}$ explicitly assumes **realism**. Because the values are $\\pm 1$, either $a\' + a = \\pm 2$ (making $a\' - a = 0$) or $a\' + a = 0$ (making $a\' - a = \\pm 2$), so $S \\equiv ab + a\'b\' + a\'b - ab\' = \\pm 2$ for every single trial.',
        equations: [
          { number: 'Eq. (2.21)–(2.22)', latex: 'a, a\' = \\pm 1, \\qquad b, b\' = \\pm 1' },
          {
            number: 'Eq. (2.23)–(2.24)',
            latex:
              '\\text{if } a\' + a = \\pm 2 \\implies a\' - a = 0; \\qquad \\text{if } a\' + a = 0 \\implies a\' - a = \\pm 2',
          },
          {
            number: 'Eq. (2.25)',
            latex: 'S \\equiv ab + a\'b\' + a\'b - ab\' = (a\'+a)b + (a\'-a)b\' = \\pm 2',
          },
        ],
      },
      {
        id: 'lec25-expectations',
        kind: 'theorem',
        title: 'CHSH Expectation Value: Quantum vs. Local Hidden Variables',
        body: 'Averaging Eq. (2.25) gives Eq. (2.26), and inserting the singlet correlations from Example 2.2 gives the quantum prediction Eq. (2.27). Under **locality**, Alice’s and Bob’s outcomes factorize given hidden variables ($\\langle ab\\rangle = \\langle a\\rangle\\langle b\\rangle$), yielding Eq. (2.28) and the famous CHSH Bell inequality Eq. (2.29).',
        equations: [
          {
            number: 'Eq. (2.26)',
            latex: '\\langle S\\rangle = \\langle ab + a\'b\' + a\'b - ab\'\\rangle = \\langle ab\\rangle + \\langle a\'b\'\\rangle + \\langle a\'b\\rangle - \\langle ab\'\\rangle',
          },
          {
            number: 'Eq. (2.27)',
            latex: '\\langle S\\rangle_{\\mathrm{QM}} = -\\left(\\cos\\theta_{ab} + \\cos\\theta_{a\'b\'} + \\cos\\theta_{a\'b} - \\cos\\theta_{ab\'}\\right)',
          },
          {
            number: 'Eq. (2.28)',
            latex: '\\langle S\\rangle_{\\mathrm{LHV}} = \\langle a\'+a\\rangle\\langle b\\rangle + \\langle a\'-a\\rangle\\langle b\'\\rangle',
          },
          {
            number: 'Eq. (2.29)',
            latex: '-2 \\le \\langle S\\rangle_{\\mathrm{LHV}} \\le 2',
          },
        ],
      },
      {
        id: 'lec25-feynman',
        kind: 'quote',
        body: '“[EPR] argue that ‘someone else making a measurement shouldn’t be able to change the probability that I will find something.’ Our quantum mechanics says, however, that by making a measurement on photon number one, you can predict precisely what the polarization of photon number two is going to be when it is detected. This point was never accepted by Einstein, and he worried about it a great deal.”',
        attribution: '— Richard Feynman, The Feynman Lectures on Physics, Vol. III',
      },
      {
        id: 'lec25-loophole-note',
        kind: 'note',
        label: 'Locality Loophole Preview',
        body: 'To rule out a hidden light-speed signal informing Bob of Alice’s basis choice (the **locality loophole**), Alice and Bob must choose their measurement bases so late and far apart that no light-speed signal from one setting choice can reach the other detector before measurement completes.',
      },
    ],
    visualizer: {
      type: 'bell-chsh',
      bellPreset: 'singlet',
      caption:
        'Interactive CHSH explorer: adjust detector angle θ or switch between |Ψ⁻⟩, |Φ⁺⟩, and product state |↑⟩|↑⟩ to inspect violations beyond the shaded [-2, +2] local-hidden-variable band.',
    },
    steps: [],
    solvers: [
      {
        id: 'lec25-numpy',
        label: 'NumPy Exhaustive LHV & CHSH Check',
        engine: 'numpy',
        description:
          'Enumerate all 16 binary LHV assignments (a, a′, b, b′ ∈ {±1}) to confirm S ∈ {-2, +2} identically, and test probabilistic hidden-variable averages.',
        code: `import itertools

S_vals = []
for a, ap, b, bp in itertools.product([-1, 1], repeat=4):
    S = a*b + ap*bp + ap*b - a*bp
    S_vals.append(S)

unique_S = sorted(set(S_vals))
print("All possible deterministic CHSH values S:", unique_S)
verify("Every deterministic binary assignment gives S = ±2", unique_S == [-2, 2])

# Random local hidden-variable mixture over 5000 hidden configurations
rng = np.random.default_rng(42)
trials = 5000
A_lam = rng.choice([-1, 1], size=trials)
Ap_lam = rng.choice([-1, 1], size=trials)
B_lam = rng.choice([-1, 1], size=trials)
Bp_lam = rng.choice([-1, 1], size=trials)
S_lhv = np.mean(A_lam*B_lam + Ap_lam*Bp_lam + Ap_lam*B_lam - A_lam*Bp_lam)
print(f"Sample random LHV ensemble <S>_LHV = {S_lhv:.4f}")
verify("|<S>_LHV| <= 2 holds statistically", abs(S_lhv) <= 2.0)
`,
      },
    ],
  },
  {
    id: 'lec-2-6',
    numberLabel: 'Section 2.6',
    title: 'Bell’s Theorem & Its Two Conclusions',
    sectionId: '2.6',
    sectionTitle: '2.6 Bell’s Theorem',
    category: 'notes',
    pdfPageRef: 'pp. 47–48',
    equationRefs: 'Theorem Statement',
    summary:
      'Bell’s 1964 impossibility theorem: no physical theory of local hidden variables can reproduce all predictions of quantum mechanics.',
    problemStatement:
      'Bell’s theorem elevated the EPR debate from metaphysics to testable science and became foundational for both quantum foundations and quantum information science.',
    lectureBlocks: [
      {
        id: 'lec26-abstract',
        kind: 'quote',
        title: 'Abstract of J. S. Bell, Physics 1, 195–200 (1964)',
        body: '“The paradox of Einstein, Podolsky and Rosen was advanced as an argument that quantum mechanics could not be a complete theory but should be supplemented by additional variables. These additional variables were to restore to the theory causality and locality. In this note that idea will be formulated mathematically and shown to be incompatible with the statistical predictions of quantum mechanics. It is the requirement of locality, or more precisely that the result of a measurement on one system be unaffected by operations on a distant system with which it has interacted in the past, that creates the essential difficulty... Moreover, a hidden variable interpretation of elementary quantum theory has been explicitly constructed. That particular interpretation has indeed a grossly non-local structure. This is characteristic, according to the result to be proved here, of any such theory which reproduces exactly the quantum mechanical predictions.”',
        attribution: '— John S. Bell (1964)',
      },
      {
        id: 'lec26-theorem',
        kind: 'theorem',
        label: 'Fundamental Result',
        title: 'Bell’s Theorem',
        body: 'No physical theory of local hidden variables can reproduce all of the predictions of quantum mechanics.',
      },
      {
        id: 'lec26-fig-2-5',
        kind: 'figure',
        label: 'Figure 2.5',
        title: 'John Stewart Bell (1928–1990)',
        imageUrl: '/assets/figures/ch2/fig-2-5-john-bell.png',
        imageAlt:
          'Photograph of John Stewart Bell standing in front of a blackboard showing CHSH inequality and Bell test schematic',
        imageCaption: 'Figure 2.5: John Stewart Bell (1928–1990). Credit: CERN.',
      },
      {
        id: 'lec26-conclusions',
        kind: 'callout',
        title: 'Bell’s Two Alternative Conclusions (with Local Causality Note)',
        bullets: [
          '**1. Reality is irreducibly random:** There are no hidden variables that determine the results of individual measurements (abandoning counterfactual realism).',
          '**2. Reality is non-local:** The setting of one measuring device can influence the reading of another instrument, however remote (abandoning locality).',
          'In 1976 (*Epistemol. Lett.* 9, 11–24), Bell further refined the distinction between “locality” and “local causality” (commentary by Howard Wiseman, Nature 510, 467a).',
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec26-sympy',
        label: 'SymPy Tsirelson Bound Check',
        engine: 'sympy',
        description:
          'Verify the quantum CHSH operator norm (Cirel’son / Tsirelson bound 2√2) using the CHSH operator identity S_op² = 4I + [σ_a, σ_a′] ⊗ [σ_b, σ_b′].',
        code: `from sympy import kronecker_product as kron

# Optimal Tsirelson measurement operators in x-z plane:
# a = z, a' = x, b = (z+x)/sqrt(2), b' = (z-x)/sqrt(2)
A = sz
Ap = sx
B = (sz + sx) / sqrt(2)
Bp = (sz - sx) / sqrt(2)

S_op = kron(A, B) + kron(Ap, Bp) + kron(Ap, B) - kron(A, Bp)
S_sq = simplify(S_op * S_op)
show_latex("S_{\\\\mathrm{op}}^2", S_sq)

# Tsirelson identity: S_op^2 = 4 I + [A, A'] ⊗ [B, B']
comm_term = simplify(4*eye(4) + kron(comm(A, Ap), comm(B, Bp)))
verify("S_op^2 == 4I + [A,A']⊗[B,B']", S_sq == comm_term)

evals = list(S_op.eigenvals().keys())
show_latex("\\\\text{Distinct eigenvalues of } S_{\\\\mathrm{op}}", Matrix(evals))
max_eval = max(float(Abs(ev).evalf()) for ev in evals)
verify("Max eigenvalue magnitude equals Tsirelson bound 2*sqrt(2)",
       any(simplify(Abs(ev) - 2*sqrt(2)) == 0 for ev in evals) and abs(max_eval - float((2*sqrt(2)).evalf())) < 1e-12)
`,
      },
    ],
  },
  {
    id: 'lec-2-7',
    numberLabel: 'Section 2.7 & 2.8',
    title: 'Bell Tests, Experimental Loopholes & References',
    sectionId: '2.7',
    sectionTitle: '2.7 Bell Tests & References',
    category: 'notes',
    pdfPageRef: 'pp. 48–50',
    equationRefs: 'η > 2√2 − 2 ≈ 0.83',
    summary:
      'The four experimental loopholes (locality, detection efficiency, memory, superdeterminism), the 1982–2015 loophole-free Bell test timeline, and chapter references.',
    problemStatement:
      'Bell test experiments consistently confirm quantum mechanics. Experimentalists have rigorously scrutinized and closed potential loopholes that could otherwise let a local hidden-variable model mimic quantum correlations.',
    lectureBlocks: [
      {
        id: 'lec271-loopholes',
        kind: 'prose',
        title: '2.7.1 Experimental Loopholes',
        bullets: [
          '**1. Locality (communication) loophole:** Detection events A and B must be space-like separated so no light-speed hidden signal can inform one apparatus of the other’s measurement setting.',
          '**2. Detection (fair sampling) loophole:** Detector inefficiency $\\eta < 1$ could yield a biased subsample. Removing the fair-sampling assumption with a maximally entangled state and CHSH requires efficiency $\\eta > 2\\sqrt{2} - 2 \\approx 0.83$ (Garg & Mermin).',
          '**3. Memory loophole:** Hidden variables could exploit past settings and outcomes across repeated runs; resolved by choosing new random measurement settings independently in each round (Barrett et al., Phys. Rev. A 66, 042111, 2002).',
          '**4. Free will / superdeterminism / skepticism loophole:** Detector choices and particle properties could be predetermined by an event in their common causal past back to the Big Bang, denying experimentalists free choice of settings.',
        ],
      },
      {
        id: 'lec271-aspect',
        kind: 'quote',
        body: '“Upon being accused of metaphysics for his fundamental assumption that experimentalists have the liberty to freely choose their polarizer settings, Bell replied: ‘Disgrace indeed, to be caught in a metaphysical position! But it seems to me that in this matter I am just pursuing my profession of theoretical physics.’ I would like to humbly join Bell and claim that, in rejecting such an ad hoc explanation that might be invoked for any observed correlation, ‘I am just pursuing my profession of experimental physics.’”',
        attribution: '— Alain Aspect',
      },
      {
        id: 'lec272-timeline',
        kind: 'table',
        label: '2.7.2 Experimental Bell Test Timeline',
        table: {
          headers: ['Year', 'Milestone & References', 'Loopholes Status'],
          rows: [
            [
              '1982',
              'A. Aspect, J. Dalibard, G. Roger, *Phys. Rev. Lett.* 49, 1804 — Time-varying analyzers.',
              'Locality loophole closed; detection loophole open.',
            ],
            [
              '2013',
              'M. Giustina et al., *Nature* 497, 227; B. G. Christensen et al., *Phys. Rev. Lett.* 111, 130406.',
              'Fair sampling loophole closed; no space-like separation.',
            ],
            [
              '2015',
              'B. Hensen et al., *Nature* 526, 682 (1.3 km NV spins); M. Giustina et al., *Phys. Rev. Lett.* 115, 250401; L. K. Shalm et al., *Phys. Rev. Lett.* 115, 250402.',
              'Both fair sampling and locality loopholes closed simultaneously.',
            ],
          ],
        },
      },
      {
        id: 'lec28-refs',
        kind: 'references',
        label: '2.8 References',
        title: 'References & Further Reading',
        bullets: [
          '**Reference 1:** Sakurai, Chap. 3.9 *Spin Correlation Measurements and Bell’s Inequality*. (This describes Bell’s inequality not in the CHSH form.)',
          '**Reference 2:** Preskill’s Lecture Notes on *Ph219/CS219: Quantum Information and Computation*, Chap. 4 — http://theory.caltech.edu/~preskill/ph229/notes/chap4_01.pdf',
          '**Further reading 1:** Alain Aspect, *Closing the Door on Einstein’s and Bohr’s Quantum Debate* — https://physics.aps.org/articles/v8/123',
          '**Further reading 2:** Johanna L. Miller, *Three groups close the loopholes in tests of Bell’s theorem* — https://physicstoday.scitation.org/doi/10.1063/PT.3.3039',
          '**Further reading 3:** Howard Wiseman, *Bell’s theorem still reverberates* — https://www.nature.com/articles/510467a',
          '**Further reading 4:** Michael Schirber, *Nobel Prize: Quantum Entanglement Unveiled* — https://physics.aps.org/articles/v15/153',
        ],
      },
    ],
    steps: [],
    solvers: [
      {
        id: 'lec27-sympy',
        label: 'Garg–Mermin Detection Threshold',
        engine: 'sympy',
        description:
          'Verify the Garg–Mermin efficiency threshold η > 2√2 − 2 ≈ 0.8284 required to close the detection loophole for maximally entangled states.',
        code: `eta_c = 2*sqrt(2) - 2
eta_val = float(eta_c.evalf())

show_latex("\\\\eta_{\\\\mathrm{crit}} = 2\\\\sqrt{2} - 2", eta_c)
print(f"Garg-Mermin critical detection efficiency eta > {eta_val:.6f} (~0.83)")

# Verify exact algebraic identity: 2 / (sqrt(2) + 1) == 2*sqrt(2) - 2
verify("2 / (sqrt(2) + 1) == 2*sqrt(2) - 2", simplify(2 / (sqrt(2) + 1) - eta_c) == 0)
verify("Numerical threshold ≈ 0.8284", abs(eta_val - 0.8284271247) < 1e-8)
`,
      },
    ],
  },
];
