import { NotebookItem } from '../types';

export const END_OF_CHAPTER_PROBLEMS: NotebookItem[] = [
  {
    id: 'prob-1-1',
    numberLabel: 'Problem 1.1',
    title: 'Global Phase Invariance',
    sectionId: '1.7',
    sectionTitle: '1.7 Problem Set (Part I: Concepts)',
    category: 'problem',
    pdfPageRef: 'p. 30',
    equationRefs: 'Eq. (1.101)–(1.102)',
    summary: 'Show that a global phase e^(-iφ/2) does not change measurement outcomes or expectation values.',
    problemStatement:
      'Consider the two states differing by a global phase $e^{-i\\phi/2}$:\n$$|\\psi\\rangle = \\cos\\frac{\\theta}{2}|0\\rangle + e^{i\\phi}\\sin\\frac{\\theta}{2}|1\\rangle, \\qquad |\\varphi\\rangle = e^{-i\\phi/2}\\cos\\frac{\\theta}{2}|0\\rangle + e^{i\\phi/2}\\sin\\frac{\\theta}{2}|1\\rangle.$$\nShow that a global phase factor does not change measurement outcomes and measurement statistics by considering a general observable $\\hat{A}$ with eigenvectors $|a_i\\rangle = \\alpha_i|0\\rangle + \\beta_i|1\\rangle$.',
    steps: [
      {
        id: 'p11-s1',
        title: 'Express |φ⟩ in Terms of |ψ⟩',
        explanation:
          'Factor out the common phase $e^{-i\\phi/2}$ from $|\\varphi\\rangle$:',
        equationLatex:
          '|\\varphi\\rangle = e^{-i\\phi/2}\\left(\\cos\\frac{\\theta}{2}|0\\rangle + e^{i\\phi}\\sin\\frac{\\theta}{2}|1\\rangle\\right) = e^{-i\\phi/2}|\\psi\\rangle',
      },
      {
        id: 'p11-s2',
        title: 'Compare Outcome Probabilities |⟨a_i|φ⟩|² and |⟨a_i|ψ⟩|²',
        explanation:
          'For any eigenstate $|a_i\\rangle$ of observable $\\hat{A} = \\sum_i a_i |a_i\\rangle\\langle a_i|$, the probability of measuring outcome $a_i$ is:',
        equationLatex:
          'p_i^{(\\varphi)} = |\\langle a_i|\\varphi\\rangle|^2 = |e^{-i\\phi/2}\\langle a_i|\\psi\\rangle|^2 = |e^{-i\\phi/2}|^2 |\\langle a_i|\\psi\\rangle|^2 = |\\langle a_i|\\psi\\rangle|^2 = p_i^{(\\psi)}',
      },
      {
        id: 'p11-s3',
        title: 'Compare Expectation Value ⟨A⟩ and Variance ⟨ΔA²⟩',
        explanation:
          'Because every outcome probability $p_i$ is identical, all statistical moments $\\langle \\hat{A}^n \\rangle = \\sum_i a_i^n p_i$ and the variance $\\langle\\Delta\\hat{A}^2\\rangle$ are unchanged.',
        equationLatex:
          '\\langle\\varphi|\\hat{A}|\\varphi\\rangle = (e^{i\\phi/2}\\langle\\psi|)\\hat{A}(e^{-i\\phi/2}|\\psi\\rangle) = \\langle\\psi|\\hat{A}|\\psi\\rangle',
      },
    ],
    solvers: [
      {
        id: 'p11-sympy',
        label: 'SymPy Symbolic Proof',
        engine: 'sympy',
        description: 'Verify identical probabilities p_i and expectation value <A> for an arbitrary Hermitian observable A.',
        code: `theta, phi = symbols('theta phi', real=True)
psi = cos(theta/2)*ket0 + exp(I*phi)*sin(theta/2)*ket1
varphi = exp(-I*phi/2)*cos(theta/2)*ket0 + exp(I*phi/2)*sin(theta/2)*ket1

verify("|φ> == exp(-iφ/2)|ψ>", simplify(varphi - exp(-I*phi/2)*psi) == zeros(2, 1))

# General eigenvector |a_i> = alpha |0> + beta |1>
ar, ai, br, bi = symbols('alpha_r alpha_i beta_r beta_i', real=True)
alpha, beta = ar + I*ai, br + I*bi
a_ket = alpha*ket0 + beta*ket1

p_psi = trigsimp(Abs((dag(a_ket) * psi)[0, 0])**2)
p_varphi = trigsimp(Abs((dag(a_ket) * varphi)[0, 0])**2)

verify("Outcome probability |<a_i|φ>|^2 == |<a_i|ψ>|^2", trigsimp(p_psi - p_varphi) == 0)

# General Hermitian observable A
A00, A11, Ax, Ay = symbols('A00 A11 A_x A_y', real=True)
A = Matrix([[A00, Ax - I*Ay], [Ax + I*Ay, A11]])
exp_psi = trigsimp((dag(psi) * A * psi)[0, 0])
exp_varphi = trigsimp((dag(varphi) * A * varphi)[0, 0])

show_latex("\\\\langle \\\\psi | \\\\hat{A} | \\\\psi \\\\rangle", exp_psi)
verify("Expectation value <φ|A|φ> == <ψ|A|ψ>", trigsimp(exp_psi - exp_varphi) == 0)
`,
      },
    ],
  },
  {
    id: 'prob-1-2',
    numberLabel: 'Problem 1.2',
    title: '“Illegal” Non-Hermitian Hamiltonian',
    sectionId: '1.7',
    sectionTitle: '1.7 Problem Set (Part I: Concepts)',
    category: 'problem',
    pdfPageRef: 'p. 30',
    equationRefs: 'Eq. (1.103)',
    summary: 'Show why a non-Hermitian Hamiltonian H = H₁₂|1⟩⟨2| violates unitarity and probability conservation.',
    problemStatement:
      'Suppose a Hamiltonian was mistakenly written as $$H = H_{11}|1\\rangle\\langle 1| + H_{22}|2\\rangle\\langle 2| + H_{12}|1\\rangle\\langle 2|.$$ What principle is now violated? Illustrate your point by explicitly attempting to solve the most general time-dependent problem using an “illegal” Hamiltonian of this kind (assuming $H_{11} = H_{22} = 0$).',
    steps: [
      {
        id: 'p12-s1',
        title: 'Identify Violated Principle: Hermiticity (and Unitarity)',
        explanation:
          'Because the conjugate term $H_{12}^*|2\\rangle\\langle 1|$ is missing, $H^\\dagger = H_{12}^*|2\\rangle\\langle 1| \\ne H$ (for $H_{12}\\ne 0$). Non-Hermitian Hamiltonians fail to generate unitary evolution ($U^\\dagger U \\ne \\mathbb{I}$), violating **probability conservation**.',
        equationLatex: 'H = \\begin{pmatrix} 0 & H_{12} \\\\ 0 & 0 \\end{pmatrix} \\ne H^\\dagger = \\begin{pmatrix} 0 & 0 \\\\ H_{12}^* & 0 \\end{pmatrix}',
      },
      {
        id: 'p12-s2',
        title: 'Solve the Schrödinger Equation Explicitly',
        explanation:
          'Write $|\\psi(t)\\rangle = c_1(t)|1\\rangle + c_2(t)|2\\rangle$ with $|c_1(0)|^2 + |c_2(0)|^2 = 1$. Then $i\\hbar\\dot{c}_1 = H_{12}c_2$ and $i\\hbar\\dot{c}_2 = 0$.',
        equationLatex:
          'c_2(t) = c_2(0), \\qquad c_1(t) = c_1(0) - \\frac{i H_{12} t}{\\hbar} c_2(0)',
      },
      {
        id: 'p12-s3',
        title: 'Evaluate Total Norm ||ψ(t)||²',
        explanation:
          'Alternatively $H^2 = 0$, so $U(t) = \\exp(-iHt/\\hbar) = \\mathbb{I} - \\frac{iH t}{\\hbar}$. Total probability grows unboundedly as $t^2$ whenever $c_2(0)\\ne 0$!',
        equationLatex:
          '\\langle\\psi(t)|\\psi(t)\\rangle = \\left|c_1(0) - \\frac{i H_{12} t}{\\hbar}c_2(0)\\right|^2 + |c_2(0)|^2 \\xrightarrow{t\\to\\infty} \\infty \\neq 1',
      },
    ],
    solvers: [
      {
        id: 'p12-sympy',
        label: 'SymPy & NumPy Norm Breakdown',
        engine: 'hybrid',
        description: 'Compute U(t) = exp(-iHt/ħ) symbolically and plot the diverging total norm ||ψ(t)||².',
        code: `t, hbar_s, h12 = symbols('t hbar H_12', real=True, positive=True)
H = Matrix([[0, h12], [0, 0]])
U = simplify(exp(-I * H * t / hbar_s))

show_latex("H", H)
show_latex("U(t) = \\\\exp(-iHt/\\\\hbar)", U)
show_latex("U^\\\\dagger(t) U(t)", simplify(dag(U) * U))

verify("H is NOT Hermitian", H != dag(H))
verify("U(t) is NOT unitary (U† U != I)", simplify(dag(U) * U - I2) != zeros(2, 2))

# Start in |2> = [0, 1]^T so c2(0) = 1
psi0 = ket1
psi_t = U * psi0
norm_sq = simplify((dag(psi_t) * psi_t)[0, 0])
show_latex("\\\\langle \\\\psi(t) | \\\\psi(t) \\\\rangle", norm_sq)
verify("Norm squared = 1 + (H12*t/hbar)^2 != 1", simplify(norm_sq - (1 + (h12*t/hbar_s)**2)) == 0)

# Plot norm breakdown numerically (H12 / hbar = 1.0)
ts = np.linspace(0, 3.0, 61)
norms = 1.0 + ts**2
emit_plot("Total Probability Violation for Non-Hermitian H", "Time t (ħ / H₁₂)", "⟨ψ(t)|ψ(t)⟩", [
    {"name": "Illegal H: ||ψ(t)||² = 1 + t²", "x": ts, "y": norms, "style": "solid", "color": "#dc2626"},
    {"name": "Conserved Probability (= 1)", "x": ts, "y": np.ones_like(ts), "style": "dashed", "color": "#059669"},
])
`,
      },
    ],
  },
  {
    id: 'prob-1-3',
    numberLabel: 'Problem 1.3',
    title: 'Hadamard Gate & Bloch Rotation Axis',
    sectionId: '1.7',
    sectionTitle: '1.7 Problem Set (Part I: Concepts)',
    category: 'problem',
    pdfPageRef: 'p. 30',
    equationRefs: 'Part I, Prob. 1.3',
    summary: 'Compute the action of U_H = (σ_x + σ_z)/√2 on |0⟩, |1⟩, |+⟩, |−⟩ and deduce its Bloch sphere rotation axis.',
    problemStatement:
      'The Hadamard gate is a single-qubit quantum operation governed by the unitary $$U_{\\text{Hadamard}} = \\frac{1}{\\sqrt{2}}(\\sigma_x + \\sigma_z).$$ What is the action of the Hadamard gate on each of $|0\\rangle, |1\\rangle, |+\\rangle, |-\\rangle$? Deduce its rotation axis on the Bloch sphere.',
    visualizer: {
      type: 'bloch-sphere',
      initialTheta: 0,
      initialPhi: 0,
      hamiltonianPreset: 'hadamard',
      caption: 'Visualize the Hadamard rotation axis n̂ = (1, 0, 1)/√2 (45° between x and z axes) mapping |0⟩ ↔ |+⟩.',
    },
    steps: [
      {
        id: 'p13-s1',
        title: 'Write Matrix Form & Apply to Basis States',
        explanation:
          'In matrix form, $U_H = \\frac{1}{\\sqrt{2}}\\begin{pmatrix}1 & 1 \\\\ 1 & -1\\end{pmatrix}$. Acting on computational and Hadamard basis states:',
        equationLatex:
          'U_H|0\\rangle = |+\\rangle, \\quad U_H|1\\rangle = |-\\rangle, \\quad U_H|+\\rangle = |0\\rangle, \\quad U_H|-\\rangle = |1\\rangle',
      },
      {
        id: 'p13-s2',
        title: 'Deduce Rotation Axis & Angle Using Eq. (1.70)',
        explanation:
          'Recall $R_{\\hat{n}}(\\alpha) = e^{-i(\\alpha/2)\\vec{\\sigma}\\cdot\\hat{n}} = \\cos(\\frac{\\alpha}{2})\\mathbb{I} - i\\sin(\\frac{\\alpha}{2})\\vec{\\sigma}\\cdot\\hat{n}$. Setting $\\alpha = \\pi$ and $\\hat{n} = \\frac{1}{\\sqrt{2}}(\\hat{x} + \\hat{z})$ gives $R_{\\hat{n}}(\\pi) = -i U_H$.',
        equationLatex:
          '\\text{Rotation by } \\alpha = \\pi \\text{ about } \\hat{n} = \\frac{1}{\\sqrt{2}}(\\hat{x} + \\hat{z}) \\; (\\theta = \\pi/4, \\phi = 0)',
      },
    ],
    solvers: [
      {
        id: 'p13-sympy',
        label: 'SymPy Verification',
        engine: 'sympy',
        description: 'Verify all four state mappings and check equivalence with exp(-i π/2 (σ·n̂)) up to global phase -i.',
        code: `UH = (sx + sz) / sqrt(2)
show_latex("U_{\\\\text{Hadamard}}", UH)

verify("UH is unitary", simplify(dag(UH)*UH - I2) == zeros(2, 2))
verify("UH |0> == |+>", simplify(UH*ket0 - ket_plus) == zeros(2, 1))
verify("UH |1> == |->", simplify(UH*ket1 - ket_minus) == zeros(2, 1))
verify("UH |+> == |0>", simplify(UH*ket_plus - ket0) == zeros(2, 1))
verify("UH |-> == |1>", simplify(UH*ket_minus - ket1) == zeros(2, 1))

# Compare with rotation by pi around n_hat = (1/sqrt(2), 0, 1/sqrt(2))
sigma_dot_n = (sx + sz) / sqrt(2)
R_pi = simplify(exp(-I * (pi/2) * sigma_dot_n))
show_latex("R_{\\\\hat{n}}(\\\\pi) = \\\\exp(-i\\\\frac{\\\\pi}{2}\\\\vec{\\\\sigma}\\\\cdot\\\\hat{n})", R_pi)
verify("R_n(π) == -i * U_H (identical up to global phase)", simplify(R_pi - (-I)*UH) == zeros(2, 2))
`,
      },
    ],
  },
  {
    id: 'prob-1-4',
    numberLabel: 'Problem 1.4',
    title: 'CNOT Gate in Dirac & Matrix Notation',
    sectionId: '1.7',
    sectionTitle: '1.7 Problem Set (Part I: Concepts)',
    category: 'problem',
    pdfPageRef: 'p. 30',
    equationRefs: 'Part I, Prob. 1.4',
    summary: 'Construct the 2-qubit CNOT unitary operator in Dirac notation and 4×4 matrix form from its truth table.',
    problemStatement:
      'The control-NOT (CNOT) gate is a quantum operation on two qubits where target qubit (B) is flipped if control qubit (A) is $|1\\rangle$, and left unchanged if (A) is $|0\\rangle$. Write the corresponding unitary operation in (i) Dirac notation, and (ii) matrix form.',
    steps: [
      {
        id: 'p14-s1',
        title: 'Part (i): Construct Dirac Outer-Product Form',
        explanation:
          'Map each basis state $|A B\\rangle \\to |A, A\\oplus B\\rangle$: $|00\\rangle\\mapsto|00\\rangle$, $|01\\rangle\\mapsto|01\\rangle$, $|10\\rangle\\mapsto|11\\rangle$, $|11\\rangle\\mapsto|10\\rangle$.',
        equationLatex:
          '\\text{CNOT} = |00\\rangle\\langle 00| + |01\\rangle\\langle 01| + |11\\rangle\\langle 10| + |10\\rangle\\langle 11| = |0\\rangle\\langle 0|\\otimes \\mathbb{I} + |1\\rangle\\langle 1|\\otimes \\sigma_x',
      },
      {
        id: 'p14-s2',
        title: 'Part (ii): 4×4 Matrix in Computational Basis {|00⟩, |01⟩, |10⟩, |11⟩}',
        explanation:
          'Using Kronecker products with $|0\\rangle\\langle 0| = \\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}$ and $|1\\rangle\\langle 1| = \\begin{pmatrix}0&0\\\\0&1\\end{pmatrix}$:',
        equationLatex:
          'U_{\\text{CNOT}} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
      },
    ],
    solvers: [
      {
        id: 'p14-sympy',
        label: 'SymPy Tensor Product & Truth Table',
        engine: 'sympy',
        description: 'Build CNOT via Kronecker products and verify all 4 truth table rows + entanglement creation.',
        code: `from sympy.physics.quantum import TensorProduct

P0 = ket0 * bra0
P1 = ket1 * bra1
CNOT = TensorProduct(P0, I2) + TensorProduct(P1, sx)

show_latex("U_{\\\\text{CNOT}}", CNOT)

# Computational basis states |00>, |01>, |10>, |11>
b00 = TensorProduct(ket0, ket0)
b01 = TensorProduct(ket0, ket1)
b10 = TensorProduct(ket1, ket0)
b11 = TensorProduct(ket1, ket1)

verify("CNOT |00> == |00>", CNOT * b00 == b00)
verify("CNOT |01> == |01>", CNOT * b01 == b01)
verify("CNOT |10> == |11>", CNOT * b10 == b11)
verify("CNOT |11> == |10>", CNOT * b11 == b10)
verify("CNOT is unitary & Hermitian (CNOT^2 = I)", CNOT * CNOT == eye(4))

# Bonus: Verify Bell state creation CNOT (|+> ⊗ |0>) = (|00> + |11>)/sqrt(2)
bell = simplify(CNOT * TensorProduct(ket_plus, ket0))
show_latex("\\\\text{CNOT}(|+\\\\rangle\\\\otimes|0\\\\rangle)", bell)
verify("Creates maximally entangled Bell state", simplify(bell - (b00 + b11)/sqrt(2)) == zeros(4, 1))
`,
      },
    ],
  },
  {
    id: 'prob-1-5',
    numberLabel: 'Problem 1.5',
    title: 'Bloch Vectors for Five Qubit States',
    sectionId: '1.7',
    sectionTitle: '1.7 Problem Set (Part II: Bloch Sphere)',
    category: 'problem',
    pdfPageRef: 'p. 30',
    equationRefs: 'Eq. (1.65)',
    summary: 'Locate the Bloch vector r = (⟨σ_x⟩, ⟨σ_y⟩, ⟨σ_z⟩) on the Bloch sphere for five given states.',
    problemStatement:
      'Where would the Bloch vector be pointing to on the Bloch sphere for each of the following states?\n(i) $|\\psi\\rangle = |1\\rangle$\n(ii) $|\\psi\\rangle = (|0\\rangle + i|1\\rangle)/\\sqrt{2}$\n(iii) $|\\psi\\rangle = (|1\\rangle - |0\\rangle)/\\sqrt{2}$\n(iv) $|\\psi\\rangle = (|0\\rangle + |1\\rangle)/\\sqrt{2}$\n(v) $|\\psi\\rangle = i\\cos(\\pi/8)|0\\rangle - \\sin(\\pi/8)|1\\rangle$',
    visualizer: {
      type: 'bloch-sphere',
      initialTheta: Math.PI / 4,
      initialPhi: Math.PI / 2,
      hamiltonianPreset: 'static-bloch',
      caption: 'Adjust θ and φ (e.g. θ=π/4, φ=π/2 for state (v)) to inspect the exact Bloch vector orientation.',
    },
    steps: [
      {
        id: 'p15-s1',
        title: 'States (i)–(iv): Cardinal Axes on the Bloch Sphere',
        explanation:
          'Comparing with $\\cos(\\theta/2)|0\\rangle + e^{i\\phi}\\sin(\\theta/2)|1\\rangle$ (after factoring any global phase):',
        equationLatex:
          '\\text{(i) } (0,0,-1)\\; (-\\hat{z}), \\quad \\text{(ii) } (0,1,0)\\; (+\\hat{y}), \\quad \\text{(iii) } (-1,0,0)\\; (-\\hat{x}), \\quad \\text{(iv) } (1,0,0)\\; (+\\hat{x})',
      },
      {
        id: 'p15-s2',
        title: 'State (v): Factor Global Phase i Carefully!',
        explanation:
          'Factor out $i$: $|\\psi\\rangle = i\\big(\\cos(\\pi/8)|0\\rangle + i\\sin(\\pi/8)|1\\rangle\\big) = i\\big(\\cos(\\pi/8)|0\\rangle + e^{i\\pi/2}\\sin(\\pi/8)|1\\rangle\\big)$. Thus $\\theta = \\pi/4$ and $\\phi = +\\pi/2$!',
        equationLatex:
          '\\vec{r} = \\left(0,\\; \\sin\\frac{\\pi}{4},\\; \\cos\\frac{\\pi}{4}\\right) = \\left(0,\\; \\frac{1}{\\sqrt{2}},\\; \\frac{1}{\\sqrt{2}}\\right) \\; \\text{(in } +y\\text{–}+z \\text{ quadrant at } 45^\\circ\\text{)}',
      },
    ],
    solvers: [
      {
        id: 'p15-sympy',
        label: 'SymPy Exact Bloch Vectors',
        engine: 'sympy',
        description: 'Compute (<σ_x>, <σ_y>, <σ_z>) for all five states directly from ⟨ψ|σ_i|ψ⟩.',
        code: `states = [
    ("(i) |1>", ket1),
    ("(ii) (|0> + i|1>)/sqrt(2)", (ket0 + I*ket1)/sqrt(2)),
    ("(iii) (|1> - |0>)/sqrt(2)", (ket1 - ket0)/sqrt(2)),
    ("(iv) (|0> + |1>)/sqrt(2)", (ket0 + ket1)/sqrt(2)),
    ("(v) i cos(pi/8)|0> - sin(pi/8)|1>", I*cos(pi/8)*ket0 - sin(pi/8)*ket1),
]

expected = [
    [0, 0, -1],
    [0, 1, 0],
    [-1, 0, 0],
    [1, 0, 0],
    [0, 1/sqrt(2), 1/sqrt(2)],
]

for idx, ((name, st), exp_r) in enumerate(zip(states, expected), 1):
    r = [trigsimp((dag(st) * s * st)[0, 0]) for s in (sx, sy, sz)]
    print(f"{name:35s} -> r = {r}")
    show_latex(f"\\\\vec{{r}}_{{({idx})}}", Matrix(r).T)
    verify(f"{name} matches expected Bloch vector", all(simplify(a - b) == 0 for a, b in zip(r, exp_r)))
`,
      },
    ],
  },
  {
    id: 'prob-1-6',
    numberLabel: 'Problem 1.6',
    title: 'Bloch Sphere Expectation Values',
    sectionId: '1.7',
    sectionTitle: '1.7 Problem Set (Part II: Bloch Sphere)',
    category: 'problem',
    pdfPageRef: 'p. 31',
    equationRefs: 'Eq. (1.65)',
    summary: 'Verify ⟨σ_x⟩ = sinθ cosφ, ⟨σ_y⟩ = sinθ sinφ, ⟨σ_z⟩ = cosθ for a general pure qubit state.',
    problemStatement:
      'Verify that a pure state $|\\psi\\rangle = \\cos(\\theta/2)|0\\rangle + e^{i\\phi}\\sin(\\theta/2)|1\\rangle$ corresponds to a unit vector on the Bloch sphere by calculating $\\langle\\sigma_x\\rangle$, $\\langle\\sigma_y\\rangle$, and $\\langle\\sigma_z\\rangle$.',
    steps: [
      {
        id: 'p16-s1',
        title: 'Compute ⟨σ_x⟩ and ⟨σ_y⟩ Using Double-Angle Identities',
        explanation:
          'Substitute $|\\psi\\rangle$ into $\\langle\\psi|\\sigma_i|\\psi\\rangle$ and apply $2\\sin(\\theta/2)\\cos(\\theta/2) = \\sin\\theta$.',
        equationLatex:
          '\\langle\\sigma_x\\rangle = \\cos\\frac{\\theta}{2}\\sin\\frac{\\theta}{2}(e^{i\\phi} + e^{-i\\phi}) = \\sin\\theta\\cos\\phi, \\qquad \\langle\\sigma_y\\rangle = -i\\cos\\frac{\\theta}{2}\\sin\\frac{\\theta}{2}(e^{i\\phi} - e^{-i\\phi}) = \\sin\\theta\\sin\\phi',
      },
      {
        id: 'p16-s2',
        title: 'Compute ⟨σ_z⟩ and Check Unit Radius',
        explanation:
          'Using $\\cos^2(\\theta/2) - \\sin^2(\\theta/2) = \\cos\\theta$, the Bloch vector has norm $\\langle\\sigma_x\\rangle^2 + \\langle\\sigma_y\\rangle^2 + \\langle\\sigma_z\\rangle^2 = 1$.',
        equationLatex: '\\langle\\sigma_z\\rangle = \\cos^2\\frac{\\theta}{2} - \\sin^2\\frac{\\theta}{2} = \\cos\\theta',
      },
    ],
    solvers: [
      {
        id: 'p16-sympy',
        label: 'SymPy Symbolic',
        engine: 'sympy',
        description: 'Symbolically evaluate ⟨ψ|σ_i|ψ⟩ and confirm unit radius.',
        code: `theta, phi = symbols('theta phi', real=True)
psi = cos(theta/2)*ket0 + exp(I*phi)*sin(theta/2)*ket1

ex = trigsimp((dag(psi) * sx * psi)[0, 0])
ey = trigsimp((dag(psi) * sy * psi)[0, 0])
ez = trigsimp((dag(psi) * sz * psi)[0, 0])

show_latex("\\\\langle \\\\sigma_x \\\\rangle", ex)
show_latex("\\\\langle \\\\sigma_y \\\\rangle", ey)
show_latex("\\\\langle \\\\sigma_z \\\\rangle", ez)

verify("<σ_x> == sin(θ)cos(φ)", trigsimp(ex - sin(theta)*cos(phi)) == 0)
verify("<σ_y> == sin(θ)sin(φ)", trigsimp(ey - sin(theta)*sin(phi)) == 0)
verify("<σ_z> == cos(θ)", trigsimp(ez - cos(theta)) == 0)
verify("Bloch radius ||r||^2 == 1", trigsimp(ex**2 + ey**2 + ez**2) == 1)
`,
      },
    ],
  },
  {
    id: 'prob-1-7',
    numberLabel: 'Problem 1.7',
    title: 'NMR Spin Precession — Schrödinger Picture',
    sectionId: '1.7',
    sectionTitle: '1.7 Problem Set (Part III: Time Evolution)',
    category: 'problem',
    pdfPageRef: 'p. 31',
    equationRefs: 'Part III, Prob. 1.7',
    summary: 'Compute |ψ(t)⟩ and survival probability P(t) for a spin-1/2 in a z-magnetic field H = -γBS_z.',
    problemStatement:
      'A spin-1/2 particle in a magnetic field along $z$ has Hamiltonian $H = -\\gamma B S_z = -\\frac{\\hbar\\omega_0}{2}\\sigma_z$ (where $\\omega_0 = \\gamma B$). Starting in $|\\psi(0)\\rangle = \\cos(\\theta/2)|0\\rangle + \\sin(\\theta/2)e^{i\\phi}|1\\rangle$, find in the Schrödinger picture:\n(i) the state $|\\psi(t)\\rangle$, and\n(ii) the probability $P(t) = |\\langle\\psi(0)|\\psi(t)\\rangle|^2$ of finding the initial state for $\\theta = 0, \\pi/4, \\pi/2$.',
    visualizer: {
      type: 'bloch-sphere',
      initialTheta: Math.PI / 4,
      initialPhi: 0,
      hamiltonianPreset: 'nmr',
      caption: 'Larmor precession around the z-axis under H = -γBS_z for θ = 0, π/4, or π/2.',
    },
    steps: [
      {
        id: 'p17-s1',
        title: 'Part (i): Apply U(t) = exp(-iHt/ħ) = exp(i(ω₀t/2)σ_z)',
        explanation:
          'Since $|0\\rangle, |1\\rangle$ are eigenstates of $\\sigma_z$ with eigenvalues $\\pm 1$:',
        equationLatex:
          '|\\psi(t)\\rangle = e^{i\\omega_0 t/2}\\cos\\frac{\\theta}{2}|0\\rangle + e^{i(\\phi - \\omega_0 t/2)}\\sin\\frac{\\theta}{2}|1\\rangle',
      },
      {
        id: 'p17-s2',
        title: 'Part (ii): Survival Probability P(t) = |⟨ψ(0)|ψ(t)⟩|²',
        explanation:
          'Compute $\\langle\\psi(0)|\\psi(t)\\rangle = \\cos^2(\\theta/2)e^{i\\omega_0 t/2} + \\sin^2(\\theta/2)e^{-i\\omega_0 t/2} = \\cos(\\omega_0 t/2) + i\\cos\\theta\\sin(\\omega_0 t/2)$.',
        equationLatex:
          'P(t) = \\cos^2\\frac{\\omega_0 t}{2} + \\cos^2\\theta\\sin^2\\frac{\\omega_0 t}{2} = 1 - \\sin^2\\theta\\sin^2\\frac{\\omega_0 t}{2}',
      },
      {
        id: 'p17-s3',
        title: 'Evaluate for θ = 0, π/4, π/2',
        explanation:
          'At $\\theta=0$ (eigenstate $|0\\rangle$), $P(t)=1$. At $\\theta=\\pi/4$, $P(t)=1 - \\frac{1}{2}\\sin^2(\\omega_0 t/2)$. At $\\theta=\\pi/2$ (equator), $P(t)=\\cos^2(\\omega_0 t/2)$.',
        equationLatex:
          'P_{\\theta=0}(t)=1, \\quad P_{\\theta=\\pi/4}(t)=\\frac{3+\\cos(\\omega_0 t)}{4}, \\quad P_{\\theta=\\pi/2}(t)=\\cos^2\\left(\\frac{\\omega_0 t}{2}\\right)',
      },
    ],
    solvers: [
      {
        id: 'p17-sympy',
        label: 'SymPy + Survival Plot',
        engine: 'hybrid',
        description: 'Derive |ψ(t)⟩ and P(t) symbolically and plot P(t) for θ = 0, π/4, π/2.',
        code: `t, w0, theta, phi = symbols('t omega_0 theta phi', real=True)
H_over_hbar = -(w0 / 2) * sz
U = simplify(exp(-I * H_over_hbar * t))
psi0 = cos(theta/2)*ket0 + exp(I*phi)*sin(theta/2)*ket1
psi_t = simplify(U * psi0)

show_latex("|\\\\psi(t)\\\\rangle", psi_t)

overlap = (dag(psi0) * psi_t)[0, 0]
P_t = trigsimp(Abs(overlap)**2)
show_latex("P(t) = |\\\\langle\\\\psi(0)|\\\\psi(t)\\\\rangle|^2", P_t)

verify("P(t) == 1 - sin²(θ) sin²(ω₀t/2)", trigsimp(P_t - (1 - sin(theta)**2 * sin(w0*t/2)**2)) == 0)
verify("θ=0 gives P(t) = 1", trigsimp(P_t.subs(theta, 0)) == 1)
verify("θ=π/4 gives (3 + cos(ω₀t))/4", trigsimp(P_t.subs(theta, pi/4) - (3 + cos(w0*t))/4) == 0)
verify("θ=π/2 gives cos²(ω₀t/2)", trigsimp(P_t.subs(theta, pi/2) - cos(w0*t/2)**2) == 0)

# Plot survival probability over two Larmor periods (ω₀ = 1)
ts = np.linspace(0, 4*np.pi, 160)
emit_plot("NMR Survival Probability P(t) = |⟨ψ(0)|ψ(t)⟩|²", "ω₀ t (rad)", "Probability P(t)", [
    {"name": "θ = 0 (stationary)", "x": ts, "y": np.ones_like(ts), "style": "dashed", "color": "#64748b"},
    {"name": "θ = π/4", "x": ts, "y": 1 - 0.5*np.sin(ts/2)**2, "style": "solid", "color": "#2563eb"},
    {"name": "θ = π/2 (equator)", "x": ts, "y": np.cos(ts/2)**2, "style": "solid", "color": "#059669"},
])
`,
      },
    ],
  },
  {
    id: 'prob-1-8',
    numberLabel: 'Problem 1.8',
    title: 'NMR Spin Precession — Heisenberg Picture',
    sectionId: '1.7',
    sectionTitle: '1.7 Problem Set (Part III: Time Evolution)',
    category: 'problem',
    pdfPageRef: 'p. 31',
    equationRefs: 'Eq. (1.77), Prob. 1.8',
    summary: 'Solve the Heisenberg equations of motion for S_x(t), S_y(t), S_z(t) under H = -γBS_z.',
    problemStatement:
      'Using the same Hamiltonian $H = -\\gamma B S_z = -\\omega_0 S_z$ and initial state as Problem 1.7, write the Heisenberg equations of motion for $S_x(t), S_y(t), S_z(t)$ and solve them as functions of time.',
    steps: [
      {
        id: 'p18-s1',
        title: 'Write Heisenberg Equations of Motion',
        explanation:
          'Using $\\frac{dS_i^H}{dt} = -\\frac{i}{\\hbar}[S_i^H, H] = \\frac{i\\omega_0}{\\hbar}[S_i^H, S_z]$ and $[S_i, S_j] = i\\hbar\\epsilon_{ijk}S_k$:',
        equationLatex:
          '\\frac{dS_x}{dt} = +\\omega_0 S_y(t), \\qquad \\frac{dS_y}{dt} = -\\omega_0 S_x(t), \\qquad \\frac{dS_z}{dt} = 0',
      },
      {
        id: 'p18-s2',
        title: 'Decouple and Integrate',
        explanation:
          'Differentiating once more gives $\\ddot{S}_x + \\omega_0^2 S_x = 0$, yielding clockwise precession in the $x$–$y$ plane (matching Problem 1.7!).',
        equationLatex:
          'S_x(t) = S_x(0)\\cos(\\omega_0 t) + S_y(0)\\sin(\\omega_0 t), \\quad S_y(t) = S_y(0)\\cos(\\omega_0 t) - S_x(0)\\sin(\\omega_0 t), \\quad S_z(t) = S_z(0)',
      },
    ],
    solvers: [
      {
        id: 'p18-sympy',
        label: 'SymPy Heisenberg vs Schrödinger',
        engine: 'sympy',
        description: 'Solve coupled Heisenberg ODEs and verify ⟨S_i(t)⟩ equals Problem 1.7 expectation values.',
        code: `t, w0, theta, phi = symbols('t omega_0 theta phi', real=True)
H_over_hbar = -(w0 / 2) * sz
U = exp(-I * H_over_hbar * t)

# Direct operator evolution U† σ_i U (with S_i = (hbar/2) σ_i)
sx_t = trigsimp(dag(U) * sx * U)
sy_t = trigsimp(dag(U) * sy * U)
sz_t = trigsimp(dag(U) * sz * U)

show_latex("\\\\sigma_x^H(t)", sx_t)
show_latex("\\\\sigma_y^H(t)", sy_t)

verify("σ_x(t) == cos(ω₀t)σ_x + sin(ω₀t)σ_y", trigsimp(sx_t - (cos(w0*t)*sx + sin(w0*t)*sy)) == zeros(2, 2))
verify("σ_y(t) == cos(ω₀t)σ_y - sin(ω₀t)σ_x", trigsimp(sy_t - (cos(w0*t)*sy - sin(w0*t)*sx)) == zeros(2, 2))
verify("σ_z(t) == σ_z(0) (conserved)", trigsimp(sz_t - sz) == zeros(2, 2))

# Check expectation values on initial state |ψ(0)>
psi0 = cos(theta/2)*ket0 + exp(I*phi)*sin(theta/2)*ket1
exp_sx = trigsimp((dag(psi0) * sx_t * psi0)[0, 0])
exp_sy = trigsimp((dag(psi0) * sy_t * psi0)[0, 0])
show_latex("\\\\langle \\\\sigma_x(t) \\\\rangle", exp_sx)
verify("<σ_x(t)> == sin(θ)cos(φ - ω₀t)", trigsimp(exp_sx - sin(theta)*cos(phi - w0*t)) == 0)
verify("<σ_y(t)> == sin(θ)sin(φ - ω₀t)", trigsimp(exp_sy - sin(theta)*sin(phi - w0*t)) == 0)
`,
      },
    ],
  },
  {
    id: 'prob-1-9',
    numberLabel: 'Problem 1.9',
    title: 'Rabi Oscillation in a Double Quantum Dot',
    sectionId: '1.7',
    sectionTitle: '1.7 Problem Set (Part III: Time Evolution)',
    category: 'problem',
    pdfPageRef: 'p. 31',
    equationRefs: 'Eq. (1.104)–(1.105)',
    summary: 'Analyze tunneling dynamics of a charge qubit H = Δ(|L⟩⟨R| + |R⟩⟨L|) via diagonalization, coupled ODEs, and a non-Hermitian typo.',
    problemStatement:
      'An electron in a double quantum dot has states $|L\\rangle$ and $|R\\rangle$, with tunneling Hamiltonian $H = \\Delta(|L\\rangle\\langle R| + |R\\rangle\\langle L|)$.\n(i) Find normalized energy eigenkets and eigenvalues.\n(ii) Find $|\\alpha(t)\\rangle = U(t, 0)|\\alpha(0)\\rangle$.\n(iii) Derive and solve the coupled differential equations for $c_L(t) = \\langle L|\\alpha(t)\\rangle$ and $c_R(t) = \\langle R|\\alpha(t)\\rangle$.\n(iv) If $|\\alpha(0)\\rangle = |R\\rangle$, find $P_L(t)$.\n(v) If a typo gave $H = \\Delta|L\\rangle\\langle R|$, show probability conservation is violated.',
    visualizer: {
      type: 'rabi-plot',
      rabiPreset: 'double-dot',
      caption: 'Interactive tunneling probability P_L(t) = sin²(Δt/ħ) and P_R(t) = cos²(Δt/ħ) for the double quantum dot.',
    },
    steps: [
      {
        id: 'p19-s1',
        title: 'Part (i): Eigenvalues ±Δ and Symmetric/Antisymmetric Eigenkets',
        explanation:
          'In the basis $\\{|L\\rangle, |R\\rangle\\}$, $H = \\Delta\\sigma_x$. Its eigenvalues and normalized eigenkets are:',
        equationLatex:
          'E_\\pm = \\pm\\Delta, \\qquad |E_\\pm\\rangle = \\frac{1}{\\sqrt{2}}(|L\\rangle \\pm |R\\rangle)',
      },
      {
        id: 'p19-s2',
        title: 'Parts (ii) & (iii): Time-Evolution Operator & Coupled ODEs',
        explanation:
          'Using $U(t, 0) = \\cos(\\Delta t/\\hbar)\\mathbb{I} - i\\sin(\\Delta t/\\hbar)\\sigma_x$, or solving $i\\hbar\\dot{c}_L = \\Delta c_R$ and $i\\hbar\\dot{c}_R = \\Delta c_L$:',
        equationLatex:
          'c_L(t) = c_L(0)\\cos\\frac{\\Delta t}{\\hbar} - i c_R(0)\\sin\\frac{\\Delta t}{\\hbar}, \\qquad c_R(t) = c_R(0)\\cos\\frac{\\Delta t}{\\hbar} - i c_L(0)\\sin\\frac{\\Delta t}{\\hbar}',
      },
      {
        id: 'p19-s3',
        title: 'Parts (iv) & (v): Tunneling Probability & Non-Hermitian Typo',
        explanation:
          'With $c_R(0)=1, c_L(0)=0$, $P_L(t) = |c_L(t)|^2 = \\sin^2(\\Delta t/\\hbar)$. For the typo $H = \\Delta|L\\rangle\\langle R|$, $c_R(t) = c_R(0)$ and $c_L(t) = c_L(0) - \\frac{i\\Delta t}{\\hbar}c_R(0)$, so norm squared grows as $1 + (\\Delta t/\\hbar)^2|c_R(0)|^2$ (for $c_L(0)=0$).',
        equationLatex: 'P_L(t) = \\sin^2\\left(\\frac{\\Delta t}{\\hbar}\\right), \\qquad P_{\\text{typo}}(t) = 1 + \\left(\\frac{\\Delta t}{\\hbar}\\right)^2 \\neq 1',
      },
    ],
    solvers: [
      {
        id: 'p19-sympy',
        label: 'SymPy Exact + ODE Solver',
        engine: 'hybrid',
        description: 'Verify eigenkets, solve coupled Schrödinger ODEs with dsolve, and compare valid vs typo Hamiltonians.',
        code: `t, D, hbar_s = symbols('t Delta hbar', real=True, positive=True)
H = D * sx # basis |L> = [1,0]^T, |R> = [0,1]^T

# (i) Eigenvalues & eigenkets
eigs = H.eigenvects()
print("Eigenvalues:", [e[0] for e in eigs])

# (ii) U(t, 0) acting on |R>
U = simplify(exp(-I * H * t / hbar_s))
alpha_t = simplify(U * ket1)
P_L = trigsimp(Abs(alpha_t[0, 0])**2)
show_latex("U(t, 0)|R\\\\rangle", alpha_t)
show_latex("P_L(t)", P_L)

verify("P_L(t) == sin²(Δt/ħ)", trigsimp(P_L - sin(D*t/hbar_s)**2) == 0)

# (iii) Coupled ODEs check
cL, cR = Function('c_L'), Function('c_R')
odes = [Eq(I*hbar_s*diff(cL(t), t), D*cR(t)), Eq(I*hbar_s*diff(cR(t), t), D*cL(t))]
sol_ode = dsolve(odes, ics={cL(0): 0, cR(0): 1})
show_latex("\\\\text{ODE } c_L(t)", simplify(sol_ode[0].rhs))

# (v) Non-Hermitian typo H_typo = Δ |L><R|
H_typo = Matrix([[0, D], [0, 0]])
U_typo = simplify(exp(-I * H_typo * t / hbar_s))
alpha_typo = U_typo * ket1
norm_typo = simplify((dag(alpha_typo) * alpha_typo)[0, 0])
verify("Typo Hamiltonian violates norm: ||α(t)||² = 1 + (Δt/ħ)²", simplify(norm_typo - (1 + (D*t/hbar_s)**2)) == 0)

# Numerical plot (Δ/ħ = 1)
ts = np.linspace(0, 2*np.pi, 160)
emit_plot("Double Quantum Dot Tunneling (Δ/ħ = 1)", "Δt / ħ", "Probability", [
    {"name": "P_L(t) = sin²(Δt/ħ)", "x": ts, "y": np.sin(ts)**2, "style": "solid", "color": "#2563eb"},
    {"name": "P_R(t) = cos²(Δt/ħ)", "x": ts, "y": np.cos(ts)**2, "style": "dashed", "color": "#059669"},
])
`,
      },
    ],
  },
  {
    id: 'prob-1-10',
    numberLabel: 'Problem 1.10',
    title: 'Rabi Oscillation — Interaction Picture',
    sectionId: '1.7',
    sectionTitle: '1.7 Problem Set (Part III: Time Evolution)',
    category: 'problem',
    pdfPageRef: 'p. 32',
    equationRefs: 'Eq. (1.79)–(1.83), Prob. 1.10',
    summary: 'Derive V^I(t), solve |ψ(t)⟩^I, find the resonant π-pulse time, and plot resonant vs detuned P_g(t).',
    problemStatement:
      'Consider a two-level atom driven by circularly polarized light with $H(t) = H_0 + V(t)$, where $H_0 = \\hbar\\omega_0|e\\rangle\\langle e|$ and $V(t) = Ae^{-i\\omega t}|e\\rangle\\langle g| + A^* e^{i\\omega t}|g\\rangle\\langle e|$. Starting in $|\\psi(0)\\rangle^S = |\\psi(0)\\rangle^I = |g\\rangle$, and using $U_0 = e^{-iH_0 t/\\hbar}$:\n(i) determine $V^I(t)$,\n(ii) determine $|\\psi(t)\\rangle^I$,\n(iii) find the time required to evolve from $|g\\rangle$ to $|e\\rangle$ at resonance ($\\omega = \\omega_0$),\n(iv) plot $P_g(t)$ at resonance ($\\Delta = 0$) and detuned ($\\Delta = \\omega - \\omega_0 \\ne 0$).',
    visualizer: {
      type: 'rabi-plot',
      rabiPreset: 'interaction-picture',
      caption: 'Adjust Rabi coupling |A|/ħ and detuning Δ = ω − ω₀ to compare resonant vs detuned ground-state probability P_g(t).',
    },
    steps: [
      {
        id: 'p110-s1',
        title: 'Part (i): Perturbation V^I(t) = U₀†(t) V(t) U₀(t)',
        explanation:
          'Since $U_0(t) = |g\\rangle\\langle g| + e^{-i\\omega_0 t}|e\\rangle\\langle e|$, transforming $|e\\rangle\\langle g|$ picks up $e^{+i\\omega_0 t}$. Defining detuning $\\Delta \\equiv \\omega - \\omega_0$:',
        equationLatex:
          'V^I(t) = A e^{-i(\\omega - \\omega_0)t}|e\\rangle\\langle g| + A^* e^{i(\\omega - \\omega_0)t}|g\\rangle\\langle e| = A e^{-i\\Delta t}|e\\rangle\\langle g| + A^* e^{i\\Delta t}|g\\rangle\\langle e|',
      },
      {
        id: 'p110-s2',
        title: 'Part (ii): Solve Interaction-Picture Schrödinger Equation',
        explanation:
          'Write $|\\psi(t)\\rangle^I = c_g(t)|g\\rangle + c_e(t)|e\\rangle$ with $c_g(0)=1, c_e(0)=0$. Then $i\\hbar\\dot{c}_g = A^* e^{i\\Delta t}c_e$ and $i\\hbar\\dot{c}_e = A e^{-i\\Delta t}c_g$. Let $\\Omega_0 = 2|A|/\\hbar$ and generalized Rabi frequency $\\Omega_{\\text{eff}} = \\sqrt{\\Omega_0^2 + \\Delta^2}$:',
        equationLatex:
          'c_g^I(t) = e^{i\\Delta t/2}\\left(\\cos\\frac{\\Omega_{\\text{eff}} t}{2} - i\\frac{\\Delta}{\\Omega_{\\text{eff}}}\\sin\\frac{\\Omega_{\\text{eff}} t}{2}\\right), \\qquad c_e^I(t) = -i\\frac{2A}{\\hbar\\Omega_{\\text{eff}}}e^{-i\\Delta t/2}\\sin\\frac{\\Omega_{\\text{eff}} t}{2}',
      },
      {
        id: 'p110-s3',
        title: 'Part (iii): π-Pulse Time at Resonance (Δ = 0)',
        explanation:
          'At resonance ($\\omega = \\omega_0$, $\\Delta = 0$), $\\Omega_{\\text{eff}} = \\Omega_0 = 2|A|/\\hbar$, so $P_e(t) = \\sin^2(|A|t/\\hbar)$. Full population inversion $P_e(t_\\pi) = 1$ occurs at:',
        equationLatex:
          't_\\pi = \\frac{\\pi\\hbar}{2|A|} = \\frac{\\pi}{\\Omega_0}',
      },
      {
        id: 'p110-s4',
        title: 'Part (iv): Ground State Probability P_g(t)',
        explanation:
          'Taking $|c_g^I(t)|^2$ gives Rabi’s formula: complete depletion ($P_g = 0$) occurs only on resonance, whereas detuning reduces the oscillation amplitude and increases the frequency $\\Omega_{\\text{eff}}$.',
        equationLatex:
          'P_g(t) = 1 - \\frac{\\Omega_0^2}{\\Omega_0^2 + \\Delta^2}\\sin^2\\left(\\frac{\\sqrt{\\Omega_0^2 + \\Delta^2}\\,t}{2}\\right)',
      },
    ],
    solvers: [
      {
        id: 'p110-sympy',
        label: 'SymPy Symbolic V^I(t) & Rabi Formula',
        engine: 'sympy',
        description: 'Derive V^I(t) symbolically and verify the exact Rabi state vector satisfies iħ d|ψ⟩^I/dt = V^I(t)|ψ⟩^I.',
        code: `t, w, w0, Delta, A_amp = symbols('t omega omega_0 Delta A', real=True, positive=True)
# Basis: |g> = [1, 0]^T, |e> = [0, 1]^T (hbar = 1)
H0 = w0 * (ket1 * bra1)
U0 = exp(-I * H0 * t)
V = A_amp * exp(-I*w*t) * (ket1 * bra0) + A_amp * exp(I*w*t) * (ket0 * bra1)

V_I = simplify(dag(U0) * V * U0)
V_I_sub = V_I.subs(w - w0, Delta)
show_latex("V^I(t)", V_I_sub)

# Check exact solution |psi(t)>^I (with hbar = 1, Omega_0 = 2*A_amp)
Om_eff = sqrt(4*A_amp**2 + Delta**2)
cg = exp(I*Delta*t/2) * (cos(Om_eff*t/2) - I*(Delta/Om_eff)*sin(Om_eff*t/2))
ce = -I * (2*A_amp / Om_eff) * exp(-I*Delta*t/2) * sin(Om_eff*t/2)
psi_I = Matrix([[cg], [ce]])

# Verify i d/dt |psi>^I == V^I |psi>^I
lhs_sch = simplify(I * diff(psi_I, t))
rhs_sch = simplify(V_I_sub * psi_I)
verify("Exact |ψ(t)>^I satisfies i d|ψ>^I/dt = V^I(t)|ψ>^I", simplify(lhs_sch - rhs_sch) == zeros(2, 1))

Pg = trigsimp(Abs(cg)**2)
verify("Normalization |c_g|^2 + |c_e|^2 == 1", trigsimp(Abs(cg)**2 + Abs(ce)**2) == 1)
show_latex("P_g(t)", simplify(Pg))
`,
      },
      {
        id: 'p110-numpy',
        label: 'NumPy Numerical ODE + Plot',
        engine: 'numpy',
        description: 'Integrate i d|ψ⟩/dt = H(t)|ψ⟩ numerically with RK4 in the Schrödinger picture and compare against the exact Rabi formula.',
        code: `def simulate_rabi(omega0=5.0, omega=5.0, A=1.0, t_max=5.0, steps=400):
    dt = t_max / steps
    ts = np.linspace(0.0, t_max, steps + 1)
    # Basis: |g> = [1, 0], |e> = [0, 1]
    def H_of_t(tau):
        return np.array([
            [0.0, np.conj(A) * np.exp(1j * omega * tau)],
            [A * np.exp(-1j * omega * tau), omega0]
        ], dtype=np.complex128)

    psi = np.array([1.0, 0.0], dtype=np.complex128)
    Pg_rk4 = np.zeros(steps + 1)
    Pg_rk4[0] = 1.0
    for k in range(steps):
        tk = ts[k]
        k1 = -1j * (H_of_t(tk) @ psi)
        k2 = -1j * (H_of_t(tk + 0.5*dt) @ (psi + 0.5*dt*k1))
        k3 = -1j * (H_of_t(tk + 0.5*dt) @ (psi + 0.5*dt*k2))
        k4 = -1j * (H_of_t(tk + dt) @ (psi + dt*k3))
        psi = psi + (dt / 6.0) * (k1 + 2*k2 + 2*k3 + k4)
        Pg_rk4[k + 1] = np.abs(psi[0])**2
    return ts, Pg_rk4

A_val = 1.0  # hbar = 1 => Rabi freq Omega_0 = 2.0, t_pi = pi/2
ts, Pg_res_num = simulate_rabi(omega0=5.0, omega=5.0, A=A_val, t_max=5.0)
_,  Pg_det_num = simulate_rabi(omega0=5.0, omega=7.0, A=A_val, t_max=5.0) # Delta = 2.0

# Analytical formulas
Om0 = 2.0 * A_val
Pg_res_exact = 1.0 - np.sin(Om0 * ts / 2.0)**2
Delta_val = 2.0
Om_eff = np.sqrt(Om0**2 + Delta_val**2)
Pg_det_exact = 1.0 - (Om0**2 / Om_eff**2) * np.sin(Om_eff * ts / 2.0)**2

err_res = np.max(np.abs(Pg_res_num - Pg_res_exact))
err_det = np.max(np.abs(Pg_det_num - Pg_det_exact))
print(f"Max RK4 vs Analytical error (resonance): {err_res:.2e}")
print(f"Max RK4 vs Analytical error (detuned Δ=2): {err_det:.2e}")

verify("Resonant RK4 matches analytical (< 1e-5)", err_res < 1e-5)
verify("Detuned RK4 matches analytical (< 1e-5)", err_det < 1e-5)
verify("At t_pi = pi/2, resonant P_g ~ 0", np.isclose(np.interp(np.pi/2, ts, Pg_res_num), 0.0, atol=1e-4))

emit_plot("Rabi Oscillation P_g(t): Resonance (Δ=0) vs Detuned (Δ=2)", "Time t (1/A)", "Ground-State Probability P_g(t)", [
    {"name": "Resonance Δ = 0 (Numerical RK4)", "x": ts, "y": Pg_res_num, "style": "solid", "color": "#2563eb"},
    {"name": "Detuned Δ = 2 (Numerical RK4)", "x": ts, "y": Pg_det_num, "style": "solid", "color": "#d97706"},
    {"name": "Detuned Δ = 2 (Analytical)", "x": ts, "y": Pg_det_exact, "style": "dashed", "color": "#0f172a"},
])
`,
      },
    ],
  },
];
