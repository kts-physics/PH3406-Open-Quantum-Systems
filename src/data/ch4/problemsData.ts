import { NotebookItem } from '../types';

export const CH4_END_OF_CHAPTER_PROBLEMS: NotebookItem[] = [
  {
    id: 'prob-4-1',
    numberLabel: 'Problem 4.1',
    title: 'Decoherence-Free Subspaces (DFS)',
    sectionId: '4.13',
    sectionTitle: '4.13 Problem Set',
    category: 'problem',
    pdfPageRef: 'p. 86',
    equationRefs: 'Eq. (4.47)–(4.48)',
    summary:
      'Analyze symmetry-protected decoherence-free subspaces (Lidar, Chuang & Whaley 1998) when all basis states share identical couplings to every environmental operator Ŝ_α.',
    problemStatement:
      'Consider a general system–environment interaction Hamiltonian\n$$\\hat{H}_{\\text{int}} = \\sum_{\\alpha} \\hat{S}_{\\alpha} \\otimes \\hat{E}_{\\alpha} \\qquad (4.47)$$\nacting on a set of system states $\\{|s_i\\rangle\\}$ satisfying the eigenvalue relations\n$$\\hat{S}_{\\alpha}|s_i\\rangle = \\lambda_i^{(\\alpha)} |s_i\\rangle. \\qquad (4.48)$$\nAssuming $\\hat{H} \\approx \\hat{H}_{\\text{int}}$ (quantum-measurement limit), determine the evolution of an arbitrary superposition $\\left(\\sum_i c_i |s_i\\rangle\\right)|E_0\\rangle$ in two cases:\n(i) $\\lambda_i^{(\\alpha)} = \\lambda^{(\\alpha)}$ is independent of $i$ for every $\\alpha$;\n(ii) $\\lambda_i^{(\\alpha)} \\neq \\lambda_j^{(\\alpha)}$ for at least one $\\alpha$ and $i \\neq j$.',
    steps: [
      {
        id: 'p41-s1',
        title: 'Evaluate Unitary Evolution on Each Basis State |s_i⟩|E₀⟩',
        explanation:
          'Because every $\\hat{S}_\\alpha$ acts diagonally on $|s_i\\rangle$ with eigenvalue $\\lambda_i^{(\\alpha)}$, exponentiating $\\hat{H}_{\\text{int}}$ turns each $\\hat{S}_\\alpha$ into the scalar $\\lambda_i^{(\\alpha)}$ on branch $i$.',
        equationLatex:
          'e^{-i\\hat{H}_{\\text{int}}t/\\hbar}|s_i\\rangle|E_0\\rangle = |s_i\\rangle \\otimes \\exp\\!\\left(-\\frac{it}{\\hbar}\\sum_{\\alpha}\\lambda_i^{(\\alpha)}\\hat{E}_{\\alpha}\\right)|E_0\\rangle \\equiv |s_i\\rangle|E_i(t)\\rangle',
      },
      {
        id: 'p41-s2',
        title: 'Case (i): Equal Eigenvalues λ_i^(α) = λ^(α) ⇒ Decoherence-Free Subspace',
        explanation:
          'When $\\lambda_i^{(\\alpha)} = \\lambda^{(\\alpha)}$ is independent of $i$ for all $\\alpha$, every branch produces the exact same environmental state $|E_i(t)\\rangle = |E(t)\\rangle$. Pulling this common ket outside the sum yields a strict product state with zero $S$–$E$ entanglement and zero decoherence: any superposition inside $\\mathrm{span}\\{|s_i\\rangle\\}$ evolves unitarily as a logical qubit protected from the noise!',
        equationLatex:
          '\\left(\\sum_i c_i |s_i\\rangle\\right)|E_0\\rangle \\longrightarrow \\left(\\sum_i c_i |s_i\\rangle\\right) \\otimes \\exp\\!\\left(-\\frac{it}{\\hbar}\\sum_{\\alpha}\\lambda^{(\\alpha)}\\hat{E}_{\\alpha}\\right)|E_0\\rangle',
      },
      {
        id: 'p41-s3',
        title: 'Case (ii): Distinct Eigenvalues λ_i^(α) ≠ λ_j^(α) ⇒ Entanglement & Decoherence',
        explanation:
          'If $\\lambda_i^{(\\alpha)} \\neq \\lambda_j^{(\\alpha)}$ for some $\\alpha$, the environment evolves into distinct branch states $|E_i(t)\\rangle \\neq |E_j(t)\\rangle$. Tracing out $E$ damps the off-diagonal coherences by $\\langle E_j(t)|E_i(t)\\rangle$, so superpositions decohere into an incoherent mixture in the pointer basis $\\{|s_i\\rangle\\}$.',
        equationLatex:
          '\\hat{\\rho}_S(t) = \\sum_{i,j} c_i c_j^* \\langle E_j(t)|E_i(t)\\rangle |s_i\\rangle\\langle s_j| \\xrightarrow{\\langle E_j|E_i\\rangle \\to \\delta_{ij}} \\sum_i |c_i|^2 |s_i\\rangle\\langle s_i|',
      },
    ],
    solvers: [
      {
        id: 'p41-sympy',
        label: 'SymPy: Two-Qubit Collective Dephasing DFS Verification',
        engine: 'sympy',
        description:
          'Simulate two physical qubits coupled symmetrically to a shared bath via S_z = sigma_z^(1) + sigma_z^(2). Verify that {|01>, |10>} share eigenvalue lambda=0 (DFS, purity stays 1), while {|00>, |11>} have lambda=+/-2 and decohere.',
        code: `from sympy import kronecker_product as kron
theta, alpha, beta = symbols('theta alpha beta', real=True)

# Collective dephasing system operator on 2 qubits: S = sz x I + I x sz
S_coll = kron(sz, I2) + kron(I2, sz)
H_int = kron(S_coll, sx)  # coupled to 1-qubit environment E via sx

# Two logical basis states inside zero-eigenvalue subspace: |01>, |10>
s01 = kron(ket0, ket1)
s10 = kron(ket1, ket0)
# Two basis states outside DFS: |00> (eig +2), |11> (eig -2)
s00 = kron(ket0, ket0)
s11 = kron(ket1, ket1)

verify("S_coll |01> == 0 and S_coll |10> == 0 (equal eigenvalues -> DFS)",
       S_coll * s01 == zeros(4, 1) and S_coll * s10 == zeros(4, 1))
verify("S_coll |00> == +2|00> and S_coll |11> == -2|11> (distinct eigenvalues)",
       S_coll * s00 == 2*s00 and S_coll * s11 == -2*s11)

# Unitary exp(-i * theta * S_coll x sx)
# Since S_coll is diagonal with entries (2, 0, 0, -2), build block-diagonal U directly
U_block = lambda lam: cos(lam*theta)*I2 - I*sin(lam*theta)*sx
U = zeros(8, 8)
eigs = [2, 0, 0, -2]
for idx, lam in enumerate(eigs):
    P = zeros(4, 4)
    P[idx, idx] = 1
    U += kron(P, U_block(lam))

def purity_2q(psi_SE):
    rho_SE = psi_SE * psi_SE.H
    rho_S = zeros(4, 4)
    for k in range(2):
        ek = eye(2)[:, k]
        rho_S += kron(eye(4), ek.H) * rho_SE * kron(eye(4), ek)
    return simplify(trace(rho_S**2))

# Check superposition inside DFS: cos(alpha)|01> + sin(alpha)|10>
psi_dfs = kron(cos(alpha)*s01 + sin(alpha)*s10, ket0)
pur_dfs = purity_2q(U * psi_dfs)

# Check superposition outside DFS: (|00> + |11>)/sqrt(2)
psi_out = kron((s00 + s11)/sqrt(2), ket0)
pur_out = purity_2q(U * psi_out)

show_latex("\\\\mathrm{Purity}_{\\\\mathrm{DFS}}(t)", pur_dfs)
show_latex("\\\\mathrm{Purity}_{\\\\mathrm{non-DFS}}(t)", pur_out)
verify("Any superposition in {|01>, |10>} stays strictly pure (DFS!)", pur_dfs == 1)
verify("Superposition in {|00>, |11>} decoheres to purity 1/2 at theta=pi/8", pur_out.subs(theta, pi/8) == Rational(1, 2))
`,
      },
    ],
  },
  {
    id: 'prob-4-2',
    numberLabel: 'Problem 4.2',
    title: 'Classical Fluctuations vs. Genuine Quantum Decoherence',
    sectionId: '4.13',
    sectionTitle: '4.13 Problem Set',
    category: 'problem',
    pdfPageRef: 'p. 86',
    equationRefs: 'Eq. (4.49)',
    summary:
      'Evaluate the Gaussian ensemble average of a randomly dephased qubit density matrix and explain why classical ensemble averaging mimics decoherence without genuine S–E entanglement.',
    problemStatement:
      'Consider a spin-$1/2$ particle subject to classical stochastic fluctuations that impart a random relative phase $\\phi$, producing the single-realization density matrix\n$$\\hat{\\rho}(\\phi) = \\frac{1}{2}\\begin{pmatrix} 1 & e^{-i\\phi} \\\\ e^{i\\phi} & 1 \\end{pmatrix}. \\qquad (4.49)$$\nSuppose $\\phi$ is Gaussian distributed with mean $\\phi_0$ and variance $\\sigma^2$:\n$$P(\\phi) = \\frac{1}{\\sqrt{2\\pi\\sigma^2}}\\exp\\!\\left[-\\frac{(\\phi - \\phi_0)^2}{2\\sigma^2}\\right].$$\nCompute the ensemble-averaged density matrix $\\langle\\hat{\\rho}\\rangle_{\\phi} = \\int_{-\\infty}^{\\infty} P(\\phi)\\hat{\\rho}(\\phi)\\,d\\phi$, and explain why this damping is not genuine quantum decoherence.',
    steps: [
      {
        id: 'p42-s1',
        title: 'Inspect the Diagonal Elements',
        explanation:
          'The diagonal populations $\\rho_{00} = \\rho_{11} = 1/2$ are independent of $\\phi$, and $P(\\phi)$ is normalized to $1$, so the diagonal entries remain $1/2$.',
        equationLatex:
          '\\langle \\rho_{00} \\rangle_{\\phi} = \\langle \\rho_{11} \\rangle_{\\phi} = \\frac{1}{2}\\int_{-\\infty}^{\\infty} P(\\phi)\\,d\\phi = \\frac{1}{2}',
      },
      {
        id: 'p42-s2',
        title: 'Evaluate the Gaussian Integral for the Off-Diagonal Elements',
        explanation:
          'Shift variables $\\delta = \\phi - \\phi_0$ and complete the square in the exponent for $\\langle e^{\\mp i\\phi} \\rangle_{\\phi}$.',
        equationLatex:
          '\\int_{-\\infty}^{\\infty} \\frac{e^{-(\\phi-\\phi_0)^2/(2\\sigma^2)}}{\\sqrt{2\\pi\\sigma^2}} e^{\\mp i\\phi}\\,d\\phi = e^{\\mp i\\phi_0}\\int_{-\\infty}^{\\infty} \\frac{e^{-\\delta^2/(2\\sigma^2) \\mp i\\delta}}{\\sqrt{2\\pi\\sigma^2}}\\,d\\delta = e^{\\mp i\\phi_0 - \\sigma^2/2}',
      },
      {
        id: 'p42-s3',
        title: 'Assemble ⟨ρ̂⟩_φ and Interpret Physically',
        explanation:
          'Multiplying by $1/2$ gives the ensemble-averaged density matrix. Although the off-diagonal terms decay exponentially as $e^{-\\sigma^2/2}$ (so $\\mathrm{Tr}(\\langle\\hat{\\rho}\\rangle_\\phi^2) = \\frac{1}{2}(1 + e^{-\\sigma^2}) < 1$), this is classical ensemble dephasing due to ignorance of $\\phi$ across trials—not genuine quantum decoherence, because every individual qubit undergoes purely unitary evolution with $\\mathrm{Tr}(\\hat{\\rho}(\\phi)^2) = 1$ and no entanglement with a quantum environment.',
        equationLatex:
          '\\langle\\hat{\\rho}\\rangle_{\\phi} = \\frac{1}{2}\\begin{pmatrix} 1 & e^{-i\\phi_0 - \\sigma^2/2} \\\\ e^{i\\phi_0 - \\sigma^2/2} & 1 \\end{pmatrix}',
      },
    ],
    solvers: [
      {
        id: 'p42-hybrid',
        label: 'SymPy Exact Integral + NumPy Monte Carlo Plot',
        engine: 'hybrid',
        description:
          'Compute the exact Gaussian integral symbolically in SymPy and validate against a Monte Carlo ensemble of 15,000 random phase trajectories while plotting off-diagonal coherence decay vs. sigma.',
        code: `from sympy import integrate, oo
phi, phi0 = symbols('phi phi_0', real=True)
sigma_s = symbols('sigma', positive=True)

P = exp(-(phi - phi0)**2 / (2*sigma_s**2)) / sqrt(2*pi*sigma_s**2)
rho01_avg = simplify(integrate(P * Rational(1, 2) * exp(-I*phi), (phi, -oo, oo)))
rho10_avg = simplify(integrate(P * Rational(1, 2) * exp(I*phi), (phi, -oo, oo)))

show_latex("\\\\langle \\\\rho_{01} \\\\rangle_\\\\phi", rho01_avg)
verify("Exact Gaussian average equals (1/2)*exp(-i*phi_0 - sigma^2/2)",
       simplify(rho01_avg - Rational(1, 2)*exp(-I*phi0 - sigma_s**2/2)) == 0)

# Single-shot purity vs Monte Carlo ensemble purity
rng = np.random.default_rng(7)
sigmas = np.linspace(0.0, 3.0, 50)
mc_coh = []
exact_coh = 0.5 * np.exp(-0.5 * sigmas**2)
single_purities = []

for s in sigmas:
    phis = rng.normal(0.5, s, size=15000) if s > 0 else np.full(15000, 0.5)
    mc_coh.append(np.abs(np.mean(0.5 * np.exp(-1j * phis))))
    # Every single realization has |rho_01| = 0.5 -> purity = 1.0
    rho_single = 0.5 * np.array([[1.0, np.exp(-1j*phis[0])], [np.exp(1j*phis[0]), 1.0]])
    single_purities.append(float(np.real(np.trace(rho_single @ rho_single))))

verify("Every single realization stays pure (purity == 1)", np.allclose(single_purities, 1.0))
verify("Monte Carlo ensemble matches 0.5*exp(-sigma^2/2) within 0.01", np.max(np.abs(np.array(mc_coh) - exact_coh)) < 0.01)

emit_plot(
    "Ensemble Dephasing vs. Single-Shot Coherence (Problem 4.2)",
    "Phase standard deviation sigma",
    "Coherence magnitude |rho_01|",
    [
        {"name": "Exact ensemble |<rho_01>| = 0.5 exp(-sigma^2/2)", "x": sigmas.tolist(), "y": exact_coh.tolist(), "color": "#2563eb"},
        {"name": "Monte Carlo (15,000 realizations)", "x": sigmas.tolist(), "y": mc_coh, "color": "#0d9488"},
        {"name": "Single-realization |rho_01(phi)| = 0.5 (pure!)", "x": sigmas.tolist(), "y": [0.5]*len(sigmas), "color": "#64748b"},
    ]
)
`,
      },
    ],
  },
];
