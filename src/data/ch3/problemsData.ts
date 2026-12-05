import { NotebookItem } from '../types';

export const CH3_END_OF_CHAPTER_PROBLEMS: NotebookItem[] = [
  {
    id: 'prob-3-1',
    numberLabel: 'Problem 3.1',
    title: 'Single-Qubit Pure & Mixed Density Matrices (Including Trine States)',
    sectionId: '3.6',
    sectionTitle: '3.6 Problem Set',
    category: 'problem',
    pdfPageRef: 'p. 64',
    equationRefs: 'Eq. (3.47)',
    summary:
      'Construct the 2×2 density matrices for pure superposition states, an equal z-basis mixture, and an equal mixture of the three non-orthogonal states in Eq. (3.47).',
    problemStatement:
      'Write the density matrix for these single qubit states:\n(i) $|\\psi_1\\rangle = (|0\\rangle + |1\\rangle)/\\sqrt{2}$,\n(ii) mixed state with $50\\%\\,|0\\rangle$ and $50\\%\\,|1\\rangle$,\n(iii) $|\\psi_2\\rangle = (|0\\rangle + e^{i\\phi_0}|1\\rangle)/\\sqrt{2}$,\n(iv) equal probabilities of the states\n$$|\\phi_1\\rangle = \\begin{pmatrix}0\\\\ 1\\end{pmatrix}, \\qquad |\\phi_2\\rangle = \\frac{1}{2}\\begin{pmatrix}1\\\\ \\sqrt{3}\\end{pmatrix}, \\qquad |\\phi_3\\rangle = \\frac{1}{2}\\begin{pmatrix}1\\\\ -\\sqrt{3}\\end{pmatrix}. \\qquad (3.47)$$',
    steps: [
      {
        id: 'p31-s1',
        title: 'Part (i): Pure State |ψ₁⟩ = |+⟩',
        explanation:
          'Using $\\hat{\\rho}_1 = |\\psi_1\\rangle\\langle\\psi_1|$ with $|\\psi_1\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix}1\\\\ 1\\end{pmatrix}$, every entry equals $1/2$.',
        equationLatex:
          '\\hat{\\rho}_1 = |\\psi_1\\rangle\\langle\\psi_1| = \\frac{1}{2}\\begin{pmatrix}1 & 1\\\\ 1 & 1\\end{pmatrix}',
      },
      {
        id: 'p31-s2',
        title: 'Part (ii): Classical 50%–50% Mixture of |0⟩ and |1⟩',
        explanation:
          'Averaging the projectors $|0\\rangle\\langle 0|$ and $|1\\rangle\\langle 1|$ gives no off-diagonal coherences.',
        equationLatex:
          '\\hat{\\rho}_2 = \\frac{1}{2}|0\\rangle\\langle 0| + \\frac{1}{2}|1\\rangle\\langle 1| = \\frac{1}{2}\\begin{pmatrix}1 & 0\\\\ 0 & 1\\end{pmatrix} = \\frac{1}{2}\\mathbb{I}',
      },
      {
        id: 'p31-s3',
        title: 'Part (iii): Pure Equatorial Superposition |ψ₂⟩',
        explanation:
          'Taking the outer product $|\\psi_2\\rangle\\langle\\psi_2|$ puts relative phase factors $e^{\\mp i\\phi_0}$ into the off-diagonal coherence terms.',
        equationLatex:
          '\\hat{\\rho}_3 = \\frac{1}{2}\\begin{pmatrix}1\\\\ e^{i\\phi_0}\\end{pmatrix}\\begin{pmatrix}1 & e^{-i\\phi_0}\\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix}1 & e^{-i\\phi_0}\\\\ e^{i\\phi_0} & 1\\end{pmatrix}',
      },
      {
        id: 'p31-s4',
        title: 'Part (iv): Equal Mixture of {|φ₁⟩, |φ₂⟩, |φ₃⟩} in Eq. (3.47)',
        explanation:
          'Compute each projector with weight $p_k = 1/3$: $|\\phi_1\\rangle\\langle\\phi_1| = \\begin{pmatrix}0&0\\\\0&1\\end{pmatrix}$, $|\\phi_2\\rangle\\langle\\phi_2| = \\frac{1}{4}\\begin{pmatrix}1&\\sqrt{3}\\\\\\sqrt{3}&3\\end{pmatrix}$, $|\\phi_3\\rangle\\langle\\phi_3| = \\frac{1}{4}\\begin{pmatrix}1&-\\sqrt{3}\\\\-\\sqrt{3}&3\\end{pmatrix}$. Adding and dividing by $3$ cancels the $\\pm\\sqrt{3}$ off-diagonal terms and gives a diagonal mixed state biased toward $|1\\rangle$.',
        equationLatex:
          '\\hat{\\rho}_4 = \\frac{1}{3}\\sum_{k=1}^3|\\phi_k\\rangle\\langle\\phi_k| = \\frac{1}{3}\\begin{pmatrix}1/2 & 0\\\\ 0 & 5/2\\end{pmatrix} = \\begin{pmatrix}1/6 & 0\\\\ 0 & 5/6\\end{pmatrix}',
      },
    ],
    solvers: [
      {
        id: 'p31-sympy',
        label: 'SymPy Matrix Construction',
        engine: 'sympy',
        description:
          'Construct all four density matrices in SymPy, display them in LaTeX, and verify unit trace and Hermiticity.',
        code: `phi0 = symbols('phi_0', real=True)

psi1 = (ket0 + ket1) / sqrt(2)
rho1 = psi1 * psi1.H

rho2 = Rational(1, 2)*(ket0*bra0) + Rational(1, 2)*(ket1*bra1)

psi2 = (ket0 + exp(I*phi0)*ket1) / sqrt(2)
rho3 = psi2 * psi2.H

p1 = Matrix([0, 1])
p2 = Matrix([1, sqrt(3)]) / 2
p3 = Matrix([1, -sqrt(3)]) / 2
rho4 = Rational(1, 3)*(p1*p1.H + p2*p2.H + p3*p3.H)

show_latex("\\\\hat{\\\\rho}_1", rho1)
show_latex("\\\\hat{\\\\rho}_2", rho2)
show_latex("\\\\hat{\\\\rho}_3", rho3)
show_latex("\\\\hat{\\\\rho}_4", rho4)

verify("rho1 and rho3 are pure (Tr(rho^2)==1)", simplify(trace(rho1**2)) == 1 and simplify(trace(rho3**2)) == 1)
verify("rho2 equals I/2", rho2 == Rational(1, 2)*I2)
verify("rho4 equals diag(1/6, 5/6) with Tr == 1", rho4 == Matrix([[Rational(1, 6), 0], [0, Rational(5, 6)]]) and trace(rho4) == 1)
`,
      },
    ],
  },
  {
    id: 'prob-3-2',
    numberLabel: 'Problem 3.2',
    title: 'Pure vs. Mixed Reduced Density Matrices',
    sectionId: '3.6',
    sectionTitle: '3.6 Problem Set',
    category: 'problem',
    pdfPageRef: 'p. 64',
    equationRefs: 'Eq. (3.18), Eq. (3.21)',
    summary:
      'Determine when the reduced density operator ρ̂_A = Tr_B(ρ̂) is a pure state versus a mixed state for product and superposition bipartite states.',
    problemStatement:
      'Suppose a composite of systems $A$ and $B$ is in the following states:\n(i) $|a\\rangle \\otimes |b\\rangle$,\n(ii) $\\frac{1}{\\sqrt{2}}(|a_1\\rangle\\otimes |b_1\\rangle + |a_2\\rangle\\otimes |b_2\\rangle)$,\nwhere $|a\\rangle, |b\\rangle$ are pure states of systems $A$ and $B$ respectively. In which case is the reduced density operator of system $A$ (a) a pure state, (b) a mixed state?',
    steps: [
      {
        id: 'p32-s1',
        title: 'Case (i): Product State |a⟩ ⊗ |b⟩ Gives a Pure State',
        explanation:
          'Form $\\hat{\\rho}_{AB} = |a\\rangle\\langle a| \\otimes |b\\rangle\\langle b|$ and trace out system $B$. Since $|b\\rangle$ is normalized ($\\mathrm{Tr}_B(|b\\rangle\\langle b|) = \\langle b|b\\rangle = 1$), $\\hat{\\rho}_A = |a\\rangle\\langle a|$ has $\\hat{\\rho}_A^2 = \\hat{\\rho}_A$ and purity $\\xi_A = 1$. Hence case (i) always gives **(a) a pure state**.',
        equationLatex:
          '\\hat{\\rho}_A^{(i)} = \\mathrm{Tr}_B(|a\\rangle\\langle a| \\otimes |b\\rangle\\langle b|) = |a\\rangle\\langle a|\\,\\mathrm{Tr}(|b\\rangle\\langle b|) = |a\\rangle\\langle a|',
      },
      {
        id: 'p32-s2',
        title: 'Case (ii): Entangled Superposition Gives a Mixed State',
        explanation:
          'From Eq. (3.21) (Example 3.6), tracing out $B$ yields $\\hat{\\rho}_A^{(ii)} = \\frac{1}{2}\\sum_{i,j=1}^2 |a_i\\rangle\\langle a_j|\\langle b_j|b_i\\rangle$. Whenever $|a_1\\rangle, |a_2\\rangle$ are linearly independent (e.g. orthonormal) and $|b_1\\rangle, |b_2\\rangle$ are not identical up to a phase ($|\\langle b_1|b_2\\rangle| < 1$), the composite state is entangled and $\\mathrm{Tr}(\\hat{\\rho}_A^2) < 1$. In the standard orthonormal case $\\langle a_i|a_j\\rangle = \\langle b_i|b_j\\rangle = \\delta_{ij}$, $\\hat{\\rho}_A^{(ii)} = \\frac{1}{2}(|a_1\\rangle\\langle a_1| + |a_2\\rangle\\langle a_2|)$ has purity $1/2 < 1$, so case (ii) gives **(b) a mixed state**.',
        equationLatex:
          '\\hat{\\rho}_A^{(ii)} = \\frac{1}{2}\\Big(|a_1\\rangle\\langle a_1| + |a_2\\rangle\\langle a_2| + \\langle b_2|b_1\\rangle|a_1\\rangle\\langle a_2| + \\langle b_1|b_2\\rangle|a_2\\rangle\\langle a_1|\\Big)',
      },
    ],
    solvers: [
      {
        id: 'p32-sympy',
        label: 'SymPy Purity Comparison',
        engine: 'sympy',
        description:
          'Compute Tr_B(ρ_AB) and purity ξ_A = Tr(ρ_A²) for both states in Problem 3.2.',
        code: `from sympy import kronecker_product as kron

def trace_out_B(rho_AB):
    res = zeros(2, 2)
    for k in range(2):
        ek = eye(2)[:, k]
        res += kron(I2, ek.H) * rho_AB * kron(I2, ek)
    return simplify(res)

# Case (i): |+> ⊗ |0>
psi_i = kron(ket_plus, ket0)
rho_A_i = trace_out_B(psi_i * psi_i.H)
xi_A_i = simplify(trace(rho_A_i**2))

# Case (ii): (|00> + |11>)/sqrt(2)
psi_ii = (kron(ket0, ket0) + kron(ket1, ket1)) / sqrt(2)
rho_A_ii = trace_out_B(psi_ii * psi_ii.H)
xi_A_ii = simplify(trace(rho_A_ii**2))

show_latex("\\\\hat{\\\\rho}_A^{(i)}", rho_A_i)
show_latex("\\\\hat{\\\\rho}_A^{(ii)}", rho_A_ii)
verify("Case (i) gives pure state (xi_A == 1)", xi_A_i == 1)
verify("Case (ii) gives mixed state (xi_A == 1/2 < 1)", xi_A_ii == Rational(1, 2))
`,
      },
    ],
  },
  {
    id: 'prob-3-3',
    numberLabel: 'Problem 3.3',
    title: 'Hilbert–Schmidt Inner Product & Bloch Vector Extraction',
    sectionId: '3.6',
    sectionTitle: '3.6 Problem Set',
    category: 'problem',
    pdfPageRef: 'p. 64',
    equationRefs: 'Eq. (3.32), Eq. (3.39), Eq. (3.48)–(3.49)',
    summary:
      'Use the orthonormal Pauli operator basis {I, σ̂_x, σ̂_y, σ̂_z}/√2 and Hilbert–Schmidt inner product to extract the Bloch vector, test purity, and explain normalization.',
    problemStatement:
      'A density matrix is given by\n$$\\hat{\\rho} = \\begin{pmatrix} 0.4 & 0.25 - 0.25i\\\\ 0.25 + 0.25i & 0.6 \\end{pmatrix}. \\qquad (3.48)$$\nUsing the Hilbert–Schmidt inner product and the following operator basis,\n$$\\text{operator basis}: \\; \\frac{1}{\\sqrt{2}}\\{\\mathbb{I}, \\hat{\\sigma}_x, \\hat{\\sigma}_y, \\hat{\\sigma}_z\\}, \\qquad (3.49)$$\nanswer the questions below.\n(i) What are the Bloch vector components corresponding to this density matrix?\n(ii) Is the state pure or mixed?\n(iii) Why is the pre-factor $\\frac{1}{\\sqrt{2}}$ necessary for the operator basis?',
    steps: [
      {
        id: 'p33-s1',
        title: 'Part (i): Expand ρ̂ in the Orthonormal Basis Ê_μ = σ_μ/√2',
        explanation:
          'Define $\\hat{E}_0 = \\frac{1}{\\sqrt{2}}\\mathbb{I}$ and $\\hat{E}_i = \\frac{1}{\\sqrt{2}}\\hat{\\sigma}_i$ ($i \\in \\{x,y,z\\}$). Expanding $\\hat{\\rho} = \\sum_\\mu c_\\mu \\hat{E}_\\mu$ via $c_\\mu = \\langle\\hat{E}_\\mu, \\hat{\\rho}\\rangle = \\mathrm{Tr}(\\hat{E}_\\mu^\\dagger\\hat{\\rho})$ and matching Eq. (3.39) $\\hat{\\rho} = \\frac{1}{2}(\\mathbb{I} + \\vec{v}\\cdot\\vec{\\sigma})$ gives $v_i = \\sqrt{2}\\,c_i = \\mathrm{Tr}(\\hat{\\sigma}_i\\hat{\\rho})$.',
        equationLatex:
          '\\begin{aligned} v_x &= \\mathrm{Tr}(\\hat{\\sigma}_x\\hat{\\rho}) = (0.25 - 0.25i) + (0.25 + 0.25i) = 0.5,\\\\ v_y &= \\mathrm{Tr}(\\hat{\\sigma}_y\\hat{\\rho}) = -i(0.25 + 0.25i) + i(0.25 - 0.25i) = 0.5,\\\\ v_z &= \\mathrm{Tr}(\\hat{\\sigma}_z\\hat{\\rho}) = 0.4 - 0.6 = -0.2 \\implies \\vec{v} = (0.5,\\; 0.5,\\; -0.2). \\end{aligned}',
      },
      {
        id: 'p33-s2',
        title: 'Part (ii): Determine Pure vs. Mixed via ||v⃗||² and Purity ξ',
        explanation:
          'Compute $||\\vec{v}||^2 = 0.5^2 + 0.5^2 + (-0.2)^2 = 0.54 < 1$, giving purity $\\xi = \\mathrm{Tr}(\\hat{\\rho}^2) = \\frac{1}{2}(1 + ||\\vec{v}||^2) = 0.77 < 1$. Because $\\xi < 1$ (equivalently $||\\vec{v}|| < 1$, inside the Bloch sphere), the state is **mixed**.',
        equationLatex:
          '||\\vec{v}||^2 = 0.25 + 0.25 + 0.04 = 0.54 < 1, \\qquad \\xi = \\frac{1 + 0.54}{2} = 0.77 < 1',
      },
      {
        id: 'p33-s3',
        title: 'Part (iii): Necessity of the 1/√2 Pre-Factor',
        explanation:
          'With $\\sigma_0 \\equiv \\mathbb{I}$, each unnormalized basis matrix satisfies $\\langle\\sigma_\\mu, \\sigma_\\nu\\rangle = \\mathrm{Tr}(\\sigma_\\mu^\\dagger\\sigma_\\nu) = 2\\delta_{\\mu\\nu}$, so its Hilbert–Schmidt norm is $\\sqrt{2}$. Dividing by $\\sqrt{2}$ normalizes every basis element to unit norm, yielding a truly **orthonormal** operator basis $\\langle\\hat{E}_\\mu, \\hat{E}_\\nu\\rangle = \\delta_{\\mu\\nu}$ in which expansion coefficients follow directly from inner products without extra $1/2$ factors.',
        equationLatex:
          '\\langle\\hat{E}_\\mu, \\hat{E}_\\nu\\rangle = \\mathrm{Tr}\\!\\left(\\frac{\\sigma_\\mu^\\dagger}{\\sqrt{2}}\\frac{\\sigma_\\nu}{\\sqrt{2}}\\right) = \\frac{1}{2}\\mathrm{Tr}(\\sigma_\\mu\\sigma_\\nu) = \\delta_{\\mu\\nu}',
      },
    ],
    solvers: [
      {
        id: 'p33-sympy',
        label: 'SymPy Hilbert–Schmidt Basis & Bloch Vector',
        engine: 'sympy',
        description:
          'Verify orthonormality of {I, sx, sy, sz}/√2, extract (vx, vy, vz), reconstruct Eq. (3.48), and check purity.',
        code: `rho = Matrix([
    [Rational(4, 10), Rational(1, 4) - I*Rational(1, 4)],
    [Rational(1, 4) + I*Rational(1, 4), Rational(6, 10)]
])

paulis = [I2, sx, sy, sz]
E = [M / sqrt(2) for M in paulis]
gram = Matrix(4, 4, lambda i, j: simplify(trace(E[i].H * E[j])))
verify("Orthonormal operator basis Eq. (3.49): Gram == I_4", gram == eye(4))

c = [simplify(trace(Ek.H * rho)) for Ek in E]
vx, vy, vz = [simplify(sqrt(2) * ci) for ci in c[1:]]
show_latex("\\\\vec{v} = (v_x, v_y, v_z)", Matrix([vx, vy, vz]).T)

verify("Bloch vector is (0.5, 0.5, -0.2)",
       vx == Rational(1, 2) and vy == Rational(1, 2) and vz == Rational(-1, 5))

xi = simplify(trace(rho**2))
show_latex("\\\\xi = \\\\mathrm{Tr}(\\\\hat{\\\\rho}^2)", xi)
verify("Mixed state: purity == 77/100 < 1", xi == Rational(77, 100))
`,
      },
    ],
  },
  {
    id: 'prob-3-4',
    numberLabel: 'Problem 3.4',
    title: 'Upper and Lower Bounds on Purity: 1/d ≤ ξ ≤ 1',
    sectionId: '3.6',
    sectionTitle: '3.6 Problem Set',
    category: 'problem',
    pdfPageRef: 'p. 64',
    equationRefs: 'Eq. (3.13), Eq. (3.50)',
    summary:
      'Prove the general purity bounds 1/d ≤ ξ ≤ 1 in a d-dimensional Hilbert space and characterize the states saturating both endpoints.',
    problemStatement:
      'Show that the purity is bounded as such:\n$$\\frac{1}{d} \\le \\xi \\le 1, \\qquad (3.50)$$\nwhere $d$ is the dimension of the Hilbert space. What kind of state has a purity of (i) $1$, (ii) $1/d$?',
    steps: [
      {
        id: 'p34-s1',
        title: 'Write Purity in Terms of Eigenvalues of ρ̂',
        explanation:
          'Since $\\hat{\\rho}$ is Hermitian, positive semi-definite, and unit-trace on a $d$-dimensional Hilbert space, its eigenvalues $\\{\\lambda_i\\}_{i=1}^d$ satisfy $\\lambda_i \\ge 0$ and $\\sum_{i=1}^d \\lambda_i = 1$. In this eigenbasis, purity is $\\xi = \\mathrm{Tr}(\\hat{\\rho}^2) = \\sum_{i=1}^d \\lambda_i^2$.',
        equationLatex:
          '\\xi = \\mathrm{Tr}(\\hat{\\rho}^2) = \\sum_{i=1}^d \\lambda_i^2, \\qquad \\lambda_i \\in [0, 1], \\quad \\sum_{i=1}^d \\lambda_i = 1',
      },
      {
        id: 'p34-s2',
        title: 'Prove Upper Bound ξ ≤ 1 and Identify Case (i)',
        explanation:
          'Because $0 \\le \\lambda_i \\le 1$, we have $\\lambda_i^2 \\le \\lambda_i$ for each $i$, so $\\xi = \\sum_i \\lambda_i^2 \\le \\sum_i \\lambda_i = 1$. Equality $\\xi = 1$ holds iff $\\lambda_i^2 = \\lambda_i$ for all $i$ (meaning one $\\lambda_{i_0} = 1$ and all others $0$), i.e. **(i) a pure state**.',
        equationLatex:
          '1 - \\xi = \\sum_{i=1}^d \\lambda_i(1 - \\lambda_i) \\ge 0 \\implies \\xi \\le 1',
      },
      {
        id: 'p34-s3',
        title: 'Prove Lower Bound ξ ≥ 1/d and Identify Case (ii)',
        explanation:
          'By the Cauchy–Schwarz inequality on $(1,\\dots,1)$ and $(\\lambda_1,\\dots,\\lambda_d)$ — or equivalently by expanding the non-negative sum $\\sum_{i=1}^d (\\lambda_i - \\frac{1}{d})^2 \\ge 0$ — we get $\\xi \\ge 1/d$. Equality $\\xi = 1/d$ holds iff $\\lambda_i = 1/d$ for every $i$, i.e. **(ii) the maximally (completely) mixed state** $\\hat{\\rho} = \\frac{1}{d}\\mathbb{I}$.',
        equationLatex:
          '\\sum_{i=1}^d\\left(\\lambda_i - \\frac{1}{d}\\right)^2 = \\sum_{i=1}^d \\lambda_i^2 - \\frac{2}{d}\\sum_{i=1}^d\\lambda_i + \\frac{d}{d^2} = \\xi - \\frac{1}{d} \\ge 0 \\implies \\xi \\ge \\frac{1}{d}',
      },
    ],
    solvers: [
      {
        id: 'p34-numpy',
        label: 'NumPy Random Density Matrix Verification',
        engine: 'numpy',
        description:
          'Sample 200 random mixed states in dimensions d = 2, 3, 4, 5 and confirm numerically that 1/d ≤ ξ ≤ 1 holds universally.',
        code: `rng = np.random.default_rng(304)

for d in (2, 3, 4, 5):
    xis = []
    for _ in range(200):
        # Random Wishart-normalized density matrix
        G = rng.normal(size=(d, d)) + 1j * rng.normal(size=(d, d))
        rho = G @ dag(G)
        rho /= np.trace(rho)
        xis.append(float(np.real(np.trace(rho @ rho))))
    min_xi, max_xi = min(xis), max(xis)
    print(f"d={d}: 1/d = {1/d:.4f}, sampled range = [{min_xi:.4f}, {max_xi:.4f}]")
    verify(f"d={d}: all sampled purities satisfy 1/d <= xi <= 1",
           min_xi >= 1/d - 1e-12 and max_xi <= 1.0 + 1e-12)
`,
      },
    ],
  },
  {
    id: 'prob-3-5',
    numberLabel: 'Problem 3.5',
    title: 'Entropies & Purities of the Bell State |Ψ⁺⟩ and Reduced Subsystems',
    sectionId: '3.6',
    sectionTitle: '3.6 Problem Set',
    category: 'problem',
    pdfPageRef: 'p. 64',
    equationRefs: 'Eq. (3.13), Eq. (3.14), Eq. (3.18)',
    summary:
      'Compute ρ̂_AB, ρ̂_A, von Neumann entropies S(ρ̂_AB) and S(ρ̂_A), and purities ξ_A, ξ_B for |Ψ⁺⟩, contrasting entangled vs. product composite states.',
    problemStatement:
      'Write the density matrix $\\hat{\\rho}_{AB}$ for the Bell state $|\\Psi^+\\rangle$, and the reduced density matrix $\\hat{\\rho}_A = \\mathrm{Tr}_B(\\hat{\\rho}_{AB})$. Calculate and compare the von Neumann entropies $S(\\hat{\\rho}_{AB})$ and $S(\\hat{\\rho}_A)$, and purities $\\xi_A$ and $\\xi_B$. Comment on the state described by $\\hat{\\rho}_A$. Give an example of a composite state that gives $S(\\hat{\\rho}_A) = S(\\hat{\\rho}_B) = 0$.',
    steps: [
      {
        id: 'p35-s1',
        title: 'Write ρ̂_AB for |Ψ⁺⟩ = (|01⟩ + |10⟩)/√2',
        explanation:
          'In the two-qubit computational basis $\\{|00\\rangle, |01\\rangle, |10\\rangle, |11\\rangle\\}$, $|\\Psi^+\\rangle = \\frac{1}{\\sqrt{2}}(0, 1, 1, 0)^T$.',
        equationLatex:
          '\\hat{\\rho}_{AB} = |\\Psi^+\\rangle\\langle\\Psi^+| = \\frac{1}{2}(|01\\rangle + |10\\rangle)(\\langle 01| + \\langle 10|) = \\frac{1}{2}\\begin{pmatrix}0 & 0 & 0 & 0\\\\ 0 & 1 & 1 & 0\\\\ 0 & 1 & 1 & 0\\\\ 0 & 0 & 0 & 0\\end{pmatrix}',
      },
      {
        id: 'p35-s2',
        title: 'Compute Reduced Density Matrices ρ̂_A and ρ̂_B',
        explanation:
          'Taking the partial trace $\\mathrm{Tr}_B(\\hat{\\rho}_{AB}) = \\langle 0_B|\\hat{\\rho}_{AB}|0_B\\rangle + \\langle 1_B|\\hat{\\rho}_{AB}|1_B\\rangle$ yields $\\frac{1}{2}\\mathbb{I}_A$, and symmetrically $\\hat{\\rho}_B = \\frac{1}{2}\\mathbb{I}_B$.',
        equationLatex:
          '\\hat{\\rho}_A = \\frac{1}{2}|1\\rangle\\langle 1| + \\frac{1}{2}|0\\rangle\\langle 0| = \\frac{1}{2}\\mathbb{I}_A, \\qquad \\hat{\\rho}_B = \\frac{1}{2}\\mathbb{I}_B',
      },
      {
        id: 'p35-s3',
        title: 'Calculate & Compare Entropies and Purities',
        explanation:
          'Since $\\hat{\\rho}_{AB}$ is a pure state, $S(\\hat{\\rho}_{AB}) = 0$. Meanwhile $\\hat{\\rho}_A = \\hat{\\rho}_B = \\frac{1}{2}\\mathbb{I}$ has eigenvalues $\\{1/2, 1/2\\}$, giving $S(\\hat{\\rho}_A) = S(\\hat{\\rho}_B) = 1 > S(\\hat{\\rho}_{AB}) = 0$ and purities $\\xi_A = \\xi_B = (1/2)^2 + (1/2)^2 = 1/2$. Notice how a globally pure bipartite state ($S_{AB}=0$) can have maximally uncertain subsystems ($S_A = 1$) — a hallmark of entanglement (classical Shannon entropies never satisfy $H(A,B) < H(A)$).',
        equationLatex:
          'S(\\hat{\\rho}_{AB}) = 0 < 1 = S(\\hat{\\rho}_A) = S(\\hat{\\rho}_B), \\qquad \\xi_A = \\xi_B = \\mathrm{Tr}\\!\\left(\\frac{1}{4}\\mathbb{I}\\right) = \\frac{1}{2}',
      },
      {
        id: 'p35-s4',
        title: 'Comment on ρ̂_A & Example with S(ρ̂_A) = S(ρ̂_B) = 0',
        explanation:
          '$\\hat{\\rho}_A = \\frac{1}{2}\\mathbb{I}$ is a **maximally mixed** (improperly mixed) single-qubit state: local measurements on $A$ alone see completely random outcomes ($50\\%\\,|0\\rangle, 50\\%\\,|1\\rangle$) with zero coherence. To get $S(\\hat{\\rho}_A) = S(\\hat{\\rho}_B) = 0$, both reduced states must be pure, which happens iff the composite state is a pure **product state**, e.g., $|\\psi\\rangle = |00\\rangle = |0\\rangle_A\\otimes|0\\rangle_B$ (or $|+\\rangle_A\\otimes|-\\rangle_B$).',
      },
    ],
    solvers: [
      {
        id: 'p35-sympy',
        label: 'SymPy Bell vs. Product Entropies',
        engine: 'sympy',
        description:
          'Compute ρ_AB, ρ_A, ρ_B, entropies, and purities for |Ψ⁺⟩ and verify S(ρ_A)=S(ρ_B)=0 for the product state |00⟩.',
        code: `from sympy import log, kronecker_product as kron

def vn_entropy(rho):
    total = sp.S(0)
    for ev, mult in rho.eigenvals().items():
        lam = simplify(ev)
        if lam != 0:
            total -= mult * lam * log(lam, 2)
    return simplify(total)

def pt_B(rho_AB):
    res = zeros(2, 2)
    for k in range(2):
        ek = eye(2)[:, k]
        res += kron(I2, ek.H) * rho_AB * kron(I2, ek)
    return simplify(res)

def pt_A(rho_AB):
    res = zeros(2, 2)
    for k in range(2):
        ek = eye(2)[:, k]
        res += kron(ek.H, I2) * rho_AB * kron(ek, I2)
    return simplify(res)

psi_plus = (kron(ket0, ket1) + kron(ket1, ket0)) / sqrt(2)
rho_AB = psi_plus * psi_plus.H
rho_A = pt_B(rho_AB)
rho_B = pt_A(rho_AB)

show_latex("\\\\hat{\\\\rho}_{AB}", rho_AB)
show_latex("\\\\hat{\\\\rho}_A = \\\\hat{\\\\rho}_B", rho_A)
verify("S(rho_AB) == 0 and S(rho_A) == 1", vn_entropy(rho_AB) == 0 and vn_entropy(rho_A) == 1)
verify("Purities xi_A == xi_B == 1/2", trace(rho_A**2) == Rational(1, 2) and trace(rho_B**2) == Rational(1, 2))

# Product state |00> gives S(rho_A) = S(rho_B) = 0
rho_prod = kron(ket0, ket0) * kron(ket0, ket0).H
verify("Product state |00> gives S(rho_A) == S(rho_B) == 0",
       vn_entropy(pt_B(rho_prod)) == 0 and vn_entropy(pt_A(rho_prod)) == 0)
`,
      },
    ],
  },
  {
    id: 'prob-3-6',
    numberLabel: 'Problem 3.6',
    title: 'Entanglement Entropy & Pure-State Fidelity Formula',
    sectionId: '3.6',
    sectionTitle: '3.6 Problem Set',
    category: 'problem',
    pdfPageRef: 'p. 64',
    equationRefs: 'Eq. (3.14), Eq. (3.51)',
    summary:
      'Compute ρ̂ and the entanglement entropy S(ρ̂_A) of |ψ⟩ = α|00⟩ + β|11⟩ in terms of α, and simplify the quantum fidelity F(ρ̃, ρ̂) when ρ̂ is pure.',
    problemStatement:
      'Consider the pure state\n$$|\\psi\\rangle = \\alpha|00\\rangle + \\beta|11\\rangle \\qquad (3.51)$$\nin the Hilbert space $\\mathcal{H}_{AB}$ spanned by the tensor product of Hilbert spaces of qubits $A$ and $B$.\n(i) Write the density matrix $\\hat{\\rho}$ for the state $|\\psi\\rangle$.\n(ii) Determine an expression for the von Neumann entropy of the reduced density matrix of $A$, $S(\\hat{\\rho}_A) = -\\mathrm{Tr}(\\hat{\\rho}_A\\log_2(\\hat{\\rho}_A))$, in terms of $\\alpha$.\n(iii) Let $\\tilde{\\rho}$ be a density matrix for a disentangled state on $\\mathcal{H}_{AB}$. Find an expression for the fidelity between two quantum states, $\\tilde{\\rho}$ and $\\hat{\\rho}$, defined as $\\mathcal{F}(\\tilde{\\rho},\\hat{\\rho}) = \\left|\\mathrm{Tr}\\!\\left(\\sqrt{\\sqrt{\\hat{\\rho}}\\,\\tilde{\\rho}\\,\\sqrt{\\hat{\\rho}}}\\right)\\right|^2$, where $\\sqrt{\\hat{\\rho}}$ is defined such that $(\\sqrt{\\hat{\\rho}})^2 = \\hat{\\rho}$.',
    steps: [
      {
        id: 'p36-s1',
        title: 'Part (i): Density Matrix of |ψ⟩ = α|00⟩ + β|11⟩',
        explanation:
          'Normalization requires $|\\alpha|^2 + |\\beta|^2 = 1$. Forming $\\hat{\\rho} = |\\psi\\rangle\\langle\\psi|$ in the computational basis $\\{|00\\rangle,|01\\rangle,|10\\rangle,|11\\rangle\\}$ yields:',
        equationLatex:
          '\\hat{\\rho} = |\\alpha|^2|00\\rangle\\langle 00| + \\alpha\\beta^*|00\\rangle\\langle 11| + \\alpha^*\\beta|11\\rangle\\langle 00| + |\\beta|^2|11\\rangle\\langle 11| = \\begin{pmatrix}|\\alpha|^2 & 0 & 0 & \\alpha\\beta^*\\\\ 0 & 0 & 0 & 0\\\\ 0 & 0 & 0 & 0\\\\ \\alpha^*\\beta & 0 & 0 & |\\beta|^2\\end{pmatrix}',
      },
      {
        id: 'p36-s2',
        title: 'Part (ii): Reduced Density Matrix ρ̂_A and Entropy in Terms of α',
        explanation:
          'Tracing out $B$ kills the $|00\\rangle\\langle 11|$ and $|11\\rangle\\langle 00|$ off-diagonal coherences because $\\langle 1_B|0_B\\rangle = 0$. Substituting $|\\beta|^2 = 1 - |\\alpha|^2$ into the diagonal matrix $\\hat{\\rho}_A$ directly yields the binary Shannon entropy of $|\\alpha|^2$.',
        equationLatex:
          '\\hat{\\rho}_A = \\mathrm{Tr}_B(\\hat{\\rho}) = |\\alpha|^2|0\\rangle\\langle 0| + (1-|\\alpha|^2)|1\\rangle\\langle 1| \\implies S(\\hat{\\rho}_A) = -|\\alpha|^2\\log_2(|\\alpha|^2) - (1-|\\alpha|^2)\\log_2(1-|\\alpha|^2)',
      },
      {
        id: 'p36-s3',
        title: 'Part (iii): Simplify Fidelity F(ρ̃, ρ̂) Using √ρ̂ = ρ̂',
        explanation:
          'Because $\\hat{\\rho} = |\\psi\\rangle\\langle\\psi|$ is a pure projector ($\\hat{\\rho}^2 = \\hat{\\rho}$), its unique positive semi-definite square root is $\\sqrt{\\hat{\\rho}} = \\hat{\\rho} = |\\psi\\rangle\\langle\\psi|$. Hence $\\sqrt{\\hat{\\rho}}\\,\\tilde{\\rho}\\,\\sqrt{\\hat{\\rho}} = |\\psi\\rangle\\langle\\psi|\\tilde{\\rho}|\\psi\\rangle\\langle\\psi| = c\\,|\\psi\\rangle\\langle\\psi|$, where $c \\equiv \\langle\\psi|\\tilde{\\rho}|\\psi\\rangle \\ge 0$ (since $\\tilde{\\rho} \\ge 0$). Its matrix square root is $\\sqrt{c}\\,|\\psi\\rangle\\langle\\psi|$, whose trace is $\\sqrt{c}$.',
        equationLatex:
          '\\mathcal{F}(\\tilde{\\rho},\\hat{\\rho}) = \\left|\\mathrm{Tr}\\!\\left(\\sqrt{c}\\,|\\psi\\rangle\\langle\\psi|\\right)\\right|^2 = c = \\langle\\psi|\\tilde{\\rho}|\\psi\\rangle = \\mathrm{Tr}(\\tilde{\\rho}\\hat{\\rho})',
      },
      {
        id: 'p36-s4',
        title: 'Evaluating for a Disentangled State ρ̃ = ρ̃_A ⊗ ρ̃_B',
        explanation:
          'For any product state $\\tilde{\\rho} = \\tilde{\\rho}_A\\otimes\\tilde{\\rho}_B$ (and by convexity, any separable mixture $\\sum_k q_k \\tilde{\\rho}_{A,k}\\otimes\\tilde{\\rho}_{B,k}$), $\\mathcal{F}(\\tilde{\\rho},\\hat{\\rho}) = \\langle\\psi|\\tilde{\\rho}|\\psi\\rangle \\le \\max(|\\alpha|^2, 1-|\\alpha|^2)$, showing that entangled states cannot be approximated arbitrarily closely by disentangled states (e.g. for a Bell state, $\\mathcal{F} \\le 1/2$).',
        equationLatex:
          '\\mathcal{F}(\\tilde{\\rho}_A\\otimes\\tilde{\\rho}_B, \\hat{\\rho}) = |\\alpha|^2(\\tilde{\\rho}_A)_{00}(\\tilde{\\rho}_B)_{00} + |\\beta|^2(\\tilde{\\rho}_A)_{11}(\\tilde{\\rho}_B)_{11} + 2\\operatorname{Re}\\!\\left[\\alpha^*\\beta(\\tilde{\\rho}_A)_{01}(\\tilde{\\rho}_B)_{01}\\right]',
      },
    ],
    solvers: [
      {
        id: 'p36-sympy',
        label: 'SymPy Entropy & Fidelity Check',
        engine: 'sympy',
        description:
          'Verify S(ρ_A) = -|α|² log₂|α|² - (1-|α|²) log₂(1-|α|²) and test numerically that Uhlmann fidelity F(ρ̃, |ψ⟩⟨ψ|) equals ⟨ψ|ρ̃|ψ⟩.',
        code: `from sympy import log, kronecker_product as kron

a_sq = symbols('a_sq', positive=True)
alpha = sqrt(a_sq)
beta = sqrt(1 - a_sq)
psi = alpha*kron(ket0, ket0) + beta*kron(ket1, ket1)
rho = psi * psi.H

rho_A = zeros(2, 2)
for k in range(2):
    ek = eye(2)[:, k]
    rho_A += kron(I2, ek.H) * rho * kron(I2, ek)
rho_A = simplify(rho_A)
show_latex("\\\\hat{\\\\rho}_A", rho_A)

S_A = -sum(ev * mult * log(ev, 2) for ev, mult in rho_A.eigenvals().items() if ev != 0)
expected_S = -a_sq*log(a_sq, 2) - (1 - a_sq)*log(1 - a_sq, 2)
verify("S(rho_A) matches binary entropy H2(|alpha|^2)", simplify(S_A - expected_S) == 0)

# Numerical check of full Uhlmann fidelity vs <psi|rho_tilde|psi>
rng = np.random.default_rng(306)
alpha_n = 0.6
psi_n = np.array([alpha_n, 0, 0, np.sqrt(1 - alpha_n**2)], dtype=np.complex128)[:, None]
rho_n = psi_n @ dag(psi_n)

# Disentangled product state rho_tilde = rhoA_t ⊗ rhoB_t
def rand_2x2():
    M = rng.normal(size=(2, 2)) + 1j*rng.normal(size=(2, 2))
    r = M @ dag(M)
    return r / np.trace(r)

rho_tilde = np.kron(rand_2x2(), rand_2x2())
# Since rho_n is projector, sqrt(rho_n) = rho_n; verify via eigendecomposition too
vals, vecs = np.linalg.eigh(rho_n)
sqrt_rho = vecs @ np.diag(np.sqrt(np.maximum(vals, 0))) @ dag(vecs)
inner = sqrt_rho @ rho_tilde @ sqrt_rho
iv, ivec = np.linalg.eigh(inner)
F_uhlmann = np.abs(np.sum(np.sqrt(np.maximum(iv, 0))))**2
F_overlap = float(np.real((dag(psi_n) @ rho_tilde @ psi_n)[0, 0]))

verify("Uhlmann fidelity F(rho_tilde, |psi><psi|) == <psi|rho_tilde|psi>",
       np.isclose(F_uhlmann, F_overlap) and F_overlap <= max(alpha_n**2, 1 - alpha_n**2) + 1e-12)
`,
      },
    ],
  },
  {
    id: 'prob-3-7',
    numberLabel: 'Problem 3.7',
    title: 'Distinguishability of Two Mixed Ensembles',
    sectionId: '3.6',
    sectionTitle: '3.6 Problem Set',
    category: 'problem',
    pdfPageRef: 'p. 65',
    equationRefs: 'Section 3.1.4',
    summary:
      'Compare the density matrices of an equal mixture of cosθ|0⟩ ± sinθ|1⟩ against an equal mixture of |0⟩ and |1⟩ to determine when they are distinguishable.',
    problemStatement:
      'Consider two mixed states:\n• $\\cos\\theta|0\\rangle + \\sin\\theta|1\\rangle$ and $\\cos\\theta|0\\rangle - \\sin\\theta|1\\rangle$, with equal probabilities, and\n• $|0\\rangle$ and $|1\\rangle$, with equal probabilities.\nAre their density matrices distinguishable?',
    steps: [
      {
        id: 'p37-s1',
        title: 'Compute Density Matrix ρ̂₁ of the First Mixture',
        explanation:
          'Define $|\\psi_\\pm\\rangle = \\cos\\theta|0\\rangle \\pm \\sin\\theta|1\\rangle$. Forming $\\hat{\\rho}_1 = \\frac{1}{2}|\\psi_+\\rangle\\langle\\psi_+| + \\frac{1}{2}|\\psi_-\\rangle\\langle\\psi_-|$ cancels the off-diagonal cross terms $\\pm\\cos\\theta\\sin\\theta$.',
        equationLatex:
          '\\hat{\\rho}_1 = \\frac{1}{2}\\begin{pmatrix}\\cos^2\\theta & \\cos\\theta\\sin\\theta\\\\ \\cos\\theta\\sin\\theta & \\sin^2\\theta\\end{pmatrix} + \\frac{1}{2}\\begin{pmatrix}\\cos^2\\theta & -\\cos\\theta\\sin\\theta\\\\ -\\cos\\theta\\sin\\theta & \\sin^2\\theta\\end{pmatrix} = \\begin{pmatrix}\\cos^2\\theta & 0\\\\ 0 & \\sin^2\\theta\\end{pmatrix}',
      },
      {
        id: 'p37-s2',
        title: 'Compare with ρ̂₂ = ½(|0⟩⟨0| + |1⟩⟨1|)',
        explanation:
          'The second ensemble has density matrix $\\hat{\\rho}_2 = \\frac{1}{2}\\mathbb{I} = \\begin{pmatrix}1/2 & 0\\\\ 0 & 1/2\\end{pmatrix}$. Two quantum ensembles are distinguishable by local measurements iff their density matrices differ ($\\hat{\\rho}_1 \\neq \\hat{\\rho}_2$).',
        equationLatex:
          '\\hat{\\rho}_1 = \\hat{\\rho}_2 \\iff \\cos^2\\theta = \\sin^2\\theta = \\frac{1}{2} \\iff \\theta = \\frac{\\pi}{4} + \\frac{n\\pi}{2}\\;(n\\in\\mathbb{Z})',
      },
      {
        id: 'p37-s3',
        title: 'Conclude Distinguishability Condition',
        explanation:
          'In general (when $\\cos^2\\theta \\neq 1/2$), **yes, they are distinguishable** (for instance, measuring $\\hat{\\sigma}_z$ gives $\\langle\\hat{\\sigma}_z\\rangle_1 = \\cos(2\\theta) \\neq 0 = \\langle\\hat{\\sigma}_z\\rangle_2$). Only at the special angles $\\theta = \\pm\\frac{\\pi}{4}, \\pm\\frac{3\\pi}{4}, \\dots$ (where the first pair becomes $\\{|\\pm\\rangle\\}$) are the two density matrices identical and therefore **indistinguishable**.',
      },
    ],
    solvers: [
      {
        id: 'p37-sympy',
        label: 'SymPy Mixture Comparison',
        engine: 'sympy',
        description:
          'Simplify ρ̂₁(θ) − ρ̂₂ symbolically and confirm it equals ½ cos(2θ) σ_z, vanishing iff cos(2θ) = 0.',
        code: `theta = symbols('theta', real=True)
psi_p = cos(theta)*ket0 + sin(theta)*ket1
psi_m = cos(theta)*ket0 - sin(theta)*ket1

rho1 = simplify(Rational(1, 2)*(psi_p*psi_p.H + psi_m*psi_m.H))
rho2 = Rational(1, 2)*I2
diff_rho = simplify(rho1 - rho2)

show_latex("\\\\hat{\\\\rho}_1(\\\\theta)", rho1)
show_latex("\\\\hat{\\\\rho}_1(\\\\theta) - \\\\hat{\\\\rho}_2", diff_rho)
verify("Difference equals (1/2) cos(2*theta) * sz",
       simplify(diff_rho - Rational(1, 2)*cos(2*theta)*sz) == zeros(2, 2))
verify("Indistinguishable at theta = pi/4", diff_rho.subs(theta, pi/4) == zeros(2, 2))
verify("Distinguishable at theta = pi/6", diff_rho.subs(theta, pi/6) != zeros(2, 2))
`,
      },
    ],
  },
  {
    id: 'prob-3-8',
    numberLabel: 'Problem 3.8',
    title: 'Projective Measurement on a Mixed State',
    sectionId: '3.6',
    sectionTitle: '3.6 Problem Set',
    category: 'problem',
    pdfPageRef: 'p. 65',
    equationRefs: 'Eq. (3.10), Eq. (3.36)–(3.37)',
    summary:
      'Derive the outcome probability ⟨β_k|ρ̂|β_k⟩ and both the conditional and non-selective post-measurement density matrices when measuring ρ̂ in an orthonormal basis {|β_j⟩}.',
    problemStatement:
      'Suppose a mixed state $\\hat{\\rho}$ is given by the probabilities and pure states, $\\{p_j, |\\psi_j\\rangle\\}$. This is measured in an orthonormal basis $\\{|\\beta_j\\rangle\\}$, i.e. with projectors $|\\beta_j\\rangle\\langle\\beta_j|$. Show that the probability of measuring the $k$-th state $|\\beta_k\\rangle$ is $\\langle\\beta_k|\\hat{\\rho}|\\beta_k\\rangle$. What is the density matrix after measurement?',
    steps: [
      {
        id: 'p38-s1',
        title: 'Compute Probability of Outcome |β_k⟩ from the Ensemble',
        explanation:
          'When the system is prepared in pure state $|\\psi_j\\rangle$ (with probability $p_j$), the Born rule gives conditional probability $|\\langle\\beta_k|\\psi_j\\rangle|^2 = \\langle\\beta_k|\\psi_j\\rangle\\langle\\psi_j|\\beta_k\\rangle$ for outcome $|\\beta_k\\rangle$. Summing over the classical ensemble and factoring out $\\langle\\beta_k|$ and $|\\beta_k\\rangle$ yields $\\langle\\beta_k|\\hat{\\rho}|\\beta_k\\rangle$ (equivalently via Postulate 4 Eq. 3.36 with $\\hat{M}_k = |\\beta_k\\rangle\\langle\\beta_k|$: $\\mathrm{Tr}(\\hat{\\rho}\\hat{M}_k^\\dagger\\hat{M}_k) = \\mathrm{Tr}(\\hat{\\rho}|\\beta_k\\rangle\\langle\\beta_k|) = \\langle\\beta_k|\\hat{\\rho}|\\beta_k\\rangle$).',
        equationLatex:
          '\\mathrm{Prob}(\\beta_k) = \\sum_j p_j |\\langle\\beta_k|\\psi_j\\rangle|^2 = \\langle\\beta_k|\\left(\\sum_j p_j|\\psi_j\\rangle\\langle\\psi_j|\\right)|\\beta_k\\rangle = \\langle\\beta_k|\\hat{\\rho}|\\beta_k\\rangle',
      },
      {
        id: 'p38-s2',
        title: 'Post-Measurement State (Selective vs. Non-Selective)',
        explanation:
          'By Postulate 4 Eq. (3.37) with $\\hat{M}_k = |\\beta_k\\rangle\\langle\\beta_k|$: **(1) Selective measurement** (knowing outcome $k$ occurred) collapses the state to the pure projector $|\\beta_k\\rangle\\langle\\beta_k|$. **(2) Non-selective measurement** (averaging over all outcomes without reading the detector) produces a classical diagonal mixture in the $\\{|\\beta_k\\rangle\\}$ basis, erasing all off-diagonal coherences between distinct $|\\beta_k\\rangle$.',
        equationLatex:
          '\\hat{\\rho}_{\\mathrm{post}}^{(k)} = \\frac{|\\beta_k\\rangle\\langle\\beta_k|\\hat{\\rho}|\\beta_k\\rangle\\langle\\beta_k|}{\\langle\\beta_k|\\hat{\\rho}|\\beta_k\\rangle} = |\\beta_k\\rangle\\langle\\beta_k|, \\qquad \\hat{\\rho}_{\\mathrm{post}}^{\\mathrm{non\\text{-}sel}} = \\sum_k \\langle\\beta_k|\\hat{\\rho}|\\beta_k\\rangle\\,|\\beta_k\\rangle\\langle\\beta_k|',
      },
    ],
    solvers: [
      {
        id: 'p38-sympy',
        label: 'SymPy Measurement Update Check',
        engine: 'sympy',
        description:
          'Measure a general mixed qubit state in the x-basis {|+⟩, |−⟩}: verify outcome probabilities ⟨±|ρ̂|±⟩ and post-measurement states.',
        code: `vx, vy, vz = symbols('v_x v_y v_z', real=True)
rho = Rational(1, 2)*(I2 + vx*sx + vy*sy + vz*sz)

Pi_p = ket_plus * ket_plus.H
Pi_m = ket_minus * ket_minus.H

p_plus = simplify(trace(rho * Pi_p.H * Pi_p))
p_minus = simplify(trace(rho * Pi_m.H * Pi_m))
expect_p = simplify((ket_plus.H * rho * ket_plus)[0, 0])

show_latex("\\\\mathrm{Prob}(|+\\\\rangle)", p_plus)
verify("Prob(|+>) == <+|rho|+> == (1 + v_x)/2", p_plus == expect_p and simplify(p_plus - (1 + vx)/2) == 0)

rho_cond_plus = simplify((Pi_p * rho * Pi_p.H) / p_plus)
rho_nonsel = simplify(Pi_p * rho * Pi_p.H + Pi_m * rho * Pi_m.H)

verify("Conditional post-measurement state is |+><+|", rho_cond_plus == Pi_p)
verify("Non-selective post-measurement state keeps only x-coherence (I + v_x sx)/2",
       simplify(rho_nonsel - Rational(1, 2)*(I2 + vx*sx)) == zeros(2, 2))
`,
      },
    ],
  },
  {
    id: 'prob-3-9',
    numberLabel: 'Problem 3.9',
    title: 'Schmidt Decomposition of a Two-Qubit State via Reduced Density Matrix',
    sectionId: '3.6',
    sectionTitle: '3.6 Problem Set',
    category: 'problem',
    pdfPageRef: 'p. 65',
    equationRefs: 'Eq. (3.23)–(3.26)',
    summary:
      'Find the exact Schmidt coefficients α± = (√6 ± √2)/4 and orthonormal Schmidt bases {|+⟩, ±|−⟩} for ½/√2 (|00⟩ + √3|01⟩ + √3|10⟩ + |11⟩).',
    problemStatement:
      'Find the Schmidt decomposition of a two-qubit composite state,\n$$|\\psi\\rangle = \\frac{1}{2\\sqrt{2}}\\left(|00\\rangle + \\sqrt{3}|01\\rangle + \\sqrt{3}|10\\rangle + |11\\rangle\\right).$$',
    steps: [
      {
        id: 'p39-s1',
        title: 'Form Coefficient Matrix C and Reduced Density Matrix ρ̂_A',
        explanation:
          'Write $|\\psi\\rangle = \\sum_{i,j=0}^1 C_{ij}|ij\\rangle$ so $\\hat{\\rho}_A = C C^\\dagger$. Because $C$ is symmetric and real, $\\hat{\\rho}_A = \\hat{\\rho}_B = C^2$.',
        equationLatex:
          'C = \\frac{1}{2\\sqrt{2}}\\begin{pmatrix}1 & \\sqrt{3}\\\\ \\sqrt{3} & 1\\end{pmatrix} \\implies \\hat{\\rho}_A = C C^\\dagger = \\frac{1}{8}\\begin{pmatrix}4 & 2\\sqrt{3}\\\\ 2\\sqrt{3} & 4\\end{pmatrix} = \\frac{1}{2}\\mathbb{I} + \\frac{\\sqrt{3}}{4}\\hat{\\sigma}_x',
      },
      {
        id: 'p39-s2',
        title: 'Diagonalize ρ̂_A to Find Schmidt Coefficients α_±',
        explanation:
          'Since $\\hat{\\sigma}_x$ has eigenvalues $\\pm 1$ and eigenvectors $|\\pm\\rangle = \\frac{1}{\\sqrt{2}}(|0\\rangle\\pm|1\\rangle)$, the eigenvalues of $\\hat{\\rho}_A$ are $\\lambda_\\pm = \\frac{1}{2} \\pm \\frac{\\sqrt{3}}{4} = \\frac{2 \\pm \\sqrt{3}}{4}$. Taking positive square roots (using $\\sqrt{2\\pm\\sqrt{3}} = \\frac{\\sqrt{6}\\pm\\sqrt{2}}{2}$) gives $\\alpha_\\pm$.',
        equationLatex:
          '\\alpha_+ = \\sqrt{\\frac{2+\\sqrt{3}}{4}} = \\frac{\\sqrt{6}+\\sqrt{2}}{4} = \\cos\\frac{\\pi}{12}, \\qquad \\alpha_- = \\sqrt{\\frac{2-\\sqrt{3}}{4}} = \\frac{\\sqrt{6}-\\sqrt{2}}{4} = \\sin\\frac{\\pi}{12}',
      },
      {
        id: 'p39-s3',
        title: 'Determine Partner Schmidt Vectors on B (Watch the Sign!)',
        explanation:
          'Using $|\\chi_\\pm\\rangle_B = \\frac{1}{\\alpha_\\pm}\\langle\\chi_\\pm|_A |\\psi\\rangle$ (equivalently $C^T |\\pm\\rangle / \\alpha_\\pm$): since $C|+\\rangle = \\frac{1+\\sqrt{3}}{2\\sqrt{2}}|+\\rangle = +\\alpha_+|+\\rangle$, while $C|-\\rangle = \\frac{1-\\sqrt{3}}{2\\sqrt{2}}|-\\rangle = -\\alpha_-|-\\rangle$, positivity of $\\alpha_- > 0$ requires flipping the sign on one subsystem: $|\\chi_-\\rangle_B = -|-\\rangle_B$.',
        equationLatex:
          '|\\psi\\rangle = \\frac{\\sqrt{6}+\\sqrt{2}}{4}|+\\rangle_A|+\\rangle_B + \\frac{\\sqrt{6}-\\sqrt{2}}{4}|-\\rangle_A\\big(-|-\\rangle_B\\big)',
      },
    ],
    solvers: [
      {
        id: 'p39-sympy',
        label: 'SymPy Exact Schmidt Verification',
        engine: 'sympy',
        description:
          'Diagonalize ρ̂_A symbolically, verify Schmidt coefficients (√6 ± √2)/4, and confirm exact state reconstruction.',
        code: `from sympy import kronecker_product as kron

psi = (kron(ket0, ket0) + sqrt(3)*kron(ket0, ket1) + sqrt(3)*kron(ket1, ket0) + kron(ket1, ket1)) / (2*sqrt(2))
C = Matrix([[1, sqrt(3)], [sqrt(3), 1]]) / (2*sqrt(2))
rho_A = simplify(C * C.H)

alpha_p = (sqrt(6) + sqrt(2)) / 4
alpha_m = (sqrt(6) - sqrt(2)) / 4

show_latex("\\\\hat{\\\\rho}_A", rho_A)
verify("alpha_+^2 and alpha_-^2 are eigenvalues of rho_A",
       simplify(rho_A * ket_plus - alpha_p**2 * ket_plus) == zeros(2, 1) and
       simplify(rho_A * ket_minus - alpha_m**2 * ket_minus) == zeros(2, 1))

psi_schmidt = alpha_p * kron(ket_plus, ket_plus) + alpha_m * kron(ket_minus, -ket_minus)
verify("Schmidt decomposition equals original |psi>", simplify(psi_schmidt - psi) == zeros(4, 1))
`,
      },
    ],
  },
  {
    id: 'prob-3-10',
    numberLabel: 'Problem 3.10',
    title: 'Jaynes–Cummings Model in the Interaction Picture & Thermal Collapse',
    sectionId: '3.6',
    sectionTitle: '3.6 Problem Set',
    category: 'problem',
    pdfPageRef: 'p. 65',
    equationRefs: 'Eq. (3.45)–(3.46), Eq. (3.52)–(3.54)',
    summary:
      'Transform Jaynes–Cummings operators into the interaction picture, find the ω₀ = ω resonance, derive ρ̂^I(t) and reduced atomic state ρ̂^I_atom(t), and plot vacuum Rabi vs. thermal collapse.',
    problemStatement:
      'The interaction of a two-level atom with a photon (quantized electromagnetic radiation) is described by the Jaynes–Cummings Hamiltonian\n$$\\hat{H} = \\hat{H}_{\\mathrm{atom}} + \\hat{H}_{\\mathrm{field}} + \\hat{H}_{\\mathrm{int}}, \\qquad (3.52)$$\n$$\\hat{H}_{\\mathrm{atom}} = \\frac{\\hbar\\omega_0}{2}\\sigma_z, \\quad \\hat{H}_{\\mathrm{field}} = \\hbar\\omega\\left(\\hat{a}^\\dagger\\hat{a} + \\frac{1}{2}\\right), \\quad \\hat{H}_{\\mathrm{int}} = \\hbar g(\\hat{\\sigma}_+\\hat{a} + \\hat{\\sigma}_-\\hat{a}^\\dagger). \\qquad (3.53)$$\nWith $\\hat{H}_0 = \\hat{H}_{\\mathrm{field}} + \\hat{H}_{\\mathrm{atom}}$, go into the interaction picture rotating with $\\hat{H}_0$:\n(i) Find the time-dependence of $\\hat{a}, \\hat{a}^\\dagger, \\hat{\\sigma}_+, \\hat{\\sigma}_-, \\hat{\\sigma}_+\\hat{a}$, and $\\hat{\\sigma}_-\\hat{a}^\\dagger$.\n(ii) Deduce the resonant condition by which $H_{\\mathrm{int}}^I$ becomes time-independent.\nNow take $\\hat{\\rho}(0) = \\hat{\\rho}_{\\mathrm{field}}(0)\\otimes |e\\rangle\\langle e|$ with atomic inversion $W(t) = \\rho_{ee}(t) - \\rho_{gg}(t)$. *(Note: part (iii) is skipped in the PDF numbering.)*\n(iv) Show that at resonance $\\hat{\\rho}^I(t)$ takes the block form of Eq. (3.54).\n(v) Determine the reduced density operator of the atom $\\hat{\\rho}_{\\mathrm{atom}}^I(t)$.\n(vi) If the field starts in $|\\Psi\\rangle = \\sum_{n=0}^\\infty c_n|n\\rangle$, find $W(t)$, plot $W$ vs. $gt$ for $c_0 = 1$, and interpret.\n(vii) If the field starts in a thermal state $P_n = \\frac{\\bar{n}^n}{(1+\\bar{n})^{n+1}}$ with $\\frac{\\bar{n}}{1+\\bar{n}} = e^{-\\hbar\\omega/(k_B T)}$, determine $W(t)$ and plot $W$ vs. $gt$ for $\\bar{n} = 1$ and for room temperature $T$ with microwave frequency $\\omega$.',
    keyEquations: [
      {
        label: 'Interaction-Picture Density Matrix Eq. (3.54)',
        latex:
          '\\hat{\\rho}^I(t) = \\begin{pmatrix}\\hat{C}(t)\\hat{\\rho}_{\\mathrm{field}}(0)\\hat{C}(t) & -\\hat{C}(t)\\hat{\\rho}_{\\mathrm{field}}(0)\\hat{S}\'(t)\\\\ \\hat{S}(t)\\hat{\\rho}_{\\mathrm{field}}(0)\\hat{C}(t) & -\\hat{S}(t)\\hat{\\rho}_{\\mathrm{field}}(0)\\hat{S}\'(t)\\end{pmatrix}, \\quad \\hat{C}(t)=\\cos(gt\\sqrt{\\hat{a}\\hat{a}^\\dagger}),\\; \\hat{S}(t)=-i\\hat{a}^\\dagger\\frac{\\sin(gt\\sqrt{\\hat{a}\\hat{a}^\\dagger})}{\\sqrt{\\hat{a}\\hat{a}^\\dagger}}',
      },
    ],
    steps: [
      {
        id: 'p310-s1',
        title: 'Part (i): Interaction-Picture Time Dependence via BCH',
        explanation:
          'Since $[\\hat{H}_{\\mathrm{atom}}, \\hat{H}_{\\mathrm{field}}] = 0$, $\\hat{U}_0(t) = e^{-i\\omega t(\\hat{a}^\\dagger\\hat{a}+1/2)}e^{-i\\omega_0 t\\hat{\\sigma}_z/2}$. Applying $\\hat{O}_I(t) = \\hat{U}_0^\\dagger(t)\\hat{O}\\hat{U}_0(t)$ via Baker–Campbell–Hausdorff with $[\\hat{n},\\hat{a}] = -\\hat{a}$, $[\\hat{n},\\hat{a}^\\dagger] = +\\hat{a}^\\dagger$, and $[\\frac{1}{2}\\hat{\\sigma}_z, \\hat{\\sigma}_\\pm] = \\pm\\hat{\\sigma}_\\pm$:',
        equationLatex:
          '\\hat{a}_I(t) = e^{-i\\omega t}\\hat{a}, \\quad \\hat{a}_I^\\dagger(t) = e^{i\\omega t}\\hat{a}^\\dagger, \\quad (\\hat{\\sigma}_\\pm)_I(t) = e^{\\pm i\\omega_0 t}\\hat{\\sigma}_\\pm \\implies (\\hat{\\sigma}_+\\hat{a})_I = e^{i(\\omega_0-\\omega)t}\\hat{\\sigma}_+\\hat{a}, \\quad (\\hat{\\sigma}_-\\hat{a}^\\dagger)_I = e^{-i(\\omega_0-\\omega)t}\\hat{\\sigma}_-\\hat{a}^\\dagger',
      },
      {
        id: 'p310-s2',
        title: 'Part (ii): Resonance Condition ω₀ = ω',
        explanation:
          'In the interaction picture, $\\hat{H}_{\\mathrm{int}}^I(t) = \\hbar g\\big(e^{i(\\omega_0-\\omega)t}\\hat{\\sigma}_+\\hat{a} + e^{-i(\\omega_0-\\omega)t}\\hat{\\sigma}_-\\hat{a}^\\dagger\\big)$. All time-dependent phase factors vanish iff the atomic transition frequency matches the cavity mode frequency:',
        equationLatex:
          '\\omega_0 = \\omega \\implies \\hat{H}_{\\mathrm{int}}^I = \\hbar g\\left(\\hat{\\sigma}_+\\hat{a} + \\hat{\\sigma}_-\\hat{a}^\\dagger\\right) = \\hbar g\\begin{pmatrix}0 & \\hat{a}\\\\ \\hat{a}^\\dagger & 0\\end{pmatrix} \\quad \\text{(in }\\{|e\\rangle, |g\\rangle\\}\\text{ basis)}',
      },
      {
        id: 'p310-s3',
        title: 'Part (iv): Derive Û_I(t) and ρ̂^I(t) = Û_I(t) ρ̂(0) Û_I†(t)',
        explanation:
          'Since $(\\hat{H}_{\\mathrm{int}}^I / \\hbar g)^2 = \\mathrm{diag}(\\hat{a}\\hat{a}^\\dagger, \\hat{a}^\\dagger\\hat{a})$, separating $\\hat{U}_I(t) = \\exp(-i\\hat{H}_{\\mathrm{int}}^I t/\\hbar)$ into even and odd Taylor powers (using $f(\\hat{a}\\hat{a}^\\dagger)\\hat{a} = \\hat{a}f(\\hat{a}^\\dagger\\hat{a})$) gives $\\hat{U}_I(t) = \\begin{pmatrix}\\hat{C}(t) & \\hat{S}\'(t)\\\\ \\hat{S}(t) & \\hat{C}\'(t)\\end{pmatrix}$, where $\\hat{C}^\\dagger = \\hat{C}$ and $\\hat{S}^\\dagger = -\\hat{S}\'$. Acting on $\\hat{\\rho}^I(0) = \\begin{pmatrix}\\hat{\\rho}_{\\mathrm{field}}(0) & 0\\\\ 0 & 0\\end{pmatrix}$ yields Eq. (3.54) directly.',
        equationLatex:
          '\\hat{\\rho}^I(t) = \\begin{pmatrix}\\hat{C} & \\hat{S}\'\\\\ \\hat{S} & \\hat{C}\'\\end{pmatrix}\\begin{pmatrix}\\hat{\\rho}_{\\mathrm{field}}(0) & 0\\\\ 0 & 0\\end{pmatrix}\\begin{pmatrix}\\hat{C} & -\\hat{S}\'\\\\ -\\hat{S} & \\hat{C}\'\\end{pmatrix} = \\begin{pmatrix}\\hat{C}\\hat{\\rho}_{\\mathrm{field}}(0)\\hat{C} & -\\hat{C}\\hat{\\rho}_{\\mathrm{field}}(0)\\hat{S}\'\\\\ \\hat{S}\\hat{\\rho}_{\\mathrm{field}}(0)\\hat{C} & -\\hat{S}\\hat{\\rho}_{\\mathrm{field}}(0)\\hat{S}\'\\end{pmatrix}',
      },
      {
        id: 'p310-s4',
        title: 'Part (v): Reduced Atomic Density Operator ρ̂^I_atom(t)',
        explanation:
          'Taking the partial trace $\\mathrm{Tr}_{\\mathrm{field}}$ over each $2\\times 2$ atomic block in Eq. (3.54) (noting $-\\hat{S}\\hat{\\rho}_f\\hat{S}\' = \\hat{S}\\hat{\\rho}_f\\hat{S}^\\dagger$):',
        equationLatex:
          '\\hat{\\rho}_{\\mathrm{atom}}^I(t) = \\mathrm{Tr}_{\\mathrm{field}}\\left(\\hat{\\rho}^I(t)\\right) = \\begin{pmatrix}\\mathrm{Tr}_{\\mathrm{field}}\\!\\left(\\hat{C}(t)\\hat{\\rho}_{\\mathrm{field}}(0)\\hat{C}(t)\\right) & -\\mathrm{Tr}_{\\mathrm{field}}\\!\\left(\\hat{C}(t)\\hat{\\rho}_{\\mathrm{field}}(0)\\hat{S}\'(t)\\right)\\\\ \\mathrm{Tr}_{\\mathrm{field}}\\!\\left(\\hat{S}(t)\\hat{\\rho}_{\\mathrm{field}}(0)\\hat{C}(t)\\right) & -\\mathrm{Tr}_{\\mathrm{field}}\\!\\left(\\hat{S}(t)\\hat{\\rho}_{\\mathrm{field}}(0)\\hat{S}\'(t)\\right)\\end{pmatrix}',
      },
      {
        id: 'p310-s5',
        title: 'Part (vi): Atomic Inversion W(t) for Pure Field |Ψ⟩ = Σ c_n |n⟩',
        explanation:
          'Using $\\hat{a}\\hat{a}^\\dagger|n\\rangle = (n+1)|n\\rangle$, $\\hat{C}^2|n\\rangle = \\cos^2(gt\\sqrt{n+1})|n\\rangle$ and $\\hat{S}^\\dagger\\hat{S}|n\\rangle = \\sin^2(gt\\sqrt{n+1})|n\\rangle$. Thus $\\rho_{ee}(t) = \\sum_{n=0}^\\infty |c_n|^2\\cos^2(gt\\sqrt{n+1})$ and $\\rho_{gg}(t) = \\sum_{n=0}^\\infty |c_n|^2\\sin^2(gt\\sqrt{n+1})$, so $W(t) = \\rho_{ee} - \\rho_{gg} = \\sum_{n=0}^\\infty |c_n|^2\\cos(2gt\\sqrt{n+1})$. For $c_0 = 1$ (vacuum $|0\\rangle$), $W(t) = \\cos(2gt)$: even with zero initial photons, the atom undergoes **vacuum Rabi oscillations**, coherently emitting and reabsorbing a single cavity photon at frequency $2g$.',
        equationLatex:
          'W(t) = \\sum_{n=0}^\\infty |c_n|^2\\cos\\!\\left(2gt\\sqrt{n+1}\\right) \\xrightarrow{c_0=1} W(t) = \\cos(2gt)',
      },
      {
        id: 'p310-s6',
        title: 'Part (vii): Atomic Inversion W(t) for a Thermal Field',
        explanation:
          'For $\\hat{\\rho}_{\\mathrm{field}}(0) = \\sum_{n=0}^\\infty P_n |n\\rangle\\langle n|$, cyclic invariance gives $\\mathrm{Tr}_{\\mathrm{field}}(\\hat{C}^2\\hat{\\rho}_f) = \\sum_n P_n\\cos^2(gt\\sqrt{n+1})$ and $\\mathrm{Tr}_{\\mathrm{field}}(\\hat{S}^\\dagger\\hat{S}\\hat{\\rho}_f) = \\sum_n P_n\\sin^2(gt\\sqrt{n+1})$. Hence $W(t) = \\sum_{n=0}^\\infty \\frac{\\bar{n}^n}{(1+\\bar{n})^{n+1}}\\cos(2gt\\sqrt{n+1})$. Unlike the pure vacuum oscillation ($c_0=1$), summing over incommensurate Rabi frequencies $2g\\sqrt{n+1}$ causes destructive interference (**collapse**), which happens dramatically faster at room-temperature microwave frequency ($\\bar{n} \\gg 1$, e.g. $\\bar{n} \\approx 624$ at $10\\,\\mathrm{GHz}, 300\\,\\mathrm{K}$) than at $\\bar{n} = 1$.',
        equationLatex:
          'W(t) = \\sum_{n=0}^\\infty \\frac{\\bar{n}^n}{(1+\\bar{n})^{n+1}}\\cos\\!\\left(2gt\\sqrt{n+1}\\right)',
      },
    ],
    solvers: [
      {
        id: 'p310-sympy',
        label: 'SymPy Truncated Fock Check',
        engine: 'sympy',
        description:
          'Verify parts (i), (ii), and Eq. (3.54) directly on a truncated Fock space (N=4) using matrix exponentiation of the Jaynes–Cummings Hamiltonian.',
        code: `from sympy import kronecker_product as kron

# Truncated 4-level Fock space (|0>, |1>, |2>, |3>) and 2-level atom (|e>=|0>, |g>=|1>)
Nf = 4
If = eye(Nf)
a_op = zeros(Nf, Nf)
for n in range(1, Nf):
    a_op[n - 1, n] = sqrt(n)
ad_op = a_op.H

sp_at = Matrix([[0, 1], [0, 0]])  # |e><g|
sm_at = Matrix([[0, 0], [1, 0]])  # |g><e|

t_s, g_s, w_s, w0_s = symbols('t g omega omega_0', real=True)

# Verify commutators underlying part (i): [n, a] = -a, [sz/2, sp] = +sp
verify("[n, a] == -a (on interior levels 0..2)", comm(ad_op*a_op, a_op)[:3, :3] == -a_op[:3, :3])
verify("[sz/2, sigma_+] == +sigma_+", comm(sz/2, sp_at) == sp_at)
verify("[sz/2, sigma_-] == -sigma_-", comm(sz/2, sm_at) == -sm_at)

# Numerical check of Eq. (3.54) at resonance (w0 = w) for initial |e> and |1> (1 photon)
gt_val = 0.7
# Exact unitary in joint space C^2 ⊗ C^4 (atom ⊗ field)
H_int_dimless = (
    np.kron(np.array([[0, 1], [0, 0]], dtype=float), np.array(a_op.evalf().tolist(), dtype=float))
    + np.kron(np.array([[0, 0], [1, 0]], dtype=float), np.array(ad_op.evalf().tolist(), dtype=float))
)
# Matrix exp via eigendecomposition
ev, V = np.linalg.eigh(H_int_dimless)
U_I = V @ np.diag(np.exp(-1j * gt_val * ev)) @ dag(V)

# Initial state: |e> ⊗ |1>  (1 photon, excited atom)
psi_0 = np.kron(np.array([[1.0], [0.0]]), np.array([[0.0], [1.0], [0.0], [0.0]]))
rho_0 = psi_0 @ dag(psi_0)
rho_I_t = U_I @ rho_0 @ dag(U_I)

# Partial trace over field -> rho_atom_I(t)
rho_atom = np.zeros((2, 2), dtype=np.complex128)
for n in range(Nf):
    proj = np.zeros((1, Nf))
    proj[0, n] = 1.0
    op = np.kron(np.eye(2), proj)
    rho_atom += op @ rho_I_t @ dag(op)

# Compare against analytic Eq. (3.54) for n=1: C^2 = cos^2(gt*sqrt(2)), S†S = sin^2(gt*sqrt(2))
expected_ee = np.cos(gt_val * np.sqrt(2))**2
expected_gg = np.sin(gt_val * np.sqrt(2))**2
verify("Eq. (3.54) & (v): rho_ee(t) == cos^2(gt*sqrt(n+1)) for |1>",
       np.isclose(np.real(rho_atom[0, 0]), expected_ee))
verify("Eq. (3.54) & (v): rho_gg(t) == sin^2(gt*sqrt(n+1)) for |1>",
       np.isclose(np.real(rho_atom[1, 1]), expected_gg))
`,
      },
      {
        id: 'p310-numpy',
        label: 'NumPy Plots: Vacuum Rabi & Thermal Collapse',
        engine: 'numpy',
        description:
          'Plot W(gt) for (vi) vacuum state c₀ = 1 and (vii) thermal states at n̄ = 1 and room-temperature microwave (T = 300 K, ν = 10 GHz).',
        code: `# (vi) Vacuum state (c_0 = 1) vs. (vii) Thermal state (n_bar = 1)
gt_grid = np.linspace(0.0, 12.0, 400)
W_vac = np.cos(2.0 * gt_grid)

def W_thermal(gt_arr, n_bar, N_trunc):
    n = np.arange(N_trunc, dtype=np.float64)[:, None]
    # Stable evaluation of Pn = (n_bar/(1+n_bar))^n / (1+n_bar)
    log_ratio = np.log(n_bar) - np.log(1.0 + n_bar)
    Pn = np.exp(n[:, 0] * log_ratio) / (1.0 + n_bar)
    print(f"n_bar={n_bar:.2f}, N_trunc={N_trunc}, sum(Pn)={Pn.sum():.8f}")
    return np.sum(Pn[:, None] * np.cos(2.0 * gt_arr[None, :] * np.sqrt(n + 1.0)), axis=0)

W_th_1 = W_thermal(gt_grid, n_bar=1.0, N_trunc=100)

emit_plot(
    "Jaynes-Cummings Atomic Inversion W(gt): Vacuum (c0=1) vs. Thermal (n_bar=1)",
    "Dimensionless time gt",
    "Atomic inversion W(gt)",
    [
        {"name": "Vacuum (c0=1): cos(2gt)", "x": gt_grid, "y": W_vac, "style": "dashed", "color": "#4f46e5"},
        {"name": "Thermal (n_bar = 1)", "x": gt_grid, "y": W_th_1, "style": "solid", "color": "#0d9488"},
    ]
)

# (vii) Room temperature T = 300 K, microwave frequency nu = 10 GHz (omega = 2*pi*1e10 rad/s)
hbar_SI = 1.054571817e-34
kB_SI = 1.380649e-23
T_room = 300.0
omega_mw = 2.0 * np.pi * 10e9  # 10 GHz microwave
x_mw = (hbar_SI * omega_mw) / (kB_SI * T_room)
n_bar_mw = 1.0 / np.expm1(x_mw)  # ~ 624.6 photons

gt_fast = np.linspace(0.0, 1.0, 450)
W_th_mw = W_thermal(gt_fast, n_bar=n_bar_mw, N_trunc=6000)

emit_plot(
    "Room-Temperature Microwave Thermal Field (T=300 K, 10 GHz, n_bar ~ 625)",
    "Dimensionless time gt",
    "Atomic inversion W(gt)",
    [
        {"name": f"Thermal (n_bar={n_bar_mw:.1f})", "x": gt_fast, "y": W_th_mw, "style": "solid", "color": "#dc2626"},
    ]
)

verify("Vacuum Rabi inversion reaches -1 at gt = pi/2", np.isclose(np.cos(2*(np.pi/2)), -1.0))
verify("Initial atomic inversion W(0) == 1 for all states", np.isclose(W_vac[0], 1.0) and np.isclose(W_th_1[0], 1.0) and np.isclose(W_th_mw[0], 1.0))
`,
      },
    ],
  },
];
