import { NotebookItem } from '../types';

export const CH6_LECTURE_NOTES: NotebookItem[] = [
  {
    id: 'lec-6-1',
    numberLabel: 'Section 6.1',
    title: 'Gorini-Kossakowski-Sudarshan-Lindblad Master Equation',
    sectionId: '6.1',
    sectionTitle: '6.1 Gorini-Kossakowski-Sudarshan-Lindblad Master Equation',
    category: 'notes',
    pdfPageRef: 'pp. 111–113',
    equationRefs: 'Eq. (6.1)–(6.5), Fig. 6.1',
    epigraph: {
      quote:
        'Here is the answer to Einstein’s question about the moon. Yes, it is there when no one observes it – because the environment is already, and without cease, ‘measuring’ it. All of the photons of sunlight that bounce off the moon are agents of decoherence, and more than adequate to fix its position in space and give it a sharp outline. The universe is always looking.',
      attribution: '— Philip Ball, Beyond Weird',
    },
    summary:
      'Continuous-time differential evolution of the reduced system density matrix without solving total system–environment dynamics, the Lindblad (GKSL) master equation in Schrödinger and Heisenberg pictures, Liouvillian superoperator, and Markovian irreversibility.',
    problemStatement:
      'In the quantum operations formalism (Ch. 5), open-system evolution is treated as discrete maps connecting initial and final density matrices. Here we study continuous-time differential equations—master equations—that directly yield $\\hat{\\rho}_S(t)$ without first evolving the full composite system–environment state and tracing out the environment.',
    lectureBlocks: [
      {
        id: 'lec61-intro',
        kind: 'prose',
        title: 'Why Master Equations?',
        body: 'In previous chapters we tracked an open quantum system $S$ by specifying the global state $\\hat{\\rho}_{SE}$ and taking the partial trace $\\hat{\\rho}_S(t) = \\text{Tr}_E(\\hat{\\rho}_{SE}(t))$. As with discrete quantum maps, a differential master equation for $\\hat{\\rho}_S(t)$ avoids two major obstacles (Fig. 6.1): first, we are usually uninterested in the dynamics of the environment $E$ or the total composite $S+E$; second, the full composite density matrix $\\hat{\\rho}_{SE}(t)$ is almost always analytically intractable.',
      },
      {
        id: 'lec61-fig-6-1',
        kind: 'figure',
        label: 'Figure 6.1',
        title: 'Quantum Map vs. Master Equation Approaches',
        imageUrl: '/assets/figures/ch6/fig-6-1-map-vs-master.png',
        imageAlt:
          'Diagram contrasting full system-environment unitary evolution followed by partial trace with direct quantum map and continuous-time master equation descriptions',
        imageCaption:
          'Figure 6.1: The quantum map and the master equation approaches conveniently allow us to determine the dynamics of the system without needing to first determine the dynamics of the total system-environment combination and then tracing out the environment degrees of freedom. The effects of the environment are neatly encapsulated in simple rate parameters and jump operators in the master equation description.',
      },
      {
        id: 'lec61-gksl-intro',
        kind: 'prose',
        title: '6.1 Gorini-Kossakowski-Sudarshan-Lindblad Master Equation',
        body: 'The **Lindblad master equation** is the most general form of a Markovian master equation describing the continuous-time evolution of an open quantum system’s reduced density matrix $\\hat{\\rho}_S$. It is also widely called the **Gorini-Kossakowski-Sudarshan-Lindblad (GKSL) master equation**$^1$.',
      },
      {
        id: 'lec61-fn-1',
        kind: 'note',
        label: 'Footnote 1',
        body: 'Named after Vittorio Gorini, Andrzej Kossakowski, George Sudarshan and Göran Lindblad.',
      },
      {
        id: 'lec61-thm-lindblad',
        kind: 'theorem',
        label: 'Theorem 6.1',
        title: 'Lindblad Master Equation',
        body: 'In the Schrödinger picture, the continuous-time non-unitary evolution of the reduced system density matrix $\\hat{\\rho}_S$ is governed by Eq. (6.1), where $\\hat{L}_j$ are the **Lindblad jump operators** (often written as $\\sqrt{\\gamma_j}\\hat{A}_j$ with non-negative rates $\\gamma_j \\ge 0$), $\\{a,b\\} \\equiv ab + ba$ is the anticommutator, and $\\hat{H}\'_S$ is the system Hamiltonian renormalized by the **Lamb shift** (many texts write $\\hat{H}_S$ directly since the Lamb shift only shifts energy levels).',
        equations: [
          {
            number: 'Eq. (6.1)',
            latex:
              '\\frac{d\\hat{\\rho}_S}{dt} = \\underbrace{-\\frac{i}{\\hbar}[\\hat{H}\'_S, \\hat{\\rho}_S]}_{\\text{unitary dynamics}} + \\underbrace{\\sum_j \\left(\\hat{L}_j \\hat{\\rho}_S \\hat{L}_j^\\dagger - \\frac{1}{2}\\{\\hat{L}_j^\\dagger \\hat{L}_j, \\hat{\\rho}_S\\}\\right)}_{\\text{non-unitary dynamics, }\\mathcal{D}(\\hat{\\rho}_S)}',
          },
        ],
        bullets: [
          '**Historical Note:** Göran Lindblad (9 July 1940 – 30 November 2022) proved Eq. (6.1) in 1976 in *“On the generators of quantum dynamical semigroups”* (originally writing $\\gamma_j \\ge 0$ explicitly outside the operators); the same result was published independently in 1976 by Vittorio Gorini, Andrzej Kossakowski, and George Sudarshan in *“Completely positive dynamical semigroups of $N$-level systems”*.',
          '**Heisenberg Picture Form:** In the lecture notes, the evolution of a system observable $\\hat{A}$ is written as Eq. (6.2):',
        ],
      },
      {
        id: 'lec61-eq-6-2',
        kind: 'prose',
        title: 'Heisenberg Picture Master Equation',
        body: 'In Eq. (6.2), the notes transcribe the Heisenberg-picture generator parallel to Eq. (6.1):',
        equations: [
          {
            number: 'Eq. (6.2)',
            latex:
              '\\frac{d\\hat{A}}{dt} = -\\frac{i}{\\hbar}[\\hat{H}\'_S, \\hat{A}] + \\sum_j \\left(\\hat{L}_j \\hat{A} \\hat{L}_j^\\dagger - \\frac{1}{2}\\{\\hat{L}_j^\\dagger \\hat{L}_j, \\hat{A}\\}\\right)',
          },
        ],
      },
      {
        id: 'lec61-fn-heisenberg',
        kind: 'note',
        label: 'Convention Note on Eq. (6.2)',
        body: 'Standard adjoint duality $\\text{Tr}(\\hat{A}\\dot{\\hat{\\rho}}_S) = \\text{Tr}(\\dot{\\hat{A}}\\hat{\\rho}_S)$ flips the commutator sign to $+\\frac{i}{\\hbar}[\\hat{H}\'_S, \\hat{A}]$ and swaps $\\hat{L}_j$ and $\\hat{L}_j^\\dagger$ in the jump term ($\\hat{L}_j^\\dagger \\hat{A}\\hat{L}_j$); Eq. (6.2) above preserves the source PDF notation verbatim.',
      },
      {
        id: 'lec61-liouvillian',
        kind: 'prose',
        title: 'Dissipator, Liouvillian & Semigroup Solution',
        body: 'The non-unitary part of Eq. (6.1) is the **dissipator** $\\mathcal{D}(\\hat{\\rho}_S)$, allowing us to compactly write the equation in terms of the **Liouvillian** superoperator $\\mathcal{L}$ as Eqs. (6.3)–(6.4). By direct analogy with the linear ODE $\\dot{\\vec{x}} = A\\vec{x}$ whose solution is $\\vec{x}(t) = e^{At}\\vec{x}(0)$, when $\\mathcal{L}$ is time-independent the formal solution is Eq. (6.5). Notice that $\\mathcal{L}(\\hat{\\rho}_S)$ depends solely on $\\hat{\\rho}_S(t)$ at the current time $t$ (no memory integral over $t\' < t$)—this is a **time-local** (Markovian) equation, and it describes **irreversible** evolution.',
        equations: [
          {
            number: 'Eq. (6.3)',
            latex:
              '\\frac{\\partial \\hat{\\rho}_S}{\\partial t} = -\\frac{i}{\\hbar}[\\hat{H}\'_S, \\hat{\\rho}_S] + \\mathcal{D}(\\hat{\\rho}_S)',
          },
          {
            number: 'Eq. (6.4)',
            latex: '\\frac{\\partial \\hat{\\rho}_S}{\\partial t} = \\mathcal{L}(\\hat{\\rho}_S)',
          },
          {
            number: 'Eq. (6.5)',
            latex:
              '\\hat{\\rho}_S(t) = \\lim_{n\\to\\infty} \\left(1 + \\frac{\\mathcal{L}t}{n}\\right)^n (\\hat{\\rho}_S(0)) = e^{\\mathcal{L}t} \\hat{\\rho}_S(0)',
          },
        ],
      },
    ],
    steps: [
      {
        id: 'l61-s1',
        title: 'Check Trace Preservation of the Lindblad Generator',
        explanation:
          'Taking the trace of Eq. (6.1) uses cyclicity of the trace: $\\text{Tr}([\\hat{H}\'_S, \\hat{\\rho}_S]) = 0$, and $\\text{Tr}(\\hat{L}_j\\hat{\\rho}_S\\hat{L}_j^\\dagger - \\frac{1}{2}\\hat{L}_j^\\dagger\\hat{L}_j\\hat{\\rho}_S - \\frac{1}{2}\\hat{\\rho}_S\\hat{L}_j^\\dagger\\hat{L}_j) = 0$. Therefore $\\frac{d}{dt}\\text{Tr}(\\hat{\\rho}_S) = 0$ for every $\\hat{H}\'_S$ and every $\\hat{L}_j$.',
        equationLatex:
          '\\text{Tr}\\!\\left(\\frac{d\\hat{\\rho}_S}{dt}\\right) = 0 + \\sum_j \\left[\\text{Tr}(\\hat{L}_j^\\dagger \\hat{L}_j \\hat{\\rho}_S) - \\text{Tr}(\\hat{L}_j^\\dagger \\hat{L}_j \\hat{\\rho}_S)\\right] = 0',
      },
      {
        id: 'l61-s2',
        title: 'Check Hermiticity & Dynamical Semigroup Composition',
        explanation:
          'Since $(-i[\\hat{H}\'_S, \\hat{\\rho}_S])^\\dagger = -i[\\hat{H}\'_S, \\hat{\\rho}_S]$ when $\\hat{H}\'_S = (\\hat{H}\'_S)^\\dagger$ and $\\hat{\\rho}_S = \\hat{\\rho}_S^\\dagger$, and $\\mathcal{D}(\\hat{\\rho}_S)^\\dagger = \\mathcal{D}(\\hat{\\rho}_S)$, Hermiticity is preserved. In vectorised Liouville space, $\\mathcal{L}$ acts as a matrix and $\\Phi_t = e^{\\mathcal{L}t}$ obeys the semigroup composition law $\\Phi_{t_1}\\Phi_{t_2} = \\Phi_{t_1+t_2}$ for $t_1, t_2 \\ge 0$.',
        equationLatex:
          '\\Phi_{t_1} \\circ \\Phi_{t_2} = e^{\\mathcal{L}t_1} e^{\\mathcal{L}t_2} = e^{\\mathcal{L}(t_1+t_2)} = \\Phi_{t_1+t_2}, \\quad t_1, t_2 \\ge 0',
      },
    ],
    solvers: [
      {
        id: 'l61-num',
        label: 'Liouvillian Superoperator & Semigroup Check (NumPy)',
        engine: 'numpy',
        description:
          'Constructs the 4x4 Liouvillian matrix L in vectorised space for a qubit with Hamiltonian H_S and jump operator L_1, verifies trace and Hermiticity preservation, and checks e^{L t1} e^{L t2} = e^{L (t1+t2)} via eigendecomposition.',
        code: `import numpy as np

# Qubit Hamiltonian H_S = 0.5 * omega * sz, Jump L1 = sqrt(gamma) * |0><1|
omega = 1.5
gamma = 0.4
H_S = 0.5 * omega * np_sz
L1 = np.sqrt(gamma) * (ket0 @ bra1)

# Vectorization convention: vec(A @ rho @ B) = (A kron B^T) vec(rho) (row-major)
I2c = np_I2.astype(complex)
L_super = (
    -1j * (np.kron(H_S, I2c) - np.kron(I2c, H_S.T))
    + np.kron(L1, L1.conj())
    - 0.5 * np.kron(dag(L1) @ L1, I2c)
    - 0.5 * np.kron(I2c, (dag(L1) @ L1).T)
)

# Initial pure state |+><+|
psi0 = (ket0 + ket1) / np.sqrt(2)
rho0 = psi0 @ dag(psi0)

def mat_exp(M):
    vals, V = np.linalg.eig(M)
    return V @ np.diag(np.exp(vals)) @ np.linalg.inv(V)

t1, t2 = 0.7, 1.3
Phi_1 = mat_exp(L_super * t1)
Phi_2 = mat_exp(L_super * t2)
Phi_12 = mat_exp(L_super * (t1 + t2))

rho_t = (Phi_12 @ rho0.reshape(4)).reshape(2, 2)
drho_dt = (L_super @ rho0.reshape(4)).reshape(2, 2)

verify("Trace of d rho / dt is zero", np.isclose(np.trace(drho_dt), 0.0))
verify("Evolved density matrix has unit trace", np.isclose(np.trace(rho_t), 1.0))
verify("Evolved density matrix is Hermitian", np.allclose(rho_t, dag(rho_t)))
verify("Semigroup property Phi(t1)Phi(t2) = Phi(t1+t2)", np.allclose(Phi_1 @ Phi_2, Phi_12))
print("rho(t1+t2) =", np.round(rho_t, 4))
`,
      },
    ],
  },
  {
    id: 'lec-6-2',
    numberLabel: 'Section 6.2',
    title: 'Derivation I: Infinitesimal CPTP Map & Markovian Assumption',
    sectionId: '6.2',
    sectionTitle: '6.2 Derivation I: Arguments from CPTP map',
    category: 'notes',
    pdfPageRef: 'pp. 113–114',
    equationRefs: 'Eq. (6.6)–(6.16)',
    summary:
      'Deriving the Lindblad master equation from an infinitesimal Kraus operator-sum representation over dt, isolating the Hermitian and anti-Hermitian parts of E_0, and introducing the coarse-graining timescale hierarchy for Markovian dynamics.',
    problemStatement:
      'How does the continuous-time Lindblad master equation emerge directly from the discrete-time CPTP Kraus operator-sum representation when the evolution step is infinitesimal ($dt \\to 0$)?',
    lectureBlocks: [
      {
        id: 'lec62-taylor-kraus',
        kind: 'prose',
        title: 'Infinitesimal Expansion of a CPTP Map',
        body: 'To obtain a differential equation for $\\hat{\\rho}(t)$ starting from an arbitrary initial time (taken without loss of generality as $t=0$), we equate the first-order Taylor expansion Eq. (6.6) with the Kraus operator-sum representation Eq. (6.7) with $K \\le d^2$ Kraus operators $\\hat{E}_\\alpha(dt)$.',
        equations: [
          {
            number: 'Eq. (6.6)',
            latex:
              '\\hat{\\rho}(dt) = \\hat{\\rho}(0) + \\left.\\frac{\\partial \\hat{\\rho}}{\\partial t}\\right|_{t=0} dt + \\mathcal{O}(dt^2)',
          },
          {
            number: 'Eq. (6.7)',
            latex:
              '\\hat{\\rho}(dt) = \\sum_{\\alpha} \\hat{E}_\\alpha(dt)\\hat{\\rho}(0)\\hat{E}_\\alpha^\\dagger(dt)',
          },
        ],
      },
      {
        id: 'lec62-kraus-ansatz',
        kind: 'prose',
        title: 'Scaling of Kraus Operators with dt',
        body: 'Since $\\hat{\\rho}(dt) \\to \\hat{\\rho}(0)$ as $dt \\to 0$, one Kraus operator (say $\\alpha = 0$) must approach the identity operator, giving Eq. (6.8) and hence Eq. (6.9) to first order in $dt$. The remaining Kraus operators $\\alpha \\ge 1, \\dots, K-1$ must vanish at $dt = 0$ and scale as $\\sqrt{dt}$, Eqs. (6.10)–(6.11).',
        equations: [
          {
            number: 'Eq. (6.8)',
            latex: '\\hat{E}_0 = \\hat{\\mathbb{I}} + \\hat{L}_0\\,dt',
          },
          {
            number: 'Eq. (6.9)',
            latex:
              '\\hat{E}_0 \\hat{\\rho}(0)\\hat{E}_0^\\dagger = (\\hat{\\mathbb{I}} + \\hat{L}_0\\,dt)\\hat{\\rho}(0)(\\hat{\\mathbb{I}} + \\hat{L}_0\\,dt)^\\dagger = \\hat{\\rho}(0) + \\left(\\hat{L}_0\\hat{\\rho}(0) + \\hat{\\rho}(0)\\hat{L}_0^\\dagger\\right)dt + \\mathcal{O}(dt^2)',
          },
          {
            number: 'Eq. (6.10)',
            latex: '\\hat{E}_\\alpha = \\sqrt{dt}\\,\\hat{L}_\\alpha, \\quad \\alpha \\ge 1, \\dots, K-1',
          },
          {
            number: 'Eq. (6.11)',
            latex: '\\hat{E}_\\alpha \\hat{\\rho}(0)\\hat{E}_\\alpha^\\dagger = \\hat{L}_\\alpha \\hat{\\rho}(0)\\hat{L}_\\alpha^\\dagger\\,dt',
          },
        ],
      },
      {
        id: 'lec62-completeness',
        kind: 'prose',
        title: 'Completeness Constraint & Operator Decomposition',
        body: 'Trace preservation requires the Kraus completeness relation Eq. (6.12)$^2$, meaning the $\\mathcal{O}(dt)$ coefficient must vanish. Splitting $\\hat{L}_0 = \\hat{A} - i\\hat{H}$ into Hermitian parts $\\hat{A} = \\frac{1}{2}(\\hat{L}_0 + \\hat{L}_0^\\dagger)$ and $\\hat{H} = \\frac{i}{2}(\\hat{L}_0 - \\hat{L}_0^\\dagger)$ (so $\\hat{A}^\\dagger = \\hat{A}$ and $\\hat{H}^\\dagger = \\hat{H}$) immediately yields $\\hat{L}_0 + \\hat{L}_0^\\dagger = 2\\hat{A}$, fixing $\\hat{A}$ as Eq. (6.13).',
        equations: [
          {
            number: 'Eq. (6.12)',
            latex:
              '\\hat{\\mathbb{I}} = \\sum_{\\alpha} \\hat{E}_\\alpha^\\dagger \\hat{E}_\\alpha = \\hat{\\mathbb{I}} + dt\\left(\\hat{L}_0 + \\hat{L}_0^\\dagger + \\sum_{\\alpha \\ge 1} \\hat{L}_\\alpha^\\dagger \\hat{L}_\\alpha\\right) + \\mathcal{O}(dt^2)',
          },
          {
            number: 'Eq. (6.13)',
            latex: '\\hat{A} = -\\frac{1}{2}\\sum_{\\alpha \\ge 1} \\hat{L}_\\alpha^\\dagger \\hat{L}_\\alpha',
          },
        ],
      },
      {
        id: 'lec62-fn-2',
        kind: 'note',
        label: 'Footnote 2',
        body: 'Recall Eq. (5.15) and Ex. 5.2, that this comes from unitarity, i.e. trace-preserving, consideration.',
      },
      {
        id: 'lec62-limit',
        kind: 'prose',
        title: 'Taking the Derivative Limit',
        body: 'Substituting Eq. (6.13) into $\\hat{E}_0\\hat{\\rho}(0)\\hat{E}_0^\\dagger + \\sum_{\\alpha\\ge 1}\\hat{E}_\\alpha\\hat{\\rho}(0)\\hat{E}_\\alpha^\\dagger$, subtracting $\\hat{\\rho}(0)$, dividing by $dt$, and taking $dt \\to 0$ gives Eq. (6.14). Identifying $\\hat{H} \\to \\frac{1}{\\hbar}\\hat{H}_S$ and pulling out explicit rate parameters $\\hat{L}_\\alpha \\to \\sqrt{\\gamma_\\alpha}\\hat{L}_\\alpha$ ($\\gamma_\\alpha \\ge 0$) gives the standard Lindblad form.',
        equations: [
          {
            number: 'Eq. (6.14)',
            latex:
              '\\left.\\frac{\\partial \\hat{\\rho}(t)}{\\partial t}\\right|_{t=0} = -i[\\hat{H}, \\hat{\\rho}(0)] + \\sum_{\\alpha \\ge 1} \\left(\\hat{L}_\\alpha \\hat{\\rho}(0)\\hat{L}_\\alpha^\\dagger - \\frac{1}{2}\\{\\hat{L}_\\alpha^\\dagger \\hat{L}_\\alpha, \\hat{\\rho}(0)\\}\\right)',
          },
        ],
      },
      {
        id: 'lec62-markov',
        kind: 'prose',
        title: '6.2.1 Markovian Assumption & Timescale Hierarchy',
        body: 'Notice a subtlety: taking the limit $dt \\to 0$ conflicts with the physical origin of a coarse-grained CPTP map, because any system–environment interaction needs a finite time to build correlations and cannot be instantaneously memoryless on arbitrarily short timescales. Instead, the master equation holds over a coarse-grained step $\\Delta t_{\\text{coarse}}$ satisfying Eq. (6.15), where $\\Delta t_{\\text{obs}}$ is the observation timescale on which the system state evolves appreciably and $\\Delta t_{\\text{env}}$ is the environment correlation (memory) timescale. Extending the generator from $t=0$ to arbitrary $t$ requires assuming **Markovian evolution** (environment resets or loses memory between steps), leading to Eq. (6.16). Note that this CPTP derivation does not explicitly uncover the Lamb shift Hamiltonian correction inside $\\hat{H}\'_S$.',
        equations: [
          {
            number: 'Eq. (6.15)',
            latex:
              '\\Delta t_{\\text{obs}} \\gg \\Delta t_{\\text{coarse}} \\gg \\Delta t_{\\text{env}}',
          },
          {
            number: 'Eq. (6.16)',
            latex:
              '\\frac{d\\hat{\\rho}_S}{dt} = -\\frac{i}{\\hbar}[\\hat{H}_S, \\hat{\\rho}_S] + \\sum_j \\underbrace{\\hat{L}_j \\hat{\\rho}_S \\hat{L}_j^\\dagger}_{\\text{quantum jumps}} - \\underbrace{\\frac{1}{2}\\{\\hat{L}_j^\\dagger \\hat{L}_j, \\hat{\\rho}_S\\}}_{\\text{trace renormalization}}',
          },
        ],
      },
    ],
    steps: [
      {
        id: 'l62-s1',
        title: 'Collect O(dt) Terms in E_0 rho E_0^dagger',
        explanation:
          'Using $\\hat{L}_0 = \\hat{A} - i\\hat{H}$ with $\\hat{A}^\\dagger = \\hat{A}$ and $\\hat{H}^\\dagger = \\hat{H}$, we have $\\hat{L}_0^\\dagger = \\hat{A} + i\\hat{H}$. Substituting into Eq. (6.9) yields $-i[\\hat{H}, \\hat{\\rho}(0)] + \\{\\hat{A}, \\hat{\\rho}(0)\\}$ as the $\\mathcal{O}(dt)$ contribution from $\\hat{E}_0$.',
        equationLatex:
          '\\hat{L}_0 \\hat{\\rho} + \\hat{\\rho} \\hat{L}_0^\\dagger = (\\hat{A} - i\\hat{H})\\hat{\\rho} + \\hat{\\rho}(\\hat{A} + i\\hat{H}) = -i[\\hat{H}, \\hat{\\rho}] + \\{\\hat{A}, \\hat{\\rho}\\}',
      },
      {
        id: 'l62-s2',
        title: 'Substitute Trace Preservation to Obtain Lindblad Form',
        explanation:
          'Enforcing $\\sum_\\alpha \\hat{E}_\\alpha^\\dagger \\hat{E}_\\alpha = \\hat{\\mathbb{I}}$ to $\\mathcal{O}(dt)$ gives $2\\hat{A} + \\sum_{\\alpha \\ge 1}\\hat{L}_\\alpha^\\dagger \\hat{L}_\\alpha = 0$, so $\\hat{A} = -\\frac{1}{2}\\sum_{\\alpha \\ge 1}\\hat{L}_\\alpha^\\dagger \\hat{L}_\\alpha$. Combining this with the jump terms $\\sum_{\\alpha \\ge 1} \\hat{L}_\\alpha \\hat{\\rho}(0)\\hat{L}_\\alpha^\\dagger dt$ immediately gives Eq. (6.14).',
        equationLatex:
          '\\left.\\frac{\\partial\\hat{\\rho}}{\\partial t}\\right|_{t=0} = -i[\\hat{H}, \\hat{\\rho}(0)] + \\sum_{\\alpha \\ge 1}\\left(\\hat{L}_\\alpha \\hat{\\rho}(0)\\hat{L}_\\alpha^\\dagger - \\frac{1}{2}\\{\\hat{L}_\\alpha^\\dagger \\hat{L}_\\alpha, \\hat{\\rho}(0)\\}\\right)',
      },
    ],
    solvers: [
      {
        id: 'l62-sym',
        label: 'Symbolic O(dt) Kraus Expansion (SymPy)',
        engine: 'sympy',
        description:
          'Verifies Eqs. (6.8)–(6.14) symbolically for a general 2x2 Hermitian Hamiltonian H, jump matrix L1, and density matrix rho.',
        code: `import sympy as sp

dt = sp.Symbol('dt', positive=True)
h11, h12, h22 = sp.symbols('h11 h12 h22', real=True)
a, b, c, d = sp.symbols('a b c d', complex=True)
r00, r11 = sp.symbols('r00 r11', real=True)
r01 = sp.Symbol('r01', complex=True)

H = sp.Matrix([[h11, h12], [h12, h22]])
L1 = sp.Matrix([[a, b], [c, d]])
rho = sp.Matrix([[r00, r01], [sp.conjugate(r01), r11]])

A = -sp.Rational(1, 2) * L1.H * L1
L0 = A - sp.I * H
E0 = sp.eye(2) + L0 * dt
E1 = sp.sqrt(dt) * L1

# Kraus completeness to O(dt)
comp = sp.expand(E0.H * E0 + E1.H * E1 - sp.eye(2))
comp_O1 = sp.Matrix(2, 2, lambda i, j: sp.expand(comp[i, j]).coeff(dt, 1))
verify("Completeness holds at O(dt)", comp_O1 == sp.zeros(2, 2))

# Evolved state to O(dt)
rho_dt = sp.expand(E0 * rho * E0.H + E1 * rho * E1.H)
drho_from_kraus = sp.Matrix(2, 2, lambda i, j: sp.expand(rho_dt[i, j]).coeff(dt, 1))
drho_lindblad = -sp.I * (H * rho - rho * H) + L1 * rho * L1.H - sp.Rational(1, 2) * (L1.H * L1 * rho + rho * L1.H * L1)

diff = sp.simplify(drho_from_kraus - drho_lindblad)
verify("O(dt) Kraus derivative matches Eq. (6.14)", diff == sp.zeros(2, 2))
show_latex("\\\\left.\\\\frac{\\\\partial\\\\hat{\\\\rho}}{\\\\partial t}\\\\right|_{t=0}", sp.simplify(drho_from_kraus))
`,
      },
    ],
  },
  {
    id: 'lec-6-3-a',
    numberLabel: 'Section 6.3 (Part I)',
    title: 'Stochastic Processes, Ergodicity & Stationarity',
    sectionId: '6.3',
    sectionTitle: '6.3 Stochastic Processes & Wiener-Khinchin-Einstein Theorem',
    category: 'notes',
    pdfPageRef: 'pp. 114–116',
    equationRefs: 'Eq. (6.17)–(6.22), Fig. 6.2',
    summary:
      'Time averages versus ensemble averages, ergodicity, wide-sense and strict-sense stationarity, stationary autocorrelation C(tau), and variance.',
    problemStatement:
      'Before deriving the Lindblad equation from physical system–environment couplings, we review the statistical tools for fluctuating signals $x(t)$—ergodicity, stationarity, and autocorrelation functions—which underpin environment bath correlation functions.',
    lectureBlocks: [
      {
        id: 'lec63a-ergodicity-intro',
        kind: 'prose',
        title: 'Time Averages vs. Ensemble Averages',
        body: 'In physical systems, noise and environment couplings are described by stochastic (random) processes $x(t)$. Two fundamentally distinct ways to characterize $x(t)$ are: (1) observing a single realization over a long time interval (**time average**), and (2) measuring an ensemble of many identically prepared realizations at fixed times (**ensemble average**). When these two agree, the process satisfies **ergodicity**.',
      },
      {
        id: 'lec63a-callout-ergodicity',
        kind: 'callout',
        label: 'Concept',
        title: 'Ergodicity',
        body: 'A process is **ergodic** if its time average equals its ensemble average.',
      },
      {
        id: 'lec63a-fig-6-2',
        kind: 'figure',
        label: 'Figure 6.2',
        title: 'Realizations of a Stationary Stochastic Signal',
        imageUrl: '/assets/figures/ch6/fig-6-2-stationary-signals.png',
        imageAlt:
          'Multiple random signal traces x^(1)(t), x^(2)(t), ... plotted over time with vertical ensemble slices at t_1 and t_2 separated by tau',
        imageCaption:
          'Figure 6.2: A collection of random signal realisations over time. Reproduced from Yamamoto’s lecture notes.',
      },
      {
        id: 'lec63a-callout-stationarity',
        kind: 'callout',
        label: 'Concept',
        title: 'Stationarity',
        body: 'A random process is **stationary** if its statistical properties do not change over time.',
        bullets: [
          '**1. Wide-sense (weak) stationarity:** Only the first and second moments (the mean and autocorrelation function) are time-translation invariant. This condition is sufficient for the Wiener–Khinchin–Einstein theorem.',
          '**2. Strict-sense stationarity:** All finite-dimensional joint probability distributions are invariant under arbitrary time shifts.',
        ],
      },
      {
        id: 'lec63a-moments',
        kind: 'prose',
        title: 'Ensemble Mean, Autocorrelation & Variance',
        body: 'Across an ensemble of $N$ realizations $x^{(j)}(t)$ sampled at times $t_1$ and $t_2$ (Fig. 6.2), the ensemble mean and two-time autocorrelation function are defined by Eqs. (6.17)–(6.18). Note that in the notes, a bar $\\bar{x}$ denotes a time average whereas angle brackets $\\langle x\\rangle$ denote an ensemble average; for an ergodic process $\\bar{x} = \\langle x\\rangle$, so many authors use $\\langle x\\rangle$ for both. For a stationary process, the mean is constant (Eq. (6.19)) and the autocorrelation depends only on the time lag $\\tau = t_2 - t_1$ (Eq. (6.20)). The variance is Eq. (6.21), with $\\langle x^2\\rangle$ obtained as the $\\tau \\to 0$ limit of the autocorrelation function in Eq. (6.22).',
        equations: [
          {
            number: 'Eq. (6.17)',
            latex: '\\langle x(t_1)\\rangle = \\lim_{N\\to\\infty} \\frac{1}{N}\\sum_{j=1}^N x^{(j)}(t_1)',
          },
          {
            number: 'Eq. (6.18)',
            latex:
              '\\langle x(t_1)x(t_2)\\rangle = \\lim_{N\\to\\infty} \\frac{1}{N}\\sum_{j=1}^N x^{(j)}(t_1)x^{(j)}(t_2)',
          },
          {
            number: 'Eq. (6.19)',
            latex: '\\langle x(t)\\rangle = \\langle x(0)\\rangle = \\langle x\\rangle',
          },
          {
            number: 'Eq. (6.20)',
            latex:
              '\\langle x(t_1)x(t_2)\\rangle = \\langle x(t_2 - t_1)x(0)\\rangle = \\langle x(\\tau)x(0)\\rangle \\equiv \\mathcal{C}(\\tau)',
          },
          {
            number: 'Eq. (6.21)',
            latex: '\\sigma^2 \\equiv \\langle x^2\\rangle - \\langle x\\rangle^2',
          },
          {
            number: 'Eq. (6.22)',
            latex: '\\langle x^2\\rangle \\equiv \\lim_{\\tau \\to 0} \\langle x(\\tau)x(0)\\rangle',
          },
        ],
      },
    ],
    steps: [
      {
        id: 'l63a-s1',
        title: 'Compare Time-Translation Invariance for Stationary Processes',
        explanation:
          'Under a time shift $t \\to t + \\Delta$, a wide-sense stationary signal satisfies $\\langle x(t+\\Delta)\\rangle = \\langle x(t)\\rangle$ and $\\langle x(t_1+\\Delta)x(t_2+\\Delta)\\rangle = \\langle x(t_1)x(t_2)\\rangle$. Choosing $\\Delta = -t_1$ immediately yields $\\mathcal{C}(\\tau) = \\langle x(\\tau)x(0)\\rangle$ with $\\tau = t_2 - t_1$.',
        equationLatex: '\\langle x(t_1)x(t_2)\\rangle = \\langle x(0)x(t_2-t_1)\\rangle = \\mathcal{C}(t_2 - t_1)',
      },
    ],
    solvers: [
      {
        id: 'l63a-num',
        label: 'Stationary Ornstein-Uhlenbeck Ensemble vs Time Average (NumPy)',
        engine: 'numpy',
        description:
          'Simulates an ensemble of stationary ergodic Ornstein-Uhlenbeck noise trajectories, verifying that the time average agrees with the ensemble average and plotting C(tau) against the exact exponential decay.',
        code: `import numpy as np

rng = np.random.default_rng(42)
dt = 0.02
tau_corr = 0.5
sigma_eq = 1.0
n_steps = 2000
n_ens = 400

# Exact discretization of stationary Ornstein-Uhlenbeck process:
# x_{k+1} = phi * x_k + sqrt(1 - phi^2) * sigma_eq * eps_k
phi = np.exp(-dt / tau_corr)
noise_scale = sigma_eq * np.sqrt(1.0 - phi**2)

X = np.zeros((n_ens, n_steps))
X[:, 0] = rng.normal(0.0, sigma_eq, size=n_ens)
for k in range(n_steps - 1):
    X[:, k + 1] = phi * X[:, k] + noise_scale * rng.normal(size=n_ens)

# Ergodicity check: time average of single trajectory vs ensemble average
time_mean_single = np.mean(X[0])
ens_mean_t50 = np.mean(X[:, 500])
time_var_single = np.var(X[0])
ens_var_t50 = np.var(X[:, 500])

verify("Ergodicity in mean (|bar_x - <x>| < 0.15)", abs(time_mean_single - ens_mean_t50) < 0.15)
verify("Ergodicity in variance (|var_t - var_ens| < 0.25)", abs(time_var_single - ens_var_t50) < 0.25)

# Compare ensemble autocorrelation C(tau) with exact sigma_eq^2 * exp(-tau / tau_corr)
lags = np.arange(0, 80)
tau_vals = lags * dt
C_num = np.array([np.mean(X[:, 500 + L] * X[:, 500]) for L in lags])
C_exact = (sigma_eq**2) * np.exp(-tau_vals / tau_corr)

emit_plot(
    "Stationary Ornstein-Uhlenbeck Autocorrelation C(tau)",
    "Lag time tau",
    "C(tau) = <x(t+tau)x(t)>",
    [
        {"name": "Ensemble Numerical C(tau)", "x": tau_vals.tolist(), "y": C_num.tolist(), "color": "#2563eb"},
        {"name": "Exact exp(-tau/tau_c)", "x": tau_vals.tolist(), "y": C_exact.tolist(), "color": "#dc2626"},
    ]
)
`,
      },
    ],
  },
  {
    id: 'lec-6-3-b',
    numberLabel: 'Section 6.3 (Part II)',
    title: 'Power Spectral Density & Wiener-Khinchin-Einstein Theorem',
    sectionId: '6.3',
    sectionTitle: '6.3 Stochastic Processes & Wiener-Khinchin-Einstein Theorem',
    category: 'notes',
    pdfPageRef: 'pp. 116–117',
    equationRefs: 'Eq. (6.23)–(6.25)',
    summary:
      'Power spectral density S(omega), physical units, the Wiener-Khinchin-Einstein theorem linking autocorrelation and spectrum via Fourier transform pairs, and one-sided versus two-sided spectral densities.',
    problemStatement:
      'How do we transform between the time-domain autocorrelation function $\\mathcal{C}(\\tau)$ of a wide-sense stationary stochastic process and its frequency-domain power spectral density $S(\\omega)$?',
    lectureBlocks: [
      {
        id: 'lec63b-psd',
        kind: 'prose',
        title: 'Power Spectral Density (PSD)',
        body: 'The **power spectral density (PSD)** $S(\\omega)$ measures how the signal’s power$^3$ is distributed across angular frequency $\\omega$, with units $[x^2]/\\text{Hz}$ (for electrical power, $\\text{W}/\\text{Hz}$ or $\\text{dB(W/Hz)}$). Because a wide-sense stationary signal carries infinite total energy over $(-\\infty, \\infty)$, its ordinary Fourier transform does not exist; instead, the **Wiener-Khinchin-Einstein theorem**$^4$ links $S(\\omega)$ directly to the autocorrelation function $\\mathcal{C}(\\tau)$.',
      },
      {
        id: 'lec63b-fn-3',
        kind: 'note',
        label: 'Footnote 3',
        body: 'In the source PDF, average power is printed as $P = \\lim_{T\\to 0}\\frac{1}{T}\\int_{-T/2}^{T/2} |x(t)|^2 dt$ (the standard long-time power definition takes the limit $T \\to \\infty$).',
      },
      {
        id: 'lec63b-fn-4',
        kind: 'note',
        label: 'Footnote 4',
        body: 'Albert Einstein first published the idea in 1914 (Archives des Sciences Physiques et Naturelles 37: 254–256), while Norbert Wiener (1930) and Aleksandr Khinchin (1934) independently gave rigorous formulations.',
      },
      {
        id: 'lec63b-thm-wke',
        kind: 'theorem',
        label: 'Theorem 6.2',
        title: 'Wiener-Khinchin-Einstein Theorem',
        body: 'For any wide-sense stationary process $x(t)$, the autocorrelation function $\\mathcal{C}(\\tau)$ and the two-sided power spectral density $S(\\omega)$ form a Fourier transform pair:',
        equations: [
          {
            number: 'Eq. (6.23)',
            latex:
              '\\mathcal{C}(\\tau) \\equiv \\langle x(t+\\tau)x(t)\\rangle = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} S(\\omega)e^{i\\omega\\tau}\\,d\\omega',
          },
          {
            number: 'Eq. (6.24)',
            latex:
              'S(\\omega) = \\int_{-\\infty}^{\\infty} \\langle x(t+\\tau)x(t)\\rangle e^{-i\\omega\\tau}\\,d\\tau',
          },
        ],
      },
      {
        id: 'lec63b-onesided',
        kind: 'prose',
        title: 'One-Sided vs. Two-Sided PSD',
        body: 'In physics and engineering, one often works only with non-negative frequencies $\\omega \\ge 0$. Because real-valued stationary signals have symmetric autocorrelation $\\mathcal{C}(-\\tau) = \\mathcal{C}(\\tau)$ and even spectrum $S(-\\omega) = S(\\omega)$, the **one-sided (unilateral) PSD** doubles the two-sided PSD for $\\omega \\ge 0$, $S_{\\text{one-sided}}(\\omega) = 2S_{\\text{two-sided}}(\\omega)$, yielding Eq. (6.25).',
        equations: [
          {
            number: 'Eq. (6.25)',
            latex:
              'S(\\omega) = 2\\int_0^\\infty \\langle x(t+\\tau)x(t)\\rangle \\cos(\\omega t)\\,d\\tau',
          },
        ],
        bullets: [
          '**Notation Note on Eq. (6.25):** The integration kernel in Eq. (6.25) is printed as $\\cos(\\omega t)\\,d\\tau$ in the PDF, meaning $\\cos(\\omega\\tau)\\,d\\tau$ for the lag variable $\\tau$. Note also that while $S_{\\text{one-sided}}(\\omega) = 2\\int_{-\\infty}^\\infty \\mathcal{C}(\\tau)e^{-i\\omega\\tau}d\\tau = 4\\int_0^\\infty \\mathcal{C}(\\tau)\\cos(\\omega\\tau)d\\tau$ in standard engineering conventions (as used in Examples 6.2–6.3 below), some texts write a prefactor of $2$ rather than $4$ (for consistency, check which prefactor matches the worked examples in this course).',
        ],
      },
    ],
    steps: [
      {
        id: 'l63b-s1',
        title: 'Relate Two-Sided and One-Sided Cosine Integrals',
        explanation:
          'For a real stationary signal, $\\mathcal{C}(-\\tau) = \\mathcal{C}(\\tau)$, so $\\int_{-\\infty}^\\infty \\mathcal{C}(\\tau)e^{-i\\omega\\tau}d\\tau = 2\\int_0^\\infty \\mathcal{C}(\\tau)\\cos(\\omega\\tau)d\\tau$. Multiplying by $2$ to fold negative frequencies onto $\\omega \\ge 0$ gives the unilateral PSD $S_{\\text{one-sided}}(\\omega) = 4\\int_0^\\infty \\mathcal{C}(\\tau)\\cos(\\omega\\tau)d\\tau$.',
        equationLatex:
          'S_{\\text{two-sided}}(\\omega) = 2\\int_0^\\infty \\mathcal{C}(\\tau)\\cos(\\omega\\tau)\\,d\\tau, \\qquad S_{\\text{one-sided}}(\\omega) = 2 S_{\\text{two-sided}}(\\omega) = 4\\int_0^\\infty \\mathcal{C}(\\tau)\\cos(\\omega\\tau)\\,d\\tau',
      },
    ],
    solvers: [
      {
        id: 'l63b-num',
        label: 'FFT Verification of Wiener-Khinchin-Einstein Theorem (NumPy)',
        engine: 'numpy',
        description:
          'Numerically checks the discrete Fourier transform pair Eqs. (6.23)–(6.24) for a Gaussian autocorrelation C(tau) = exp(-tau^2 / (2 sigma^2)) and compares against the exact Gaussian PSD.',
        code: `import numpy as np

N = 2048
d_tau = 0.05
tau = (np.arange(N) - N // 2) * d_tau
sigma = 0.8

C_tau = np.exp(-0.5 * (tau / sigma)**2)

# Numerical two-sided Fourier transform S(omega) = integral C(tau) exp(-i omega tau) d_tau
C_shifted = np.fft.ifftshift(C_tau)
S_fft = np.fft.fftshift(np.fft.fft(C_shifted)) * d_tau
omega = np.fft.fftshift(np.fft.fftfreq(N, d=d_tau)) * 2.0 * np.pi
S_exact = np.sqrt(2.0 * np.pi) * sigma * np.exp(-0.5 * (omega * sigma)**2)

verify("Numerical FFT matches analytical WKE spectrum S(omega)", np.allclose(S_fft.real, S_exact, atol=1e-6))

mask = (omega >= -8.0) & (omega <= 8.0)
emit_plot(
    "Wiener-Khinchin-Einstein Pair: Gaussian Autocorrelation Spectrum",
    "Angular frequency omega",
    "Two-sided S(omega)",
    [
        {"name": "Numerical FFT S(omega)", "x": omega[mask].tolist(), "y": S_fft.real[mask].tolist(), "color": "#2563eb"},
        {"name": "Exact Gaussian PSD", "x": omega[mask].tolist(), "y": S_exact[mask].tolist(), "color": "#16a34a"},
    ]
)
`,
      },
    ],
  },
  {
    id: 'lec-6-4-a',
    numberLabel: 'Section 6.4 (Part I)',
    title: 'Derivation II: Born & Markov Approximations and Interaction Picture',
    sectionId: '6.4',
    sectionTitle: '6.4 Derivation II: Physically Motivated Arguments',
    category: 'notes',
    pdfPageRef: 'pp. 118–121',
    equationRefs: 'Eq. (6.29)–(6.47)',
    summary:
      'Born and Markov approximations, bilinear system–environment Hamiltonian, preview of the Born-Markov master equation, interaction-picture perturbation expansion to second order, and tracing out the bath.',
    problemStatement:
      'Starting from unitary evolution of a composite system and environment under $\\hat{H} = \\hat{H}_S + \\hat{H}_E + \\hat{H}_{\\text{int}}$, how do the Born and Markov approximations produce a time-local differential master equation for $\\hat{\\rho}_S(t)$?',
    lectureBlocks: [
      {
        id: 'lec64a-approximations',
        kind: 'prose',
        title: 'Physical Assumptions Behind the Master Equation',
        body: 'The CPTP derivation in Sec. 6.2 yields the mathematical structure of the Lindblad equation but treats the jump operators $\\hat{L}_j$ and rates $\\gamma_j$ as black-box parameters and misses the Lamb shift. A physically motivated derivation starting from the global Hamiltonian $\\hat{H} = \\hat{H}_S + \\hat{H}_E + \\hat{H}_{\\text{int}}$ remedies both issues by invoking three physical approximations: the **Born approximation**, the **Markov approximation**, and the **Rotating Wave Approximation (RWA)** (secular approximation).',
      },
      {
        id: 'lec64a-callout-born',
        kind: 'callout',
        label: 'Approximation 1',
        title: 'Born Approximation',
        body: 'Assumes the system–environment coupling is weak and the environment is much larger than the system. Consequently, the environment’s state is negligibly affected by the system, and the composite density matrix remains approximately factorized at all times with a stationary bath state $\\hat{\\rho}_E$ (Eq. (6.29)).',
        equations: [
          {
            number: 'Eq. (6.29)',
            latex: '\\hat{\\rho}(t) \\approx \\hat{\\rho}_S(t) \\otimes \\hat{\\rho}_E',
          },
        ],
      },
      {
        id: 'lec64a-callout-markov',
        kind: 'callout',
        label: 'Approximation 2',
        title: 'Markov Approximation',
        body: 'Assumes the environment has an extremely short memory (correlation timescale $\\Delta t_{\\text{env}} \\ll \\Delta t_{\\text{obs}}$), so the rate of change of $\\hat{\\rho}_S(t)$ depends only on the current state $\\hat{\\rho}_S(t)$ and not on its past history.',
      },
      {
        id: 'lec64a-preview',
        kind: 'prose',
        title: 'Interaction Hamiltonian & Born-Markov Preview',
        body: 'In almost all open quantum systems, the interaction Hamiltonian decomposes as a sum of tensor products of Hermitian system operators $\\hat{S}_\\alpha$ and Hermitian environment operators $\\hat{E}_\\alpha$ (Eq. (6.30); compare with the Jaynes–Cummings interaction in Eq. (3.53)). Applying the Born and Markov approximations yields the **Born-Markov master equation** Eq. (6.31), governed by the bath operators $\\hat{B}_\\alpha$ and $\\hat{F}_\\alpha$ (printed in the surrounding text as $\\hat{B}_\\alpha$ and $\\hat{C}_\\alpha$) in Eqs. (6.32)–(6.33) and the **environment self-correlation functions** Eq. (6.34).',
        equations: [
          {
            number: 'Eq. (6.30)',
            latex: '\\hat{H}_{\\text{int}} = \\hbar \\sum_{\\alpha} \\hat{S}_\\alpha \\otimes \\hat{E}_\\alpha',
          },
          {
            number: 'Eq. (6.31)',
            latex:
              '\\frac{d}{dt}\\hat{\\rho}_S(t) = -\\frac{i}{\\hbar}[\\hat{H}_S, \\hat{\\rho}_S] - \\sum_{\\alpha} \\left([\\hat{S}_\\alpha, \\hat{B}_\\alpha\\hat{\\rho}_S(t)] + [\\hat{\\rho}_S(t)\\hat{F}_\\alpha, \\hat{S}_\\alpha]\\right)',
          },
          {
            number: 'Eq. (6.32)',
            latex:
              '\\hat{B}_\\alpha \\equiv \\int_0^\\infty d\\tau \\sum_\\beta \\mathcal{C}_{\\alpha\\beta}(\\tau)\\hat{S}_\\beta^{(I)}(-\\tau)',
          },
          {
            number: 'Eq. (6.33)',
            latex:
              '\\hat{F}_\\alpha \\equiv \\int_0^\\infty d\\tau \\sum_\\beta \\mathcal{C}_{\\beta\\alpha}(-\\tau)\\hat{S}_\\beta^{(I)}(-\\tau)',
          },
          {
            number: 'Eq. (6.34)',
            latex:
              '\\mathcal{C}_{\\alpha\\beta}(\\tau) \\equiv \\langle \\hat{E}_\\alpha(\\tau)\\hat{E}_\\beta(0)\\rangle_{\\hat{\\rho}_E} = \\text{Tr}_E\\!\\left(\\hat{E}_\\alpha(\\tau)\\hat{E}_\\beta(0)\\hat{\\rho}_E\\right)',
          },
        ],
      },
      {
        id: 'lec64a-callout-corr',
        kind: 'callout',
        label: 'Physical Interpretation',
        title: 'Environment Self-Correlation Functions',
        body: 'The functions $\\mathcal{C}_{\\alpha\\beta}(\\tau)$ play the quantum analog of the classical autocorrelation functions in Sec. 6.3: they measure how strongly fluctuations in the environment remain correlated after time $\\tau$. Under the Markov assumption, $\\mathcal{C}_{\\alpha\\beta}(\\tau)$ decays rapidly to zero over a very short correlation timescale $\\tau_c$, allowing the integration limit to be extended to $\\infty$.',
      },
      {
        id: 'lec64a-rwa-note',
        kind: 'prose',
        title: 'Need for the Rotating Wave Approximation',
        body: 'Although Eq. (6.31) captures system–environment dissipation, it is not yet guaranteed to preserve complete positivity (i.e., it is not yet in Lindblad form). Applying the **Rotating Wave Approximation (RWA)** averages out rapidly oscillating non-secular terms and transforms the Born-Markov equation into the Lindblad master equation, while also revealing the **Lamb shift** correction to $\\hat{H}_S$. We now carry out the full derivation step by step$^5$.',
      },
      {
        id: 'lec64a-fn-5',
        kind: 'note',
        label: 'Footnote 5',
        body: 'Details unnecessary for the course assessment, but helpful to the student in understanding the master equation in depth.',
      },
      {
        id: 'lec64a-interaction-pic',
        kind: 'prose',
        title: '6.4.1 Interaction Picture Evolution',
        body: 'We partition the full Hamiltonian into free and interaction parts as Eqs. (6.35)–(6.36) and move into the interaction picture with respect to $\\hat{H}_0$, yielding Eqs. (6.37)–(6.38). In this picture, the composite density matrix evolves via the Liouville–von Neumann equation Eq. (6.39).',
        equations: [
          {
            number: 'Eq. (6.35)',
            latex: '\\hat{H} = \\hat{H}_0 + \\hat{H}_{\\text{int}}',
          },
          {
            number: 'Eq. (6.36)',
            latex: '\\hat{H}_0 = \\hat{H}_S + \\hat{H}_E',
          },
          {
            number: 'Eq. (6.37)',
            latex:
              '\\hat{\\rho}^{(I)}(t) = e^{i\\hat{H}_0 t/\\hbar}\\,\\hat{\\rho}(t)\\,e^{-i\\hat{H}_0 t/\\hbar}',
          },
          {
            number: 'Eq. (6.38)',
            latex:
              '\\hat{H}_{\\text{int}}^{(I)}(t) = e^{i\\hat{H}_0 t/\\hbar}\\,\\hat{H}_{\\text{int}}\\,e^{-i\\hat{H}_0 t/\\hbar}',
          },
          {
            number: 'Eq. (6.39)',
            latex:
              '\\frac{d}{dt}\\hat{\\rho}^{(I)}(t) = -\\frac{i}{\\hbar}\\left[\\hat{H}_{\\text{int}}^{(I)}(t), \\hat{\\rho}^{(I)}(t)\\right]',
          },
        ],
      },
      {
        id: 'lec64a-int-iter',
        kind: 'prose',
        title: 'Iterative Integration & Shifting Zero-Mean Environment Operators',
        body: 'Integrating Eq. (6.39) from $0$ to $t$ gives Eq. (6.40); substituting that back into Eq. (6.39) yields the integro-differential equation Eq. (6.41). Tracing over the environment gives Eq. (6.42). Without loss of generality, any non-zero bath expectation value $\\langle \\hat{E}_\\alpha\\rangle = \\text{Tr}_E(\\hat{E}_\\alpha\\hat{\\rho}_E)$ can be absorbed into $\\hat{H}_S$ via Eqs. (6.43)–(6.44), so that $\\text{Tr}_E[\\hat{H}_{\\text{int}}^{(I)}(t), \\hat{\\rho}(0)] = 0$ when $\\hat{\\rho}(0) = \\hat{\\rho}_S(0)\\otimes\\hat{\\rho}_E$. This leaves the exact equation of motion Eq. (6.45). To make Eq. (6.45) tractable, we still need: (i) to eliminate $\\hat{\\rho}^{(I)}(t\')$ on the right-hand side in favor of $\\hat{\\rho}_S^{(I)}(t\')$, and (ii) to eliminate the integral over $t\'$ (memory) so the equation becomes time-local.',
        equations: [
          {
            number: 'Eq. (6.40)',
            latex:
              '\\hat{\\rho}^{(I)}(t) = \\hat{\\rho}(0) - \\frac{i}{\\hbar}\\int_0^t dt\'\\,\\left[\\hat{H}_{\\text{int}}^{(I)}(t\'), \\hat{\\rho}^{(I)}(t\')\\right]',
          },
          {
            number: 'Eq. (6.41)',
            latex:
              '\\frac{d}{dt}\\hat{\\rho}^{(I)}(t) = -\\frac{i}{\\hbar}\\left[\\hat{H}_{\\text{int}}^{(I)}(t), \\hat{\\rho}(0)\\right] - \\frac{1}{\\hbar^2}\\int_0^t dt\'\\,\\left[\\hat{H}_{\\text{int}}^{(I)}(t), \\left[\\hat{H}_{\\text{int}}^{(I)}(t\'), \\hat{\\rho}^{(I)}(t\')\\right]\\right]',
          },
          {
            number: 'Eq. (6.42)',
            latex:
              '\\frac{d}{dt}\\hat{\\rho}_S^{(I)}(t) = -\\frac{i}{\\hbar}\\text{Tr}_E\\!\\left[\\hat{H}_{\\text{int}}^{(I)}(t), \\hat{\\rho}(0)\\right] - \\frac{1}{\\hbar^2}\\int_0^t dt\'\\,\\text{Tr}_E\\!\\left[\\hat{H}_{\\text{int}}^{(I)}(t), \\left[\\hat{H}_{\\text{int}}^{(I)}(t\'), \\hat{\\rho}^{(I)}(t\')\\right]\\right]',
          },
          {
            number: 'Eq. (6.43)',
            latex: '\\hat{H}_S \\to \\hat{H}_S + \\hbar\\sum_{\\alpha} \\hat{S}_\\alpha \\langle \\hat{E}_\\alpha\\rangle',
          },
          {
            number: 'Eq. (6.44)',
            latex: '\\hat{E}_\\alpha \\to \\hat{E}_\\alpha - \\langle \\hat{E}_\\alpha\\rangle',
          },
          {
            number: 'Eq. (6.45)',
            latex:
              '\\frac{d}{dt}\\hat{\\rho}_S^{(I)}(t) = -\\frac{1}{\\hbar^2}\\int_0^t dt\'\\,\\text{Tr}_E\\!\\left[\\hat{H}_{\\text{int}}^{(I)}(t), \\left[\\hat{H}_{\\text{int}}^{(I)}(t\'), \\hat{\\rho}^{(I)}(t\')\\right]\\right]',
          },
        ],
      },
      {
        id: 'lec64a-born',
        kind: 'prose',
        title: '6.4.2 Imposing the Born Approximation',
        body: 'Invoking the **Born approximation** ($\\hat{\\rho}(t\') = \\hat{\\rho}_S(t\')\\otimes\\hat{\\rho}_E + \\mathcal{O}(\\hat{H}_{\\text{int}})$) solves goal (i) by discarding higher-order system–environment correlation terms $\\mathcal{O}(\\hat{H}_{\\text{int}}^3)$ in Eq. (6.45). This gives the **Born master equation** (still time-nonlocal in $t\'$), written in Eqs. (6.46)–(6.47).',
        equations: [
          {
            number: 'Eq. (6.46)',
            latex:
              '\\frac{d}{dt}\\hat{\\rho}_S^{(I)}(t) = -\\frac{1}{\\hbar^2}\\int_0^t dt\'\\,\\text{Tr}_E\\!\\left[\\hat{H}_{\\text{int}}^{(I)}(t), \\left[\\hat{H}_{\\text{int}}^{(I)}(t\'), \\hat{\\rho}_S^{(I)}(t\') \\otimes \\hat{\\rho}_E\\right]\\right]',
          },
          {
            number: 'Eq. (6.47)',
            latex:
              '\\hat{\\rho}_S^{(I)}(t) = e^{i\\hat{H}_S t/\\hbar}\\hat{\\rho}_S(t)e^{-i\\hat{H}_S t/\\hbar}',
          },
        ],
      },
    ],
    steps: [
      {
        id: 'l64a-s1',
        title: 'Verify Vanishing First-Order Bath Term After Mean Shift',
        explanation:
          'After shifting $\\hat{E}_\\alpha \\to \\hat{E}_\\alpha - \\langle \\hat{E}_\\alpha\\rangle$, we have $\\text{Tr}_E(\\hat{E}_\\alpha \\hat{\\rho}_E) = 0$. For an initial product state $\\hat{\\rho}(0) = \\hat{\\rho}_S(0)\\otimes\\hat{\\rho}_E$, $\\text{Tr}_E[\\hat{S}_\\alpha^{(I)}(t)\\otimes\\hat{E}_\\alpha^{(I)}(t), \\hat{\\rho}_S(0)\\otimes\\hat{\\rho}_E] = [\\hat{S}_\\alpha^{(I)}(t), \\hat{\\rho}_S(0)]\\,\\text{Tr}_E(\\hat{E}_\\alpha^{(I)}(t)\\hat{\\rho}_E) = 0$ whenever $[\\hat{H}_E, \\hat{\\rho}_E] = 0$.',
        equationLatex:
          '\\text{Tr}_E\\!\\left[\\hat{H}_{\\text{int}}^{(I)}(t), \\hat{\\rho}_S(0)\\otimes\\hat{\\rho}_E\\right] = \\hbar\\sum_\\alpha [\\hat{S}_\\alpha^{(I)}(t), \\hat{\\rho}_S(0)]\\langle\\hat{E}_\\alpha^{(I)}(t)\\rangle_{\\hat{\\rho}_E} = 0',
      },
    ],
    solvers: [
      {
        id: 'l64a-sym',
        label: 'Mean Shift & Interaction-Picture Commutator Check (SymPy)',
        engine: 'sympy',
        description:
          'Verifies symbolically that absorbing <E_alpha> into H_S leaves H_tot unchanged and guarantees Tr_E([H_int, rho_S kron rho_E]) = 0.',
        code: `import sympy as sp

S = sp.Matrix([[0, 1], [1, 0]])
HS = sp.Matrix([[1, 0], [0, -1]])
HE = sp.Matrix([[sp.Rational(3, 2), 0], [0, -sp.Rational(3, 2)]])
E_op = sp.Matrix([[1, 2], [2, -1]])
rhoE = sp.Matrix([[sp.Rational(3, 4), 0], [0, sp.Rational(1, 4)]])
rhoS = sp.Matrix([[sp.Rational(2, 3), sp.Rational(1, 4)], [sp.Rational(1, 4), sp.Rational(1, 3)]])

mean_E = sp.trace(E_op * rhoE)
HS_shifted = HS + mean_E * S
E_shifted = E_op - mean_E * sp.eye(2)

# Verify total Hamiltonian invariance: HS kron I + I kron HE + S kron E
I2m = sp.eye(2)
H_orig = sp.kronecker_product(HS, I2m) + sp.kronecker_product(I2m, HE) + sp.kronecker_product(S, E_op)
H_new = sp.kronecker_product(HS_shifted, I2m) + sp.kronecker_product(I2m, HE) + sp.kronecker_product(S, E_shifted)

verify("Total Hamiltonian invariant under mean shift Eqs. (6.43)-(6.44)", H_orig == H_new)
verify("Shifted bath operator has zero expectation", sp.trace(E_shifted * rhoE) == 0)

# Partial trace over environment of [S kron E_shifted, rhoS kron rhoE]
comm_SE = sp.kronecker_product(S, E_shifted) * sp.kronecker_product(rhoS, rhoE) - sp.kronecker_product(rhoS, rhoE) * sp.kronecker_product(S, E_shifted)
# Partial trace over 2x2 second subsystem
trE = sp.zeros(2, 2)
for i in range(2):
    for j in range(2):
        trE[i, j] = comm_SE[2*i, 2*j] + comm_SE[2*i+1, 2*j+1]

verify("First-order trace over E vanishes", trE == sp.zeros(2, 2))
`,
      },
    ],
  },
  {
    id: 'lec-6-4-b',
    numberLabel: 'Section 6.4 (Part II)',
    title: 'Frequency Domain, Markov, RWA, Lamb Shift & Back to Schrödinger Picture',
    sectionId: '6.4',
    sectionTitle: '6.4 Derivation II: Physically Motivated Arguments',
    category: 'notes',
    pdfPageRef: 'pp. 121–127',
    equationRefs: 'Eq. (6.48)–(6.86), Fig. 6.4',
    summary:
      'Eigenoperator decomposition of S_alpha into Bohr-frequency jumps, Redfield equation under the Markov approximation, Rotating Wave Approximation (RWA) yielding positive semidefinite rate matrices and the Hermitian Lamb shift Hamiltonian, and transforming back to the Schrödinger-picture GKSL master equation (Fig. 6.4).',
    problemStatement:
      'Complete the physically motivated derivation of the Lindblad master equation from the Born master equation Eq. (6.46) via frequency-domain decomposition, the Markov approximation (Redfield equation), the Rotating Wave Approximation, Lamb shift extraction, and transformation back to the Schrödinger picture.',
    lectureBlocks: [
      {
        id: 'lec64b-freq',
        kind: 'prose',
        title: '6.4.3 Transforming into the Frequency Domain',
        body: 'Projecting onto the eigenstates $|\\epsilon\\rangle$ of the system Hamiltonian $\\hat{H}_S$ via the completeness relation $\\hat{\\mathbb{I}} = \\sum_\\epsilon \\hat{\\Pi}(\\epsilon)$ (where $\\hat{\\Pi}(\\epsilon)$ projects onto energy eigenspace $\\epsilon$), we decompose the system coupling operators into **eigenoperators** $\\hat{S}_\\alpha(\\omega)$ at Bohr transition frequencies $\\omega = \\epsilon\' - \\epsilon$, Eqs. (6.48)–(6.49). Because $\\hat{H}_S$ commutes with projectors only up to energy differences, $\\hat{S}_\\alpha(\\omega)$ satisfies the simple interaction-picture evolution Eq. (6.50) and the Hermiticity relation Eq. (6.51). Using $\\hat{S}_\\alpha = \\sum_\\omega \\hat{S}_\\alpha(\\omega)$ together with Eq. (6.30) yields the frequency-resolved interaction Hamiltonian Eq. (6.52).',
        equations: [
          {
            number: 'Eq. (6.48)',
            latex:
              '\\hat{S}_\\alpha(\\omega) \\equiv \\sum_{\\epsilon\' - \\epsilon = \\omega} \\hat{\\Pi}(\\epsilon)\\hat{S}_\\alpha\\hat{\\Pi}(\\epsilon\')',
          },
          {
            number: 'Eq. (6.49)',
            latex:
              '\\hat{S}_\\alpha = \\sum_{\\omega} \\hat{S}_\\alpha(\\omega) = \\sum_{\\omega} \\hat{S}_\\alpha^\\dagger(\\omega)',
          },
          {
            number: 'Eq. (6.50)',
            latex:
              'e^{i\\hat{H}_S t/\\hbar}\\hat{S}_\\alpha(\\omega)e^{-i\\hat{H}_S t/\\hbar} = e^{-i\\omega t}\\hat{S}_\\alpha(\\omega)',
          },
          {
            number: 'Eq. (6.51)',
            latex: '\\hat{S}_\\alpha^\\dagger(\\omega) = \\hat{S}_\\alpha(-\\omega)',
          },
          {
            number: 'Eq. (6.52)',
            latex:
              '\\hat{H}_{\\text{int}}^{(I)}(t) = \\hbar \\sum_{\\alpha, \\omega} e^{-i\\omega t}\\hat{S}_\\alpha(\\omega) \\otimes \\hat{E}_\\alpha^{(I)}(t) = \\hbar \\sum_{\\alpha, \\omega} e^{i\\omega t}\\hat{S}_\\alpha^\\dagger(\\omega) \\otimes \\hat{E}_\\alpha^{(I)\\dagger}(t)',
          },
        ],
      },
      {
        id: 'lec64b-markov',
        kind: 'prose',
        title: '6.4.4 Imposing the Markov Approximation (Redfield Equation)',
        body: 'Expanding the nested commutator in Eq. (6.46) gives four terms (Eq. (6.53)), which upon substituting Eq. (6.52) and $\\hat{E}_\\alpha = \\hat{E}_\\alpha^\\dagger$ expand to Eqs. (6.54)–(6.57). Introducing $\\tau = t - t\'$, using the stationary bath assumption $[\\hat{H}_E, \\hat{\\rho}_E] = 0$ so that $\\mathcal{C}_{\\alpha\\beta}(t, t\') = \\mathcal{C}_{\\alpha\\beta}(t-t\') = \\mathcal{C}_{\\alpha\\beta}(\\tau)$ (Eqs. (6.58)–(6.59)) and the cyclic trace symmetry Eq. (6.60), reduces the Born equation to the time-nonlocal form Eq. (6.61).',
        equations: [
          {
            number: 'Eq. (6.53)',
            latex:
              '\\frac{d}{dt}\\hat{\\rho}_S^{(I)}(t) = -\\frac{1}{\\hbar^2}\\int_0^t dt\'\\,\\text{Tr}_E\\!\\left(\\hat{H}_{\\text{int}}^{(I)}(t)\\hat{H}_{\\text{int}}^{(I)}(t\')(\\hat{\\rho}_S^{(I)}(t\')\\otimes\\hat{\\rho}_E) - \\hat{H}_{\\text{int}}^{(I)}(t)(\\hat{\\rho}_S^{(I)}(t\')\\otimes\\hat{\\rho}_E)\\hat{H}_{\\text{int}}^{(I)}(t\') + \\text{h.c.}\\right)',
          },
          {
            number: 'Eq. (6.54)',
            latex:
              '\\text{Term 1: } \\sum_{\\alpha\\beta\\omega\\omega\'} e^{i(\\omega\' t - \\omega t\')} \\mathcal{C}_{\\alpha\\beta}(t, t\')\\,\\hat{S}_\\alpha^\\dagger(\\omega\')\\hat{S}_\\beta(\\omega)\\hat{\\rho}_S^{(I)}(t\')',
          },
          {
            number: 'Eq. (6.55)',
            latex:
              '\\text{Term 2: } -\\sum_{\\alpha\\beta\\omega\\omega\'} e^{i(\\omega\' t - \\omega t\')} \\mathcal{C}_{\\beta\\alpha}(t\', t)\\,\\hat{S}_\\beta(\\omega)\\hat{\\rho}_S^{(I)}(t\')\\hat{S}_\\alpha^\\dagger(\\omega\')',
          },
          {
            number: 'Eq. (6.56)',
            latex:
              '\\text{Term 3: } -\\sum_{\\alpha\\beta\\omega\\omega\'} e^{i(\\omega t\' - \\omega\' t)} \\mathcal{C}_{\\alpha\\beta}(t, t\')\\,\\hat{S}_\\alpha(\\omega\')\\hat{\\rho}_S^{(I)}(t\')\\hat{S}_\\beta^\\dagger(\\omega)',
          },
          {
            number: 'Eq. (6.57)',
            latex:
              '\\text{Term 4: } \\sum_{\\alpha\\beta\\omega\\omega\'} e^{i(\\omega t\' - \\omega\' t)} \\mathcal{C}_{\\beta\\alpha}(t\', t)\\,\\hat{\\rho}_S^{(I)}(t\')\\hat{S}_\\beta^\\dagger(\\omega)\\hat{S}_\\alpha(\\omega\')',
          },
          {
            number: 'Eq. (6.58)',
            latex:
              '\\mathcal{C}_{\\alpha\\beta}(t, t\') \\equiv \\text{Tr}_E\\!\\left(\\hat{E}_\\alpha^{(I)}(t)\\hat{E}_\\beta^{(I)}(t\')\\hat{\\rho}_E\\right)',
          },
          {
            number: 'Eq. (6.59)',
            latex:
              '\\mathcal{C}_{\\alpha\\beta}(\\tau) \\equiv \\mathcal{C}_{\\alpha\\beta}(t-t\') = \\text{Tr}_E\\!\\left(\\hat{E}_\\alpha^{(I)}(\\tau)\\hat{E}_\\beta^{(I)}(0)\\hat{\\rho}_E\\right)',
          },
          {
            number: 'Eq. (6.60)',
            latex:
              '\\mathcal{C}_{\\beta\\alpha}^*(\\tau) = \\mathcal{C}_{\\alpha\\beta}(-\\tau)',
          },
          {
            number: 'Eq. (6.61)',
            latex:
              '\\frac{d}{dt}\\hat{\\rho}_S^{(I)}(t) = \\int_0^t d\\tau \\sum_{\\alpha\\beta\\omega\\omega\'} e^{i(\\omega\' - \\omega)t} e^{i\\omega\\tau}\\,\\mathcal{C}_{\\alpha\\beta}(\\tau)\\left[\\hat{S}_\\beta(\\omega)\\hat{\\rho}_S^{(I)}(t-\\tau)\\hat{S}_\\alpha^\\dagger(\\omega\') - \\hat{S}_\\alpha^\\dagger(\\omega\')\\hat{S}_\\beta(\\omega)\\hat{\\rho}_S^{(I)}(t-\\tau)\\right] + \\text{h.c.}',
          },
        ],
      },
      {
        id: 'lec64b-redfield',
        kind: 'prose',
        title: 'Markov Steps (i)–(iii) & the Redfield Equation',
        body: 'Now apply the three Markov steps to make Eq. (6.61) time-local: **(i)** replace $\\hat{\\rho}_S^{(I)}(t-\\tau) \\to \\hat{\\rho}_S^{(I)}(t)$ (the **first Markov approximation**, valid because $\\mathcal{C}_{\\alpha\\beta}(\\tau)$ vanishes outside $\\tau \\lesssim \\tau_c \\ll \\Delta t_{\\text{obs}}$), yielding the **Redfield equation** Eq. (6.62) (a non-Markovian or time-dependent-rate equation that is notoriously not completely positive); **(ii)** extend the upper integration limit $t \\to \\infty$ (the **second Markov approximation**); and **(iii)** define the one-sided Fourier transform $\\Gamma_{\\alpha\\beta}(\\omega)$ via Eq. (6.63).',
        equations: [
          {
            number: 'Eq. (6.62)',
            latex:
              '\\frac{d}{dt}\\hat{\\rho}_S^{(I)}(t) = \\int_0^t d\\tau \\sum_{\\alpha\\beta\\omega\\omega\'} e^{i(\\omega\' - \\omega)t} e^{i\\omega\\tau}\\,\\mathcal{C}_{\\alpha\\beta}(\\tau)\\left[\\hat{S}_\\beta(\\omega)\\hat{\\rho}_S^{(I)}(t)\\hat{S}_\\alpha^\\dagger(\\omega\') - \\hat{S}_\\alpha^\\dagger(\\omega\')\\hat{S}_\\beta(\\omega)\\hat{\\rho}_S^{(I)}(t)\\right] + \\text{h.c.}',
          },
          {
            number: 'Eq. (6.63)',
            latex:
              '\\Gamma_{\\alpha\\beta}(\\omega) \\equiv \\int_0^\\infty d\\tau\\,e^{i\\omega\\tau}\\,\\mathcal{C}_{\\alpha\\beta}(\\tau)',
          },
        ],
        bullets: [
          '**Properties of the Redfield Equation:** (i) Time-local in $\\hat{\\rho}_S^{(I)}(t)$; (ii) Reversible unless $t\\to\\infty$ is taken; (iii) Valid only for $t \\gg \\tau_c$; (iv) Not guaranteed to preserve positivity (non-CP).',
        ],
      },
      {
        id: 'lec64b-rwa',
        kind: 'prose',
        title: '6.4.5 Applying the Rotating Wave Approximation (RWA)',
        body: 'Inserting $\\Gamma_{\\alpha\\beta}(\\omega)$ into the Markovian equation gives Eq. (6.64). Since $|\\omega\' - \\omega|$ sets the fast system timescale $\\tau_S \\sim |\\omega\' - \\omega|^{-1}$ while $\\tau_{\\text{obs}}$ is slow ($\\tau_{\\text{obs}} \\gg \\tau_S$), terms with $\\omega\' \\ne \\omega$ oscillate rapidly via $e^{i(\\omega\' - \\omega)t}$ and average to zero over coarse-grained observation times. Dropping all non-secular terms ($\\omega\' \\ne \\omega$) is the **Rotating Wave Approximation (RWA)**, leaving Eq. (6.65). Next, define the full two-sided Fourier transform $\\gamma_{\\alpha\\beta}(\\omega)$ in Eq. (6.66)$^6$ and its imaginary principal-value partner $\\pi_{\\alpha\\beta}(\\omega)$ in Eq. (6.67), which decompose $\\Gamma_{\\alpha\\beta}(\\omega)$ into Hermitian and anti-Hermitian matrices (Eq. (6.68))$^7$ via the Sokhotski–Plemelj formula Eq. (6.69). Notice that $\\gamma_{\\alpha\\beta}(\\omega)$ is positive semidefinite (Bochner’s theorem, Eqs. (6.70)–(6.73)): taking any vector $v_\\alpha$ and forming $\\hat{B} = \\sum_\\alpha v_\\alpha \\hat{E}_\\alpha$ gives $\\sum_{\\alpha\\beta} v_\\alpha^* \\gamma_{\\alpha\\beta}(\\omega) v_\\beta \\ge 0$. Substituting Eq. (6.68) back into Eq. (6.65) gives Eq. (6.74).',
        equations: [
          {
            number: 'Eq. (6.64)',
            latex:
              '\\frac{d}{dt}\\hat{\\rho}_S^{(I)}(t) = \\sum_{\\alpha\\beta\\omega\\omega\'} e^{i(\\omega\' - \\omega)t}\\,\\Gamma_{\\alpha\\beta}(\\omega)\\left[\\hat{S}_\\beta(\\omega)\\hat{\\rho}_S^{(I)}(t)\\hat{S}_\\alpha^\\dagger(\\omega\') - \\hat{S}_\\alpha^\\dagger(\\omega\')\\hat{S}_\\beta(\\omega)\\hat{\\rho}_S^{(I)}(t)\\right] + \\text{h.c.}',
          },
          {
            number: 'Eq. (6.65)',
            latex:
              '\\frac{d}{dt}\\hat{\\rho}_S^{(I)}(t) = \\sum_{\\alpha\\beta\\omega} \\Gamma_{\\alpha\\beta}(\\omega)\\left[\\hat{S}_\\beta(\\omega)\\hat{\\rho}_S^{(I)}(t)\\hat{S}_\\alpha^\\dagger(\\omega) - \\hat{S}_\\alpha^\\dagger(\\omega)\\hat{S}_\\beta(\\omega)\\hat{\\rho}_S^{(I)}(t)\\right] + \\text{h.c.}',
          },
          {
            number: 'Eq. (6.66)',
            latex:
              '\\gamma_{\\alpha\\beta}(\\omega) \\equiv \\int_{-\\infty}^{\\infty} d\\tau\\,e^{i\\omega\\tau}\\,\\mathcal{C}_{\\alpha\\beta}(\\tau)',
          },
          {
            number: 'Eq. (6.67)',
            latex:
              '\\pi_{\\alpha\\beta}(\\omega) \\equiv \\frac{1}{2i}\\left(\\Gamma_{\\alpha\\beta}(\\omega) - \\Gamma_{\\beta\\alpha}^*(\\omega)\\right) = \\text{P.V.}\\!\\left(\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} d\\omega\'\\,\\frac{\\gamma_{\\alpha\\beta}(\\omega\')}{\\omega - \\omega\'}\\right)',
          },
          {
            number: 'Eq. (6.68)',
            latex:
              '\\Gamma_{\\alpha\\beta}(\\omega) = \\frac{1}{2}\\gamma_{\\alpha\\beta}(\\omega) + i\\pi_{\\alpha\\beta}(\\omega)',
          },
          {
            number: 'Eq. (6.69)',
            latex:
              '\\int_0^\\infty d\\tau\\,e^{i(\\omega - \\omega\')\\tau} = \\pi\\delta(\\omega - \\omega\') + i\\,\\text{P.V.}\\!\\left(\\frac{1}{\\omega - \\omega\'}\\right)',
          },
          {
            number: 'Eq. (6.70)',
            latex:
              '\\sum_{\\alpha\\beta} v_\\alpha^* \\gamma_{\\alpha\\beta}(\\omega) v_\\beta = \\int_{-\\infty}^\\infty d\\tau\\,e^{i\\omega\\tau}\\langle \\hat{B}^\\dagger(\\tau)\\hat{B}(0)\\rangle',
          },
          {
            number: 'Eq. (6.71)',
            latex:
              '\\mathcal{C}_{\\alpha\\beta}(\\tau) = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} d\\tau\\,e^{-i\\omega\'\\tau}\\,\\gamma_{\\alpha\\beta}(\\omega\')',
          },
          {
            number: 'Eq. (6.72)',
            latex:
              '\\sum_{\\alpha\\beta} v_\\alpha^* \\gamma_{\\alpha\\beta}(\\omega) v_\\beta = \\int_{-\\infty}^{\\infty} dt_1\\,dt_2\\,e^{i\\omega(t_1-t_2)}\\dots = \\langle \\hat{C}(\\omega)\\hat{C}^\\dagger(\\omega)\\rangle \\ge 0',
          },
          {
            number: 'Eq. (6.73)',
            latex:
              '\\gamma_{\\alpha\\beta}(\\omega) \\ge 0 \\quad (\\text{positive semidefinite matrix})',
          },
          {
            number: 'Eq. (6.74)',
            latex:
              '\\frac{d}{dt}\\hat{\\rho}_S^{(I)}(t) = \\sum_{\\alpha\\beta\\omega} \\left(\\frac{1}{2}\\gamma_{\\alpha\\beta}(\\omega) + i\\pi_{\\alpha\\beta}(\\omega)\\right)\\left[\\hat{S}_\\beta(\\omega)\\hat{\\rho}_S^{(I)}(t)\\hat{S}_\\alpha^\\dagger(\\omega) - \\hat{S}_\\alpha^\\dagger(\\omega)\\hat{S}_\\beta(\\omega)\\hat{\\rho}_S^{(I)}(t)\\right] + \\text{h.c.}',
          },
        ],
      },
      {
        id: 'lec64b-fn-67',
        kind: 'note',
        label: 'Footnotes 6 & 7 and Equation Note',
        body: '**Footnote 6:** The sign in the exponent of Eq. (6.66) ($e^{+i\\omega\\tau}$) is opposite to the Wiener–Khinchin–Einstein convention Eq. (6.24) ($e^{-i\\omega\\tau}$), reflecting standard open-quantum-systems literature conventions. **Footnote 7:** $\\pi_{\\alpha\\beta}(\\omega)$ is Hermitian; see Daniel Lidar, *Open Quantum Systems* (arXiv:1902.00967), Eqs. (530)–(534). **Typographical Note on Eq. (6.71):** The integration measure in the inverse Fourier transform Eq. (6.71) is printed as $d\\tau$ in the PDF, denoting $d\\omega\'$.',
      },
      {
        id: 'lec64b-lamb',
        kind: 'prose',
        title: '6.4.6 Lamb Shift',
        body: 'Grouping the $+\\text{h.c.}$ terms in Eq. (6.74) cleanly separates the coherent commutator part (from $i\\pi_{\\alpha\\beta}(\\omega)$) and the dissipative part (from $\\frac{1}{2}\\gamma_{\\alpha\\beta}(\\omega)$), yielding Eqs. (6.75)–(6.76). Defining the **Lamb shift Hamiltonian** $\\hat{H}_{\\text{LS}}$ as Eq. (6.77) ($\\hat{H}_{\\text{LS}}^\\dagger = \\hat{H}_{\\text{LS}}$ since $\\pi_{\\alpha\\beta}(\\omega)$ is Hermitian$^8$) simplifies Eq. (6.76) to the interaction-picture master equation Eq. (6.78). Physically, the Lamb shift represents small energy-level shifts induced by virtual photon exchanges with the environment (named after Willis Lamb’s 1947 measurement of the $2S_{1/2}$–$2P_{1/2}$ shift in hydrogen).',
        equations: [
          {
            number: 'Eq. (6.75)',
            latex:
              '\\frac{d}{dt}\\hat{\\rho}_S^{(I)}(t) = \\sum_{\\alpha\\beta\\omega} i\\pi_{\\alpha\\beta}(\\omega)\\left[\\hat{\\rho}_S^{(I)}(t), \\hat{S}_\\alpha^\\dagger(\\omega)\\hat{S}_\\beta(\\omega)\\right] + \\sum_{\\alpha\\beta\\omega} \\gamma_{\\alpha\\beta}(\\omega)\\left(\\hat{S}_\\beta(\\omega)\\hat{\\rho}_S^{(I)}(t)\\hat{S}_\\alpha^\\dagger(\\omega) - \\frac{1}{2}\\left\\{\\hat{S}_\\alpha^\\dagger(\\omega)\\hat{S}_\\beta(\\omega), \\hat{\\rho}_S^{(I)}(t)\\right\\}\\right)',
          },
          {
            number: 'Eq. (6.76)',
            latex:
              '\\frac{d}{dt}\\hat{\\rho}_S^{(I)}(t) = -i\\left[\\sum_{\\alpha\\beta\\omega} \\pi_{\\alpha\\beta}(\\omega)\\hat{S}_\\alpha^\\dagger(\\omega)\\hat{S}_\\beta(\\omega), \\hat{\\rho}_S^{(I)}(t)\\right] + \\sum_{\\alpha\\beta\\omega} \\gamma_{\\alpha\\beta}(\\omega)\\left(\\hat{S}_\\beta(\\omega)\\hat{\\rho}_S^{(I)}(t)\\hat{S}_\\alpha^\\dagger(\\omega) - \\frac{1}{2}\\left\\{\\hat{S}_\\alpha^\\dagger(\\omega)\\hat{S}_\\beta(\\omega), \\hat{\\rho}_S^{(I)}(t)\\right\\}\\right)',
          },
          {
            number: 'Eq. (6.77)',
            latex:
              '\\hat{H}_{\\text{LS}} \\equiv \\hbar \\sum_{\\alpha\\beta\\omega} \\pi_{\\alpha\\beta}(\\omega)\\hat{S}_\\alpha^\\dagger(\\omega)\\hat{S}_\\beta(\\omega)',
          },
          {
            number: 'Eq. (6.78)',
            latex:
              '\\frac{d}{dt}\\hat{\\rho}_S^{(I)}(t) = -\\frac{i}{\\hbar}\\left[\\hat{H}_{\\text{LS}}, \\hat{\\rho}_S^{(I)}(t)\\right] + \\sum_{\\alpha\\beta\\omega} \\gamma_{\\alpha\\beta}(\\omega)\\left(\\hat{S}_\\beta(\\omega)\\hat{\\rho}_S^{(I)}(t)\\hat{S}_\\alpha^\\dagger(\\omega) - \\frac{1}{2}\\left\\{\\hat{S}_\\alpha^\\dagger(\\omega)\\hat{S}_\\beta(\\omega), \\hat{\\rho}_S^{(I)}(t)\\right\\}\\right)',
          },
        ],
      },
      {
        id: 'lec64b-fn-8',
        kind: 'note',
        label: 'Footnote 8',
        body: 'To justify calling $\\hat{H}_{\\text{LS}}$ a Hamiltonian, we should show that it is Hermitian: $\\hat{H}_{\\text{LS}}^\\dagger = \\hbar\\sum_{\\alpha\\beta\\omega}\\pi_{\\alpha\\beta}^*(\\omega)\\hat{S}_\\beta^\\dagger(\\omega)\\hat{S}_\\alpha(\\omega) = \\hbar\\sum_{\\alpha\\beta\\omega}\\pi_{\\beta\\alpha}(\\omega)\\hat{S}_\\beta^\\dagger(\\omega)\\hat{S}_\\alpha(\\omega) = \\hat{H}_{\\text{LS}}$ by $\\pi_{\\alpha\\beta}^*(\\omega) = \\pi_{\\beta\\alpha}(\\omega)$ and relabeling $\\alpha \\leftrightarrow \\beta$.',
      },
      {
        id: 'lec64b-schrodinger',
        kind: 'prose',
        title: '6.4.7 Transforming Back to the Schrödinger Picture',
        body: 'Using $\\hat{\\rho}_S(t) = e^{-i\\hat{H}_S t/\\hbar}\\hat{\\rho}_S^{(I)}(t)e^{i\\hat{H}_S t/\\hbar}$ (Eq. (6.79)) and taking its time derivative via the product rule yields Eq. (6.80). Because $[\\hat{H}_S, \\hat{S}_\\alpha^\\dagger(\\omega)\\hat{S}_\\beta(\\omega)] = 0$, we have $[\\hat{H}_S, \\hat{H}_{\\text{LS}}] = 0$ (Eq. (6.81)), and Eq. (6.50) ensures $e^{-i\\hat{H}_S t/\\hbar}\\hat{S}_\\beta(\\omega)\\hat{\\rho}_S^{(I)}(t)\\hat{S}_\\alpha^\\dagger(\\omega)e^{i\\hat{H}_S t/\\hbar} = \\hat{S}_\\beta(\\omega)\\hat{\\rho}_S(t)\\hat{S}_\\alpha^\\dagger(\\omega)$ (Eq. (6.82)). Thus the Schrödinger-picture master equation becomes Eq. (6.83) with $\\hat{H}\'_S = \\hat{H}_S + \\hat{H}_{\\text{LS}}$.',
        equations: [
          {
            number: 'Eq. (6.79)',
            latex: '\\hat{\\rho}_S(t) = e^{-i\\hat{H}_S t/\\hbar}\\hat{\\rho}_S^{(I)}(t)e^{i\\hat{H}_S t/\\hbar}',
          },
          {
            number: 'Eq. (6.80)',
            latex:
              '\\frac{d}{dt}\\hat{\\rho}_S(t) = -\\frac{i}{\\hbar}\\left[\\hat{H}_S, \\hat{\\rho}_S(t)\\right] + e^{-i\\hat{H}_S t/\\hbar}\\left(\\frac{d}{dt}\\hat{\\rho}_S^{(I)}(t)\\right)e^{i\\hat{H}_S t/\\hbar}',
          },
          {
            number: 'Eq. (6.81)',
            latex: '[\\hat{H}_S, \\hat{H}_{\\text{LS}}] = 0',
          },
          {
            number: 'Eq. (6.82)',
            latex:
              'e^{-i\\hat{H}_S t/\\hbar}\\hat{S}_\\beta(\\omega)\\hat{\\rho}_S^{(I)}(t)\\hat{S}_\\alpha^\\dagger(\\omega)e^{i\\hat{H}_S t/\\hbar} = \\hat{S}_\\beta(\\omega)\\hat{\\rho}_S(t)\\hat{S}_\\alpha^\\dagger(\\omega)',
          },
          {
            number: 'Eq. (6.83)',
            latex:
              '\\frac{d}{dt}\\hat{\\rho}_S(t) = -\\frac{i}{\\hbar}\\left[\\hat{H}_S + \\hat{H}_{\\text{LS}}, \\hat{\\rho}_S(t)\\right] + \\sum_{\\alpha\\beta\\omega}\\gamma_{\\alpha\\beta}(\\omega)\\left(\\hat{S}_\\beta(\\omega)\\hat{\\rho}_S(t)\\hat{S}_\\alpha^\\dagger(\\omega) - \\frac{1}{2}\\left\\{\\hat{S}_\\alpha^\\dagger(\\omega)\\hat{S}_\\beta(\\omega), \\hat{\\rho}_S(t)\\right\\}\\right)',
          },
        ],
      },
      {
        id: 'lec64b-gksl-final',
        kind: 'prose',
        title: '6.4.8 The Lindblad Master Equation in Schrödinger Picture',
        body: 'Because the rate matrix $\\gamma(\\omega)$ is Hermitian and positive semidefinite for each $\\omega$, it can be diagonalized by a unitary matrix $u(\\omega)$ into real non-negative eigenvalues $\\tilde{\\gamma}_j(\\omega) \\ge 0$ (Eq. (6.84)). Defining the canonical Lindblad jump operators via Eq. (6.85) transforms Eq. (6.83) into the diagonal GKSL master equation Eq. (6.86) (Fig. 6.4).',
        equations: [
          {
            number: 'Eq. (6.84)',
            latex:
              'u(\\omega)\\gamma(\\omega)u^\\dagger(\\omega) = \\text{diag}\\!\\left(\\tilde{\\gamma}_1(\\omega), \\tilde{\\gamma}_2(\\omega), \\dots\\right), \\quad \\tilde{\\gamma}_j(\\omega) \\ge 0',
          },
          {
            number: 'Eq. (6.85)',
            latex:
              '\\hat{L}_j(\\omega) = \\sqrt{\\tilde{\\gamma}_j(\\omega)}\\sum_{\\alpha} u_{j\\alpha}(\\omega)\\hat{S}_\\alpha(\\omega)',
          },
          {
            number: 'Eq. (6.86)',
            latex:
              '\\frac{d}{dt}\\hat{\\rho}_S(t) = -\\frac{i}{\\hbar}\\left[\\hat{H}\'_S, \\hat{\\rho}_S(t)\\right] + \\sum_{j,\\omega} \\left(\\hat{L}_j(\\omega)\\hat{\\rho}_S(t)\\hat{L}_j^\\dagger(\\omega) - \\frac{1}{2}\\left\\{\\hat{L}_j^\\dagger(\\omega)\\hat{L}_j(\\omega), \\hat{\\rho}_S(t)\\right\\}\\right)',
          },
        ],
      },
      {
        id: 'lec64b-fig-6-4',
        kind: 'figure',
        label: 'Figure 6.4',
        title: 'Roadmap from Liouville-von Neumann to the Lindblad Master Equation',
        imageUrl: '/assets/figures/ch6/fig-6-4-lindblad-overview.png',
        imageAlt:
          'Flowchart summarizing the derivation path from exact composite Liouville-von Neumann equation through Born, Markov, Redfield, and RWA to the GKSL Lindblad master equation',
        imageCaption:
          'Figure 6.4: Overview of the physically motivated derivation of the Lindblad master equation, tracing the approximations (Born, Markov, RWA) and the transition from time-nonlocal dynamics through the Redfield equation to the completely positive GKSL form.',
      },
    ],
    steps: [
      {
        id: 'l64b-s1',
        title: 'Prove [H_S, H_LS] = 0 in the Lamb Shift Transformation',
        explanation:
          'From Eq. (6.48), $\\hat{S}_\\beta(\\omega)$ maps energy $\\epsilon\'$ to $\\epsilon = \\epsilon\' - \\omega$, while $\\hat{S}_\\alpha^\\dagger(\\omega)$ maps $\\epsilon$ back to $\\epsilon\' = \\epsilon + \\omega$. Thus $\\hat{S}_\\alpha^\\dagger(\\omega)\\hat{S}_\\beta(\\omega)$ leaves every energy eigenspace $\\epsilon\'$ invariant, commuting with $\\hat{H}_S$.',
        equationLatex:
          '[\\hat{H}_S, \\hat{S}_\\alpha^\\dagger(\\omega)\\hat{S}_\\beta(\\omega)] = 0 \\implies [\\hat{H}_S, \\hat{H}_{\\text{LS}}] = 0',
      },
      {
        id: 'l64b-s2',
        title: 'Diagonalize the Positive-Semidefinite Rate Matrix gamma(omega)',
        explanation:
          'Using $\\gamma_{\\alpha\\beta}(\\omega) = \\sum_j u_{j\\alpha}^*(\\omega)\\tilde{\\gamma}_j(\\omega)u_{j\\beta}(\\omega)$ with $\\tilde{\\gamma}_j(\\omega) \\ge 0$ converts the double sum $\\sum_{\\alpha\\beta} \\gamma_{\\alpha\\beta}(\\omega)\\hat{S}_\\beta(\\omega)\\hat{\\rho}_S\\hat{S}_\\alpha^\\dagger(\\omega)$ into the single diagonal sum $\\sum_j \\hat{L}_j(\\omega)\\hat{\\rho}_S\\hat{L}_j^\\dagger(\\omega)$.',
        equationLatex:
          '\\sum_{\\alpha\\beta} \\gamma_{\\alpha\\beta}(\\omega)\\hat{S}_\\beta(\\omega)\\hat{\\rho}_S\\hat{S}_\\alpha^\\dagger(\\omega) = \\sum_j \\hat{L}_j(\\omega)\\hat{\\rho}_S\\hat{L}_j^\\dagger(\\omega)',
      },
    ],
    solvers: [
      {
        id: 'l64b-num',
        label: 'Rate Matrix Diagonalization & Lamb Shift Hermiticity (NumPy)',
        engine: 'numpy',
        description:
          'Verifies Hermitian Lamb shift Hamiltonian H_LS, [H_S, H_LS] = 0, and exact equivalence between the non-diagonal Eq. (6.83) dissipator and the diagonal Lindblad dissipator Eq. (6.86).',
        code: `import numpy as np

# Qubit H_S = 0.5 * hbar * omega0 * sz; take hbar = 1
omega0 = 2.0
H_S = 0.5 * omega0 * np_sz

# Two coupling operators S_1, S_2 -> Bohr frequency omega = +omega0: S_alpha(omega0) = |0><1| * c_alpha
S1_w = 1.0 * (ket0 @ bra1)
S2_w = 0.6j * (ket0 @ bra1)
S_ops = [S1_w, S2_w]

# Hermitian positive semidefinite gamma(omega0) and Hermitian pi(omega0)
gamma_mat = np.array([[0.8, 0.2 - 0.1j], [0.2 + 0.1j, 0.5]], dtype=complex)
pi_mat = np.array([[0.15, 0.04 + 0.02j], [0.04 - 0.02j, -0.05]], dtype=complex)

# Lamb shift Hamiltonian Eq. (6.77)
H_LS = np.zeros((2, 2), dtype=complex)
for a in range(2):
    for b in range(2):
        H_LS += pi_mat[a, b] * (dag(S_ops[a]) @ S_ops[b])

verify("Lamb shift H_LS is Hermitian", np.allclose(H_LS, dag(H_LS)))
verify("[H_S, H_LS] = 0 (Eq. 6.81)", np.allclose(comm(H_S, H_LS), 0.0))

# Diagonalize gamma_mat = u^dagger diag(tilde_gamma) u -> Eq. (6.84)
evals, V = np.linalg.eigh(gamma_mat)
u = dag(V)  # u @ gamma @ u^dagger = diag(evals)
verify("All rate eigenvalues >= 0", np.all(evals >= -1e-12))

L_ops = [np.sqrt(evals[j]) * (u[j, 0] * S_ops[0] + u[j, 1] * S_ops[1]) for j in range(2)]

# Compare non-diagonal Eq. (6.83) and diagonal Eq. (6.86) dissipators on a test state
rho = np.array([[0.3, 0.25 + 0.1j], [0.25 - 0.1j, 0.7]], dtype=complex)
D_nondiag = np.zeros((2, 2), dtype=complex)
for a in range(2):
    for b in range(2):
        D_nondiag += gamma_mat[a, b] * (
            S_ops[b] @ rho @ dag(S_ops[a])
            - 0.5 * (dag(S_ops[a]) @ S_ops[b] @ rho + rho @ dag(S_ops[a]) @ S_ops[b])
        )

D_diag = sum(
    L @ rho @ dag(L) - 0.5 * (dag(L) @ L @ rho + rho @ dag(L) @ L)
    for L in L_ops
)
verify("Diagonal GKSL dissipator Eq. (6.86) equals Eq. (6.83)", np.allclose(D_nondiag, D_diag))
`,
      },
    ],
  },
  {
    id: 'lec-6-5',
    numberLabel: 'Section 6.5',
    title: 'Canonical Models of Decoherence & Open Quantum Systems',
    sectionId: '6.5',
    sectionTitle: '6.5 Canonical Models',
    category: 'notes',
    pdfPageRef: 'pp. 126–128',
    equationRefs: 'Spin-boson, QBM, Central spin & Oscillator-spin models',
    summary:
      'Overview of the four standard open-quantum-system models: spin-boson model, quantum Brownian motion (Caldeira–Leggett), central spin model, and harmonic oscillator coupled to spin environments.',
    problemStatement:
      'In open-quantum-systems research, realistic system–environment dynamics are classified into four canonical models depending on whether the system $S$ and environment $E$ are spin-like (finite-dimensional) or oscillator/bosonic (infinite-dimensional).',
    lectureBlocks: [
      {
        id: 'lec65-overview',
        kind: 'prose',
        title: 'Four Canonical System–Environment Models',
        body: 'Depending on whether the system and bath consist of discrete spin-1/2 degrees of freedom or continuous harmonic oscillators, four foundational models appear across condensed matter, quantum optics, NMR, and quantum computing:',
        bullets: [
          '**1. Spin-boson model:** A two-state system (spin-1/2 / qubit) interacting with an environment of harmonic oscillators (bosons). Prototypical for solid-state qubits coupled to phonons or electromagnetic fluctuations, defect tunneling in solids, and electron transfer.',
          '**2. Quantum Brownian motion (QBM):** A particle or harmonic oscillator moving in a potential $V(x)$ and coupled to a bath of harmonic oscillators (often via position–position coupling, i.e., the Caldeira–Leggett model). Prototypical for dissipation, friction, and spatial localization of macroscopic quantum superpositions.',
          '**3. Central spin model:** A central spin-1/2 (e.g., an electron spin in a quantum dot or NV center) interacting with an environment of surrounding nuclear spins (cf. Ch. 4, Sec. 4.10.1). Spin baths typically possess slow internal dynamics and finite Hilbert space dimension per environmental mode, often generating strong non-Markovian effects at low temperatures.',
          '**4. A harmonic oscillator interacting with spin environments:** A continuous harmonic oscillator mode (such as a nanomechanical resonator or microwave cavity) coupled to a bath of two-level systems / spins (e.g., *“Quantum Brownian motion in a spin environment”*, Schlosshauer, Hines, and Milburn, *Phys. Rev. A* **77**, 022111 (2008)).',
        ],
      },
      {
        id: 'lec65-comparison',
        kind: 'table',
        label: 'Table 6.1',
        title: 'Classification of the Four Canonical Models',
        table: {
          headers: ['Canonical Model', 'System S', 'Environment E', 'Typical Physical Realization'],
          rows: [
            ['Spin-boson model', 'Two-level spin (qubit)', 'Bosonic harmonic oscillators', 'Superconducting qubit, atom in cavity/radiation field'],
            ['Quantum Brownian motion', 'Particle / harmonic oscillator', 'Bosonic harmonic oscillators', 'Caldeira–Leggett damping, optomechanics, spatial decoherence'],
            ['Central spin model', 'Central spin-1/2', 'Nuclear/defect spin bath', 'Electron spin in GaAs quantum dot, NV center in diamond'],
            ['Oscillator in spin bath', 'Harmonic oscillator', 'Two-level spin bath', 'Nanomechanical resonator with two-level defects'],
          ],
        },
      },
    ],
    steps: [
      {
        id: 'l65-s1',
        title: 'Compare Bosonic vs. Spin Baths',
        explanation:
          'Bosonic oscillator baths have an unbounded spectrum and naturally produce Gaussian bath statistics well captured by second-order Born-Markov master equations for weak coupling, whereas spin baths saturate at finite energy and often exhibit pronounced low-temperature memory effects unless treated in the high-temperature or short-time limit.',
        equationLatex:
          'J(\\omega) = \\sum_k \\frac{c_k^2}{2m_k\\omega_k}\\delta(\\omega - \\omega_k) \\quad \\text{(bosonic bath spectral density)}',
      },
    ],
    solvers: [
      {
        id: 'l65-num',
        label: 'Spin-Boson Ohmic Dephasing vs Markov Exponential Decay (NumPy)',
        engine: 'numpy',
        description:
          'Compares non-Markovian early-time Gaussian decoherence and Markovian exponential decoherence for a pure-dephasing spin-boson model with an Ohmic Drude-Lorentz spectral density (no scipy needed).',
        code: `import numpy as np

# Pure-dephasing spin-boson decoherence factor Gamma(t): |rho_01(t)| = |rho_01(0)| exp(-Gamma(t))
# Ohmic Drude-Lorentz spectral density: J(w) = 2 * alpha * w / (1 + (w/w_c)^2)
alpha = 0.25
omega_c = 8.0
kT = 1.5  # thermal energy (hbar = 1)

w = np.linspace(0.02, 40.0, 2000)
dw = w[1] - w[0]
J_w = 2.0 * alpha * w / (1.0 + (w / omega_c)**2)
coth_term = 1.0 / np.tanh(w / (2.0 * kT))

t_grid = np.linspace(0.0, 2.5, 160)
coh_exact = []
for t in t_grid:
    integrand = J_w * coth_term * (1.0 - np.cos(w * t)) / (w**2)
    Gamma_t = np.trapz(integrand, w) / np.pi
    coh_exact.append(0.5 * np.exp(-Gamma_t))

# Markovian Lindblad dephasing rate from zero-frequency spectral limit: gamma_M = 2 * alpha * kT
gamma_M = 2.0 * alpha * kT
coh_markov = 0.5 * np.exp(-gamma_M * t_grid)

emit_plot(
    "Spin-Boson Pure Dephasing: Exact Ohmic Bath vs. Markovian Lindblad",
    "Time t (1/omega_0 units)",
    "Coherence |rho_01(t)|",
    [
        {"name": "Exact Spin-Boson (Ohmic bath)", "x": t_grid.tolist(), "y": coh_exact, "color": "#2563eb"},
        {"name": "Markovian Lindblad exp(-gamma_M t)", "x": t_grid.tolist(), "y": coh_markov.tolist(), "color": "#dc2626"},
    ]
)
`,
      },
    ],
  },
  {
    id: 'lec-6-6',
    numberLabel: 'Section 6.6',
    title: 'References for Master Equation Formalism',
    sectionId: '6.6',
    sectionTitle: '6.6 References',
    category: 'notes',
    pdfPageRef: 'p. 128',
    equationRefs: 'Literature Sources',
    summary:
      'Primary course lecture notes, papers, and textbook references for the CPTP derivation, physically motivated Born-Markov-RWA derivation, stochastic processes, and canonical decoherence models.',
    problemStatement:
      'Primary textbook chapters, lecture notes, and research literature referenced in Chapter 6.',
    lectureBlocks: [
      {
        id: 'lec66-refs',
        kind: 'references',
        label: '6.6 References',
        title: 'Primary Sources for Chapter 6',
        bullets: [
          '1. Lecture 8 of MIT OpenCourseWare 22-51 “Quantum theory of radiation interactions” — http://ocw.mit.edu/courses/nuclear-engineering/22-51-quantum-theory-of-radiation-interactions-fall-2012/lecture-notes/MIT22_51F12_Ch8.pdf',
          '2. **Derivation from CPTP map:** Daniel Lidar, *Open Quantum Systems*, Sec. IX — https://arxiv.org/abs/1902.00967; John Preskill, Lecture Notes Ch. 3 — http://www.theory.caltech.edu/~preskill/ph229/notes/chap3.pdf',
          '3. **Derivation from physically motivated arguments:** Maximilian Schlosshauer, *Decoherence*, Ch. 4; Daniel Lidar, Sec. XV — https://arxiv.org/abs/1902.00967; Daniel Manzano, *AIP Advances* **10**, 025106 (2020) — https://doi.org/10.1063/1.5115323',
          '4. **Stochastic Processes:** Yoshihisa Yamamoto, “Fundamentals of Noise processes” — https://www.nii.ac.jp/qis/first-quantum/e/forStudents/lecture/index.html',
          '5. **Canonical models:** Maximilian Schlosshauer, *Decoherence*, Ch. 5; A. J. Leggett, S. Chakravarty, A. T. Dorsey, M. P. A. Fisher, and A. Garg, *Rev. Mod. Phys.* **59**, 1–85 (1987) — https://link.aps.org/doi/10.1103/RevModPhys.59.1',
        ],
      },
    ],
    steps: [],
    solvers: [],
  },
];
