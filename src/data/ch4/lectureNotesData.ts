import { NotebookItem } from '../types';

export const CH4_LECTURE_NOTES: NotebookItem[] = [
  {
    id: 'lec-4-1',
    numberLabel: 'Section 4.1',
    title: 'Problems with Quantum Mechanics & Interpretations',
    sectionId: '4.1',
    sectionTitle: '4.1 Problems with Quantum Mechanics',
    category: 'notes',
    pdfPageRef: 'pp. 67–70',
    equationRefs: 'Foundations',
    epigraph: {
      quote:
        'I recall that during one walk Einstein suddenly stopped, turned to me and asked whether I really believed that the moon exists only when I look at it.',
      attribution: '— Abraham Pais, Rev. Mod. Phys. 51, 863 (1979)',
    },
    summary:
      'From the Copenhagen interpretation, complementarity, and the Heisenberg–von Neumann cut to Bell’s shifty split, Bohmian mechanics, and the modern decoherence program.',
    problemStatement:
      'Examine the foundational measurement paradoxes of quantum mechanics—specifically the clash between linear unitary Schrödinger evolution and nonlinear indeterministic wavefunction collapse—and trace how the Copenhagen interpretation, von Neumann’s chain, Wigner’s friend, and environmental decoherence address them.',
    lectureBlocks: [
      {
        id: 'lec41-intro',
        kind: 'prose',
        title: '4.1.1 Copenhagen Interpretation',
        body: 'In the late 1920s, Niels Bohr, Werner Heisenberg, Wolfgang Pauli, and collaborators forged the Copenhagen interpretation around Bohr’s Institute in Copenhagen. Its core posits that physical systems lack definite properties prior to measurement: a quantum state is encoded by a complex wavefunction $|\\psi\\rangle$ whose squared modulus $|\\psi(x)|^2$ (Born rule) gives only probabilities of outcomes. While the Schrödinger equation evolves $|\\psi\\rangle$ deterministically and linearly, the measurement act yields an indeterministic outcome. Two guiding principles shaped Bohr’s framework: the Complementarity Principle (1927), stating that quantum objects exhibit mutually exclusive yet jointly exhaustive aspects (such as wave-like interference versus particle-like which-path localization, or position $\\hat{x}$ versus momentum $\\hat{p}$) that cannot be simultaneously observed in a single setup; and the Correspondence Principle (1920), requiring quantum mechanics to reproduce classical mechanics in the macroscopic limit (formally $h \\to 0$ or large quantum numbers) and insisting that measurement outcomes be communicated in classical language.',
      },
      {
        id: 'lec41-feynman-quote',
        kind: 'quote',
        body: 'A philosopher once said: ‘It is necessary for the very existence of science that the same conditions always produce the same results.’ Well, they do not. You set up the circumstances, with the same conditions every time, and you cannot predict behind which hole you will see the electron.',
        attribution: '— Richard P. Feynman, The Character of Physical Law',
      },
      {
        id: 'lec41-measurement-problem',
        kind: 'callout',
        title: 'The Measurement Problem',
        body: 'In standard quantum mechanics there are two incompatible dynamical rules: (1) smooth, deterministic, linear, unitary Schrödinger evolution $i\\hbar\\partial_t|\\psi\\rangle = \\hat{H}|\\psi\\rangle$ when unmeasured, and (2) sudden, indeterministic, nonlinear, non-unitary state-vector reduction (collapse) upon measurement—with no unambiguous rule specifying where the quantum system ends and the classical apparatus begins.',
      },
      {
        id: 'lec41-post-copenhagen',
        kind: 'prose',
        title: '4.1.2 Interpretation After Copenhagen: Von Neumann’s Cut & Wigner’s Friend',
        body: 'While Ehrenfest’s theorem showed that expectation values of narrow wavepackets follow classical equations of motion, it did not explain why macroscopic superpositions do not persist. Paul Dirac (1930) and John von Neumann (1932) placed quantum mechanics on rigorous Hilbert-space foundations and modeled measurement as an interaction between a quantum system $S$ and a quantum apparatus $A$. Moving the classical–quantum boundary (the Heisenberg cut or von Neumann schnitt) outward simply entangles $S$ with $A$, $A$ with the human retina, and so on along the von Neumann chain—leading von Neumann and Eugene Wigner (1961) to speculate that conscious observation terminates the chain (illustrated by the Wigner’s friend paradox).',
      },
      {
        id: 'lec41-wigner-quote',
        kind: 'quote',
        body: 'All that quantum mechanics purports to provide are probability connections between subsequent impressions (also called ‘apperceptions’) of the consciousness, and even though the dividing line between the observer, whose consciousness is being affected, and the observed physical object can be shifted towards the one or the other to a considerable degree, it cannot be eliminated.',
        attribution: '— Eugene Wigner (1961)',
      },
      {
        id: 'lec41-shifty-split',
        kind: 'callout',
        label: 'Fig. 4.1 · Bell’s Critique',
        title: 'The Shifty Split & Bohmian Pilot-Wave Theory',
        body: 'John Bell famously criticized the ill-defined quantum/classical boundary as “the shifty split.” Earlier, David Bohm (1952) revived de Broglie’s pilot-wave theory as a deterministic non-local hidden-variable alternative in which particles always have definite trajectories guided by $\\psi$, reproducing all standard predictions (Footnote 1). Its explicit non-locality initially clashed with intuition from special relativity, until Bell’s theorem and experimental Bell tests showed that any hidden-variable theory reproducing quantum correlations must indeed be non-local.',
      },
      {
        id: 'lec41-fig-4-1',
        kind: 'figure',
        label: 'Figure 4.1',
        title: 'Shifty split',
        imageUrl: '/assets/figures/ch4/fig-4-1-shifty-split.png',
        imageAlt: 'John Bell shifty split cartoon showing the ambiguous quantum-classical boundary',
        imageCaption: 'Figure 4.1: Shifty split. Illustrated by John Bell.',
      },
      {
        id: 'lec41-decoherence-intro',
        kind: 'prose',
        title: '4.1.3 Present State of Interpretation: Decoherence',
        body: 'Beginning with H. Dieter Zeh (1970, Footnote 2) and developed by Erich Joos & Zeh (1985, Footnote 3) and Wojciech H. Zurek (1981–2003, Footnote 4), decoherence theory drops the artificial isolation of macroscopic objects. Treating the system plus its surrounding environment as a closed, unitarily evolving composite $S + E$ produces non-unitary reduced dynamics for $S$ alone. Crucially, decoherence is not a separate interpretation (unlike GRW spontaneous collapse, Consistent Histories, or QBism), but a direct consequence of standard unitary quantum mechanics applied to open systems.',
      },
      {
        id: 'lec41-footnotes',
        kind: 'note',
        label: 'Footnotes 1–4',
        title: 'Historical Literature from Lecture Text',
        bullets: [
          'Footnote 1: D. Bohm, “A suggested interpretation of the quantum theory in terms of ‘hidden’ variables. I & II,” Phys. Rev. 85, 166 & 180 (1952).',
          'Footnote 2: H. D. Zeh, “On the interpretation of measurement in quantum theory,” Found. Phys. 1, 69 (1970).',
          'Footnote 3: E. Joos and H. D. Zeh, “The emergence of classical properties through interaction with the environment,” Z. Phys. B 59, 223 (1985).',
          'Footnote 4: W. H. Zurek, Phys. Rev. D 24, 1516 (1981); Phys. Rev. D 26, 1862 (1982); Rev. Mod. Phys. 75, 715 (2003).',
        ],
      },
    ],
    steps: [
      {
        id: 'l41-s1',
        title: 'Two-Rule Tension in Standard Copenhagen Quantum Mechanics',
        explanation:
          'Isolated quantum systems evolve via the unitary Schrödinger propagator $\\hat{U}(t) = e^{-i\\hat{H}t/\\hbar}$, which preserves superpositions and linearity. Measurement, by contrast, is modeled as a projective collapse $|\\psi\\rangle \\mapsto |a_i\\rangle$ occurring with Born probability $|\\langle a_i|\\psi\\rangle|^2$.',
        equationLatex:
          '|\\psi(t)\\rangle = e^{-i\\hat{H}t/\\hbar}|\\psi(0)\\rangle \\qquad \\text{vs.} \\qquad |\\psi\\rangle \\xrightarrow{\\text{meas.}} \\frac{\\hat{P}_i|\\psi\\rangle}{\\sqrt{\\langle\\psi|\\hat{P}_i|\\psi\\rangle}}',
      },
      {
        id: 'l41-s2',
        title: 'Why the Von Neumann Cut Cannot Be Fixed Arbitrarily Without Decoherence',
        explanation:
          'When an apparatus $A$ and observer $O$ are treated quantum mechanically, linearity simply extends entanglement across $S \\otimes A \\otimes O$ rather than eliminating superpositions—until unavoidable environmental coupling suppresses local interference.',
        equationLatex:
          '\\left(\\sum_i c_i |s_i\\rangle\\right)|a_0\\rangle|o_0\\rangle \\xrightarrow{\\hat{U}_{SAO}} \\sum_i c_i |s_i\\rangle|a_i\\rangle|o_i\\rangle',
      },
    ],
    solvers: [
      {
        id: 'l41-sympy',
        label: 'SymPy: Von Neumann Chain Entanglement',
        engine: 'sympy',
        description:
          'Verify symbolically that extending unitary pre-measurement from system S to apparatus A and observer O preserves global purity while forcing the reduced system state ρ_S to become diagonal.',
        code: `from sympy import kronecker_product as kron

# Superposition of |0>_S and |1>_S coupled sequentially to apparatus A and observer O
alpha, beta = symbols('alpha beta', complex=True)
norm_cond = Eq(Abs(alpha)**2 + Abs(beta)**2, 1)

# Initial state: (alpha|0> + beta|1>)_S x |0>_A x |0>_O
psi_0 = kron(alpha*ket0 + beta*ket1, kron(ket0, ket0))

# CNOT_SA followed by CNOT_AO propagates the coherent superposition along the chain
CNOT_2 = Matrix([
    [1,0,0,0],
    [0,1,0,0],
    [0,0,0,1],
    [0,0,1,0],
])
U_SA = kron(CNOT_2, I2)
U_AO = kron(I2, CNOT_2)
psi_SAO = U_AO * U_SA * psi_0

# Global purity stays 1
rho_SAO = psi_SAO * psi_SAO.H
tr_global_sq = simplify(trace(rho_SAO * rho_SAO).subs(Abs(alpha)**2 + Abs(beta)**2, 1))

# Partial trace over A and O yields diagonal rho_S
rho_S = zeros(2, 2)
for a in range(2):
    ea = eye(2)[:, a]
    for o in range(2):
        eo = eye(2)[:, o]
        P_ao = kron(I2, kron(ea, eo))
        rho_S += P_ao.H * rho_SAO * P_ao
rho_S = simplify(rho_S)

show_latex("\\\\hat{\\\\rho}_S = \\\\mathrm{Tr}_{AO}(|\\\\Psi_{SAO}\\\\rangle\\\\langle\\\\Psi_{SAO}|)", rho_S)
verify("Global SAO chain stays pure: Tr(rho_SAO^2) == 1", tr_global_sq == 1)
verify("Reduced system S loses all off-diagonal coherence", rho_S[0, 1] == 0 and rho_S[1, 0] == 0)
`,
      },
    ],
  },
  {
    id: 'lec-4-2',
    numberLabel: 'Section 4.2',
    title: 'Principle of Superposition and Schrödinger’s Cat',
    sectionId: '4.2',
    sectionTitle: '4.2 Superposition & Schrödinger’s Cat',
    category: 'notes',
    pdfPageRef: 'pp. 70–71',
    equationRefs: 'Conceptual Foundations',
    summary:
      'Schrödinger’s 1935 cat gedankenexperiment and Maximilian Schlosshauer’s decomposition of the measurement puzzle into three distinct problems.',
    problemStatement:
      'Identify the three core questions raised by macroscopic superpositions like Schrödinger’s cat, and separate them into the three operational measurement problems defined by Schlosshauer (2008).',
    lectureBlocks: [
      {
        id: 'lec42-cat',
        kind: 'prose',
        title: '4.2 Principle of Superposition and Schrödinger’s Cat (1935)',
        body: 'In a macroscopic cat box, a decaying radioactive atom triggers a hammer that breaks a vial of poison, entangling a microscopic superposition $|\\text{undecayed}\\rangle + |\\text{decayed}\\rangle$ with the macroscopic state $|\\text{alive}\\rangle + |\\text{dead}\\rangle$ (Fig. 4.2). This sharpens three foundational questions about the quantum–classical transition:',
        bullets: [
          '1. Why do we never observe macroscopic objects—such as Schrödinger’s cat—in coherent superpositions of macroscopically distinct states like $|\\text{alive}\\rangle + |\\text{dead}\\rangle$?',
          '2. Why are classical properties (position, alive/dead) preferred over arbitrary orthogonal linear combinations like $|\\text{alive}\\rangle \\pm |\\text{dead}\\rangle$?',
          '3. Why does a single definite outcome emerge in each experimental run rather than all branches remaining equally real?',
        ],
      },
      {
        id: 'lec42-fig-4-2',
        kind: 'figure',
        label: 'Figure 4.2',
        title: 'Schrödinger’s cat',
        imageUrl: '/assets/figures/ch4/fig-4-2-schrodingers-cat.png',
        imageAlt: 'Schrödinger’s cat thought experiment diagram showing cat in superposition of alive and dead',
        imageCaption: 'Figure 4.2: Schrödinger’s cat.',
      },
      {
        id: 'lec42-three-problems',
        kind: 'callout',
        label: 'Key Summary · Schlosshauer (2008)',
        title: 'The Three Measurement Problems (Footnote 5)',
        body: 'Following Maximilian Schlosshauer (Decoherence and the Quantum-to-Classical Transition, Springer, 2008), the measurement puzzle cleanly splits into three distinct problems. Standard decoherence solves Problems 1 and 2 via unitary $S + E$ dynamics, while Problem 3 remains unresolved within decoherence alone:',
        bullets: [
          '1. The problem of the non-observability of interference: why macroscopic coherence terms vanish locally (SOLVED by decoherence).',
          '2. The preferred basis problem: why nature selects position or specific pointer states rather than conjugate superpositions (SOLVED by einselection / decoherence).',
          '3. The problem of outcomes: why one single outcome is observed on each run—directly tied to the wavefunction collapse postulate (NOT solved by decoherence).',
        ],
      },
    ],
    steps: [
      {
        id: 'l42-s1',
        title: 'Atom–Cat Entanglement Under Linear Schrödinger Evolution',
        explanation:
          'Starting from a half-decayed atom coupled to an initially alive cat, linearity produces a maximally entangled macroscopic superposition prior to any environmental monitoring.',
        equationLatex:
          '\\frac{1}{\\sqrt{2}}\\left(|\\text{undecayed}\\rangle + |\\text{decayed}\\rangle\\right)|\\text{alive}\\rangle \\longrightarrow \\frac{1}{\\sqrt{2}}\\left(|\\text{undecayed}\\rangle|\\text{alive}\\rangle + |\\text{decayed}\\rangle|\\text{dead}\\rangle\\right)',
      },
    ],
    solvers: [
      {
        id: 'l42-sympy',
        label: 'SymPy: Cat + Environment Coherence Suppression',
        engine: 'sympy',
        description:
          'Model a cat qubit |alive⟩, |dead⟩ entangled with an environment whose overlap ⟨E_dead|E_alive⟩ = epsilon, showing how the cat off-diagonal coherence vanishes as epsilon -> 0 while diagonal probabilities stay 1/2.',
        code: `eps = symbols('epsilon', real=True)
# Reduced density matrix of the cat subsystem when <E_dead|E_alive> = eps
rho_cat = Rational(1, 2) * Matrix([[1, eps], [eps, 1]])

evals = list(rho_cat.eigenvals().keys())
purity = simplify(trace(rho_cat**2))

show_latex("\\\\hat{\\\\rho}_{\\\\mathrm{cat}}(\\\\epsilon)", rho_cat)
show_latex("\\\\mathrm{Tr}(\\\\hat{\\\\rho}_{\\\\mathrm{cat}}^2)", purity)
verify("At eps=1 (isolated pure superposition), purity == 1", purity.subs(eps, 1) == 1)
verify("At eps=0 (decohered mixture), purity == 1/2 and coherence == 0", purity.subs(eps, 0) == Rational(1, 2))
`,
      },
    ],
  },
  {
    id: 'lec-4-3',
    numberLabel: 'Section 4.3',
    title: 'The Double-Slit Experiment & Quantum Interference',
    sectionId: '4.3',
    sectionTitle: '4.3 The Double-Slit Experiment',
    category: 'notes',
    pdfPageRef: 'pp. 71–72',
    equationRefs: 'Eq. (4.1)–(4.2)',
    summary:
      'Single-particle interference fringes from Young (1801) to Merli–Missiroli–Pozzi (1976) and Tonomura/Hitachi (1989), and the cross-term signature of quantum superposition.',
    problemStatement:
      'Derive the spatial detection probability density $\\varrho(x)$ for a particle passing through a double slit in state $|\\Psi\\rangle = \\frac{1}{\\sqrt{2}}(|\\psi_1\\rangle + |\\psi_2\\rangle)$ and isolate the quantum interference cross term.',
    lectureBlocks: [
      {
        id: 'lec43-history',
        kind: 'prose',
        title: '4.3 Historical Milestones of Double-Slit Interference',
        body: 'Thomas Young first demonstrated wave interference with light in 1801. For matter waves, Davisson and Germer observed electron diffraction in 1927, and Merli, Missiroli, and Pozzi (1976) followed by Tonomura’s Hitachi group (1989, Fig. 4.3) recorded single electrons arriving one-by-one as localized dots that gradually build up an interference fringe pattern—ruling out multi-electron collisions as the cause of interference.',
      },
      {
        id: 'lec43-fig-4-3',
        kind: 'figure',
        label: 'Figure 4.3',
        title: 'Double-slit experiment (Hitachi & NTU SPMS)',
        imageUrl: '/assets/figures/ch4/fig-4-3-double-slit-exp.png',
        imageAlt: 'Left: Hitachi biprism single-electron buildup. Right: NTU SPMS attenuated-laser single-photon buildup.',
        imageCaption:
          'Figure 4.3: Double-slit experiment. Left: Single-electron buildup at Hitachi. Right: “Homemade” single-photon-level buildup at NTU SPMS.',
      },
      {
        id: 'lec43-feynman',
        kind: 'quote',
        body: 'We choose to examine a phenomenon which is impossible, absolutely impossible, to explain in any classical way, and which has in it the heart of quantum mechanics. In reality, it contains the only mystery.',
        attribution: '— Richard P. Feynman, The Feynman Lectures on Physics, Vol. III',
      },
      {
        id: 'lec43-equations',
        kind: 'prose',
        title: 'Mathematical Decomposition of the Fringe Pattern',
        body: 'With both slits open and symmetric, the particle is described by an equal coherent superposition of slit wavepackets $|\\psi_1\\rangle$ and $|\\psi_2\\rangle$. Projecting onto the screen position basis $\\langle x|$ gives a probability density $\\varrho(x)$ equal to the classical sum of single-slit profiles plus a sign-indefinite cross term $\\mathrm{Re}\\{\\psi_1(x)\\psi_2^*(x)\\}$ responsible for constructive and destructive fringes (Fig. 4.4). (Footnote 6 notes that in de Broglie–Bohm pilot-wave mechanics, a single particle follows one definite trajectory through one slit guided by a pilot wave traversing both slits.)',
        equations: [
          {
            number: 'Eq. (4.1)',
            latex: '|\\Psi\\rangle = \\frac{1}{\\sqrt{2}}\\left(|\\psi_1\\rangle + |\\psi_2\\rangle\\right)',
          },
          {
            number: 'Eq. (4.2)',
            latex:
              '\\varrho(x) = \\frac{1}{2}\\left|\\psi_1(x) + \\psi_2(x)\\right|^2 = \\frac{1}{2}|\\psi_1(x)|^2 + \\frac{1}{2}|\\psi_2(x)|^2 + \\mathrm{Re}\\{\\psi_1(x)\\psi_2^*(x)\\}',
          },
        ],
      },
      {
        id: 'lec43-fig-4-4',
        kind: 'figure',
        label: 'Figure 4.4',
        title: 'Double-slit experiment schematic',
        imageUrl: '/assets/figures/ch4/fig-4-4-double-slit-schematic.png',
        imageAlt: 'Double-slit schematic comparing classical two-hump sum (center) and quantum interference pattern (right)',
        imageCaption:
          'Figure 4.4: Double-slit experiment schematic. Center: classical addition of single-slit densities. Right: quantum interference fringe pattern (from Schlosshauer).',
      },
    ],
    steps: [
      {
        id: 'l43-s1',
        title: 'Project the Superposition State Onto the Screen Position Basis',
        explanation:
          'Take the inner product $\\Psi(x) = \\langle x|\\Psi\\rangle$ with $\\psi_k(x) = \\langle x|\\psi_k\\rangle$ and compute the Born probability density $\\varrho(x) = |\\Psi(x)|^2$.',
        equationLatex:
          '\\varrho(x) = |\\langle x|\\Psi\\rangle|^2 = \\frac{1}{2}\\left(\\psi_1(x) + \\psi_2(x)\\right)\\left(\\psi_1^*(x) + \\psi_2^*(x)\\right)',
      },
      {
        id: 'l43-s2',
        title: 'Separate Classical Probabilities From the Quantum Cross Term',
        explanation:
          'Expanding the product yields the two classical incoherent single-slit intensities plus $\\frac{1}{2}(\\psi_1\\psi_2^* + \\psi_1^*\\psi_2) = \\mathrm{Re}\\{\\psi_1(x)\\psi_2^*(x)\\}$.',
        equationLatex:
          '\\varrho(x) = \\underbrace{\\frac{1}{2}|\\psi_1(x)|^2 + \\frac{1}{2}|\\psi_2(x)|^2}_{\\text{classical sum}} + \\underbrace{\\mathrm{Re}\\{\\psi_1(x)\\psi_2^*(x)\\}}_{\\text{interference term}}',
      },
    ],
    solvers: [
      {
        id: 'l43-numpy',
        label: 'NumPy + Plot: Double-Slit Interference vs. Classical Sum',
        engine: 'numpy',
        description:
          'Simulate two coherent diverging Gaussian slit wavepackets ψ1(x), ψ2(x) at the detection screen and plot the full interference density ρ(x) against the incoherent classical sum.',
        code: `x = np.linspace(-8.0, 8.0, 600)
d = 1.8       # slit half-separation parameter
k_eff = 2.6   # transverse wavenumber difference on the screen
sigma = 2.6   # diffracted wavepacket width at the screen

psi1 = (2*np.pi*sigma**2)**(-0.25) * np.exp(-(x - 0.35)**2/(4*sigma**2)) * np.exp(1j * k_eff * x)
psi2 = (2*np.pi*sigma**2)**(-0.25) * np.exp(-(x + 0.35)**2/(4*sigma**2)) * np.exp(-1j * k_eff * x)

rho_classical = 0.5 * np.abs(psi1)**2 + 0.5 * np.abs(psi2)**2
rho_quantum = 0.5 * np.abs(psi1 + psi2)**2
interference = np.real(psi1 * np.conj(psi2))

dx = x[1] - x[0]
verify("Quantum profile integrates near 1", abs(np.sum(rho_quantum)*dx - 1.0) < 0.05, f"integral={np.sum(rho_quantum)*dx:.4f}")
verify("Identity rho_quantum == rho_classical + Re(psi1*conj(psi2))", np.allclose(rho_quantum, rho_classical + interference))

emit_plot(
    "Double-Slit Screen Probability Density: Eq. (4.2)",
    "Screen position x",
    "Probability density rho(x)",
    [
        {"name": "Full quantum interference rho(x)", "x": x.tolist(), "y": rho_quantum.tolist(), "color": "#2563eb"},
        {"name": "Classical incoherent sum", "x": x.tolist(), "y": rho_classical.tolist(), "color": "#64748b"},
    ]
)
`,
      },
    ],
  },
  {
    id: 'lec-4-4',
    numberLabel: 'Section 4.4',
    title: 'Which-Path Information & Von Neumann Measurement',
    sectionId: '4.4',
    sectionTitle: '4.4 Which-Path Information & Measurement',
    category: 'notes',
    pdfPageRef: 'pp. 72–75',
    equationRefs: 'Eq. (4.3)–(4.9)',
    summary:
      'How which-path detection destroys interference through quantum entanglement between system and apparatus rather than uncontrollable momentum kicks alone.',
    problemStatement:
      'Model a which-path detector via the von Neumann pre-measurement scheme (Eqs. 4.3–4.4), derive the reduced system density operator (Eq. 4.8) and screen probability density $\\varrho(x)$ (Eq. 4.9), and show that fringe visibility scales with detector state overlap $|\\langle 2|1\\rangle|$.',
    lectureBlocks: [
      {
        id: 'lec44-obs',
        kind: 'prose',
        title: 'Two Key Experimental Observations',
        body: 'In the double-slit experiment, two robust facts hold: (1) whenever no which-path detector is present, an interference pattern appears; (2) whenever a detector determines which slit the particle traversed, the interference pattern disappears—even if we ignore or do not read the detector’s record. Early debates pitted wavefunction collapse against Bohr’s complementarity and Heisenberg’s microscope recoil (Fig. 4.5), which attributed lost fringes to uncontrolled momentum kicks $\\Delta p \\sim \\hbar/d$. Modern quantum optics (e.g., Scully–Englert–Walther micromaser cavities) proves that entanglement alone suffices, even when momentum disturbance is negligible.',
      },
      {
        id: 'lec44-fig-4-5',
        kind: 'figure',
        label: 'Figure 4.5',
        title: 'Heisenberg’s microscope',
        imageUrl: '/assets/figures/ch4/fig-4-5-heisenberg-microscope.png',
        imageAlt: 'Heisenberg microscope diagram showing photon scattering off electron before and after collision',
        imageCaption: 'Figure 4.5: Heisenberg’s microscope illustrating photon–electron scattering recoil.',
      },
      {
        id: 'lec44-vn-box',
        kind: 'callout',
        label: 'Measurement Scheme · Von Neumann',
        title: '4.4.1 Von Neumann Pre-Measurement & Ideal (QND) Measurement',
        body: 'Unlike Copenhagen, which treated the detector classically, von Neumann (1932; see Footnote 7 on collapse history) models both system $S$ and apparatus $A$ quantum mechanically in $\\mathcal{H}_{SA} = \\mathcal{H}_S \\otimes \\mathcal{H}_A$. Starting from a system eigenstate $|s_i\\rangle$ and a “ready” apparatus state $|a_r\\rangle$, unitary interaction correlates apparatus pointer states $|a_i\\rangle$ without disturbing $|s_i\\rangle$—an ideal or quantum non-demolition (QND) measurement. Because linearity turns a superposition into an entangled state (Eq. 4.4), von Neumann separately invoked the collapse postulate to select a single outcome.',
        equations: [
          {
            number: 'Eq. (4.3)',
            latex: '|s_i\\rangle |a_r\\rangle \\xrightarrow{\\text{measurement}} |s_i\\rangle |a_i\\rangle',
          },
          {
            number: 'Eq. (4.4)',
            latex: '|\\Psi\\rangle = \\left(\\sum_i c_i |s_i\\rangle\\right)|a_r\\rangle \\longrightarrow \\sum_i c_i |s_i\\rangle |a_i\\rangle',
          },
        ],
      },
      {
        id: 'lec44-double-slit-vn',
        kind: 'prose',
        title: 'Which-Path Entanglement and Partial Trace',
        body: 'Applying the von Neumann scheme to a double slit with initial detector ready state $|0\\rangle$ correlates slit states $|\\psi_1\\rangle, |\\psi_2\\rangle$ with detector states $|1\\rangle, |2\\rangle$. Forming the total density matrix $\\hat{\\rho}_{SA}$ and tracing out the detector leaves the reduced system density operator $\\hat{\\rho}_S$ (Eq. 4.8), whose spatial diagonal $\\langle x|\\hat{\\rho}_S|x\\rangle$ yields Eq. (4.9).',
        equations: [
          {
            number: 'Eq. (4.5)',
            latex: '|\\psi_1\\rangle|0\\rangle \\longrightarrow |\\psi_1\\rangle|1\\rangle, \\qquad |\\psi_2\\rangle|0\\rangle \\longrightarrow |\\psi_2\\rangle|2\\rangle',
          },
          {
            number: 'Eq. (4.6)',
            latex: '|\\Psi\\rangle = \\frac{1}{\\sqrt{2}}\\left(|\\psi_1\\rangle|1\\rangle + |\\psi_2\\rangle|2\\rangle\\right)',
          },
          {
            number: 'Eq. (4.7)',
            latex:
              '\\hat{\\rho}_{SA} = \\frac{1}{2}\\Big(|\\psi_1\\rangle\\langle\\psi_1|\\otimes|1\\rangle\\langle 1| + |\\psi_1\\rangle\\langle\\psi_2|\\otimes|1\\rangle\\langle 2| + |\\psi_2\\rangle\\langle\\psi_1|\\otimes|2\\rangle\\langle 1| + |\\psi_2\\rangle\\langle\\psi_2|\\otimes|2\\rangle\\langle 2|\\Big)',
          },
          {
            number: 'Eq. (4.8)',
            latex:
              '\\hat{\\rho}_S = \\mathrm{Tr}_A(\\hat{\\rho}_{SA}) = \\frac{1}{2}\\Big(|\\psi_1\\rangle\\langle\\psi_1| + |\\psi_2\\rangle\\langle\\psi_2| + |\\psi_1\\rangle\\langle\\psi_2|\\langle 2|1\\rangle + |\\psi_2\\rangle\\langle\\psi_1|\\langle 1|2\\rangle\\Big)',
          },
          {
            number: 'Eq. (4.9)',
            latex:
              '\\varrho(x) = \\langle x|\\hat{\\rho}_S|x\\rangle = \\frac{1}{2}|\\psi_1(x)|^2 + \\frac{1}{2}|\\psi_2(x)|^2 + \\mathrm{Re}\\big\\{\\psi_1(x)\\psi_2^*(x)\\langle 2|1\\rangle\\big\\}',
          },
        ],
      },
      {
        id: 'lec44-complementarity-callout',
        kind: 'callout',
        label: 'Physical Consequence',
        title: 'Complementarity From Entanglement',
        body: 'If $|1\\rangle$ and $|2\\rangle$ are orthogonal ($\\langle 2|1\\rangle = 0$), which-path information is maximally recorded and the interference cross term vanishes completely. If the detector states are partially distinguishable ($0 < |\\langle 2|1\\rangle| < 1$), fringe visibility is smoothly damped proportionally to $|\\langle 2|1\\rangle|$. Thus, complementarity can be regarded as a consequence of quantum entanglement.',
      },
    ],
    steps: [
      {
        id: 'l44-s1',
        title: 'Construct the Composite Density Operator After Slit–Detector Interaction',
        explanation:
          'Linearity maps $|\\Psi_0\\rangle = \\frac{1}{\\sqrt{2}}(|\\psi_1\\rangle + |\\psi_2\\rangle)|0\\rangle$ to the entangled state Eq. (4.6), whose outer product $|\\Psi\\rangle\\langle\\Psi|$ gives the four-term density operator Eq. (4.7).',
        equationLatex:
          '|\\Psi\\rangle = \\frac{1}{\\sqrt{2}}\\left(|\\psi_1\\rangle|1\\rangle + |\\psi_2\\rangle|2\\rangle\\right)',
      },
      {
        id: 'l44-s2',
        title: 'Take the Partial Trace Over Apparatus States',
        explanation:
          'Using $\\mathrm{Tr}_A(|i\\rangle\\langle j|) = \\langle j|i\\rangle$, each cross term $|\\psi_i\\rangle\\langle\\psi_j| \\otimes |i\\rangle\\langle j|$ picks up the inner product $\\langle j|i\\rangle$, producing Eq. (4.8).',
        equationLatex:
          '\\mathrm{Tr}_A\\big(|\\psi_1\\rangle\\langle\\psi_2|\\otimes|1\\rangle\\langle 2|\\big) = |\\psi_1\\rangle\\langle\\psi_2|\\langle 2|1\\rangle',
      },
      {
        id: 'l44-s3',
        title: 'Evaluate Position Expectation Density ϱ(x) = ⟨x|ρ̂_S|x⟩',
        explanation:
          'Combining the two conjugate cross terms $z + z^* = 2\\mathrm{Re}(z)$ with the $1/2$ prefactor reproduces Eq. (4.9), showing direct modulation of fringe contrast by $\\langle 2|1\\rangle$.',
        equationLatex:
          '\\varrho(x) = \\frac{1}{2}|\\psi_1(x)|^2 + \\frac{1}{2}|\\psi_2(x)|^2 + \\mathrm{Re}\\big\\{\\psi_1(x)\\psi_2^*(x)\\langle 2|1\\rangle\\big\\}',
      },
    ],
    solvers: [
      {
        id: 'l44-hybrid',
        label: 'SymPy + Plot: Partial Trace & Fringe Visibility Decay',
        engine: 'hybrid',
        description:
          'Verify Eq. (4.8) symbolically for detector overlap <2|1> = cos(theta), and plot Eq. (4.9) across full, partial, and zero detector overlap.',
        code: `from sympy import kronecker_product as kron
theta = symbols('theta', real=True)

# Represent slit states |psi1>, |psi2> as |0>_S, |1>_S and detector states with <2|1> = cos(theta)
d1 = ket0
d2 = cos(theta)*ket0 + sin(theta)*ket1

Psi = (kron(ket0, d1) + kron(ket1, d2)) / sqrt(2)
rho_SA = Psi * Psi.H

# Partial trace over detector A
rho_S = zeros(2, 2)
for k in range(2):
    ek = eye(2)[:, k]
    rho_S += kron(I2, ek.H) * rho_SA * kron(I2, ek)
rho_S = simplify(rho_S)

show_latex("\\\\hat{\\\\rho}_S = \\\\mathrm{Tr}_A(\\\\hat{\\\\rho}_{SA})", rho_S)
verify("Off-diagonal element equals (1/2)*cos(theta) = (1/2)<2|1>", simplify(rho_S[0, 1] - cos(theta)/2) == 0)

# Plot Eq. (4.9) fringe visibility as detector distinguishability increases
x = np.linspace(-7.0, 7.0, 500)
sigma, k_eff = 2.5, 2.6
p1 = (2*np.pi*sigma**2)**(-0.25) * np.exp(-(x - 0.3)**2/(4*sigma**2)) * np.exp(1j * k_eff * x)
p2 = (2*np.pi*sigma**2)**(-0.25) * np.exp(-(x + 0.3)**2/(4*sigma**2)) * np.exp(-1j * k_eff * x)

base = 0.5*np.abs(p1)**2 + 0.5*np.abs(p2)**2
rho_v1 = base + np.real(p1 * np.conj(p2) * 1.0)
rho_v05 = base + np.real(p1 * np.conj(p2) * 0.5)
rho_v0 = base

emit_plot(
    "Double-Slit Fringes vs. Detector Overlap <2|1>",
    "Screen position x",
    "Probability density rho(x)",
    [
        {"name": "<2|1> = 1.0 (no which-path info)", "x": x.tolist(), "y": rho_v1.tolist(), "color": "#2563eb"},
        {"name": "<2|1> = 0.5 (partial info)", "x": x.tolist(), "y": rho_v05.tolist(), "color": "#0d9488"},
        {"name": "<2|1> = 0.0 (orthogonal which-path)", "x": x.tolist(), "y": rho_v0.tolist(), "color": "#64748b"},
    ]
)
`,
      },
    ],
  },
  {
    id: 'lec-4-5',
    numberLabel: 'Section 4.5',
    title: 'Environmental Monitoring & Local Damping of Interference',
    sectionId: '4.5',
    sectionTitle: '4.5 Environmental Monitoring',
    category: 'notes',
    pdfPageRef: 'pp. 75–76',
    equationRefs: 'Eq. (4.10)–(4.13)',
    summary:
      'Replacing the human-built apparatus with unavoidable air molecules and thermal photons explains how the environment acts as a relentless which-path monitor.',
    problemStatement:
      'Replace the measuring apparatus $A$ with an ambient environment $E$ to derive Eqs. (4.10)–(4.11), and analyze the exponential temporal and spatial suppression of interference overlaps in Eqs. (4.12)–(4.13).',
    lectureBlocks: [
      {
        id: 'lec45-env',
        kind: 'prose',
        title: '4.5 Open Quantum Systems & Environmental Entanglement',
        body: 'Realistic macroscopic or mesoscopic objects are never truly isolated—even in deep space they scatter ambient gas molecules and cosmic microwave background (CMB) photons. Treating the environment $E$ as a quantum system initialized in $|E_0\\rangle$, scattering off the two localized slit components produces entangled environmental states $|E_1\\rangle$ and $|E_2\\rangle$ (Eq. 4.10). Tracing out $E$ yields the particle’s local probability density Eq. (4.11) (note: the printed notes label the LHS $\\hat{\\rho}_{\\text{particle}}(x)$, representing the spatial density $\\varrho_{\\text{particle}}(x) = \\langle x|\\hat{\\rho}_S|x\\rangle$).',
        equations: [
          {
            number: 'Eq. (4.10)',
            latex:
              '\\frac{1}{\\sqrt{2}}\\left(|\\psi_1\\rangle + |\\psi_2\\rangle\\right)|E_0\\rangle \\longrightarrow \\frac{1}{\\sqrt{2}}\\left(|\\psi_1\\rangle|E_1\\rangle + |\\psi_2\\rangle|E_2\\rangle\\right)',
          },
          {
            number: 'Eq. (4.11)',
            latex:
              '\\varrho_{\\text{particle}}(x) = \\frac{1}{2}|\\psi_1(x)|^2 + \\frac{1}{2}|\\psi_2(x)|^2 + \\mathrm{Re}\\big\\{\\psi_1(x)\\psi_2^*(x)\\langle E_2|E_1\\rangle\\big\\}',
          },
        ],
      },
      {
        id: 'lec45-box',
        kind: 'callout',
        label: 'Key Mechanism',
        title: 'Environment as a Which-State Monitor',
        body: 'Because the environment continuously scatters off macroscopic objects and becomes strongly entangled with their spatial location, $\\langle E_2|E_1\\rangle \\to 0$ almost instantaneously. Interference becomes locally unobservable—resolving Measurement Problem 1 without any human observer or wavefunction collapse postulate. Coherence is not destroyed globally; rather, it is delocalized into system–environment correlations inaccessible to local measurements on $S$.',
      },
      {
        id: 'lec45-damping',
        kind: 'prose',
        title: '4.5.1 Decoherence and Local Damping of Interference',
        body: 'In generic decoherence models with macroscopically many environmental degrees of freedom, distinct pointer-branch environmental states orthogonalize exponentially on a characteristic decoherence timescale $\\tau_d$ (Eq. 4.12). Specifically, Joos and Zeh (1984, Footnote 8) showed that isotropic scattering off a superposition of two positions separated by $|x - x’|$ damps the overlap at a rate proportional to the squared separation $\\Lambda|x - x’|^2 t$ (Eq. 4.13) within the long-wavelength scattering regime.',
        equations: [
          {
            number: 'Eq. (4.12)',
            latex: '\\langle E_i(t)|E_j(t)\\rangle \\propto e^{-t/\\tau_d}, \\qquad i \\neq j',
          },
          {
            number: 'Eq. (4.13)',
            latex: '\\langle E_i(t)|E_j(t)\\rangle \\propto e^{-\\Lambda |x - x\'|^2 t}',
          },
        ],
      },
    ],
    steps: [
      {
        id: 'l45-s1',
        title: 'Many-Body Product Overlap Produces Exponential Decay',
        explanation:
          'If the environment consists of $N$ independent particles each scattering weakly with overlap $|\\langle e_1^{(k)}|e_2^{(k)}\\rangle| = 1 - \\epsilon_k < 1$, the global overlap is the product of $N$ factors less than unity.',
        equationLatex:
          '\\langle E_2|E_1\\rangle = \\prod_{k=1}^{N} \\langle e_2^{(k)}|e_1^{(k)}\\rangle \\approx \\prod_{k=1}^N e^{-\\epsilon_k} \\sim e^{-t/\\tau_d}',
      },
      {
        id: 'l45-s2',
        title: 'Scattering Localization Rate Λ|x − x′|²t',
        explanation:
          'Larger spatial separation $|x - x’|$ enables scattered radiation or gas molecules to distinguish the two branches more rapidly, so off-diagonal spatial coherence $\\rho_S(x, x’, t)$ decays quadratically faster with separation.',
        equationLatex:
          '\\rho_S(x, x\', t) \\approx \\rho_S(x, x\', 0)\\,e^{-\\Lambda |x - x\'|^2 t}',
      },
    ],
    solvers: [
      {
        id: 'l45-numpy',
        label: 'NumPy + Plot: Joos–Zeh Spatial Decoherence Decay',
        engine: 'numpy',
        description:
          'Plot the scattering-induced overlap exp(-Lambda * dx^2 * t) from Eq. (4.13) versus dimensionless time for three spatial separations |x - x\'|.',
        code: `t = np.linspace(0.0, 2.5, 400)
Lam = 1.0

for dx, label in [(0.5, "dx=0.5"), (1.0, "dx=1.0"), (2.0, "dx=2.0")]:
    pass

ov_small = np.exp(-Lam * (0.5**2) * t)
ov_med = np.exp(-Lam * (1.0**2) * t)
ov_large = np.exp(-Lam * (2.0**2) * t)

# Verify quadratic separation scaling: tau_d(dx=2) == tau_d(dx=1) / 4
verify("Quadrupling decay rate when separation doubles (Eq. 4.13)", np.isclose(ov_large[100], ov_med[100]**4))

emit_plot(
    "Scattering-Induced Decoherence Overlap: Eq. (4.13)",
    "Dimensionless time Lambda * t",
    "Environmental overlap <E_i(t)|E_j(t)>",
    [
        {"name": "|x - x'| = 0.5 (slow decay)", "x": t.tolist(), "y": ov_small.tolist(), "color": "#2563eb"},
        {"name": "|x - x'| = 1.0 (baseline)", "x": t.tolist(), "y": ov_med.tolist(), "color": "#0d9488"},
        {"name": "|x - x'| = 2.0 (4x faster decay)", "x": t.tolist(), "y": ov_large.tolist(), "color": "#e11d48"},
    ]
)
`,
      },
    ],
  },
  {
    id: 'lec-4-6',
    numberLabel: 'Section 4.6',
    title: 'The Preferred Basis Problem & Schmidt Ambiguity',
    sectionId: '4.6',
    sectionTitle: '4.6 The Preferred Basis Problem',
    category: 'notes',
    pdfPageRef: 'pp. 76–77',
    equationRefs: 'Eq. (4.14)–(4.21)',
    summary:
      'Why degenerate Schmidt decompositions allow an entangled system–apparatus state to be rewritten in incompatible bases (e.g. z-spin vs. x-spin), creating a measurement ambiguity.',
    problemStatement:
      'Analyze the Schmidt decomposition basis ambiguity (Eqs. 4.14–4.16) and demonstrate explicitly with a maximally entangled spin-$1/2$ pair (Eqs. 4.17–4.21) that the exact same composite state appears to measure both $\\hat{\\sigma}_z$ and $\\hat{\\sigma}_x$ simultaneously.',
    lectureBlocks: [
      {
        id: 'lec46-ambiguity',
        kind: 'prose',
        title: '4.6 Basis Non-Uniqueness of Entangled States',
        body: 'In a von Neumann pre-measurement, the post-interaction state $|\\Psi\\rangle = \\sum_i c_i |s_i\\rangle |a_i\\rangle$ (Eq. 4.14) can always be rewritten in an alternative pair of bases $\\{|s’_k\\rangle\\}$ and $\\{|a’_k\\rangle\\}$ (Eq. 4.15). By the Schmidt decomposition theorem, the representation is unique only when the apparatus states are orthonormal ($\\langle a_i|a_j\\rangle = \\delta_{ij}$) AND the expansion coefficients $c_i \\in \\mathbb{R}$ are non-degenerate (no two equal magnitudes, Eq. 4.16). If coefficients are degenerate, infinitely many biorthogonal bases represent the exact same state.',
        equations: [
          {
            number: 'Eq. (4.14)',
            latex: '|\\Psi\\rangle = \\sum_i c_i |s_i\\rangle |a_i\\rangle',
          },
          {
            number: 'Eq. (4.15)',
            latex: '|\\Psi\\rangle = \\sum_k d_k |s\'_k\\rangle |a\'_k\\rangle',
          },
          {
            number: 'Eq. (4.16)',
            latex: '\\langle a_i | a_j \\rangle = \\delta_{ij}, \\qquad c_i \\neq c_j \\; (i \\neq j), \\quad c_i \\in \\mathbb{R}',
          },
        ],
      },
      {
        id: 'lec46-spin-example',
        kind: 'prose',
        title: 'Spin-1/2 Ambiguity Between z-Basis and x-Basis',
        body: 'Suppose a spin-$1/2$ system $S$ interacts with a spin-$1/2$ apparatus $A$ whose $x$-eigenstates are $|0_x\\rangle, |1_x\\rangle$ (Eqs. 4.17–4.18; note Eq. 4.19 in the printed notes is an empty equation line preceding Eq. 4.20). Substituting the $x$-basis expansions into the equal-coefficient $z$-correlated state Eq. (4.20) reproduces the identical state in the $x$-basis (Eq. 4.21)—falsely suggesting the apparatus simultaneously measures the non-commuting observables $\\hat{\\sigma}_z$ and $\\hat{\\sigma}_x$!',
        equations: [
          {
            number: 'Eq. (4.17)',
            latex: '|0_x\\rangle = \\frac{1}{\\sqrt{2}}\\left(|0_z\\rangle + |1_z\\rangle\\right)',
          },
          {
            number: 'Eq. (4.18)',
            latex: '|1_x\\rangle = \\frac{1}{\\sqrt{2}}\\left(|0_z\\rangle - |1_z\\rangle\\right)',
          },
          {
            number: 'Eq. (4.20)',
            latex: '|\\Psi\\rangle = \\frac{1}{\\sqrt{2}}\\left(|0_z\\rangle_S |0_z\\rangle_A + |1_z\\rangle_S |1_z\\rangle_A\\right)',
          },
          {
            number: 'Eq. (4.21)',
            latex: '|\\Psi\\rangle = \\frac{1}{\\sqrt{2}}\\left(|0_x\\rangle_S |0_x\\rangle_A + |1_x\\rangle_S |1_x\\rangle_A\\right)',
          },
        ],
      },
      {
        id: 'lec46-box',
        kind: 'callout',
        label: 'Key Question',
        title: 'The Preferred Basis Problem',
        body: 'Since Hilbert space treats all orthonormal bases on equal mathematical footing, what physical mechanism breaks this basis symmetry and selects a single preferred set of stable states (e.g. $|\\text{alive}\\rangle, |\\text{dead}\\rangle$ or localized positions $|x\\rangle$) rather than odd superpositions like $|0_x\\rangle, |1_x\\rangle$?',
      },
    ],
    steps: [
      {
        id: 'l46-s1',
        title: 'Express |0_z⟩ and |1_z⟩ in Terms of |0_x⟩ and |1_x⟩',
        explanation:
          'Adding and subtracting Eqs. (4.17) and (4.18) inverts the Hadamard change of basis for both $S$ and $A$.',
        equationLatex:
          '|0_z\\rangle = \\frac{|0_x\\rangle + |1_x\\rangle}{\\sqrt{2}}, \\qquad |1_z\\rangle = \\frac{|0_x\\rangle - |1_x\\rangle}{\\sqrt{2}}',
      },
      {
        id: 'l46-s2',
        title: 'Substitute Into Eq. (4.20) and Cancel Cross Terms',
        explanation:
          'Expanding $|0_z\\rangle_S|0_z\\rangle_A + |1_z\\rangle_S|1_z\\rangle_A$ cancels the opposite-sign cross terms $|0_x\\rangle_S|1_x\\rangle_A$ and $|1_x\\rangle_S|0_x\\rangle_A$, yielding Eq. (4.21) identically.',
        equationLatex:
          '\\frac{(|0_x\\rangle+|1_x\\rangle)_S(|0_x\\rangle+|1_x\\rangle)_A + (|0_x\\rangle-|1_x\\rangle)_S(|0_x\\rangle-|1_x\\rangle)_A}{2\\sqrt{2}} = \\frac{1}{\\sqrt{2}}\\left(|0_x\\rangle_S|0_x\\rangle_A + |1_x\\rangle_S|1_x\\rangle_A\\right)',
      },
    ],
    solvers: [
      {
        id: 'l46-sympy',
        label: 'SymPy: Exact Basis Degeneracy Verification',
        engine: 'sympy',
        description:
          'Verify symbolically that Eq. (4.20) and Eq. (4.21) define the exact same two-qubit vector and reduced density matrices (both equal to I/2).',
        code: `from sympy import kronecker_product as kron

ket0_x = (ket0 + ket1) / sqrt(2)
ket1_x = (ket0 - ket1) / sqrt(2)

Psi_z = (kron(ket0, ket0) + kron(ket1, ket1)) / sqrt(2)
Psi_x = (kron(ket0_x, ket0_x) + kron(ket1_x, ket1_x)) / sqrt(2)

diff_vec = simplify(Psi_z - Psi_x)
show_latex("\\\\Psi_z - \\\\Psi_x", diff_vec)
verify("Eq. (4.20) and Eq. (4.21) represent the exact same state vector", diff_vec == zeros(4, 1))

# Also verify arbitrary real-orthogonal rotation by angle phi leaves |Phi+> invariant!
phi = symbols('phi', real=True)
u0 = cos(phi)*ket0 + sin(phi)*ket1
u1 = -sin(phi)*ket0 + cos(phi)*ket1
Psi_rot = simplify((kron(u0, u0) + kron(u1, u1)) / sqrt(2))
verify("Degenerate Schmidt form is invariant under ANY O(2) basis rotation", simplify(Psi_rot - Psi_z) == zeros(4, 1))
`,
      },
    ],
  },
  {
    id: 'lec-4-7-a',
    numberLabel: 'Section 4.7–4.7.2',
    title: 'Einselection & Pointer States (Quantum-Measurement Limit)',
    sectionId: '4.7',
    sectionTitle: '4.7 Einselection & Pointer States',
    category: 'notes',
    pdfPageRef: 'pp. 78–79',
    equationRefs: 'Eq. (4.22)–(4.33)',
    summary:
      'Environment-induced superselection (einselection): how the structure of H_int singles out stable, non-entangling pointer states via the commutativity criterion [Ô_S, Ĥ_int] = 0.',
    problemStatement:
      'Show how localized states resist entanglement with the environment while conjugate superpositions decohere into $S$–$E$ entanglement (Eqs. 4.22–4.28), define pointer states (Eq. 4.29), and derive the quantum-measurement commutativity criterion Eq. (4.33).',
    lectureBlocks: [
      {
        id: 'lec47-einselection',
        kind: 'prose',
        title: '4.7 Environment-Induced Superselection (Einselection)',
        body: 'In the double-slit setup, localized slit states $|\\psi_1\\rangle, |\\psi_2\\rangle$ couple cleanly to distinct environment states (Eqs. 4.22–4.23) without transforming into different system states. By contrast, if we switch to the delocalized conjugate basis $|\\psi_\\pm\\rangle$ (Eqs. 4.24–4.25), environmental interaction maps each $|\\psi_\\pm\\rangle|E_0\\rangle$ into an entangled state (Eqs. 4.26–4.28) because $|E_1\\rangle \\neq |E_2\\rangle$. Hence $|\\psi_\\pm\\rangle$ are immediately fragile and smeared into mixtures, whereas $|\\psi_{1,2}\\rangle$ remain stable. Zurek coined this dynamical pruning environment-induced superselection, or einselection.',
        equations: [
          {
            number: 'Eq. (4.22)',
            latex: '|\\psi_1\\rangle|E_0\\rangle \\longrightarrow |\\psi_1\\rangle|E_1\\rangle',
          },
          {
            number: 'Eq. (4.23)',
            latex: '|\\psi_2\\rangle|E_0\\rangle \\longrightarrow |\\psi_2\\rangle|E_2\\rangle',
          },
          {
            number: 'Eq. (4.24)',
            latex: '|\\psi_+\\rangle = \\frac{1}{\\sqrt{2}}\\left(|\\psi_1\\rangle + |\\psi_2\\rangle\\right)',
          },
          {
            number: 'Eq. (4.25)',
            latex: '|\\psi_-\\rangle = \\frac{1}{\\sqrt{2}}\\left(|\\psi_1\\rangle - |\\psi_2\\rangle\\right)',
          },
          {
            number: 'Eq. (4.26)',
            latex: '|\\psi_+\\rangle|E_0\\rangle \\longrightarrow \\frac{1}{\\sqrt{2}}\\left(|\\psi_1\\rangle|E_1\\rangle + |\\psi_2\\rangle|E_2\\rangle\\right)',
          },
          {
            number: 'Eq. (4.27)',
            latex: '|\\psi_-\\rangle|E_0\\rangle \\longrightarrow \\frac{1}{\\sqrt{2}}\\left(|\\psi_1\\rangle|E_1\\rangle - |\\psi_2\\rangle|E_2\\rangle\\right)',
          },
          {
            number: 'Eq. (4.28)',
            latex:
              '|\\psi_\\pm\\rangle|E_0\\rangle \\longrightarrow \\frac{1}{2}\\Big(|\\psi_+\\rangle\\big(|E_1\\rangle+|E_2\\rangle\\big) \\pm |\\psi_-\\rangle\\big(|E_1\\rangle-|E_2\\rangle\\big)\\Big)',
          },
        ],
      },
      {
        id: 'lec47-pointer-def',
        kind: 'definition',
        label: 'Definition · Pointer States',
        title: '4.7.1 Pointer States (Preferred States)',
        body: 'Pointer states (so named after the classical pointer needle of a measuring apparatus) are the quantum states of a system $S$ that remain least entangled with—and most robust against—the surrounding environment $E$ under the total Hamiltonian $\\hat{H}$ (Eq. 4.29). Note that the preferred basis is determined not by $\\hat{H}_S$ alone, nor solely by the environment, but by the structure of the system–environment interaction $\\hat{H}_{\\text{int}}$.',
        equations: [
          {
            number: 'Eq. (4.29)',
            latex: '\\hat{H} = \\hat{H}_S + \\hat{H}_E + \\hat{H}_{\\text{int}}',
          },
        ],
      },
      {
        id: 'lec47-qml',
        kind: 'prose',
        title: '4.7.2 Pointer States in the Quantum-Measurement Limit',
        body: 'When the interaction dominates the intrinsic dynamics ($\\hat{H}_{\\text{int}} \\gg \\hat{H}_S, \\hat{H}_E$), $\\hat{H} \\approx \\hat{H}_{\\text{int}}$ (Eq. 4.30). Pointer states $|s_i\\rangle$ must evolve without becoming entangled with $E$, remaining product states up to eigenvalues $\\lambda_i$ (Eq. 4.31). Defining a system observable $\\hat{O}_S = \\sum_i o_i |s_i\\rangle\\langle s_i|$ (Eq. 4.32) diagonal in the pointer basis shows that non-entangling evolution occurs if and only if $\\hat{O}_S$ commutes with $\\hat{H}_{\\text{int}}$ (Eq. 4.33).',
        equations: [
          {
            number: 'Eq. (4.30)',
            latex: '\\hat{H} \\approx \\hat{H}_{\\text{int}}',
          },
          {
            number: 'Eq. (4.31)',
            latex: 'e^{-i\\hat{H}_{\\text{int}}t/\\hbar}|s_i\\rangle|E_0\\rangle = \\lambda_i |s_i\\rangle e^{-i\\hat{H}_{\\text{int}}t/\\hbar}|E_0\\rangle \\equiv \\lambda_i |s_i\\rangle|E_i(t)\\rangle',
          },
          {
            number: 'Eq. (4.32)',
            latex: '\\hat{O}_S = \\sum_i o_i |s_i\\rangle\\langle s_i|',
          },
        ],
      },
      {
        id: 'lec47-comm-box',
        kind: 'theorem',
        label: 'Commutativity Criterion',
        title: 'Quantum-Measurement Pointer Condition',
        body: 'In the interaction-dominated (quantum-measurement) limit, the pointer basis consists of eigenstates of any system observable $\\hat{O}_S$ satisfying:',
        equations: [
          {
            number: 'Eq. (4.33)',
            latex: '\\big[\\hat{O}_S, \\hat{H}_{\\text{int}}\\big] = 0',
          },
        ],
      },
    ],
    steps: [
      {
        id: 'l47a-s1',
        title: 'Rewrite Localized Evolution in the Conjugate Basis |ψ_±⟩',
        explanation:
          'Substitute $|\\psi_1\\rangle = (|\\psi_+\\rangle + |\\psi_-\\rangle)/\\sqrt{2}$ and $|\\psi_2\\rangle = (|\\psi_+\\rangle - |\\psi_-\\rangle)/\\sqrt{2}$ into Eq. (4.26) to obtain Eq. (4.28), demonstrating that $|\\psi_+\\rangle|E_0\\rangle$ turns into a correlated $S$–$E$ entangled state unless $|E_1\\rangle = |E_2\\rangle$.',
        equationLatex:
          '\\frac{1}{\\sqrt{2}}\\left(|\\psi_1\\rangle|E_1\\rangle + |\\psi_2\\rangle|E_2\\rangle\\right) = \\frac{1}{2}|\\psi_+\\rangle\\big(|E_1\\rangle+|E_2\\rangle\\big) + \\frac{1}{2}|\\psi_-\\rangle\\big(|E_1\\rangle-|E_2\\rangle\\big)',
      },
      {
        id: 'l47a-s2',
        title: 'Derive the Commutativity Criterion [Ô_S, Ĥ_int] = 0',
        explanation:
          'For every eigenstate $|s_i\\rangle$ of $\\hat{O}_S$ to remain an eigenstate under $e^{-i\\hat{H}_{\\text{int}}t/\\hbar}$, $\\hat{H}_{\\text{int}}$ cannot mix distinct $|s_i\\rangle$ blocks: $\\hat{H}_{\\text{int}} = \\sum_i |s_i\\rangle\\langle s_i| \\otimes \\hat{E}_i$, which immediately satisfies $[\\hat{O}_S \\otimes \\hat{I}_E, \\hat{H}_{\\text{int}}] = 0$.',
        equationLatex:
          '\\hat{H}_{\\text{int}} = \\sum_i |s_i\\rangle\\langle s_i| \\otimes \\hat{E}_i \\quad\\Longrightarrow\\quad \\big[\\hat{O}_S \\otimes \\hat{I}_E, \\hat{H}_{\\text{int}}\\big] = 0',
      },
    ],
    solvers: [
      {
        id: 'l47a-sympy',
        label: 'SymPy: Pointer States vs. Conjugate Superpositions',
        engine: 'sympy',
        description:
          'Using H_int = g * sigma_z^(S) x sigma_z^(E), verify [sigma_z^(S), H_int] == 0, confirm |0>_S|0>_E stays a product state (purity 1), while |+>_S|0>_E entangles and loses reduced purity.',
        code: `from sympy import kronecker_product as kron
theta = symbols('theta', real=True)  # theta = g*t/hbar

H_int = kron(sz, sz)
O_S_z = kron(sz, I2)
O_S_x = kron(sx, I2)

verify("[sigma_z^(S), H_int] == 0 (z-basis is pointer basis)", comm(O_S_z, H_int) == zeros(4, 4))
verify("[sigma_x^(S), H_int] != 0 (x-basis is NOT pointer basis)", comm(O_S_x, H_int) != zeros(4, 4))

# Unitary U = exp(-i*theta*sz x sz) = cos(theta)*I - i*sin(theta)*(sz x sz)
U = cos(theta)*eye(4) - I*sin(theta)*H_int

def reduced_purity_S(psi_SE):
    rho_SE = psi_SE * psi_SE.H
    rho_S = zeros(2, 2)
    for k in range(2):
        ek = eye(2)[:, k]
        rho_S += kron(I2, ek.H) * rho_SE * kron(I2, ek)
    return simplify(trace(rho_S**2))

# Initial state 1: pointer state |0>_S x |+>_E
p_pointer = reduced_purity_S(U * kron(ket0, ket_plus))
# Initial state 2: conjugate superposition |+>_S x |+>_E
p_super = reduced_purity_S(U * kron(ket_plus, ket_plus))

show_latex("\\\\mathrm{Tr}(\\\\hat{\\\\rho}_S^2)\\\\text{ starting from }|0\\\\rangle_S", p_pointer)
show_latex("\\\\mathrm{Tr}(\\\\hat{\\\\rho}_S^2)\\\\text{ starting from }|+\\\\rangle_S", p_super)
verify("Pointer state |0>_S stays strictly pure (1) at all times", p_pointer == 1)
verify("Superposition |+>_S decoheres to mixed state at theta=pi/4", p_super.subs(theta, pi/4) == Rational(1, 2))
`,
      },
    ],
  },
  {
    id: 'lec-4-7-b',
    numberLabel: 'Section 4.7.3',
    title: 'Pointer States in Decoherence & Intermediate Regimes',
    sectionId: '4.7',
    sectionTitle: '4.7 Einselection & Pointer States',
    category: 'notes',
    pdfPageRef: 'p. 80',
    equationRefs: 'Regime Classification',
    summary:
      'Comparing pointer bases across all three Hamiltonian regimes: interaction-dominated, self-Hamiltonian-dominated (energy eigenstates), and intermediate compromise states.',
    problemStatement:
      'Contrast the selection of pointer states across the three physical regimes of $\\hat{H} = \\hat{H}_S + \\hat{H}_E + \\hat{H}_{\\text{int}}$: the quantum-measurement limit, the decoherence limit, and the intermediate regime.',
    lectureBlocks: [
      {
        id: 'lec47b-regimes',
        kind: 'prose',
        title: '4.7.3 Pointer States in the Decoherence Limit and Intermediate Regime',
        body: 'In realistic physical systems, the self-Hamiltonian $\\hat{H}_S$ cannot always be neglected. Depending on the relative strengths of the intrinsic system energy scale $\\hat{H}_S$ and the environmental coupling $\\hat{H}_{\\text{int}}$, three distinct regimes arise:',
      },
      {
        id: 'lec47b-table',
        kind: 'table',
        label: 'Pointer-State Regimes · Section 4.7.2–4.7.3',
        table: {
          headers: ['Regime', 'Dominant Term', 'Selected Pointer Basis', 'Physical Example'],
          rows: [
            [
              'Quantum-Measurement Limit',
              '$\\hat{H}_{\\text{int}} \\gg \\hat{H}_S$',
              'Eigenstates of $\\hat{O}_S$ satisfying $[\\hat{O}_S, \\hat{H}_{\\text{int}}] = 0$',
              'Macroscopic position $|x\\rangle$ under $\\hat{H}_{\\text{int}} = \\hat{x}\\otimes\\hat{E}$',
            ],
            [
              'Decoherence Limit (Weak Coupling)',
              '$\\hat{H}_S \\gg \\hat{H}_{\\text{int}}$',
              'Energy eigenstates of the self-Hamiltonian $\\hat{H}_S$',
              'Atomic orbitals / energy levels $|E_n\\rangle$ weakly coupled to radiation',
            ],
            [
              'Intermediate Regime',
              '$\\hat{H}_S \\sim \\hat{H}_{\\text{int}}$',
              'Compromise states minimizing $S$–$E$ entanglement (neither pure $|x\\rangle$ nor pure $|E_n\\rangle$)',
              'Coherent states $|\\alpha\\rangle$ of a damped quantum harmonic oscillator (minimum-uncertainty wavepackets)',
            ],
          ],
        },
      },
    ],
    steps: [
      {
        id: 'l47b-s1',
        title: 'Why Energy Eigenstates Emerge When Ĥ_S Dominates',
        explanation:
          'When $\\hat{H}_S \\gg \\hat{H}_{\\text{int}}$, rapid Larmor/Bohr oscillation under $e^{-i\\hat{H}_S t/\\hbar}$ averages out off-diagonal couplings between non-degenerate energy levels, leaving energy eigenstates $|E_n\\rangle$ stationary and immune to entanglement (rotating-wave / secular limit).',
        equationLatex:
          '\\hat{H}_S |E_n\\rangle = E_n |E_n\\rangle \\quad\\Longrightarrow\\quad |E_n\\rangle\\langle E_n| \\text{ stationary under } \\hat{H}_S \\gg \\hat{H}_{\\text{int}}',
      },
    ],
    solvers: [
      {
        id: 'l47b-numpy',
        label: 'NumPy + Plot: Pointer State Purity Across Regimes',
        engine: 'numpy',
        description:
          'Evolve a qubit with H_S = (omega/2)*sigma_z coupled to an environment via H_int = g * sigma_x^(S) x sigma_z^(E), comparing survival purity of |0> (H_S eigenstate) vs |+> (H_int eigenstate) in weak vs strong coupling.',
        code: `def purity_under_evolution(w, g, t_grid, psi_S_init):
    I2_np = np.eye(2, dtype=complex)
    H_S = 0.5 * w * np_sz
    H_int = g * np.kron(np_sx, np_sz)
    H = np.kron(H_S, I2_np) + H_int
    evals, evecs = np.linalg.eigh(H)

    psi_E0 = np.array([1.0, 1.0], dtype=complex) / np.sqrt(2.0)
    psi_0 = np.kron(psi_S_init, psi_E0)

    purities = []
    for t in t_grid:
        U = evecs @ np.diag(np.exp(-1j * evals * t)) @ evecs.conj().T
        psi_t = U @ psi_0
        psi_mat = psi_t.reshape(2, 2)
        rho_S = psi_mat @ psi_mat.conj().T
        purities.append(float(np.real(np.trace(rho_S @ rho_S))))
    return np.array(purities)

t = np.linspace(0, 8, 250)
ket_z = np.array([1.0, 0.0], dtype=complex)
ket_x = np.array([1.0, 1.0], dtype=complex) / np.sqrt(2.0)

# Weak coupling (Decoherence limit: w=5.0 >> g=0.4): |0> (H_S eigenstate) stays purer!
p_z_weak = purity_under_evolution(5.0, 0.4, t, ket_z)
p_x_weak = purity_under_evolution(5.0, 0.4, t, ket_x)

# Strong coupling (Quantum-measurement limit: w=0.2 << g=2.0): |+> (H_int eigenstate) stays purer!
p_x_strong = purity_under_evolution(0.2, 2.0, t, ket_x)

verify("In weak coupling (H_S >> H_int), energy eigenstate |0> stays purer on average than |+>", np.mean(p_z_weak) > np.mean(p_x_weak))
verify("In strong coupling (H_int >> H_S), interaction eigenstate |+> stays near purity 1", np.min(p_x_strong) > 0.95)

emit_plot(
    "Pointer State Purity: Weak Coupling (H_S >> H_int) vs. Strong Coupling (H_int >> H_S)",
    "Time t",
    "Reduced purity Tr(rho_S^2)",
    [
        {"name": "|0> energy eigenstate (weak coupling)", "x": t.tolist(), "y": p_z_weak.tolist(), "color": "#2563eb"},
        {"name": "|+> H_int eigenstate (weak coupling)", "x": t.tolist(), "y": p_x_weak.tolist(), "color": "#e11d48"},
        {"name": "|+> H_int eigenstate (strong coupling)", "x": t.tolist(), "y": p_x_strong.tolist(), "color": "#0d9488"},
    ]
)
`,
      },
    ],
  },
  {
    id: 'lec-4-8',
    numberLabel: 'Section 4.8',
    title: 'The Problem of Outcomes & Limitations of Decoherence',
    sectionId: '4.8',
    sectionTitle: '4.8 The Problem of Outcomes',
    category: 'notes',
    pdfPageRef: 'pp. 80–81',
    equationRefs: 'Proper vs. Improper Mixtures',
    summary:
      'Why decoherence cannot derive wavefunction collapse or single outcomes: persistence of global S+A+E entanglement and the operational equivalence of proper vs. improper mixtures.',
    problemStatement:
      'Explain why environmental decoherence solves the non-observability of interference and the preferred basis problem, yet fails to resolve Measurement Problem 3 (the problem of definite outcomes).',
    lectureBlocks: [
      {
        id: 'lec48-eigen-link',
        kind: 'definition',
        label: 'Definition · Standard Quantum Rule',
        title: 'The Eigenvalue–Eigenstate Link',
        body: 'In standard quantum mechanics, a system possesses a well-defined physical property associated with observable $\\hat{O}$ if and only if the system’s state is an eigenstate of $\\hat{O}$. When an apparatus and environment remain in a coherent global superposition $\\sum_i c_i |s_i\\rangle|a_i\\rangle|E_i\\rangle$, neither the system nor the apparatus satisfies this link for a single definite outcome.',
      },
      {
        id: 'lec48-limits',
        kind: 'prose',
        title: '4.8 Three Reasons Decoherence Does Not Solve the Problem of Outcomes',
        body: 'As first emphasized by Bernard d’Espagnat and reviewed in modern foundations:',
        bullets: [
          '1. Global interference still exists in principle: Unitary evolution $\\hat{U}_{SAE}$ never destroys coherence across the full composite $S+A+E$ system; it merely spreads entanglement into inaccessible environmental degrees of freedom.',
          '2. Proper vs. improper mixtures: The diagonal reduced density matrix $\\hat{\\rho}_S = \\sum_i |c_i|^2 |s_i\\rangle\\langle s_i|$ looks identical to a classical ignorance ensemble (proper mixture), yet conceptually it is an improper mixture obtained by partial trace of a globally pure entangled state—meaning the system is NOT actually in one definite branch $|s_i\\rangle$ with classical probability $|c_i|^2$.',
          '3. Circularity with the Born rule / collapse: Even taking the partial trace $\\mathrm{Tr}_E(\\hat{\\rho}_{SE})$ relies on the trace formula $\\langle\\hat{A}\\rangle = \\mathrm{Tr}(\\hat{\\rho}\\hat{A})$, which itself presupposes the Born rule and projective measurement statistics.',
        ],
      },
    ],
    steps: [
      {
        id: 'l48-s1',
        title: 'Contrast Global Pure State vs. Local Improper Mixture',
        explanation:
          'Even after $\\langle E_i|E_j\\rangle = \\delta_{ij}$ turns $\\hat{\\rho}_S$ strictly diagonal, the composite density operator $\\hat{\\rho}_{SE} = |\\Psi_{SE}\\rangle\\langle\\Psi_{SE}|$ still has purity $1$ and off-diagonal cross terms $|s_i\\rangle\\langle s_j| \\otimes |E_i\\rangle\\langle E_j|$.',
        equationLatex:
          '\\mathrm{Tr}\\big(\\hat{\\rho}_{SE}^2\\big) = 1, \\qquad \\text{whereas} \\qquad \\mathrm{Tr}\\big(\\hat{\\rho}_S^2\\big) = \\sum_i |c_i|^4 < 1',
      },
    ],
    solvers: [
      {
        id: 'l48-sympy',
        label: 'SymPy: Global Purity vs. Local Improper Mixture',
        engine: 'sympy',
        description:
          'Verify symbolically that a bipartite entangled state with orthogonal environment pointers maintains global purity Tr(rho_SE^2) = 1 while yielding a locally mixed reduced density matrix Tr(rho_S^2) = p^2 + (1-p)^2 < 1.',
        code: `from sympy import kronecker_product as kron
p = symbols('p', positive=True)
# |Psi_SE> = sqrt(p)|0>_S|0>_E + sqrt(1-p)|1>_S|1>_E
Psi_SE = sqrt(p)*kron(ket0, ket0) + sqrt(1 - p)*kron(ket1, ket1)
rho_SE = Psi_SE * Psi_SE.H

rho_S = zeros(2, 2)
for k in range(2):
    ek = eye(2)[:, k]
    rho_S += kron(I2, ek.H) * rho_SE * kron(I2, ek)

tr_SE_sq = simplify(trace(rho_SE**2))
tr_S_sq = simplify(trace(rho_S**2))

show_latex("\\\\mathrm{Tr}(\\\\hat{\\\\rho}_{SE}^2)", tr_SE_sq)
show_latex("\\\\hat{\\\\rho}_S", rho_S)
show_latex("\\\\mathrm{Tr}(\\\\hat{\\\\rho}_S^2)", tr_S_sq)
verify("Global S+E state remains pure (== 1)", tr_SE_sq == 1)
verify("Reduced state is an improper mixture for p=1/2 (purity = 1/2)", tr_S_sq.subs(p, Rational(1, 2)) == Rational(1, 2))
`,
      },
    ],
  },
  {
    id: 'lec-4-9',
    numberLabel: 'Section 4.9',
    title: 'What Decoherence is Not: Dissipation vs. Classical Noise',
    sectionId: '4.9',
    sectionTitle: '4.9 What Decoherence is Not',
    category: 'notes',
    pdfPageRef: 'pp. 81–82',
    equationRefs: 'Eq. (4.35)–(4.36)',
    summary:
      'Separating true quantum decoherence (entanglement-driven phase loss without energy exchange) from classical friction/dissipation and single-system classical noise.',
    problemStatement:
      'Distinguish genuine quantum decoherence from thermal dissipation via pure dephasing (Eq. 4.35) and Zurek’s timescale ratio $\\tau_r / \\tau_d \\sim 10^{40}$, and contrast it with single-system classical stochastic noise (Eq. 4.36).',
    lectureBlocks: [
      {
        id: 'lec49-dissipation',
        kind: 'prose',
        title: '4.9.1 Decoherence Versus Dissipation',
        body: 'Dissipation involves irreversible energy loss and relaxation of populations toward thermal equilibrium over a relaxation time $\\tau_r$. Decoherence, by contrast, destroys off-diagonal phase coherences over a decoherence time $\\tau_d$ and can occur with zero energy exchange! Consider a spin-$1/2$ qubit undergoing pure dephasing (Eq. 4.35): since $[\\hat{H}_S, \\hat{H}_{\\text{int}}] = 0$, the system’s energy and $|0\\rangle, |1\\rangle$ populations remain strictly constant while phase information leaks into $E$. Even when both occur together, macroscopic spatial decoherence is vastly faster: Zurek (1991, Footnote 9) estimated that for $m = 1\\,\\text{g}$ at $T = 300\\,\\text{K}$ ($\\lambda_{dB} \\approx 10^{-23}\\,\\text{m}$) separated by $\\Delta x = 1\\,\\text{cm}$, $\\tau_r / \\tau_d \\sim (\\Delta x / \\lambda_{dB})^2 \\approx 10^{40}$!',
        equations: [
          {
            number: 'Eq. (4.35)',
            latex: '\\hat{H}_S = \\hbar\\omega_0\\hat{\\sigma}_z, \\qquad \\hat{H}_{\\text{int}} = \\hbar g\\hat{\\sigma}_z \\otimes \\hat{E}',
          },
        ],
      },
      {
        id: 'lec49-noise',
        kind: 'prose',
        title: '4.9.2 Decoherence Versus Classical Noise',
        body: 'In a spin subject to classical magnetic-field fluctuations $\\delta\\omega(t)$ (Eq. 4.36), each individual qubit undergoes purely unitary evolution—there is no entanglement with a quantum environment, and the phase shift could in principle be reversed locally (or via dynamical decoupling). Apparent off-diagonal damping only appears upon classical ensemble averaging over many realizations with different random histories $\\delta\\omega(t)$ (see Problem 4.2).',
        equations: [
          {
            number: 'Eq. (4.36)',
            latex: '\\hat{H}(t) = \\hbar\\left(\\frac{\\omega}{2}\\hat{\\sigma}_z + \\delta\\omega(t)\\hat{\\sigma}_z\\right)',
          },
        ],
      },
      {
        id: 'lec49-nc-box',
        kind: 'callout',
        label: 'A Confusion of Terms · Nielsen & Chuang',
        title: 'Decoherence vs. Dissipation & Unitary Noise',
        body: 'As Nielsen and Chuang emphasize in Quantum Computation and Quantum Information, “decoherence” is often loosely conflated with noise or dissipation in engineering literature. Strictly, genuine quantum decoherence is the dynamical loss of local phase coherence caused specifically by entanglement with a quantum environment—distinct from both energy dissipation ($T_1$ relaxation) and classical ensemble dephasing.',
      },
    ],
    steps: [
      {
        id: 'l49-s1',
        title: 'Verify Zero Energy Exchange in Pure Dephasing Eq. (4.35)',
        explanation:
          'Because $[\\hat{H}_S \\otimes \\hat{I}_E, \\hat{H}_{\\text{int}}] = \\hbar^2\\omega_0 g [\\hat{\\sigma}_z, \\hat{\\sigma}_z]\\otimes\\hat{E} = 0$, Heisenberg’s equation gives $d\\langle\\hat{H}_S\\rangle/dt = 0$ identically: no dissipation occurs.',
        equationLatex:
          '\\frac{d}{dt}\\langle\\hat{H}_S\\rangle = \\frac{i}{\\hbar}\\big\\langle[\\hat{H}_S + \\hat{H}_{\\text{int}}, \\hat{H}_S]\\big\\rangle = 0',
      },
      {
        id: 'l49-s2',
        title: 'Compute Zurek’s Macroscopic Ratio (Δx / λ_dB)²',
        explanation:
          'Using the thermal de Broglie wavelength $\\lambda_{dB} = \\hbar / \\sqrt{2 m k_B T}$ for $m = 10^{-3}\\,\\text{kg}$ at $T = 300\\,\\text{K}$, we obtain $\\lambda_{dB} \\sim 10^{-23}\\,\\text{m}$ and $(\\Delta x/\\lambda_{dB})^2 \\sim 10^{40}$ for $\\Delta x = 10^{-2}\\,\\text{m}$.',
        equationLatex:
          '\\frac{\\tau_r}{\\tau_d} \\sim \\left(\\frac{\\Delta x}{\\lambda_{dB}}\\right)^2 = \\frac{2 m k_B T (\\Delta x)^2}{\\hbar^2} \\approx 10^{40}',
      },
    ],
    solvers: [
      {
        id: 'l49-hybrid',
        label: 'SymPy + NumPy: Pure Dephasing, Zurek Estimate & Unitary Noise',
        engine: 'hybrid',
        description:
          'Verify [H_S, H_int] == 0 in Eq. (4.35), confirm a single classical noise trajectory of Eq. (4.36) stays pure (Tr(rho^2)=1), and compute Zurek\'s macroscopic tau_r / tau_d ratio.',
        code: `from sympy import kronecker_product as kron
omega0, g, phi_noise = symbols('omega_0 g phi_noise', real=True)

# 1. Pure dephasing check Eq. (4.35)
H_S_tot = kron(omega0*sz, I2)
H_int = kron(g*sz, sz)
verify("[H_S, H_int] == 0 (pure dephasing: zero energy dissipation)", comm(H_S_tot, H_int) == zeros(4, 4))

# 2. Single-shot unitary classical noise Eq. (4.36) keeps purity == 1
U_noise = Matrix([[exp(-I*phi_noise/2), 0], [0, exp(I*phi_noise/2)]])
psi_single = U_noise * ket_plus
rho_single = psi_single * psi_single.H
verify("Single classical noise realization remains pure (Tr(rho^2) == 1)", simplify(trace(rho_single**2)) == 1)

# 3. Numerical Zurek (1991) estimate
hbar = 1.054571817e-34
kB = 1.380649e-23
m = 1e-3       # 1 g
T = 300.0      # 300 K
dx = 1e-2      # 1 cm

lam_dB = hbar / np.sqrt(2.0 * m * kB * T)
ratio = (dx / lam_dB)**2
print(f"Thermal de Broglie wavelength lambda_dB = {lam_dB:.3e} m")
print(f"Zurek ratio tau_r / tau_d ~ (dx / lambda_dB)^2 = {ratio:.3e}")
verify("Zurek ratio ~ 1e40 (within 10^39 to 10^41)", 1e39 < ratio < 1e41)
`,
      },
    ],
  },
  {
    id: 'lec-4-10',
    numberLabel: 'Section 4.10',
    title: 'A Model Decoherence System: Central Spin Model',
    sectionId: '4.10',
    sectionTitle: '4.10 Central Spin Model',
    category: 'notes',
    pdfPageRef: 'pp. 82–84',
    equationRefs: 'Eq. (4.37)–(4.46)',
    summary:
      'Exact analytical solution of Zurek’s (1982) central spin model: coherence factor r(t), Gaussian decay in disordered baths, and Poincaré recurrence times.',
    problemStatement:
      'Solve Zurek’s central spin model (Eqs. 4.37–4.44) for a central qubit coupled to $N$ environmental spins, derive the coherence factor $r(t)$ and off-diagonal density-matrix damping, and compare disordered Gaussian decay (Eqs. 4.45–4.46) with uniform-coupling revivals.',
    lectureBlocks: [
      {
        id: 'lec410-setup',
        kind: 'prose',
        title: '4.10 Zurek’s (1982) Central Spin Model',
        body: 'Consider a central two-level system $S$ coupled asymmetrically via Ising-type interactions with strengths $g_k$ to $N$ non-interacting environmental spins ($\\hat{H}_S = \\hat{H}_E = 0$ in the quantum-measurement limit, Eq. 4.37). Starting in a general product state Eq. (4.38) with $S$ in a superposition $a|0\\rangle + b|1\\rangle$ and each bath spin $k$ in $\\alpha_k|0\\rangle_k + \\beta_k|1\\rangle_k$, exact unitary evolution flips the phase of each bath spin conditioned on the state of $S$ (Eqs. 4.39–4.41).',
        equations: [
          {
            number: 'Eq. (4.37)',
            latex: '\\hat{H} = \\hat{H}_{\\text{int}} = \\hat{\\sigma}_z^{(S)} \\otimes \\sum_{k=1}^N g_k \\hat{\\sigma}_z^{(k)}',
          },
          {
            number: 'Eq. (4.38)',
            latex: '|\\Psi(0)\\rangle = \\left(a|0\\rangle + b|1\\rangle\\right) \\otimes \\prod_{k=1}^N \\left(\\alpha_k |0\\rangle_k + \\beta_k |1\\rangle_k\\right)',
          },
          {
            number: 'Eq. (4.39)',
            latex: '|\\Psi(t)\\rangle = a|0\\rangle |E_0(t)\\rangle + b|1\\rangle |E_1(t)\\rangle',
          },
          {
            number: 'Eq. (4.40)',
            latex: '|E_0(t)\\rangle = \\prod_{k=1}^N \\left(\\alpha_k e^{-ig_k t}|0\\rangle_k + \\beta_k e^{ig_k t}|1\\rangle_k\\right)',
          },
          {
            number: 'Eq. (4.41)',
            latex: '|E_1(t)\\rangle = |E_0(-t)\\rangle = \\prod_{k=1}^N \\left(\\alpha_k e^{ig_k t}|0\\rangle_k + \\beta_k e^{-ig_k t}|1\\rangle_k\\right)',
          },
        ],
      },
      {
        id: 'lec410-coherence-def',
        kind: 'definition',
        label: 'Definition · Coherence Factor',
        title: 'Reduced Density Matrix & Coherence Factor r(t)',
        body: 'Tracing out the $N$-spin environment yields the reduced central-spin density operator Eq. (4.42), where the off-diagonal coherence terms are modulated by the complex coherence factor $r(t) \\equiv \\langle E_1(t)|E_0(t)\\rangle$ (Eqs. 4.43–4.44). Here we set $\\hbar = 1$ (or absorb $1/\\hbar$ into $g_k$).',
        equations: [
          {
            number: 'Eq. (4.42)',
            latex: '\\hat{\\rho}_S(t) = |a|^2 |0\\rangle\\langle 0| + |b|^2 |1\\rangle\\langle 1| + a b^* r(t)|0\\rangle\\langle 1| + a^* b\\, r^*(t)|1\\rangle\\langle 0|',
          },
          {
            number: 'Eq. (4.43)',
            latex: 'r(t) = \\langle E_1(t)|E_0(t)\\rangle = \\prod_{k=1}^N \\left(|\\alpha_k|^2 e^{-2ig_k t} + |\\beta_k|^2 e^{2ig_k t}\\right)',
          },
          {
            number: 'Eq. (4.44)',
            latex: 'r(t) = \\prod_{k=1}^N \\left[\\cos(2 g_k t) + i\\left(|\\beta_k|^2 - |\\alpha_k|^2\\right)\\sin(2 g_k t)\\right]',
          },
        ],
      },
      {
        id: 'lec410-fig-p84',
        kind: 'figure',
        label: 'PDF Plot · p. 84',
        title: 'Central Spin Coherence Decay & Gaussian Envelope',
        imageUrl: '/assets/figures/ch4/fig-4-6-central-spin.png',
        imageAlt: 'Plot comparing cos^2(x), cos^8(x), and Gaussian exp(-4x^2) coherence factor curves',
        imageCaption:
          'Coherence factor comparison from lecture notes (p. 84): $\\cos^2(x)$ ($N=2$), $\\cos^8(x)$ ($N=8$), and the Gaussian envelope $\\exp(-4x^2)$.',
      },
      {
        id: 'lec410-cpz',
        kind: 'prose',
        title: 'Gaussian Decay & Poincaré Recurrence',
        body: 'Rewriting $r(t)$ as a sum over all $2^N$ bath configurations $|n\\rangle$ with weights $c_n$ and eigenfrequencies $\\omega_n = \\sum_k (-1)^{n_k} g_k$, Cucchietti, Paz, and Zurek (2005, Footnote 10) analyzed random initial bath states ($\\langle |c_n|^2 \\rangle = 1/2^N$, Eq. 4.45) and random couplings $g_k$. By the central limit theorem, the spectral distribution becomes Gaussian, producing rapid Gaussian decoherence $|r(t)| \\propto e^{-\\Gamma^2 t^2}$ (printed in Eq. 4.46 with the normalized $1/2^N$ amplitude scale when writing the unnormalized $2^N$-term sum, while $|r(0)| = 1$ when $\\sum_n |c_n|^2 = 1$). Note the crucial contrast with uniform couplings $g_k = g$ and $|\\alpha_k| = |\\beta_k| = 1/\\sqrt{2}$: then $r(t) = \\cos^N(2gt)$ (or $\\cos^N(gt)$ if $\\hat{H}_{\\text{int}}$ carries $1/2$), which exhibits sharp periodic revivals whenever all cosines return to $\\pm 1$. With generic incommensurate couplings $g_k$, however, the Poincaré recurrence time scales as $\\tau_{\\text{rec}} \\propto N!$, rendering decoherence irreversible on all physical timescales for macroscopic $N$.',
        equations: [
          {
            number: 'Eq. (4.45)',
            latex: '\\langle |c_n|^2 \\rangle = \\frac{1}{2^N}',
          },
          {
            number: 'Eq. (4.46)',
            latex: '|r(t)| \\approx \\frac{1}{2^N} e^{-\\Gamma^2 t^2} \\qquad \\text{(Gaussian envelope } e^{-\\Gamma^2 t^2} \\text{ for normalized initial state)}',
          },
        ],
      },
    ],
    steps: [
      {
        id: 'l410-s1',
        title: 'Compute the Environmental State Overlap ⟨E₁(t)|E₀(t)⟩',
        explanation:
          'Because the $N$-spin environment factors into a tensor product, the overlap $\\langle E_1(t)|E_0(t)\\rangle$ reduces to a product of $N$ single-spin inner products, giving Eq. (4.43).',
        equationLatex:
          '\\langle E_1(t)|E_0(t)\\rangle = \\prod_{k=1}^N \\left(\\alpha_k^* e^{-ig_k t}\\langle 0| + \\beta_k^* e^{ig_k t}\\langle 1|\\right)\\left(\\alpha_k e^{-ig_k t}|0\\rangle + \\beta_k e^{ig_k t}|1\\rangle\\right)',
      },
      {
        id: 'l410-s2',
        title: 'Convert Complex Exponentials to Real Trigonometric Form',
        explanation:
          'Using $e^{\\mp 2ig_k t} = \\cos(2g_k t) \\mp i\\sin(2g_k t)$ and $|\\alpha_k|^2 + |\\beta_k|^2 = 1$, collect the cosine and sine parts to obtain Eq. (4.44).',
        equationLatex:
          '|\\alpha_k|^2 e^{-2ig_k t} + |\\beta_k|^2 e^{2ig_k t} = \\cos(2g_k t) + i\\left(|\\beta_k|^2 - |\\alpha_k|^2\\right)\\sin(2g_k t)',
      },
      {
        id: 'l410-s3',
        title: 'Analyze Uniform vs. Incommensurate Couplings',
        explanation:
          'For $|\\alpha_k| = |\\beta_k| = 1/\\sqrt{2}$, $|r(t)| = \\prod_k |\\cos(2g_k t)|$. Near $t=0$, $\\cos(2g_k t) \\approx e^{-2g_k^2 t^2}$, yielding Gaussian decay $e^{-\\Gamma^2 t^2}$ with $\\Gamma^2 = 2\\sum_k g_k^2$. Uniform $g_k = g$ revives every $\\Delta t = \\pi/(2g)$, whereas incommensurate $g_k$ suppress revivals for $\\tau_{\\text{rec}} \\propto N!$.',
        equationLatex:
          '|r(t)| = \\prod_{k=1}^N |\\cos(2g_k t)| \\approx \\exp\\!\\left(-2\\sum_{k=1}^N g_k^2\\, t^2\\right) = e^{-\\Gamma^2 t^2}',
      },
    ],
    solvers: [
      {
        id: 'l410-hybrid',
        label: 'SymPy + NumPy Plot: Central Spin Decay & Revivals',
        engine: 'hybrid',
        description:
          'Verify Eq. (4.44) symbolically for N=1, compare cos^2(x), cos^8(x), and Gaussian exp(-4x^2) (matching p. 84 figure), and simulate disordered vs. uniform 20-spin baths.',
        code: `from sympy import kronecker_product as kron
t_sym, g1, alpha1, beta1 = symbols('t g_1 alpha_1 beta_1', real=True)

# 1. Symbolic N=1 check of Eq. (4.43) == Eq. (4.44)
r_exp = alpha1**2 * exp(-2*I*g1*t_sym) + beta1**2 * exp(2*I*g1*t_sym)
r_trig = (alpha1**2 + beta1**2)*cos(2*g1*t_sym) + I*(beta1**2 - alpha1**2)*sin(2*g1*t_sym)
verify("Eq. (4.43) equals Eq. (4.44) symbolically", simplify(r_exp - r_trig) == 0)

# 2. Numerical comparison: PDF p. 84 plot curves + disordered N=20 bath
x = np.linspace(0.0, 2.0 * np.pi, 500)
cos2 = np.cos(x)**2
cos8 = np.cos(x)**8
gauss = np.exp(-4.0 * x**2)

rng = np.random.default_rng(42)
N = 20
g_rand = rng.uniform(0.3, 1.3, size=N)
# Normalize sum(g_k^2) = 2 so Gamma^2 = 2 * sum(g_k^2) = 4 matches exp(-4 x^2) near x=0
g_rand = g_rand * np.sqrt(2.0 / np.sum(g_rand**2))
r_rand = np.ones_like(x)
for gk in g_rand:
    r_rand *= np.abs(np.cos(2.0 * gk * x))

verify("Uniform cos^8(x) has full revival at x = pi", np.isclose(np.cos(np.pi)**8, 1.0))
verify("Disordered N=20 bath suppresses revival at x = pi", np.max(r_rand[len(x)//4:]) < 0.05, f"max tail={np.max(r_rand[len(x)//4:]):.4f}")

emit_plot(
    "Central Spin Coherence Factor |r(x)|: Uniform Revivals vs. Disordered Gaussian Decay",
    "Dimensionless time x = g*t",
    "|r(x)|",
    [
        {"name": "cos^2(x) (N=2 uniform)", "x": x.tolist(), "y": cos2.tolist(), "color": "#94a3b8"},
        {"name": "cos^8(x) (N=8 uniform, revives at pi, 2pi)", "x": x.tolist(), "y": cos8.tolist(), "color": "#2563eb"},
        {"name": "exp(-4x^2) Gaussian envelope", "x": x.tolist(), "y": gauss.tolist(), "color": "#e11d48"},
        {"name": "|r(x)| (N=20 disordered g_k)", "x": x.tolist(), "y": r_rand.tolist(), "color": "#0d9488"},
    ]
)
`,
      },
    ],
  },
  {
    id: 'lec-4-11',
    numberLabel: 'Section 4.11–4.12',
    title: 'Historical Aside & References',
    sectionId: '4.11',
    sectionTitle: '4.11 Historical Aside & References',
    category: 'notes',
    pdfPageRef: 'pp. 84–85',
    equationRefs: 'Historical Context',
    summary:
      'From the postwar “dark ages” of quantum foundations (Zeh 1970, Zurek 1981, Mermin’s “Shut up and calculate!”) to the acceptance of decoherence and primary textbook references.',
    problemStatement:
      'Trace the historical resistance to quantum foundations during the mid-20th century, the breakthrough papers of Zeh and Zurek, and the core references for Chapter 4.',
    lectureBlocks: [
      {
        id: 'lec411-history',
        kind: 'prose',
        title: '4.11 Historical Aside: Overcoming the “Dark Ages” of Foundations',
        body: 'In the decades after World War II, foundational questions were widely dismissed as “philosophical” rather than proper physics—a sentiment captured by N. David Mermin’s famous aphorism summarizing the prevailing Copenhagen orthodoxy: “Shut up and calculate!” H. Dieter Zeh’s foundational 1970 paper (Footnote 11) was initially marginalized, and Wojciech Zurek’s 1981–1982 pointer-basis papers (Footnote 12) likewise met skepticism before decoherence proved essential for quantum optics, condensed matter, and quantum computing. As sociologist David Edge (1976) noted in his study of radio astronomy, major conceptual advances often arise when cross-disciplinary insights break entrenched orthodoxy.',
      },
      {
        id: 'lec411-zeh-quote',
        kind: 'quote',
        body: 'Decoherence was discovered as a consequence of the Schrödinger equation, not as an addition to it—yet for years any attempt to question the Copenhagen dogma was met with silence or dismissal.',
        attribution: '— H. Dieter Zeh, in correspondence with John Archibald Wheeler (1986)',
      },
      {
        id: 'lec412-refs',
        kind: 'references',
        label: '4.12 References',
        title: 'Primary Sources for Chapter 4',
        bullets: [
          '1. **Decoherence:** Maximilian Schlosshauer, *Decoherence and the Quantum-to-Classical Transition*. Springer (2007). Chapter 2.',
          '2. **Historical Survey of Interpretation:** Roland Omnes, *Understanding Quantum Mechanics*. Parts 1 and 2.',
          '3. **History of Decoherence:** Olival Freire Junior, *The Quantum Dissidents*. Springer (2015). Chapter 8.',
        ],
      },
    ],
    steps: [
      {
        id: 'l411-s1',
        title: 'Key Conceptual Milestones of Decoherence Theory',
        explanation:
          'Zeh (1970) recognized environmental entanglement for macroscopic objects; Joos & Zeh (1985) derived scattering localization $\\Lambda |x-x’|^2 t$; Zurek (1981, 1982, 1991) introduced pointer states, einselection, and the central spin model.',
      },
    ],
    solvers: [
      {
        id: 'l411-sympy',
        label: 'SymPy: Timeline & Scale Summary Verification',
        engine: 'sympy',
        description:
          'Quickly compute the thermal de Broglie wavelength ratio across microscopic (electron at 300 K) vs. macroscopic (1 g dust grain at 300 K) regimes illustrating why decoherence separates quantum from classical worlds.',
        code: `hbar_val = 1.054571817e-34
kB_val = 1.380649e-23
T = 300.0
m_e = 9.1093837e-31
m_macro = 1.0e-3

lam_e = hbar_val / np.sqrt(2*m_e*kB_val*T)
lam_macro = hbar_val / np.sqrt(2*m_macro*kB_val*T)

print(f"Electron thermal wavelength at 300 K: {lam_e:.3e} m")
print(f"1 g object thermal wavelength at 300 K: {lam_macro:.3e} m")
verify("Macroscopic mass suppresses thermal de Broglie wavelength by > 13 orders of magnitude", lam_e / lam_macro > 1e13)
`,
      },
    ],
  },
];
