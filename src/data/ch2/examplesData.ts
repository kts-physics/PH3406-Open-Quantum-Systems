import { NotebookItem } from '../types';

export const CH2_WORKED_EXAMPLES: NotebookItem[] = [
  {
    id: 'ex-2-1',
    numberLabel: 'Example 2.1',
    title: 'Singlet State |Ψ⁻⟩ in the x-Basis',
    sectionId: '2.4',
    sectionTitle: '2.4 Einstein-Bohr Debates',
    category: 'example',
    pdfPageRef: 'p. 43',
    equationRefs: 'Eq. (2.17)',
    summary:
      'Transform the spin singlet Bell state |Ψ⁻⟩ into the σ_x eigenbasis |±⟩ to show why x-measurements also exhibit perfect anti-correlation.',
    problemStatement:
      'To see why an observation of $\\sigma_x$ will also give anti-correlations, express the Bell state $|\\Psi^-\\rangle$ in the $x$-basis, i.e., in the basis of $|\\pm\\rangle = \\frac{1}{\\sqrt{2}}(|\\uparrow\\rangle \\pm |\\downarrow\\rangle)$.',
    steps: [
      {
        id: 'ex21-s1',
        title: 'Invert the x-Basis Definitions',
        explanation:
          'Adding and subtracting $|+\\rangle = \\frac{1}{\\sqrt{2}}(|\\uparrow\\rangle + |\\downarrow\\rangle)$ and $|-\\rangle = \\frac{1}{\\sqrt{2}}(|\\uparrow\\rangle - |\\downarrow\\rangle)$ expresses the $z$-basis states $|\\uparrow\\rangle, |\\downarrow\\rangle$ in terms of $|+\\rangle, |-\\rangle$.',
        equationLatex:
          '|\\uparrow\\rangle = \\frac{1}{\\sqrt{2}}(|+\\rangle + |-\\rangle), \\qquad |\\downarrow\\rangle = \\frac{1}{\\sqrt{2}}(|+\\rangle - |-\\rangle)',
      },
      {
        id: 'ex21-s2',
        title: 'Substitute into |Ψ⁻⟩ and Expand Tensor Products',
        explanation:
          'Substitute the expressions for subsystems A and B into $|\\Psi^-\\rangle = \\frac{1}{\\sqrt{2}}(|\\uparrow\\rangle_A|\\downarrow\\rangle_B - |\\downarrow\\rangle_A|\\uparrow\\rangle_B)$ and expand bilinearity of $\\otimes$.',
        equationLatex:
          '|\\Psi^-\\rangle = \\frac{1}{2\\sqrt{2}}\\Big[(|+\\rangle_A + |-\\rangle_A)(|+\\rangle_B - |-\\rangle_B) - (|+\\rangle_A - |-\\rangle_A)(|+\\rangle_B + |-\\rangle_B)\\Big]',
      },
      {
        id: 'ex21-s3',
        title: 'Cancel Symmetric Terms and Conclude Anti-Correlation',
        explanation:
          'The $|+\\rangle_A|+\\rangle_B$ and $|-\\rangle_A|-\\rangle_B$ terms cancel identically, leaving only anti-correlated pairs (up to an overall global minus sign of no physical consequence). Measuring $\\sigma_x^A = +1$ guarantees $\\sigma_x^B = -1$, and vice versa.',
        equationLatex:
          '|\\Psi^-\\rangle = -\\frac{1}{\\sqrt{2}}\\left(|+\\rangle_A|-\\rangle_B - |-\\rangle_A|+\\rangle_B\\right)',
      },
    ],
    solvers: [
      {
        id: 'ex21-sympy',
        label: 'SymPy Basis Transform',
        engine: 'sympy',
        description:
          'Compute the expansion coefficients of |Ψ⁻⟩ in the {|++⟩, |+−⟩, |−+⟩, |−−⟩} basis and verify perfect σ_x anti-correlation.',
        code: `from sympy import kronecker_product as kron

psi_m = (kron(ket0, ket1) - kron(ket1, ket0)) / sqrt(2)

# Unitary basis change H maps |0> -> |+>, |1> -> |->
H_gate = Matrix([[1, 1], [1, -1]]) / sqrt(2)
# Coefficients in the x-basis: (H† ⊗ H†)|Ψ⁻⟩
coeffs_x = simplify(kron(H_gate.H, H_gate.H) * psi_m)

show_latex("\\\\text{Amplitudes in } \\\\{|++\\\\rangle, |+-\\\\rangle, |-+\\\\rangle, |--\\\\rangle\\\\}", coeffs_x)

expected = Matrix([0, -1/sqrt(2), 1/sqrt(2), 0])
verify("|Ψ⁻⟩ in x-basis equals -( |+-⟩ - |-+⟩ )/sqrt(2)", coeffs_x == expected)

# Confirm perfect anti-correlation for σx measurements
corr_xx = simplify((psi_m.H * kron(sx, sx) * psi_m)[0, 0])
verify("⟨Ψ⁻| σx_A σx_B |Ψ⁻⟩ == -1", corr_xx == -1)
`,
      },
    ],
  },
  {
    id: 'ex-2-2',
    numberLabel: 'Example 2.2',
    title: 'General Spin Correlations ⟨σ_i^A σ_j^B⟩ for the Singlet',
    sectionId: '2.4',
    sectionTitle: '2.4 Einstein-Bohr Debates',
    category: 'example',
    pdfPageRef: 'p. 44',
    equationRefs: 'Eq. (2.20)',
    summary:
      'Generalize Eq. (2.19) to arbitrary detector axes (a, a′, b, b′) on the singlet state |Ψ⁻⟩ and derive ⟨σ_i^A σ_j^B⟩ = −cos θ_ij.',
    problemStatement:
      'Show by the same analysis that quantum mechanics predicts\n$$\\begin{cases} \\langle\\sigma_a^A\\sigma_b^B\\rangle \\equiv \\langle ab\\rangle = -\\cos\\theta_{ab} \\\\ \\langle\\sigma_{a\'}^A\\sigma_{b\'}^B\\rangle \\equiv \\langle a\'b\'\\rangle = -\\cos\\theta_{a\'b\'} \\\\ \\langle\\sigma_a^A\\sigma_{b\'}^B\\rangle \\equiv \\langle ab\'\\rangle = -\\cos\\theta_{ab\'} \\\\ \\langle\\sigma_{a\'}^A\\sigma_b^B\\rangle \\equiv \\langle a\'b\\rangle = -\\cos\\theta_{a\'b} \\end{cases}$$\nwhere $\\theta_{ij}$ is the angle between unit axes $\\hat{i}$ and $\\hat{j}$.',
    steps: [
      {
        id: 'ex22-s1',
        title: 'Rotational Invariance of the Singlet State |Ψ⁻⟩',
        explanation:
          'Example 2.1 showed $|\\Psi^-\\rangle$ retains the same anti-symmetric form in the $x$-basis. More generally, under any global single-qubit $SU(2)$ rotation $U \\otimes U$, the singlet satisfies $(U\\otimes U)|\\Psi^-\\rangle = (\\det U)|\\Psi^-\\rangle = |\\Psi^-\\rangle$.',
        equationLatex:
          '(U \\otimes U)|\\Psi^-\\rangle = |\\Psi^-\\rangle \\quad \\forall\\, U \\in SU(2)',
      },
      {
        id: 'ex22-s2',
        title: 'Rotate Coordinate Axes to Align z′ Along Axis î',
        explanation:
          'Choose $U \\in SU(2)$ rotating the $z$-axis onto $\\hat{i}$, so $U^\\dagger(\\vec{\\sigma}\\cdot\\hat{i})U = \\sigma_{z\'}$, while $U^\\dagger(\\vec{\\sigma}\\cdot\\hat{j})U = \\vec{\\sigma}\\cdot\\hat{j}\'$ where the polar angle of $\\hat{j}\'$ relative to $\\hat{z}\'$ is $\\theta_{ij}$ (so $\\hat{i}\\cdot\\hat{j} = \\cos\\theta_{ij}$).',
        equationLatex:
          '\\langle\\Psi^-|\\sigma_i^A\\sigma_j^B|\\Psi^-\\rangle = \\langle\\Psi^-|(U^\\dagger\\sigma_i^A U)\\otimes(U^\\dagger\\sigma_j^B U)|\\Psi^-\\rangle = \\langle\\Psi^-|\\sigma_{z\'}^A\\sigma_{j\'}^B|\\Psi^-\\rangle',
      },
      {
        id: 'ex22-s3',
        title: 'Apply Eq. (2.19) to Every Axis Pair',
        explanation:
          'Alternatively, expanding $\\sigma_i^A = \\sum_\\alpha i_\\alpha \\sigma_\\alpha^A$ and $\\sigma_j^B = \\sum_\\beta j_\\beta \\sigma_\\beta^B$ with $\\langle\\Psi^-|\\sigma_\\alpha^A\\sigma_\\beta^B|\\Psi^-\\rangle = -\\delta_{\\alpha\\beta}$ yields $-\\hat{i}\\cdot\\hat{j} = -\\cos\\theta_{ij}$ directly for all four pairs $(a,b),(a\',b\'),(a,b\'),(a\',b)$.',
        equationLatex:
          '\\langle\\Psi^-|\\sigma_i^A\\sigma_j^B|\\Psi^-\\rangle = -\\sum_{\\alpha=x,y,z} i_\\alpha j_\\alpha = -\\hat{i}\\cdot\\hat{j} = -\\cos\\theta_{ij}',
      },
    ],
    solvers: [
      {
        id: 'ex22-sympy',
        label: 'SymPy Symbolic General Axes',
        engine: 'sympy',
        description:
          'Compute ⟨Ψ⁻|(σ·î)⊗(σ·ĵ)|Ψ⁻⟩ for arbitrary spherical angles (θ₁, φ₁) and (θ₂, φ₂) and match with −î·ĵ.',
        code: `from sympy import kronecker_product as kron

t1, p1, t2, p2 = symbols('theta_1 phi_1 theta_2 phi_2', real=True)
n1 = Matrix([sin(t1)*cos(p1), sin(t1)*sin(p1), cos(t1)])
n2 = Matrix([sin(t2)*cos(p2), sin(t2)*sin(p2), cos(t2)])

sig1 = n1[0]*sx + n1[1]*sy + n1[2]*sz
sig2 = n2[0]*sx + n2[1]*sy + n2[2]*sz

psi_m = (kron(ket0, ket1) - kron(ket1, ket0)) / sqrt(2)
qm_corr = simplify((psi_m.H * kron(sig1, sig2) * psi_m)[0, 0])
dot_prod = simplify((n1.T * n2)[0, 0])

show_latex("\\\\langle \\\\sigma_i^A \\\\sigma_j^B \\\\rangle_{\\\\mathrm{QM}}", qm_corr)
verify("⟨σ_i^A σ_j^B⟩ == -n1 · n2 == -cos(θ_ij)", simplify(qm_corr + dot_prod) == 0)
`,
      },
      {
        id: 'ex22-numpy',
        label: 'NumPy Random 3D Axes Test',
        engine: 'numpy',
        description:
          'Verify Eq. (2.20) across 1,000 random pairs of 3D detector unit vectors.',
        code: `rng = np.random.default_rng(7)
psi_m = np.array([0, 1, -1, 0], dtype=complex) / np.sqrt(2)
paulis = [np_sx, np_sy, np_sz]

max_err = 0.0
for _ in range(1000):
    v1 = rng.normal(size=3); v1 /= np.linalg.norm(v1)
    v2 = rng.normal(size=3); v2 /= np.linalg.norm(v2)
    opA = sum(v1[k]*paulis[k] for k in range(3))
    opB = sum(v2[k]*paulis[k] for k in range(3))
    exp_val = np.real(np.vdot(psi_m, np.kron(opA, opB) @ psi_m))
    err = abs(exp_val - (-np.dot(v1, v2)))
    if err > max_err:
        max_err = err

print(f"Max numerical error across 1000 random 3D axes: {max_err:.3e}")
verify("⟨σ_i^A σ_j^B⟩ == -cos(θ_ij) to machine precision", max_err < 1e-12)
`,
      },
    ],
  },
  {
    id: 'ex-2-3',
    numberLabel: 'Example 2.3',
    title: 'CHSH Violation Curve ⟨S⟩_QM(θ) for Co-Planar Axes',
    sectionId: '2.5',
    sectionTitle: '2.5 Bell’s Inequality (CHSH Version)',
    category: 'example',
    pdfPageRef: 'pp. 46–47',
    equationRefs: 'Eq. (2.27), Fig. 2.3',
    summary:
      'Compute ⟨S⟩_QM(θ) = cos(3θ) − 3cos(θ) for the Fig. 2.3 co-planar detector geometry, solve exact violation intervals, and find maximal violation angles.',
    problemStatement:
      'Calculate $\\langle S\\rangle_{\\mathrm{QM}}$ with the angle between detector axes $\\theta$ as shown in Fig. 2.3 ($a, b, a\', b\'$ co-planar in consecutive steps of $\\theta$). The EPR pair is the singlet state $|\\Psi^-\\rangle$. Sketch $\\langle S\\rangle_{\\mathrm{QM}}$ against $\\theta \\in [0, 2\\pi]$ and indicate the regions where Bell’s inequalities are violated and the angles of maximal violation.',
    lectureBlocks: [
      {
        id: 'ex23-fig-2-3',
        kind: 'figure',
        label: 'Figure 2.3',
        title: 'Axes of EPR Experiment for Example 2.3',
        imageUrl: '/assets/figures/ch2/fig-2-3-epr-axes.png',
        imageAlt:
          'Alice and Bob with co-planar detector axes a, b, a prime, b prime separated consecutively by angle theta',
        imageCaption: 'Figure 2.3: Axes of EPR experiment for Example 2.3.',
      },
    ],
    steps: [
      {
        id: 'ex23-s1',
        title: 'Read Inter-Axis Angles from Fig. 2.3',
        explanation:
          'In the co-planar geometry of Fig. 2.3, consecutive axes are separated by $\\theta$: $\\theta_{ab} = \\theta$, $\\theta_{ba\'} = \\theta$, and $\\theta_{a\'b\'} = \\theta$, so the angle between $a$ and $b\'$ is $\\theta_{ab\'} = 3\\theta$.',
        equationLatex:
          '\\theta_{ab} = \\theta, \\quad \\theta_{a\'b} = \\theta, \\quad \\theta_{a\'b\'} = \\theta, \\quad \\theta_{ab\'} = 3\\theta',
      },
      {
        id: 'ex23-s2',
        title: 'Evaluate ⟨S⟩_QM(θ) via Eq. (2.27)',
        explanation:
          'Substitute these four angles into $\\langle S\\rangle_{\\mathrm{QM}} = -(\\cos\\theta_{ab} + \\cos\\theta_{a\'b\'} + \\cos\\theta_{a\'b} - \\cos\\theta_{ab\'})$.',
        equationLatex:
          '\\langle S\\rangle_{\\mathrm{QM}}(\\theta) = -(\\cos\\theta + \\cos\\theta + \\cos\\theta - \\cos 3\\theta) = \\cos 3\\theta - 3\\cos\\theta',
      },
      {
        id: 'ex23-s3',
        title: 'Find Extrema (Maximal Violations ±2√2)',
        explanation:
          'Differentiate: $\\frac{d}{d\\theta}\\langle S\\rangle_{\\mathrm{QM}} = -3\\sin 3\\theta + 3\\sin\\theta = -6\\sin\\theta\\cos 2\\theta = 0$. Besides boundary touches $\\theta = 0, \\pi, 2\\pi$ (where $\\langle S\\rangle = \\mp 2$), $\\cos 2\\theta = 0$ gives four maximal violation angles.',
        equationLatex:
          '\\theta = \\frac{\\pi}{4}, \\frac{7\\pi}{4} \\implies \\langle S\\rangle_{\\mathrm{QM}} = -2\\sqrt{2}; \\qquad \\theta = \\frac{3\\pi}{4}, \\frac{5\\pi}{4} \\implies \\langle S\\rangle_{\\mathrm{QM}} = +2\\sqrt{2}',
      },
      {
        id: 'ex23-s4',
        title: 'Find Exact Violation Intervals (|⟨S⟩_QM| > 2)',
        explanation:
          'Using $\\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta$, solving $\\cos 3\\theta - 3\\cos\\theta = \\mp 2$ gives $(\\cos\\theta \\mp 1)(2\\cos^2\\theta \\pm 2\\cos\\theta - 1) = 0$. With $\\theta_c = \\arccos\\!\\left(\\frac{\\sqrt{3}-1}{2}\\right) \\approx 1.196\\text{ rad } (68.53^\\circ)$, Bell’s inequality $|\\langle S\\rangle| \\le 2$ is violated on four intervals in $[0, 2\\pi]$.',
        equationLatex:
          '\\theta \\in (0, \\theta_c) \\cup (\\pi - \\theta_c, \\pi) \\cup (\\pi, \\pi + \\theta_c) \\cup (2\\pi - \\theta_c, 2\\pi), \\quad \\theta_c = \\arccos\\!\\left(\\frac{\\sqrt{3}-1}{2}\\right) \\approx 68.53^\\circ',
      },
    ],
    visualizer: {
      type: 'bell-chsh',
      bellPreset: 'singlet',
      caption:
        'Live Fig. 2.3 explorer: solve for ⟨S⟩_QM(θ) on your own using the interactive hints if needed, then click Show Plot to verify your sketch against the curve and drag θ to 45°, 68.5°, or 135°.',
    },
    solvers: [
      {
        id: 'ex23-sympy',
        label: 'SymPy Critical Points & Crossings',
        engine: 'sympy',
        description:
          'Verify S_QM(θ), its derivative, maximal violation values ±2√2, and the exact crossing angle θ_c.',
        code: `from sympy import acos, rad, deg

th = symbols('theta', real=True)
S_qm = cos(3*th) - 3*cos(th)
dS = simplify(diff(S_qm, th))

show_latex("\\\\langle S\\\\rangle_{\\\\mathrm{QM}}(\\\\theta)", S_qm)
show_latex("\\\\frac{d\\\\langle S\\\\rangle_{\\\\mathrm{QM}}}{d\\\\theta}", dS)

# Check critical values at pi/4, 3pi/4, 5pi/4, 7pi/4
for k in [1, 3, 5, 7]:
    val = simplify(S_qm.subs(th, k*pi/4))
    print(f"theta = {k}*pi/4 -> <S>_QM = {val} (~{float(val.evalf()):.4f})")

verify("S(pi/4) == -2*sqrt(2)", simplify(S_qm.subs(th, pi/4) + 2*sqrt(2)) == 0)
verify("S(3*pi/4) == +2*sqrt(2)", simplify(S_qm.subs(th, 3*pi/4) - 2*sqrt(2)) == 0)

# Exact crossing angle where S_QM == -2
theta_c = acos((sqrt(3) - 1) / 2)
verify("S_QM(theta_c) == -2", simplify(S_qm.subs(th, theta_c) + 2) == 0)
print(f"Critical crossing angle theta_c = {float(theta_c.evalf()):.6f} rad = {float(deg(theta_c).evalf()):.3f} deg")
`,
      },
      {
        id: 'ex23-numpy',
        label: 'NumPy Plot (Fig. 2.4)',
        engine: 'numpy',
        description:
          'Plot ⟨S⟩_QM(θ) across [0, 2π] against the classical Bell bounds ±2, matching Fig. 2.4.',
        code: `thetas = np.linspace(0, 2*np.pi, 361)
S_vals = np.cos(3*thetas) - 3*np.cos(thetas)
upper_bound = np.full_like(thetas, 2.0)
lower_bound = np.full_like(thetas, -2.0)

emit_plot(
    "Example 2.3: CHSH Correlation ⟨S⟩_QM(θ) vs. Bell Bounds ±2",
    "Angle θ (rad)",
    "⟨S⟩",
    [
        {"name": "⟨S⟩_QM(θ) = cos(3θ) - 3cos(θ)", "x": thetas, "y": S_vals, "style": "solid", "color": "#2563eb"},
        {"name": "LHV Upper Bound (+2)", "x": thetas, "y": upper_bound, "style": "dashed", "color": "#dc2626"},
        {"name": "LHV Lower Bound (-2)", "x": thetas, "y": lower_bound, "style": "dashed", "color": "#dc2626"},
    ]
)

violated = np.abs(S_vals) > 2.0
print(f"Fraction of [0, 2π] violating |⟨S⟩| <= 2: {100*np.mean(violated):.2f}%")
print(f"Min/Max ⟨S⟩_QM: {np.min(S_vals):.4f} / {np.max(S_vals):.4f}")
verify("Max |<S>_QM| == 2*sqrt(2)", np.isclose(np.max(np.abs(S_vals)), 2*np.sqrt(2), atol=1e-4))
`,
      },
    ],
  },
];
