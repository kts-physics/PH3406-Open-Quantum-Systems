import { NotebookItem } from '../types';

export const CH2_END_OF_CHAPTER_PROBLEMS: NotebookItem[] = [
  {
    id: 'prob-2-1',
    numberLabel: 'Problem 2.1',
    title: 'Prove by Contradiction That the Bell States Are Entangled',
    sectionId: '2.9',
    sectionTitle: '2.9 Problem Set',
    category: 'problem',
    pdfPageRef: 'p. 50',
    equationRefs: 'Eq. (2.15)–(2.16)',
    summary:
      'Show that none of the four Bell states |Φ±⟩, |Ψ±⟩ can be factored into a tensor product |ψ⟩_A ⊗ |ϕ⟩_B.',
    problemStatement:
      'Prove by contradiction, that the Bell states are entangled states, i.e. they cannot be written as tensor products of sub-system states.',
    keyEquations: [
      {
        label: 'Bell States',
        latex:
          '|\\Phi^\\pm\\rangle = \\frac{1}{\\sqrt{2}}(|00\\rangle \\pm |11\\rangle), \\qquad |\\Psi^\\pm\\rangle = \\frac{1}{\\sqrt{2}}(|01\\rangle \\pm |10\\rangle)',
      },
    ],
    steps: [
      {
        id: 'p21-s1',
        title: 'Assume a General Separable Tensor Product Ansatz',
        explanation:
          'Suppose for contradiction that a Bell state can be written as $|\\psi\\rangle_A \\otimes |\\phi\\rangle_B$, where $|\\psi\\rangle_A = a|0\\rangle_A + b|1\\rangle_A$ and $|\\phi\\rangle_B = c|0\\rangle_B + d|1\\rangle_B$ for complex coefficients $a, b, c, d$.',
        equationLatex:
          '|\\psi\\rangle_A \\otimes |\\phi\\rangle_B = ac|00\\rangle + ad|01\\rangle + bc|10\\rangle + bd|11\\rangle',
      },
      {
        id: 'p21-s2',
        title: 'Contradiction for |Φ±⟩ = (|00⟩ ± |11⟩)/√2',
        explanation:
          'Equating coefficients with $|\\Phi^\\pm\\rangle$ requires $ac = 1/\\sqrt{2}$, $bd = \\pm 1/\\sqrt{2}$, and $ad = bc = 0$. Since $ad = 0$, either $a = 0$ or $d = 0$; however $a = 0 \\implies ac = 0 \\neq 1/\\sqrt{2}$, and $d = 0 \\implies bd = 0 \\neq \\pm 1/\\sqrt{2}$. Contradiction!',
        equationLatex:
          '(ac)(bd) = \\pm\\frac{1}{2} \\neq 0 = (ad)(bc)',
      },
      {
        id: 'p21-s3',
        title: 'Contradiction for |Ψ±⟩ = (|01⟩ ± |10⟩)/√2',
        explanation:
          'Equating coefficients with $|\\Psi^\\pm\\rangle$ requires $ad = 1/\\sqrt{2}$, $bc = \\pm 1/\\sqrt{2}$, and $ac = bd = 0$. Since $ac = 0$, either $a = 0$ (making $ad = 0$) or $c = 0$ (making $bc = 0$), contradicting $ad = 1/\\sqrt{2}$ and $bc = \\pm 1/\\sqrt{2}$. Thus all four Bell states are entangled.',
        equationLatex:
          '(ac)(bd) = 0 \\neq \\pm\\frac{1}{2} = (ad)(bc)',
      },
    ],
    solvers: [
      {
        id: 'p21-sympy',
        label: 'SymPy Separability Determinant',
        engine: 'sympy',
        description:
          'Prove symbolically that every separable state has vanishing 2×2 coefficient determinant ac·bd − ad·bc = 0, whereas all four Bell states have |det| = 1/2.',
        code: `from sympy import kronecker_product as kron

a, b, c, d = symbols('a b c d')
psi_prod = kron(Matrix([a, b]), Matrix([c, d]))
M_prod = Matrix([[psi_prod[0], psi_prod[1]], [psi_prod[2], psi_prod[3]]])

show_latex("M_{\\\\mathrm{product}}", M_prod)
verify("Every product state satisfies det(M) == 0", simplify(det(M_prod)) == 0)

k00, k01, k10, k11 = kron(ket0, ket0), kron(ket0, ket1), kron(ket1, ket0), kron(ket1, ket1)
bells = {
    "Phi+": (k00 + k11)/sqrt(2),
    "Phi-": (k00 - k11)/sqrt(2),
    "Psi+": (k01 + k10)/sqrt(2),
    "Psi-": (k01 - k10)/sqrt(2),
}

for name, st in bells.items():
    M_bell = Matrix([[st[0], st[1]], [st[2], st[3]]])
    d_val = simplify(det(M_bell))
    print(f"|{name}>: det(M) = {d_val} != 0")
    verify(f"|{name}⟩ cannot factor (|det(M)| = 1/2 != 0)", Abs(d_val) == Rational(1, 2))
`,
      },
      {
        id: 'p21-numpy',
        label: 'NumPy Schmidt SVD Check',
        engine: 'numpy',
        description:
          'Compute the Schmidt coefficients of all four Bell states via SVD and confirm Schmidt number 2.',
        code: `bell_vectors = {
    "Phi+": np.array([1, 0, 0, 1], dtype=float) / np.sqrt(2),
    "Phi-": np.array([1, 0, 0, -1], dtype=float) / np.sqrt(2),
    "Psi+": np.array([0, 1, 1, 0], dtype=float) / np.sqrt(2),
    "Psi-": np.array([0, 1, -1, 0], dtype=float) / np.sqrt(2),
}

for name, vec in bell_vectors.items():
    _, s, _ = np.linalg.svd(vec.reshape(2, 2))
    print(f"|{name}> Schmidt coefficients: {np.round(s, 6)}")
    verify(f"|{name}⟩ has Schmidt number 2 (α1=α2=1/√2)", np.allclose(s, [1/np.sqrt(2), 1/np.sqrt(2)]))
`,
      },
    ],
  },
  {
    id: 'prob-2-2',
    numberLabel: 'Problem 2.2',
    title: 'CHSH Inequality for an Un-Entangled Product State',
    sectionId: '2.9',
    sectionTitle: '2.9 Problem Set',
    category: 'problem',
    pdfPageRef: 'p. 50',
    equationRefs: 'Eq. (2.26), (2.29)',
    summary:
      'Prove that the CHSH inequality |⟨S⟩| ≤ 2 can never be violated by the separable product state |Ψ⟩ = |↑⟩_A |↑⟩_B for any detector axes.',
    problemStatement:
      'We assumed an entangled pair of particles in the calculation of the CHSH quantity $S$. Is the CHSH inequality violated for a pair of particles that is not entangled, e.g. $|\\Psi\\rangle = |\\uparrow\\rangle_A|\\uparrow\\rangle_B$?',
    steps: [
      {
        id: 'p22-s1',
        title: 'Compute Single-Particle Expectation Values',
        explanation:
          'For any unit axis $\\hat{i} = (\\sin\\theta_i\\cos\\phi_i, \\sin\\theta_i\\sin\\phi_i, \\cos\\theta_i)^T$, $\\sigma_i = \\sin\\theta_i\\cos\\phi_i\\,\\sigma_x + \\sin\\theta_i\\sin\\phi_i\\,\\sigma_y + \\cos\\theta_i\\,\\sigma_z$. Since $\\langle\\uparrow|\\sigma_x|\\uparrow\\rangle = \\langle\\uparrow|\\sigma_y|\\uparrow\\rangle = 0$ and $\\langle\\uparrow|\\sigma_z|\\uparrow\\rangle = 1$, each single-qubit expectation reduces to $\\cos\\theta_i$.',
        equationLatex:
          '\\langle\\uparrow|\\sigma_i|\\uparrow\\rangle = \\cos\\theta_i',
      },
      {
        id: 'p22-s2',
        title: 'Factorize the Joint Correlations',
        explanation:
          'On the product state $|\\Psi\\rangle = |\\uparrow\\rangle_A|\\uparrow\\rangle_B$, joint operator expectations factorize strictly into the product of subsystem expectations—matching the locality condition $\\langle ab\\rangle = \\langle a\\rangle\\langle b\\rangle$.',
        equationLatex:
          '\\langle\\Psi|\\sigma_i^A\\sigma_j^B|\\Psi\\rangle = \\langle\\uparrow_A|\\sigma_i^A|\\uparrow_A\\rangle\\langle\\uparrow_B|\\sigma_j^B|\\uparrow_B\\rangle = \\cos\\theta_i\\cos\\theta_j',
      },
      {
        id: 'p22-s3',
        title: 'Bound |⟨S⟩| by Triangle Inequality',
        explanation:
          'Let $x = \\cos\\theta_a \\in [-1, 1]$ and $y = \\cos\\theta_{a\'} \\in [-1, 1]$. Since $|\\cos\\theta_b| \\le 1$ and $|\\cos\\theta_{b\'}| \\le 1$, the triangle inequality gives $|\\langle S\\rangle| \\le |x+y| + |y-x| = 2\\max(|x|,|y|) \\le 2$. Hence the CHSH inequality is **never** violated for $|\\uparrow\\rangle_A|\\uparrow\\rangle_B$ (or for any product state).',
        equationLatex:
          '|\\langle S\\rangle| = |(x+y)\\cos\\theta_b + (y-x)\\cos\\theta_{b\'}| \\le |x+y| + |y-x| \\le 2',
      },
    ],
    visualizer: {
      type: 'bell-chsh',
      bellPreset: 'product',
      caption:
        'Explore the product state |↑⟩|↑⟩ in BellChshLab: ⟨S⟩ never escapes the [-2, +2] local-hidden-variable band at any angle θ.',
    },
    solvers: [
      {
        id: 'p22-sympy',
        label: 'SymPy Product Factorization',
        engine: 'sympy',
        description:
          'Compute ⟨↑↑|S_op|↑↑⟩ symbolically for arbitrary 3D detector angles and verify the algebraic factorization.',
        code: `from sympy import kronecker_product as kron

ta, tap, tb, tbp = symbols('theta_a theta_ap theta_b theta_bp', real=True)
pa, pap, pb, pbp = symbols('phi_a phi_ap phi_b phi_bp', real=True)

def sig(t, p):
    return sin(t)*cos(p)*sx + sin(t)*sin(p)*sy + cos(t)*sz

psi_uu = kron(ket0, ket0)
S_op = (
    kron(sig(ta, pa), sig(tb, pb))
    + kron(sig(tap, pap), sig(tbp, pbp))
    + kron(sig(tap, pap), sig(tb, pb))
    - kron(sig(ta, pa), sig(tbp, pbp))
)

exp_S = simplify((psi_uu.H * S_op * psi_uu)[0, 0])
expected = (cos(ta) + cos(tap))*cos(tb) + (cos(tap) - cos(ta))*cos(tbp)

show_latex("\\\\langle \\\\uparrow\\\\uparrow | S_{\\\\mathrm{op}} | \\\\uparrow\\\\uparrow \\\\rangle", exp_S)
verify("⟨S⟩ equals (cos θa + cos θa′)cos θb + (cos θa′ - cos θa)cos θb′", simplify(exp_S - expected) == 0)
`,
      },
      {
        id: 'p22-numpy',
        label: 'NumPy Monte Carlo Search & Plot',
        engine: 'numpy',
        description:
          'Search 20,000 random 3D detector sets for |↑⟩|↑⟩ to confirm max |⟨S⟩| ≤ 2, and plot the Fig. 2.3 sweep.',
        code: `rng = np.random.default_rng(123)
psi_uu = np.array([1, 0, 0, 0], dtype=complex)

# 20,000 random unit-vector 4-tuples (a, a', b, b')
dirs = rng.normal(size=(20000, 4, 3))
dirs /= np.linalg.norm(dirs, axis=2, keepdims=True)
za, zap, zb, zbp = dirs[:, 0, 2], dirs[:, 1, 2], dirs[:, 2, 2], dirs[:, 3, 2]
S_rand = za*zb + zap*zbp + zap*zb - za*zbp

max_S = np.max(np.abs(S_rand))
print(f"Max |<S>| over 20,000 random 3D axis tuples for |↑↑⟩: {max_S:.6f}")
verify("CHSH inequality |<S>| <= 2 never violated for |↑↑⟩", max_S <= 2.0 + 1e-12)

# Plot Fig. 2.3 sweep (b=0, a=-theta, a'=theta, b'=2*theta)
thetas = np.linspace(0, 2*np.pi, 361)
S_fig23 = (np.cos(-thetas) + np.cos(thetas))*1.0 + (np.cos(thetas) - np.cos(-thetas))*np.cos(2*thetas)
emit_plot(
    "Problem 2.2: Product State |↑⟩|↑⟩ CHSH Value (Bounded in [-2, +2])",
    "Angle θ (rad)",
    "⟨S⟩",
    [
        {"name": "⟨S⟩ for |↑⟩|↑⟩", "x": thetas, "y": S_fig23, "style": "solid", "color": "#059669"},
        {"name": "Bell Bound (+2)", "x": thetas, "y": np.full_like(thetas, 2.0), "style": "dashed", "color": "#dc2626"},
        {"name": "Bell Bound (-2)", "x": thetas, "y": np.full_like(thetas, -2.0), "style": "dashed", "color": "#dc2626"},
    ]
)
`,
      },
    ],
  },
  {
    id: 'prob-2-3',
    numberLabel: 'Problem 2.3',
    title: 'CHSH Inequality Violation for the Bell State |Φ⁺⟩',
    sectionId: '2.9',
    sectionTitle: '2.9 Problem Set',
    category: 'problem',
    pdfPageRef: 'p. 50',
    equationRefs: 'Eq. (2.15), (2.26)',
    summary:
      'Derive the co-planar spin correlation ⟨Φ⁺|σ_i^A σ_j^B|Φ⁺⟩ = +cos(θ_i − θ_j) and verify maximal CHSH violation +2√2 > 2.',
    problemStatement:
      'Check that the CHSH inequality can be violated by quantum mechanics, for another Bell state, the $|\\Phi^+\\rangle = \\frac{1}{\\sqrt{2}}(|\\uparrow\\rangle_A|\\uparrow\\rangle_B + |\\downarrow\\rangle_A|\\downarrow\\rangle_B)$.',
    steps: [
      {
        id: 'p23-s1',
        title: 'Evaluate Pauli Pair Expectations on |Φ⁺⟩',
        explanation:
          'Using $\\sigma_z|\\uparrow\\rangle = |\\uparrow\\rangle$, $\\sigma_z|\\downarrow\\rangle = -|\\downarrow\\rangle$, and $\\sigma_x|\\uparrow\\rangle = |\\downarrow\\rangle$, $\\sigma_x|\\downarrow\\rangle = |\\uparrow\\rangle$, we obtain the expectation values in the $x$-$z$ plane ($\\phi = 0$). (Notice $\\langle\\Phi^+|\\sigma_x^A\\sigma_x^B|\\Phi^+\\rangle = +1$, unlike $-1$ for $|\\Psi^-\\rangle$.)',
        equationLatex:
          '\\langle\\Phi^+|\\sigma_z^A\\sigma_z^B|\\Phi^+\\rangle = +1, \\quad \\langle\\Phi^+|\\sigma_x^A\\sigma_x^B|\\Phi^+\\rangle = +1, \\quad \\langle\\Phi^+|\\sigma_z^A\\sigma_x^B|\\Phi^+\\rangle = \\langle\\Phi^+|\\sigma_x^A\\sigma_z^B|\\Phi^+\\rangle = 0',
      },
      {
        id: 'p23-s2',
        title: 'Calculate ⟨σ_i^A σ_j^B⟩ for Axes in the x–z Plane',
        explanation:
          'For $\\sigma_i = \\cos\\theta_i\\,\\sigma_z + \\sin\\theta_i\\,\\sigma_x$ and $\\sigma_j = \\cos\\theta_j\\,\\sigma_z + \\sin\\theta_j\\,\\sigma_x$, taking the expectation value on $|\\Phi^+\\rangle$ gives $+\\cos(\\theta_i - \\theta_j) = +\\cos\\theta_{ij}$ (opposite sign to Eq. (2.20) for the singlet).',
        equationLatex:
          '\\langle\\Phi^+|\\sigma_i^A\\sigma_j^B|\\Phi^+\\rangle = \\cos\\theta_i\\cos\\theta_j + \\sin\\theta_i\\sin\\theta_j = +\\cos(\\theta_i - \\theta_j)',
      },
      {
        id: 'p23-s3',
        title: 'Choose Optimal Angles & Demonstrate Violation',
        explanation:
          'With the Fig. 2.3 co-planar arrangement in the $x$-$z$ plane ($\\theta_a = -\\theta, \\theta_b = 0, \\theta_{a\'} = \\theta, \\theta_{b\'} = 2\\theta$), $\\langle S\\rangle_{\\Phi^+}(\\theta) = 3\\cos\\theta - \\cos(3\\theta)$. At $\\theta = \\pi/4$ (i.e., $a = -45^\\circ, b = 0^\\circ, a\' = +45^\\circ, b\' = +90^\\circ$), $\\langle S\\rangle_{\\Phi^+} = 4/\\sqrt{2} = +2\\sqrt{2} \\approx +2.828 > 2$, violating the CHSH inequality maximally.',
        equationLatex:
          '\\langle S\\rangle_{\\Phi^+}\!\\left(\\frac{\\pi}{4}\\right) = \\cos\\!\\left(\\frac{\\pi}{4}\\right) + \\cos\\!\\left(\\frac{\\pi}{4}\\right) + \\cos\\!\\left(\\frac{\\pi}{4}\\right) - \\cos\\!\\left(\\frac{3\\pi}{4}\\right) = 2\\sqrt{2} > 2',
      },
    ],
    visualizer: {
      type: 'bell-chsh',
      bellPreset: 'phi-plus',
      caption:
        'BellChshLab preset to |Φ⁺⟩: observe ⟨S⟩(θ) = 3cos θ − cos 3θ reaching the Tsirelson peak +2√2 at θ = 45° and −2√2 at θ = 135°.',
    },
    solvers: [
      {
        id: 'p23-sympy',
        label: 'SymPy |Φ⁺⟩ Correlation & Peak',
        engine: 'sympy',
        description:
          'Verify ⟨Φ⁺|σ_i^A σ_j^B|Φ⁺⟩ = cos(θ_i - θ_j) in the x-z plane and evaluate ⟨S⟩ at θ = π/4.',
        code: `from sympy import kronecker_product as kron

ti, tj, th = symbols('theta_i theta_j theta', real=True)
phi_p = (kron(ket0, ket0) + kron(ket1, ket1)) / sqrt(2)

def sig_xz(ang):
    return sin(ang)*sx + cos(ang)*sz

corr = simplify((phi_p.H * kron(sig_xz(ti), sig_xz(tj)) * phi_p)[0, 0])
show_latex("\\\\langle \\\\Phi^+ | \\\\sigma_i^A \\\\sigma_j^B | \\\\Phi^+ \\\\rangle", corr)
verify("⟨Φ+| σi_A σj_B |Φ+⟩ == cos(θi - θj)", simplify(corr - cos(ti - tj)) == 0)

# Co-planar Fig. 2.3 geometry: a = -theta, b = 0, a' = theta, b' = 2*theta
S_op = (
    kron(sig_xz(-th), sig_xz(0))
    + kron(sig_xz(th), sig_xz(2*th))
    + kron(sig_xz(th), sig_xz(0))
    - kron(sig_xz(-th), sig_xz(2*th))
)
S_phi_p = simplify((phi_p.H * S_op * phi_p)[0, 0])
show_latex("\\\\langle S \\\\rangle_{\\\\Phi^+}(\\\\theta)", S_phi_p)

peak = simplify(S_phi_p.subs(th, pi/4))
verify("At θ = π/4, ⟨S⟩_Φ+ == +2*sqrt(2) > 2", simplify(peak - 2*sqrt(2)) == 0)
print(f"Peak CHSH value for |Φ+⟩ at θ = π/4: {float(peak.evalf()):.6f}")
`,
      },
      {
        id: 'p23-numpy',
        label: 'NumPy CHSH Curve Plot',
        engine: 'numpy',
        description:
          'Plot ⟨S⟩ for |Φ⁺⟩ over θ ∈ [0, 2π] and verify maximal CHSH violation at θ = π/4.',
        code: `thetas = np.linspace(0, 2*np.pi, 361)
S_phi_p = 3*np.cos(thetas) - np.cos(3*thetas)

emit_plot(
    "Problem 2.3: CHSH Correlation ⟨S⟩ for |Φ⁺⟩ vs. Bell Bounds ±2",
    "Angle θ (rad)",
    "⟨S⟩",
    [
        {"name": "⟨S⟩ for |Φ⁺⟩ = 3cos(θ) - cos(3θ)", "x": thetas, "y": S_phi_p, "style": "solid", "color": "#7c3aed"},
        {"name": "Bell Bound (+2)", "x": thetas, "y": np.full_like(thetas, 2.0), "style": "dashed", "color": "#dc2626"},
        {"name": "Bell Bound (-2)", "x": thetas, "y": np.full_like(thetas, -2.0), "style": "dashed", "color": "#dc2626"},
    ]
)

idx_max = int(np.argmax(S_phi_p))
print(f"Max ⟨S⟩ = {S_phi_p[idx_max]:.4f} at θ = {np.degrees(thetas[idx_max]):.1f}°")
verify("CHSH inequality violated (max = 2√2 > 2)", np.isclose(np.max(S_phi_p), 2*np.sqrt(2), atol=1e-4))
`,
      },
    ],
  },
];
