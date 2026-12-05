import { NotebookItem } from '../types';

export const CH6_END_OF_CHAPTER_PROBLEMS: NotebookItem[] = [
  {
    id: 'prob-6-1',
    numberLabel: 'Problem 6.1',
    title: 'Phase Damping Master Equation & Bloch Vector Evolution',
    sectionId: '6.7',
    sectionTitle: '6.7 Problem Set',
    category: 'problem',
    pdfPageRef: 'p. 129',
    equationRefs: 'Eq. (6.1)',
    summary:
      'Deriving the Bloch vector equations of motion for pure phase damping with Lindblad jump operator L = sqrt(gamma) sigma_z.',
    problemStatement:
      'Consider a qubit experiencing **phase damping** described by the Lindblad master equation with $\\hat{H}_S = 0$ and a single Lindblad operator $\\hat{L} = \\sqrt{\\gamma}\\hat{\\sigma}_z$. Using the Bloch sphere representation $\\hat{\\rho} = \\frac{1}{2}(\\hat{\\mathbb{I}} + \\vec{v}\\cdot\\vec{\\sigma})$, obtain the differential equations for the Bloch vector components $(v_x, v_y, v_z)$ and solve for $\\vec{v}(t)$ given an initial Bloch vector $\\vec{v}(0)$.',
    steps: [
      {
        id: 'p61-s1',
        title: 'Write the Lindblad Master Equation for L = sqrt(gamma) sigma_z',
        explanation:
          'Since $\\hat{H}_S = 0$ and $\\hat{\\sigma}_z^\\dagger\\hat{\\sigma}_z = \\hat{\\mathbb{I}}$, the anticommutator simplifies to $\\{\\hat{L}^\\dagger\\hat{L}, \\hat{\\rho}\\} = 2\\gamma\\hat{\\rho}$. Thus Eq. (6.1) becomes:',
        equationLatex:
          '\\frac{d\\hat{\\rho}}{dt} = \\gamma\\left(\\hat{\\sigma}_z\\hat{\\rho}\\hat{\\sigma}_z - \\hat{\\rho}\\right)',
      },
      {
        id: 'p61-s2',
        title: 'Evaluate sigma_z Action on the Pauli Basis',
        explanation:
          'Using $\\hat{\\sigma}_z\\hat{\\mathbb{I}}\\hat{\\sigma}_z = \\hat{\\mathbb{I}}$, $\\hat{\\sigma}_z\\hat{\\sigma}_z\\hat{\\sigma}_z = \\hat{\\sigma}_z$, and the anticommutation relations $\\hat{\\sigma}_z\\hat{\\sigma}_x\\hat{\\sigma}_z = -\\hat{\\sigma}_x$, $\\hat{\\sigma}_z\\hat{\\sigma}_y\\hat{\\sigma}_z = -\\hat{\\sigma}_y$, substitute $\\hat{\\rho} = \\frac{1}{2}(\\hat{\\mathbb{I}} + v_x\\hat{\\sigma}_x + v_y\\hat{\\sigma}_y + v_z\\hat{\\sigma}_z)$ into the master equation:',
        equationLatex:
          '\\frac{1}{2}\\left(\\dot{v}_x\\hat{\\sigma}_x + \\dot{v}_y\\hat{\\sigma}_y + \\dot{v}_z\\hat{\\sigma}_z\\right) = \\frac{\\gamma}{2}\\left(-2v_x\\hat{\\sigma}_x - 2v_y\\hat{\\sigma}_y\\right)',
      },
      {
        id: 'p61-s3',
        title: 'Solve the Decoupled Bloch Equations',
        explanation:
          'Comparing coefficients of the linearly independent Pauli matrices gives $\\dot{v}_x = -2\\gamma v_x$, $\\dot{v}_y = -2\\gamma v_y$, and $\\dot{v}_z = 0$. Integrating from $t=0$ yields exponential collapse of the Bloch vector onto the $z$-axis at dephasing rate $2\\gamma$ while preserving longitudinal population ($v_z$).',
        equationLatex:
          '\\vec{v}(t) = \\left(v_x(0)e^{-2\\gamma t},\\; v_y(0)e^{-2\\gamma t},\\; v_z(0)\\right)',
      },
    ],
    solvers: [
      {
        id: 'p61-sym',
        label: 'Symbolic & Numerical Phase Damping Check (SymPy + NumPy)',
        engine: 'hybrid',
        description:
          'Derives the Bloch ODEs symbolically via SymPy and plots the exponential decay of transverse components v_x(t), v_y(t) versus constant v_z(t).',
        code: `import sympy as sp
import numpy as np

gamma = sp.Symbol('gamma', positive=True)
vx, vy, vz = sp.symbols('vx vy vz', real=True)
rho = sp.Rational(1, 2) * (I2 + vx * sx + vy * sy + vz * sz)

L = sp.sqrt(gamma) * sz
drho = sp.simplify(L * rho * L.H - sp.Rational(1, 2) * (L.H * L * rho + rho * L.H * L))

dvx = sp.simplify(sp.trace(drho * sx))
dvy = sp.simplify(sp.trace(drho * sy))
dvz = sp.simplify(sp.trace(drho * sz))

verify("dv_x/dt = -2*gamma*v_x", dvx == -2 * gamma * vx)
verify("dv_y/dt = -2*gamma*v_y", dvy == -2 * gamma * vy)
verify("dv_z/dt = 0", dvz == 0)
show_latex("d\\\\vec{v}/dt", sp.Matrix([dvx, dvy, dvz]))

# Plot Bloch vector evolution for v(0) = (0.8, 0.4, 0.44), gamma = 0.5
g_val = 0.5
t = np.linspace(0.0, 4.0, 200)
vx_t = 0.8 * np.exp(-2 * g_val * t)
vy_t = 0.4 * np.exp(-2 * g_val * t)
vz_t = 0.44 * np.ones_like(t)

emit_plot(
    "Phase Damping Bloch Vector Components (gamma = 0.5)",
    "Time t",
    "Bloch Vector Component",
    [
        {"name": "v_x(t) = v_x(0) exp(-2 gamma t)", "x": t.tolist(), "y": vx_t.tolist(), "color": "#2563eb"},
        {"name": "v_y(t) = v_y(0) exp(-2 gamma t)", "x": t.tolist(), "y": vy_t.tolist(), "color": "#0d9488"},
        {"name": "v_z(t) = v_z(0) (conserved)", "x": t.tolist(), "y": vz_t.tolist(), "color": "#dc2626"},
    ]
)
`,
      },
    ],
  },
  {
    id: 'prob-6-2',
    numberLabel: 'Problem 6.2',
    title: 'Amplitude Damping Master Equation & T1/T2 Decay Rates',
    sectionId: '6.7',
    sectionTitle: '6.7 Problem Set',
    category: 'problem',
    pdfPageRef: 'p. 129',
    equationRefs: 'Eq. (6.1)',
    summary:
      'Deriving the Bloch vector ODEs and explicit time-dependent solution for qubit amplitude damping with L = sqrt(gamma) |0><1|, demonstrating longitudinal relaxation rate gamma and transverse dephasing rate gamma/2.',
    problemStatement:
      'Consider a qubit experiencing **amplitude damping** described by the Lindblad master equation with $\\hat{H}_S = 0$ and $\\hat{L} = \\sqrt{\\gamma}|0\\rangle\\langle 1|$. Find the Bloch vector differential equations and solve for $\\vec{v}(t)$ in terms of $\\vec{v}(0)$.',
    steps: [
      {
        id: 'p62-s1',
        title: 'Write L^dagger L and the Master Equation',
        explanation:
          'With $|0\\rangle = (1,0)^T$ and $|1\\rangle = (0,1)^T$, we have $\\hat{\\sigma}_- \\equiv |0\\rangle\\langle 1|$, $\\hat{L}^\\dagger = \\sqrt{\\gamma}|1\\rangle\\langle 0|$, and $\\hat{L}^\\dagger\\hat{L} = \\gamma|1\\rangle\\langle 1| = \\frac{\\gamma}{2}(\\hat{\\mathbb{I}} - \\hat{\\sigma}_z)$. Thus:',
        equationLatex:
          '\\frac{d\\hat{\\rho}}{dt} = \\gamma\\left(|0\\rangle\\langle 1|\\hat{\\rho}|1\\rangle\\langle 0| - \\frac{1}{2}\\{|1\\rangle\\langle 1|, \\hat{\\rho}\\}\\right)',
      },
      {
        id: 'p62-s2',
        title: 'Compute Density-Matrix Element Equations',
        explanation:
          'Evaluating matrix elements in the $\{|0\\rangle, |1\\rangle\}$ basis gives $\\dot{\\rho}_{00} = \\gamma\\rho_{11}$, $\\dot{\\rho}_{11} = -\\gamma\\rho_{11}$, $\\dot{\\rho}_{01} = -\\frac{\\gamma}{2}\\rho_{01}$, and $\\dot{\\rho}_{10} = -\\frac{\\gamma}{2}\\rho_{10}$.',
        equationLatex:
          '\\dot{\\rho}_{11} = -\\gamma\\rho_{11}, \\quad \\dot{\\rho}_{00} = +\\gamma\\rho_{11}, \\quad \\dot{\\rho}_{01} = -\\frac{\\gamma}{2}\\rho_{01}',
      },
      {
        id: 'p62-s3',
        title: 'Convert to Bloch Vector Equations & Solve',
        explanation:
          'Since $v_x = 2\\text{Re}(\\rho_{01})$, $v_y = 2\\text{Im}(\\rho_{10}) = -2\\text{Im}(\\rho_{01})$, and $v_z = \\rho_{00} - \\rho_{11} = 1 - 2\\rho_{11}$, we get $\\dot{v}_x = -\\frac{\\gamma}{2}v_x$, $\\dot{v}_y = -\\frac{\\gamma}{2}v_y$, and $\\dot{v}_z = -2\\dot{\\rho}_{11} = 2\\gamma\\rho_{11} = \\gamma(1 - v_z)$. Integrating gives relaxation toward the ground state $|0\\rangle$ ($\\vec{v} = (0,0,1)$), with longitudinal rate $1/T_1 = \\gamma$ and transverse rate $1/T_2 = \\gamma/2$ (i.e., $T_2 = 2T_1$).',
        equationLatex:
          'v_x(t) = v_x(0)e^{-\\gamma t/2}, \\quad v_y(t) = v_y(0)e^{-\\gamma t/2}, \\quad v_z(t) = 1 - (1 - v_z(0))e^{-\\gamma t}',
      },
    ],
    solvers: [
      {
        id: 'p62-sym',
        label: 'Symbolic & Numerical Amplitude Damping Check (SymPy + NumPy)',
        engine: 'hybrid',
        description:
          'Verifies the amplitude-damping Bloch vector equations with SymPy and plots the evolution from |1> and |+> states.',
        code: `import sympy as sp
import numpy as np

gamma = sp.Symbol('gamma', positive=True)
vx, vy, vz = sp.symbols('vx vy vz', real=True)
rho = sp.Rational(1, 2) * (I2 + vx * sx + vy * sy + vz * sz)

L = sp.sqrt(gamma) * (ket0 * bra1)
drho = sp.simplify(L * rho * L.H - sp.Rational(1, 2) * (L.H * L * rho + rho * L.H * L))

dvx = sp.simplify(sp.trace(drho * sx))
dvy = sp.simplify(sp.trace(drho * sy))
dvz = sp.simplify(sp.trace(drho * sz))

verify("dv_x/dt = -(gamma/2)*v_x", dvx == -gamma * vx / 2)
verify("dv_y/dt = -(gamma/2)*v_y", dvy == -gamma * vy / 2)
verify("dv_z/dt = gamma*(1 - v_z)", sp.simplify(dvz - gamma * (1 - vz)) == 0)
show_latex("d\\\\vec{v}/dt", sp.Matrix([dvx, dvy, dvz]))

# Plot from initial state |+>_x mixed slightly: v(0) = (0.8, 0.0, -0.6), gamma = 1.0
g_val = 1.0
t = np.linspace(0.0, 5.0, 200)
vx_t = 0.8 * np.exp(-0.5 * g_val * t)
vz_t = 1.0 - (1.0 - (-0.6)) * np.exp(-g_val * t)
p0_t = 0.5 * (1.0 + vz_t)

emit_plot(
    "Amplitude Damping Evolution: v(0) = (0.8, 0, -0.6), gamma = 1.0",
    "Time t",
    "Value",
    [
        {"name": "v_x(t) ~ exp(-gamma t / 2)", "x": t.tolist(), "y": vx_t.tolist(), "color": "#2563eb"},
        {"name": "v_z(t) -> +1 (rate gamma)", "x": t.tolist(), "y": vz_t.tolist(), "color": "#dc2626"},
        {"name": "Ground state population rho_00(t)", "x": t.tolist(), "y": p0_t.tolist(), "color": "#16a34a"},
    ]
)
`,
      },
    ],
  },
  {
    id: 'prob-6-3',
    numberLabel: 'Problem 6.3',
    title: 'Damped Harmonic Oscillator at Zero Temperature',
    sectionId: '6.7',
    sectionTitle: '6.7 Problem Set',
    category: 'problem',
    pdfPageRef: 'p. 129',
    equationRefs: 'Eq. (6.1)',
    summary:
      'Solving the Lindblad master equation for a harmonic oscillator coupled to a zero-temperature bath initialized in the n = 2 Fock state |2><2|.',
    problemStatement:
      'Consider a damped harmonic oscillator interacting with a bath at zero temperature ($T = 0$), with $\\hat{H}_S = \\hbar\\omega\\hat{a}^\\dagger\\hat{a}$ and single jump operator $\\hat{L} = \\sqrt{\\Gamma}\\hat{a}$. Solve the Lindblad master equation for $\\hat{\\rho}(t)$ given the initial Fock state $\\hat{\\rho}(0) = |2\\rangle\\langle 2|$.',
    steps: [
      {
        id: 'p63-s1',
        title: 'Project the Master Equation onto the Fock Basis',
        explanation:
          'Taking matrix elements $\\rho_{mn} = \\langle m|\\hat{\\rho}|n\\rangle$ with $\\hat{a}|n\\rangle = \\sqrt{n}|n-1\\rangle$ and $\\hat{a}^\\dagger\\hat{a}|n\\rangle = n|n\\rangle$, the Lindblad equation gives:',
        equationLatex:
          '\\dot{\\rho}_{mn} = -i\\omega(m - n)\\rho_{mn} + \\Gamma\\sqrt{(m+1)(n+1)}\\,\\rho_{m+1,n+1} - \\frac{\\Gamma}{2}(m + n)\\rho_{mn}',
      },
      {
        id: 'p63-s2',
        title: 'Observe That Off-Diagonal Elements Remain Zero',
        explanation:
          'Since $\\hat{\\rho}(0) = |2\\rangle\\langle 2|$ has $\\rho_{mn}(0) = 0$ for all $m \\ne n$, and the equation only couples $(m,n)$ to $(m+1, n+1)$ (with $\\rho_{mn}(0) = 0$ for $m, n > 2$), all off-diagonal coherences remain strictly zero for all $t \\ge 0$: $\\rho_{mn}(t) = 0$ ($m \\ne n$).',
        equationLatex:
          '\\hat{\\rho}(t) = p_2(t)|2\\rangle\\langle 2| + p_1(t)|1\\rangle\\langle 1| + p_0(t)|0\\rangle\\langle 0|',
      },
      {
        id: 'p63-s3',
        title: 'Solve the Coupled Population Cascade Equations',
        explanation:
          'Setting $m = n$ gives the rate equations $\\dot{p}_n = \\Gamma[(n+1)p_{n+1} - n p_n]$ with $p_2(0) = 1$, $p_1(0) = p_0(0) = 0$ (and $p_{n\\ge 3}(t) = 0$). Solving sequentially gives $p_2(t)$, then $p_1(t)$ via an integrating factor $e^{\\Gamma t}$, and finally $p_0(t) = 1 - p_1(t) - p_2(t)$:',
        equationLatex:
          'p_2(t) = e^{-2\\Gamma t}, \\qquad p_1(t) = 2e^{-\\Gamma t}\\left(1 - e^{-\\Gamma t}\\right), \\qquad p_0(t) = \\left(1 - e^{-\\Gamma t}\\right)^2',
      },
    ],
    solvers: [
      {
        id: 'p63-sym',
        label: 'Symbolic Cascade Solution & Population Plot (SymPy + NumPy)',
        engine: 'hybrid',
        description:
          'Verifies directly in SymPy that rho(t) = sum p_n(t) |n><n| satisfies the 3-level truncated Lindblad equation and plots the Fock cascade p_2 -> p_1 -> p_0.',
        code: `import sympy as sp
import numpy as np

t, G, w = sp.symbols('t Gamma omega', positive=True)
# Truncated 3-level Fock basis {|0>, |1>, |2>}
a = sp.Matrix([
    [0, 1, 0],
    [0, 0, sp.sqrt(2)],
    [0, 0, 0],
])
H = w * (a.T * a)  # hbar = 1
L = sp.sqrt(G) * a

p2 = sp.exp(-2 * G * t)
p1 = 2 * sp.exp(-G * t) * (1 - sp.exp(-G * t))
p0 = (1 - sp.exp(-G * t))**2
rho_t = sp.diag(p0, p1, p2)

lhs = sp.diff(rho_t, t)
rhs = -sp.I * (H * rho_t - rho_t * H) + L * rho_t * L.H - sp.Rational(1, 2) * (L.H * L * rho_t + rho_t * L.H * L)

verify("Analytical p0, p1, p2 satisfy the Lindblad master equation", sp.simplify(lhs - rhs) == sp.zeros(3, 3))
verify("Probabilities sum to 1", sp.simplify(p0 + p1 + p2 - 1) == 0)

# Plot cascade for Gamma = 1.0
G_val = 1.0
tau = np.linspace(0.0, 4.0, 200)
p2_n = np.exp(-2 * G_val * tau)
p1_n = 2 * np.exp(-G_val * tau) * (1 - np.exp(-G_val * tau))
p0_n = (1 - np.exp(-G_val * tau))**2

emit_plot(
    "Zero-Temperature Damped Harmonic Oscillator Initialized in |2><2|",
    "Dimensionless time Gamma * t",
    "Fock State Population p_n(t)",
    [
        {"name": "p_2(t) = exp(-2 Gamma t)", "x": tau.tolist(), "y": p2_n.tolist(), "color": "#2563eb"},
        {"name": "p_1(t) = 2 exp(-Gamma t)(1 - exp(-Gamma t))", "x": tau.tolist(), "y": p1_n.tolist(), "color": "#f59e0b"},
        {"name": "p_0(t) = (1 - exp(-Gamma t))^2", "x": tau.tolist(), "y": p0_n.tolist(), "color": "#16a34a"},
    ]
)
`,
      },
    ],
  },
  {
    id: 'prob-6-4',
    numberLabel: 'Problem 6.4',
    title: 'Quantum Dot Coupled to Left and Right Electron Leads',
    sectionId: '6.7',
    sectionTitle: '6.7 Problem Set',
    category: 'problem',
    pdfPageRef: 'pp. 129–130',
    equationRefs: 'Eq. (6.87), Fig. 6.5',
    summary:
      'Steady-state electron occupation probabilities of a single-level quantum dot coupled to left and right fermionic reservoirs under bias mu_R < Omega < mu_L at T = 0, and physical interpretation of the Gamma_R >> Gamma_L limit (Fig. 6.5).',
    problemStatement:
      'Consider a quantum dot that can host either $0$ electrons (state $|0\\rangle$) or $1$ electron (state $|1\\rangle$) of energy $\\hbar\\Omega$, coupled to left ($L$) and right ($R$) electron leads at chemical potentials $\\mu_L, \\mu_R$ with tunneling rates $\\Gamma_L, \\Gamma_R$ (Fig. 6.5). Its evolution is governed by the Lindblad equation with $\\hat{H}_S = \\hbar\\Omega|1\\rangle\\langle 1|$ and four jump operators (Eq. (6.87)):\n$$\\hat{L}_{L1} = \\sqrt{\\Gamma_L f_L(E)}|1\\rangle\\langle 0|, \\quad \\hat{L}_{R1} = \\sqrt{\\Gamma_R (1 - f_R(E))}|0\\rangle\\langle 1|, \\quad \\hat{L}_{L2} = \\sqrt{\\Gamma_L (1 - f_L(E))}|0\\rangle\\langle 1|, \\quad \\hat{L}_{R2} = \\sqrt{\\Gamma_R f_R(E)}|1\\rangle\\langle 0|,$$ where $f_{L/R}(E) = [\\exp((E - \\mu_{L/R})/(k_B T)) + 1]^{-1}$ is the Fermi–Dirac distribution. Find the steady-state populations $\\bar{\\rho}_{00}$ and $\\bar{\\rho}_{11}$ for $\\mu_R < \\Omega < \\mu_L$ at $T = 0$, and explain why $\\bar{\\rho}_{00} \\to 1$ when $\\Gamma_R \\gg \\Gamma_L$.',
    lectureBlocks: [
      {
        id: 'prob64-fig-6-5',
        kind: 'figure',
        label: 'Figure 6.5',
        title: 'Single-Level Quantum Dot Between Left and Right Leads',
        imageUrl: '/assets/figures/ch6/fig-6-5-quantum-dot.png',
        imageAlt:
          'Energy diagram showing a quantum dot level Omega between left lead chemical potential mu_L and right lead chemical potential mu_R with tunneling rates Gamma_L and Gamma_R',
        imageCaption:
          'Figure 6.5: A quantum dot with energy level $\\Omega$ coupled to left and right electron leads held at chemical potentials $\\mu_L$ and $\\mu_R$ with tunneling rates $\\Gamma_L$ and $\\Gamma_R$.',
      },
    ],
    steps: [
      {
        id: 'p64-s1',
        title: 'Evaluate Fermi-Dirac Distributions at T = 0',
        explanation:
          'Setting $E = \\hbar\\Omega$ (or $\\Omega$ in units $\\hbar=1$), the bias condition $\\mu_R < \\Omega < \\mu_L$ at $T \\to 0$ gives $f_L(\\Omega) = 1$ (left lead filled up to $\\mu_L > \\Omega$) and $f_R(\\Omega) = 0$ (right lead empty above $\\mu_R < \\Omega$). Consequently $\\hat{L}_{L2} = 0$ and $\\hat{L}_{R2} = 0$, leaving only unidirectional transport:',
        equationLatex:
          '\\hat{L}_{L1} = \\sqrt{\\Gamma_L}\\,|1\\rangle\\langle 0|, \\qquad \\hat{L}_{R1} = \\sqrt{\\Gamma_R}\\,|0\\rangle\\langle 1|',
      },
      {
        id: 'p64-s2',
        title: 'Write the Population Rate Equation & Solve for Steady State',
        explanation:
          'Notice $\\hat{H}_S$ is diagonal in $\{|0\\rangle, |1\\rangle\}$, so $[\\hat{H}_S, \\hat{\\rho}]$ drops out of the diagonal elements. From $\\dot{\\rho}_{11} = \\Gamma_L \\rho_{00} - \\Gamma_R \\rho_{11} = 0$ together with $\\bar{\\rho}_{00} + \\bar{\\rho}_{11} = 1$, we obtain:',
        equationLatex:
          '\\bar{\\rho}_{11} = \\frac{\\Gamma_L}{\\Gamma_L + \\Gamma_R}, \\qquad \\bar{\\rho}_{00} = \\frac{\\Gamma_R}{\\Gamma_L + \\Gamma_R}',
      },
      {
        id: 'p64-s3',
        title: 'Physical Interpretation of the Gamma_R >> Gamma_L Limit',
        explanation:
          'When $\\Gamma_R \\gg \\Gamma_L$, $\\bar{\\rho}_{00} = \\frac{\\Gamma_R}{\\Gamma_L + \\Gamma_R} \\to 1$ and $\\bar{\\rho}_{11} \\to 0$: an electron tunnels onto the dot from the left lead slowly (rate $\\Gamma_L$), but once on the dot it immediately escapes into the empty states of the right lead (rate $\\Gamma_R \\gg \\Gamma_L$). Thus the dot spends almost all of its time unoccupied.',
        equationLatex:
          '\\lim_{\\Gamma_R / \\Gamma_L \\to \\infty} \\bar{\\rho}_{00} = 1, \\qquad \\lim_{\\Gamma_R / \\Gamma_L \\to \\infty} \\bar{\\rho}_{11} = 0',
      },
    ],
    solvers: [
      {
        id: 'p64-sym',
        label: 'Symbolic Steady State & Transport Plot (SymPy + NumPy)',
        engine: 'hybrid',
        description:
          'Solves the full 4-jump-operator Lindblad steady state in SymPy at T -> 0 and plots steady-state occupations as a function of Gamma_R / Gamma_L.',
        code: `import sympy as sp
import numpy as np

GL, GR = sp.symbols('Gamma_L Gamma_R', positive=True)
r00, r11 = sp.symbols('rho00 rho11', real=True)
rho = sp.diag(r00, r11)

# At T -> 0 with mu_R < Omega < mu_L: f_L = 1, f_R = 0
L_L1 = sp.sqrt(GL) * (ket1 * bra0)
L_R1 = sp.sqrt(GR) * (ket0 * bra1)

drho = (
    L_L1 * rho * L_L1.H - sp.Rational(1, 2) * (L_L1.H * L_L1 * rho + rho * L_L1.H * L_L1)
    + L_R1 * rho * L_R1.H - sp.Rational(1, 2) * (L_R1.H * L_R1 * rho + rho * L_R1.H * L_R1)
)
sol = sp.solve([drho[1, 1], r00 + r11 - 1], [r00, r11])

verify("Steady-state rho_00 = Gamma_R/(Gamma_L+Gamma_R)", sp.simplify(sol[r00] - GR / (GL + GR)) == 0)
verify("Steady-state rho_11 = Gamma_L/(Gamma_L+Gamma_R)", sp.simplify(sol[r11] - GL / (GL + GR)) == 0)
show_latex("\\\\bar{\\\\rho}_{00}", sol[r00])
show_latex("\\\\bar{\\\\rho}_{11}", sol[r11])

ratio = np.linspace(0.05, 15.0, 200)  # Gamma_R / Gamma_L
rho00_ss = ratio / (1.0 + ratio)
rho11_ss = 1.0 / (1.0 + ratio)

emit_plot(
    "Quantum Dot Steady-State Occupation vs. Tunneling Ratio Gamma_R / Gamma_L",
    "Ratio Gamma_R / Gamma_L",
    "Steady-State Population",
    [
        {"name": "Empty dot rho_00", "x": ratio.tolist(), "y": rho00_ss.tolist(), "color": "#2563eb"},
        {"name": "Occupied dot rho_11", "x": ratio.tolist(), "y": rho11_ss.tolist(), "color": "#dc2626"},
    ]
)
`,
      },
    ],
  },
  {
    id: 'prob-6-5',
    numberLabel: 'Problem 6.5',
    title: 'Thermal Bosonic Bath Self-Correlation Function',
    sectionId: '6.7',
    sectionTitle: '6.7 Problem Set',
    category: 'problem',
    pdfPageRef: 'p. 130',
    equationRefs: 'Eq. (6.34), Eq. (6.88)–(6.89)',
    summary:
      'Evaluating the bath self-correlation function C(tau) = Tr_E(E(tau)E(0) rho_E) for a linear harmonic-oscillator bath in thermal equilibrium at temperature T.',
    problemStatement:
      'In the spin-boson and quantum Brownian motion models, the environment consists of harmonic oscillators with Hamiltonian $\\hat{H}_E = \\sum_i \\hbar\\omega_i\\left(\\hat{a}_i^\\dagger\\hat{a}_i + \\frac{1}{2}\\right)$ (printed in the problem sheet as $\\hat{H}_E = \\sum_i \\hat{a}_i^\\dagger\\hat{a}_i(\\hbar\\omega_i + 1/2)$) and system–environment coupling operator $\\hat{E} = \\sum_i c_i \\hat{q}_i$ (Eq. (6.88)), where $\\hat{q}_i = \\sqrt{\\frac{\\hbar}{2m_i\\omega_i}}(\\hat{a}_i + \\hat{a}_i^\\dagger)$ is the position operator of oscillator $i$. Assuming a thermal equilibrium bath $\\hat{\\rho}_E = \\frac{e^{-\\beta\\hat{H}_E}}{\\text{Tr}(e^{-\\beta\\hat{H}_E})}$ ($\\beta = 1/(k_B T)$), compute $\\mathcal{C}(\\tau) = \\text{Tr}_E(\\hat{E}(\\tau)\\hat{E}(0)\\hat{\\rho}_E)$ and relate it to the PDF formula Eq. (6.89):\n$$\\mathcal{C}(\\tau) = \\sum_i \\frac{c_i}{2m_i\\omega_i}\\left(\\coth\\left(\\frac{\\hbar\\omega_i}{k_B T}\\right)\\cos(\\omega_i\\tau) - i\\sin(\\omega_i\\tau)\\right).$$',
    steps: [
      {
        id: 'p65-s1',
        title: 'Evolve Ladder and Position Operators in the Interaction Picture',
        explanation:
          'Under the harmonic oscillator Hamiltonian $\\hat{H}_E = \\sum_i \\hbar\\omega_i(\\hat{a}_i^\\dagger\\hat{a}_i + 1/2)$, the Baker–Campbell–Hausdorff identity gives $e^{i\\hat{H}_E\\tau/\\hbar}\\hat{a}_i e^{-i\\hat{H}_E\\tau/\\hbar} = \\hat{a}_i e^{-i\\omega_i\\tau}$ and $e^{i\\hat{H}_E\\tau/\\hbar}\\hat{a}_i^\\dagger e^{-i\\hat{H}_E\\tau/\\hbar} = \\hat{a}_i^\\dagger e^{i\\omega_i\\tau}$. Therefore:',
        equationLatex:
          '\\hat{q}_i(\\tau) = \\sqrt{\\frac{\\hbar}{2m_i\\omega_i}}\\left(\\hat{a}_i e^{-i\\omega_i\\tau} + \\hat{a}_i^\\dagger e^{i\\omega_i\\tau}\\right)',
      },
      {
        id: 'p65-s2',
        title: 'Use Independence of Bath Modes & Thermal Averages',
        explanation:
          'Because $\\hat{\\rho}_E = \\bigotimes_i \\hat{\\rho}_{E,i}$ is diagonal in the Fock basis, cross-mode expectations $\\langle\\hat{q}_i(\\tau)\\hat{q}_j(0)\\rangle$ vanish for $i \\ne j$, and $\\langle \\hat{a}_i^2\\rangle = \\langle (\\hat{a}_i^\\dagger)^2\\rangle = 0$. The remaining quadratic expectations are $\\langle \\hat{a}_i^\\dagger \\hat{a}_i\\rangle = \\bar{n}_i = (e^{\\beta\\hbar\\omega_i} - 1)^{-1}$ (Bose–Einstein occupation) and $\\langle \\hat{a}_i \\hat{a}_i^\\dagger\\rangle = \\bar{n}_i + 1$:',
        equationLatex:
          '\\langle\\hat{q}_i(\\tau)\\hat{q}_i(0)\\rangle = \\frac{\\hbar}{2m_i\\omega_i}\\left[(\\bar{n}_i + 1)e^{-i\\omega_i\\tau} + \\bar{n}_i e^{i\\omega_i\\tau}\\right]',
      },
      {
        id: 'p65-s3',
        title: 'Group Real & Imaginary Parts into Hyperbolic Cotangent',
        explanation:
          'Rewriting $e^{\\pm i\\omega_i\\tau} = \\cos(\\omega_i\\tau) \\pm i\\sin(\\omega_i\\tau)$ and using $2\\bar{n}_i + 1 = \\frac{e^{\\beta\\hbar\\omega_i}+1}{e^{\\beta\\hbar\\omega_i}-1} = \\coth\\!\\left(\\frac{\\hbar\\omega_i}{2k_B T}\\right)$ gives the exact physical correlation function. Notice that the printed target Eq. (6.89) omits $\\hbar$, one power of $c_i$ (i.e., $c_i^2$ vs. $c_i$), and the factor of $2$ in $\\coth\\!\\left(\\frac{\\hbar\\omega_i}{2k_B T}\\right)$—minor typographical slips relative to the standard derivation shown below.',
        equationLatex:
          '\\mathcal{C}(\\tau) = \\sum_i \\frac{\\hbar c_i^2}{2m_i\\omega_i}\\left[\\coth\\!\\left(\\frac{\\hbar\\omega_i}{2k_B T}\\right)\\cos(\\omega_i\\tau) - i\\sin(\\omega_i\\tau)\\right]',
      },
    ],
    solvers: [
      {
        id: 'p65-sym',
        label: 'Symbolic Thermal Expectation & Real/Imaginary Plot (SymPy + NumPy)',
        engine: 'hybrid',
        description:
          'Verifies 2*n_bar + 1 = coth(beta*hbar*omega/2) and the exact complex combination [(n_bar+1)e^{-iw tau} + n_bar e^{iw tau}] = coth(...)cos(w tau) - i sin(w tau), and plots the noise and dissipation kernels.',
        code: `import sympy as sp
import numpy as np

hbar, w, beta, tau, c, m = sp.symbols('hbar w beta tau c m', positive=True)
n_bar = 1 / (sp.exp(beta * hbar * w) - 1)

# Verify 2*n_bar + 1 == coth(beta * hbar * w / 2)
lhs_coth = sp.simplify(2 * n_bar + 1)
rhs_coth = sp.coth(beta * hbar * w / 2)
verify("2*n_bar + 1 equals coth(hbar*w/(2 k_B T))", sp.simplify(lhs_coth - rhs_coth) == 0)

# Verify real/imaginary decomposition of ((n_bar + 1)*exp(-i*w*tau) + n_bar*exp(i*w*tau))
expr = (n_bar + 1) * sp.exp(-sp.I * w * tau) + n_bar * sp.exp(sp.I * w * tau)
target = sp.coth(beta * hbar * w / 2) * sp.cos(w * tau) - sp.I * sp.sin(w * tau)
verify("Complex bosonic mode sum matches coth*cos - i*sin", sp.simplify(sp.rewrite(expr, sp.cos) - target) == 0)

C_exact = (hbar * c**2 / (2 * m * w)) * target
show_latex("\\\\mathcal{C}_{\\\\text{mode}}(\\\\tau)", C_exact)

# Plot real (noise kernel) and imaginary (dissipation kernel) parts of a multi-mode Ohmic bath
w_modes = np.linspace(0.2, 6.0, 80)
dw = w_modes[1] - w_modes[0]
# Spectral density J(w) = 2 * alpha * w * exp(-w / w_c)
alpha, w_c, kT = 0.2, 3.0, 1.0
J_w = 2.0 * alpha * w_modes * np.exp(-w_modes / w_c)

tau_grid = np.linspace(0.0, 5.0, 200)
nu_tau = [np.sum(J_w * (1.0 / np.tanh(w_modes / (2.0 * kT))) * np.cos(w_modes * tv)) * dw / np.pi for tv in tau_grid]
eta_tau = [-np.sum(J_w * np.sin(w_modes * tv)) * dw / np.pi for tv in tau_grid]

emit_plot(
    "Bosonic Bath Self-Correlation C(tau) = Re C(tau) + i Im C(tau)",
    "Lag time tau",
    "Correlation Kernel",
    [
        {"name": "Noise kernel Re C(tau) (coth cos)", "x": tau_grid.tolist(), "y": nu_tau, "color": "#2563eb"},
        {"name": "Dissipation kernel Im C(tau) (-sin)", "x": tau_grid.tolist(), "y": eta_tau, "color": "#dc2626"},
    ]
)
`,
      },
    ],
  },
];
