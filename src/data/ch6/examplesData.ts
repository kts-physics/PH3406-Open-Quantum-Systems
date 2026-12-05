import { NotebookItem } from '../types';

export const CH6_WORKED_EXAMPLES: NotebookItem[] = [
  {
    id: 'ex-6-1',
    numberLabel: 'Example 6.1',
    title: 'Stationarity vs. Ergodicity — Basket of Batteries',
    sectionId: '6.3',
    sectionTitle: '6.3 Stochastic Processes & Wiener-Khinchin-Einstein Theorem',
    category: 'example',
    pdfPageRef: 'p. 116',
    equationRefs: 'Eq. (6.17)–(6.20)',
    summary:
      'Demonstrating how a random voltage process drawn from a mixed basket of batteries is stationary yet non-ergodic.',
    problemStatement:
      'Consider a basket full of different types of batteries (e.g., flashlight batteries, car batteries, etc.). Someone randomly draws a battery from the basket and measures its voltage $V(t)$ over a long time. Is this random process stationary? Is it ergodic?',
    steps: [
      {
        id: 'ex61-s1',
        title: 'Test for Stationarity',
        explanation:
          'Once a single battery $j$ is drawn from the basket, its terminal voltage $V^{(j)}(t) = V^{(j)}_0$ stays constant over time (ignoring slow self-discharge). Therefore, across the ensemble of random draws, the mean $\\langle V(t)\\rangle = \\langle V(0)\\rangle$ and autocorrelation $\\langle V(t_1)V(t_2)\\rangle = \\langle V^2(0)\\rangle$ do not depend on absolute time $t$, so the process **is stationary**.',
        equationLatex:
          '\\langle V(t)\\rangle = \\langle V(0)\\rangle, \\qquad \\langle V(t_1)V(t_2)\\rangle = \\langle V(0)^2\\rangle \\quad \\text{(independent of } t_1, t_2\\text{)}',
      },
      {
        id: 'ex61-s2',
        title: 'Test for Ergodicity',
        explanation:
          'Suppose the randomly selected battery happens to be a flashlight battery ($1.5\\text{ V}$). Its long-time average is $\\overline{V} = 1.5\\text{ V}$. By contrast, the ensemble average $\\langle V\\rangle$ over the entire basket mixes $1.5\\text{ V}$ flashlight batteries, $12\\text{ V}$ car batteries, etc., yielding an ensemble mean strictly different from $1.5\\text{ V}$. Since the time average of a typical realization does not equal the ensemble average ($\\overline{V} \\ne \\langle V\\rangle$), the process is **not ergodic**.',
        equationLatex:
          '\\overline{V}^{(j)} = V_0^{(j)} \\ne \\langle V\\rangle_{\\text{basket}} = \\sum_k p_k V_k',
      },
    ],
    solvers: [
      {
        id: 'ex61-num',
        label: 'Monte Carlo Battery Basket Simulation (NumPy)',
        engine: 'numpy',
        description:
          'Simulates drawing 500 batteries from a basket containing 1.5 V AA cells (50%), 9 V cells (30%), and 12 V car batteries (20%), showing time invariance (stationarity) alongside disagreement between single-draw time averages and the ensemble mean (non-ergodicity).',
        code: `import numpy as np

rng = np.random.default_rng(7)
voltages = np.array([1.5, 9.0, 12.0])
probs = np.array([0.5, 0.3, 0.2])

n_draws = 500
n_times = 100
t = np.linspace(0.0, 10.0, n_times)

# Each draw j yields a constant voltage V_j over time
drawn_V = rng.choice(voltages, size=n_draws, p=probs)
V_traces = np.repeat(drawn_V[:, None], n_times, axis=1)

ens_mean_t = np.mean(V_traces, axis=0)
single_time_avg = np.mean(V_traces[0])  # e.g. one drawn battery
exact_ens_mean = np.sum(voltages * probs)

verify("Stationarity: ensemble mean is constant in time", np.allclose(ens_mean_t, ens_mean_t[0]))
verify("Non-ergodicity: single draw differs from exact ensemble mean", not np.isclose(single_time_avg, exact_ens_mean))

print("Exact basket ensemble mean <V> =", round(float(exact_ens_mean), 3), "V")
print("Single drawn battery time average =", round(float(single_time_avg), 3), "V")

emit_plot(
    "Stationary but Non-Ergodic Battery Voltage Process",
    "Measurement time t",
    "Voltage V(t) [V]",
    [
        {"name": "Ensemble Mean <V(t)>", "x": t.tolist(), "y": ens_mean_t.tolist(), "color": "#2563eb"},
        {"name": "Single Draw 1 (Time Avg)", "x": t.tolist(), "y": V_traces[0].tolist(), "color": "#dc2626"},
        {"name": "Single Draw 2 (Time Avg)", "x": t.tolist(), "y": V_traces[1].tolist(), "color": "#16a34a"},
    ]
)
`,
      },
    ],
  },
  {
    id: 'ex-6-2',
    numberLabel: 'Example 6.2',
    title: 'Exponential Autocorrelation & Lorentzian Unilateral PSD',
    sectionId: '6.3',
    sectionTitle: '6.3 Stochastic Processes & Wiener-Khinchin-Einstein Theorem',
    category: 'example',
    pdfPageRef: 'p. 117',
    equationRefs: 'Eq. (6.26)–(6.27), Fig. 6.3',
    summary:
      'Evaluating the unilateral power spectral density S_x(omega) of a stationary signal with exponential autocorrelation exp(-|tau|/tau_1) to obtain a Lorentzian spectrum (Fig. 6.3).',
    problemStatement:
      'Find the unilateral power spectral density $S_x(\\omega)$ for a stationary stochastic process whose autocorrelation function is $\\mathcal{C}_x(\\tau) = \\mathcal{C}_x(0)e^{-|\\tau|/\\tau_1}$ (Eq. (6.26)).',
    lectureBlocks: [
      {
        id: 'ex62-fig-6-3',
        kind: 'figure',
        label: 'Figure 6.3',
        title: 'Exponential Autocorrelation and Its Lorentzian PSD',
        imageUrl: '/assets/figures/ch6/fig-6-3-example-6-2.png',
        imageAlt:
          'Plot of exponential autocorrelation C_x(tau) alongside the Lorentzian power spectral density S_x(omega) of width 1/tau_1',
        imageCaption:
          'Figure 6.3: Exponential autocorrelation function $\\mathcal{C}_x(\\tau) = \\mathcal{C}_x(0)e^{-|\\tau|/\\tau_1}$ (left) and the corresponding Lorentzian unilateral power spectral density $S_x(\\omega)$ with roll-off corner frequency $\\omega_c = 1/\\tau_1$ (right).',
      },
    ],
    steps: [
      {
        id: 'ex62-s1',
        title: 'Apply the Unilateral Wiener-Khinchin-Einstein Integral',
        explanation:
          'For $\\tau \\ge 0$, $|\\tau| = \\tau$, so $\\mathcal{C}_x(\\tau) = \\mathcal{C}_x(0)e^{-\\tau/\\tau_1}$. Using the unilateral PSD definition $S_x(\\omega) = 4\\int_0^\\infty \\mathcal{C}_x(\\tau)\\cos(\\omega\\tau)\\,d\\tau$ (doubling the two-sided spectrum Eq. (6.24)):',
        equationLatex:
          'S_x(\\omega) = 4\\mathcal{C}_x(0)\\int_0^{\\infty} e^{-\\tau/\\tau_1}\\cos(\\omega\\tau)\\,d\\tau = 4\\mathcal{C}_x(0)\\,\\text{Re}\\!\\left(\\int_0^{\\infty} e^{-(1/\\tau_1 - i\\omega)\\tau}\\,d\\tau\\right)',
      },
      {
        id: 'ex62-s2',
        title: 'Evaluate the Integral to Obtain the Lorentzian Spectrum',
        explanation:
          'Evaluating the exponential integral gives $\\text{Re}\\!\\left(\\frac{1}{1/\\tau_1 - i\\omega}\\right) = \\frac{1/\\tau_1}{1/\\tau_1^2 + \\omega^2} = \\frac{\\tau_1}{1 + \\omega^2\\tau_1^2}$, which yields Eq. (6.27). At low frequencies $\\omega \\ll 1/\\tau_1$ the spectrum is flat (white), while for $\\omega \\gg 1/\\tau_1$ it falls off as $1/\\omega^2$ (Fig. 6.3).',
        equationLatex:
          'S_x(\\omega) = 4\\mathcal{C}_x(0)\\frac{\\tau_1}{1 + \\omega^2\\tau_1^2}',
      },
    ],
    solvers: [
      {
        id: 'ex62-sym',
        label: 'Symbolic Integral & Lorentzian Plot (SymPy + NumPy)',
        engine: 'hybrid',
        description:
          'Evaluates the Fourier cosine integral symbolically with SymPy to confirm Eq. (6.27) and plots the normalized unilateral PSD S_x(omega)/C_x(0) for two correlation times.',
        code: `import sympy as sp
import numpy as np

tau, tau1, w, C0 = sp.symbols('tau tau1 w C0', positive=True)
S_w = sp.simplify(4 * C0 * sp.integrate(sp.exp(-tau / tau1) * sp.cos(w * tau), (tau, 0, sp.oo)))
S_target = 4 * C0 * tau1 / (1 + w**2 * tau1**2)

verify("Unilateral PSD matches Eq. (6.27)", sp.simplify(S_w - S_target) == 0)
show_latex("S_x(\\\\omega)", S_w)

# Plot normalized Lorentzian PSD for tau_1 = 0.5 and tau_1 = 1.5
omega_grid = np.linspace(0.0, 10.0, 250)
psd_fast = 4.0 * 0.5 / (1.0 + (omega_grid * 0.5)**2)
psd_slow = 4.0 * 1.5 / (1.0 + (omega_grid * 1.5)**2)

emit_plot(
    "Lorentzian Unilateral PSD S_x(omega) / C_x(0) — Eq. (6.27)",
    "Angular frequency omega",
    "S_x(omega) / C_x(0)",
    [
        {"name": "tau_1 = 0.5 (broader spectrum)", "x": omega_grid.tolist(), "y": psd_fast.tolist(), "color": "#2563eb"},
        {"name": "tau_1 = 1.5 (narrower spectrum)", "x": omega_grid.tolist(), "y": psd_slow.tolist(), "color": "#dc2626"},
    ]
)
`,
      },
    ],
  },
  {
    id: 'ex-6-3',
    numberLabel: 'Example 6.3',
    title: 'White Noise Spectrum & Delta Autocorrelation',
    sectionId: '6.3',
    sectionTitle: '6.3 Stochastic Processes & Wiener-Khinchin-Einstein Theorem',
    category: 'example',
    pdfPageRef: 'p. 117',
    equationRefs: 'Eq. (6.28)',
    summary:
      'Inverting a frequency-independent white noise unilateral PSD S_x(omega) = S_0 via the Wiener-Khinchin-Einstein theorem to obtain a Dirac delta autocorrelation (S_0/2) delta(tau).',
    problemStatement:
      'Find the autocorrelation function $\\mathcal{C}_x(\\tau)$ corresponding to **white noise**, whose unilateral power spectral density is flat across all frequencies: $S_x(\\omega) = S_0$ (Eq. (6.28)).',
    steps: [
      {
        id: 'ex63-s1',
        title: 'Convert Unilateral PSD to Two-Sided PSD',
        explanation:
          'The inverse Fourier formula Eq. (6.23) uses the **two-sided** spectral density. Since the unilateral PSD satisfies $S_x(\\omega) = 2S_{\\text{two-sided}}(\\omega) = S_0$ for $\\omega \\ge 0$ and $S_{\\text{two-sided}}(-\\omega) = S_{\\text{two-sided}}(\\omega)$, we have $S_{\\text{two-sided}}(\\omega) = \\frac{S_0}{2}$ for all $\\omega \\in (-\\infty, \\infty)$.',
        equationLatex: 'S_{\\text{two-sided}}(\\omega) = \\frac{S_0}{2}',
      },
      {
        id: 'ex63-s2',
        title: 'Apply the Inverse Fourier Transform Eq. (6.23)',
        explanation:
          'Substituting $S_{\\text{two-sided}}(\\omega) = S_0/2$ into Eq. (6.23) and using the Fourier representation of the Dirac delta function $\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} e^{i\\omega\\tau}\\,d\\omega = \\delta(\\tau)$ gives the idealized zero-correlation-time result. Real physical noise only behaves as white noise up to a high-frequency cutoff $\\omega_c \\gg 1/\\tau_1$, approaching $\\delta(\\tau)$ as $\\tau_1 \\to 0$.',
        equationLatex:
          '\\mathcal{C}_x(\\tau) = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} \\frac{S_0}{2} e^{i\\omega\\tau}\\,d\\omega = \\frac{S_0}{2}\\delta(\\tau)',
      },
    ],
    solvers: [
      {
        id: 'ex63-num',
        label: 'Finite-Bandwidth White Noise Limit (SymPy + NumPy)',
        engine: 'hybrid',
        description:
          'Takes the tau_1 -> 0 white-noise limit of Example 6.2 with S_0 = 4 C_0 tau_1 held fixed, showing convergence to (S_0/2) delta(tau).',
        code: `import sympy as sp
import numpy as np

# Check normalization of the Lorentzian approximation to (S_0/2)*delta(tau)
tau, tau1, S0 = sp.symbols('tau tau1 S0', positive=True)
C_reg = (S0 / (4 * tau1)) * sp.exp(-sp.Abs(tau) / tau1)
area = sp.integrate(C_reg, (tau, -sp.oo, sp.oo))
verify("Integral over all tau equals S0/2 independent of tau1", sp.simplify(area - S0 / 2) == 0)
show_latex("\\\\text{Normalized area as }\\\\tau_1 \\\\to 0", area)

# Plot convergence toward delta(tau) as correlation time tau1 shrinks (S0 = 2.0 -> integral = 1.0)
S0_val = 2.0
tau_grid = np.linspace(-1.0, 1.0, 300)
series = []
for tau_c, col in [(0.3, "#2563eb"), (0.12, "#0d9488"), (0.05, "#dc2626")]:
    y = (S0_val / (4.0 * tau_c)) * np.exp(-np.abs(tau_grid) / tau_c)
    series.append({"name": f"tau_1 = {tau_c}", "x": tau_grid.tolist(), "y": y.tolist(), "color": col})

emit_plot(
    "Approach to White-Noise Autocorrelation (S_0/2) delta(tau) as tau_1 -> 0",
    "Lag time tau",
    "C_x(tau)",
    series
)
`,
      },
    ],
  },
];
