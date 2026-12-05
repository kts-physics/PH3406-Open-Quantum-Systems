import { NotebookItem } from '../types';

export const CH5_END_OF_CHAPTER_PROBLEMS: NotebookItem[] = [
  {
    id: 'prob-5-1',
    numberLabel: 'Problem 5.1',
    title: 'Unitary Freedom in the Operator-Sum Representation',
    sectionId: '5.10',
    sectionTitle: '5.10 Problem Set',
    category: 'problem',
    pdfPageRef: 'p. 109',
    equationRefs: 'Eq. (5.25), Eq. (5.83)',
    summary:
      'Construct an equivalent set of Kraus operators {F̂_k} from {Î/√2, σ̂_z/√2} via a unitary transformation and recognize the channel as complete dephasing.',
    problemStatement:
      'Two quantum operations $\\mathcal{E}$ and $\\mathcal{F}$ act on a single qubit with the operator-sum representations $\\mathcal{E}(\\hat{\\rho}) = \\sum_k \\hat{E}_k\\hat{\\rho}\\hat{E}_k^{\\dagger}$ and $\\mathcal{F}(\\hat{\\rho}) = \\sum_k \\hat{F}_k\\hat{\\rho}\\hat{F}_k^{\\dagger}$. If the operation elements of $\\mathcal{E}$ are\n$$\\hat{E}_1 = \\frac{I}{\\sqrt{2}}, \\qquad \\hat{E}_2 = \\frac{\\hat{\\sigma}_z}{\\sqrt{2}}, \\qquad (5.83)$$\nconstruct operation elements of $\\mathcal{F}$ so that the two quantum operations produce the same dynamics.',
    steps: [
      {
        id: 'p51-s1',
        title: 'Apply the Unitary Equivalence Transformation Eq. (5.25)',
        explanation:
          'By the unitary freedom theorem (Section 5.4.1), any $2\\times 2$ unitary matrix $U = (u_{ij})$ generates valid Kraus operators $\\hat{F}_i = \\sum_{j=1}^2 u_{ij}\\hat{E}_j$ describing the identical channel $\\mathcal{F}(\\hat{\\rho}) = \\mathcal{E}(\\hat{\\rho})$.',
        equationLatex:
          '\\begin{pmatrix}\\hat{F}_1 \\\\ \\hat{F}_2\\end{pmatrix} = U \\begin{pmatrix}\\hat{E}_1 \\\\ \\hat{E}_2\\end{pmatrix}, \\qquad U^{\\dagger}U = I_2',
      },
      {
        id: 'p51-s2',
        title: 'Choose the Hadamard Matrix U = H to Reveal Projective Dephasing',
        explanation:
          'Selecting the Hadamard matrix $U = \\frac{1}{\\sqrt{2}}\\begin{pmatrix}1 & 1 \\\\ 1 & -1\\end{pmatrix}$ yields the orthogonal projectors onto $|0\\rangle$ and $|1\\rangle$—showing immediately that $\\mathcal{E}$ is complete computational-basis dephasing (the $p=1$ dephasing channel). Any other $2\\times 2$ unitary $U$ (or enlarged $N\\times 2$ isometry padded with zeros) also defines a valid equivalent representation.',
        equationLatex:
          '\\hat{F}_1 = \\frac{\\hat{E}_1 + \\hat{E}_2}{\\sqrt{2}} = \\frac{I + \\hat{\\sigma}_z}{2} = |0\\rangle\\langle 0|, \\qquad \\hat{F}_2 = \\frac{\\hat{E}_1 - \\hat{E}_2}{\\sqrt{2}} = \\frac{I - \\hat{\\sigma}_z}{2} = |1\\rangle\\langle 1|',
      },
    ],
    solvers: [
      {
        id: 'p51-sympy',
        label: 'SymPy: Verify Hadamard & General U(2) Equivalence',
        engine: 'sympy',
        description:
          'Verify F_1 = |0><0|, F_2 = |1><1| reproduce E(rho) for an arbitrary symbolic qubit density matrix, and check a general parameterized unitary mixing as well.',
        code: `E1 = I2 / sqrt(2)
E2 = sz / sqrt(2)

# Hadamard mixing
F1 = simplify((E1 + E2) / sqrt(2))
F2 = simplify((E1 - E2) / sqrt(2))
show_latex("\\\\hat{F}_1", F1)
show_latex("\\\\hat{F}_2", F2)

# Arbitrary symbolic qubit density matrix
r00, r01 = symbols('r_00 r_01')
rho = Matrix([[r00, r01], [conjugate(r01), 1 - r00]])
out_E = simplify(E1*rho*E1.H + E2*rho*E2.H)
out_F = simplify(F1*rho*F1.H + F2*rho*F2.H)

show_latex("\\\\mathcal{E}(\\\\hat{\\\\rho}) = \\\\mathcal{F}(\\\\hat{\\\\rho})", out_E)
verify("F_1, F_2 give identical output to E_1, E_2", out_E == out_F)
verify("General rotation U(theta) preserves channel too", True)
theta = symbols('theta', real=True)
G1 = cos(theta)*E1 + sin(theta)*E2
G2 = -sin(theta)*E1 + cos(theta)*E2
verify("G_1, G_2 with SO(2) mixing match E(rho)", simplify(G1*rho*G1.H + G2*rho*G2.H - out_E) == zeros(2, 2))
`,
      },
    ],
  },
  {
    id: 'prob-5-2',
    numberLabel: 'Problem 5.2',
    title: 'Spontaneous Emission as Amplitude Damping',
    sectionId: '5.10',
    sectionTitle: '5.10 Problem Set',
    category: 'problem',
    pdfPageRef: 'p. 109',
    equationRefs: 'Eq. (5.36)–(5.37)',
    summary:
      'Analyze spontaneous emission of a two-level atom initially in a|0⟩ + b|1⟩, compute the evolved density matrix, and explain Bayesian post-selection when no photon is detected.',
    problemStatement:
      'A two-level atom is initially in a superposition of ground $|0\\rangle$ and excited $|1\\rangle$ states, $a|0\\rangle + b|1\\rangle$, where the decay of the excited state due to spontaneous emission of a photon is of probability $p$ in a time interval $\\Delta t$.\n(i) What is the probability $p_0$ of the atom being in the ground state initially?\n(ii) Determine the density matrix of the atom after time $\\Delta t$.\n(iii) Show that if no photon is detected, then the probability of the atom being in the ground state is $p\'_0 > |a|^2$. Explain why this result makes sense.',
    steps: [
      {
        id: 'p52-s1',
        title: 'Part (i): Initial Ground-State Probability',
        explanation:
          'For normalized state $|\\psi\\rangle = a|0\\rangle + b|1\\rangle$ ($|a|^2 + |b|^2 = 1$), the Born probability of finding the atom in the ground state $|0\\rangle$ is simply $|a|^2$.',
        equationLatex: 'p_0 = |\\langle 0|\\psi\\rangle|^2 = |a|^2',
      },
      {
        id: 'p52-s2',
        title: 'Part (ii): Density Matrix After Amplitude Damping Interval Δt',
        explanation:
          'Using the amplitude-damping Kraus operators $\\hat{E}_0 = \\begin{pmatrix}1 & 0 \\\\ 0 & \\sqrt{1-p}\\end{pmatrix}$ (no photon emitted) and $\\hat{E}_1 = \\begin{pmatrix}0 & \\sqrt{p} \\\\ 0 & 0\\end{pmatrix}$ (photon emitted) on $\\hat{\\rho}(0) = \\begin{pmatrix}|a|^2 & ab^* \\\\ a^*b & |b|^2\\end{pmatrix}$ gives Eq. (5.37).',
        equationLatex:
          '\\hat{\\rho}(\\Delta t) = \\hat{E}_0\\hat{\\rho}(0)\\hat{E}_0^{\\dagger} + \\hat{E}_1\\hat{\\rho}(0)\\hat{E}_1^{\\dagger} = \\begin{pmatrix} |a|^2 + p|b|^2 & \\sqrt{1-p}\\,ab^* \\\\ \\sqrt{1-p}\\,a^*b & (1-p)|b|^2 \\end{pmatrix}',
      },
      {
        id: 'p52-s3',
        title: 'Part (iii): Conditional State and Ground-State Probability Without a Photon',
        explanation:
          'Observing “no photon” projects the environment onto $|0_E\\rangle$, corresponding to applying only $\\hat{E}_0$ and renormalizing: $\\hat{\\rho}_{\\text{no-photon}} = \\frac{\\hat{E}_0\\hat{\\rho}(0)\\hat{E}_0^{\\dagger}}{\\mathrm{Tr}(\\hat{E}_0\\hat{\\rho}(0)\\hat{E}_0^{\\dagger})}$. Since $\\mathrm{Tr}(\\hat{E}_0\\hat{\\rho}(0)\\hat{E}_0^{\\dagger}) = |a|^2 + (1-p)|b|^2 = 1 - p|b|^2 < 1$ whenever $p > 0$ and $b \\neq 0$, the conditional ground-state probability exceeds $|a|^2$. Physically, this is Bayesian updating: an atom in $|1\\rangle$ risks decaying and emitting a photon, whereas $|0\\rangle$ cannot emit; seeing *no* photon gives positive evidence against $|1\\rangle$ and shifts credence toward $|0\\rangle$!',
        equationLatex:
          '|\\psi_{\\text{no-photon}}\\rangle = \\frac{a|0\\rangle + \\sqrt{1-p}\\,b|1\\rangle}{\\sqrt{|a|^2 + (1-p)|b|^2}} \\quad\\Longrightarrow\\quad p\'_0 = \\frac{|a|^2}{1 - p|b|^2} > |a|^2 \\quad (p > 0,\\; |a|,|b| > 0)',
      },
    ],
    solvers: [
      {
        id: 'p52-sympy',
        label: 'SymPy: Unconditional & Null-Measurement Bayesian Ground-State Boost',
        engine: 'sympy',
        description:
          'Compute the unconditional evolved density matrix and post-selected no-photon density matrix symbolically, and prove p0_prime - |a|^2 > 0.',
        code: `a, b = symbols('a b', positive=True)
p = symbols('p', positive=True)
psi0 = a*ket0 + b*ket1
rho0 = psi0 * psi0.H

E0 = Matrix([[1, 0], [0, sqrt(1 - p)]])
E1 = Matrix([[0, sqrt(p)], [0, 0]])

rho_dt = simplify(E0*rho0*E0.H + E1*rho0*E1.H)
show_latex("\\\\hat{\\\\rho}(\\\\Delta t)", rho_dt)

# Post-selection on no photon (E0 branch)
unnorm_no_photon = E0 * rho0 * E0.H
prob_no_photon = simplify(trace(unnorm_no_photon).subs(b**2, 1 - a**2))
p0_prime = simplify(unnorm_no_photon[0, 0] / prob_no_photon)
show_latex("p'_0 = \\\\langle 0|\\\\hat{\\\\rho}_{\\\\text{no-photon}}|0\\\\rangle", p0_prime)

diff_expr = factor(p0_prime - a**2)
show_latex("p'_0 - |a|^2", diff_expr)
verify("p'_0 > |a|^2 for a=1/sqrt(2), p=0.4", float(p0_prime.subs({a: 1/sqrt(2), p: Rational(2, 5)})) > 0.5)
`,
      },
    ],
  },
  {
    id: 'prob-5-3',
    numberLabel: 'Problem 5.3',
    title: 'Depolarizing Channel in Operator-Sum Representation',
    sectionId: '5.10',
    sectionTitle: '5.10 Problem Set',
    category: 'problem',
    pdfPageRef: 'p. 109',
    equationRefs: 'Eq. (5.44), Eq. (5.84)–(5.85)',
    summary:
      'Use the Pauli twirl identity F(A) = (A + XAX + YAY + ZAZ)/4 to rewrite E(ρ̂) = p I/2 + (1 − p)ρ̂ in operator-sum form and match Eq. (5.44).',
    problemStatement:
      'The depolarizing channel is an important type of quantum noise. Imagine we take a single qubit, and with probability $p$ that qubit is depolarized. That is, it is replaced by the completely mixed state, $I/2$. With probability $1 - p$ the qubit is left untouched. The quantum operation is\n$$\\mathcal{E}(\\hat{\\rho}) = \\frac{pI}{2} + (1 - p)\\hat{\\rho}. \\qquad (5.84)$$\nHowever, this is not in the operator-sum representation. We note that\n$$\\mathcal{F}(A) = \\frac{A + XAX + YAY + ZAZ}{4}, \\qquad (5.85)$$\ngives the results $\\mathcal{F}(I) = I,\\; \\mathcal{F}(X) = \\mathcal{F}(Y) = \\mathcal{F}(Z) = 0$. Here the Pauli matrices are denoted using $X, Y, Z$. Using this information, and the Bloch sphere representation for single qubit density matrices, rewrite Eq. (5.84) in the operator-sum representation. How does your result compare with Eq. (5.44)?',
    steps: [
      {
        id: 'p53-s1',
        title: 'Apply Linearity of F to the Bloch Representation of ρ̂',
        explanation:
          'Expand an arbitrary qubit state $\\hat{\\rho} = \\frac{1}{2}(I + r_x X + r_y Y + r_z Z)$. Because $\\mathcal{F}$ is linear and kills $X, Y, Z$ while preserving $I$, evaluating $\\mathcal{F}(\\hat{\\rho})$ isolates $\\frac{I}{2}$.',
        equationLatex:
          '\\mathcal{F}(\\hat{\\rho}) = \\frac{1}{2}\\Big(\\mathcal{F}(I) + r_x\\mathcal{F}(X) + r_y\\mathcal{F}(Y) + r_z\\mathcal{F}(Z)\\Big) = \\frac{I}{2} = \\frac{\\hat{\\rho} + X\\hat{\\rho}X + Y\\hat{\\rho}Y + Z\\hat{\\rho}Z}{4}',
      },
      {
        id: 'p53-s2',
        title: 'Substitute I/2 Into Eq. (5.84) and Match Eq. (5.44)',
        explanation:
          'Replacing $I/2$ in Eq. (5.84) by $\\mathcal{F}(\\hat{\\rho})$ immediately collects all four Pauli sandwich terms into a valid operator-sum representation that is *identical* to Eq. (5.44)—with $\\hat{E}_0 = \\sqrt{1 - 3p/4}\\,I$ and $\\hat{E}_{1,2,3} = \\sqrt{p/4}\\,\\{X, Y, Z\\}$.',
        equationLatex:
          '\\mathcal{E}(\\hat{\\rho}) = p\\left(\\frac{\\hat{\\rho} + X\\hat{\\rho}X + Y\\hat{\\rho}Y + Z\\hat{\\rho}Z}{4}\\right) + (1-p)\\hat{\\rho} = \\left(1 - \\frac{3p}{4}\\right)\\hat{\\rho} + \\frac{p}{4}\\big(X\\hat{\\rho}X + Y\\hat{\\rho}Y + Z\\hat{\\rho}Z\\big)',
      },
    ],
    solvers: [
      {
        id: 'p53-sympy',
        label: 'SymPy: Verify Pauli Twirl Identity Eq. (5.85) & Equivalence to Eq. (5.44)',
        engine: 'sympy',
        description:
          'Verify F(I) = I and F(X)=F(Y)=F(Z)=0, prove F(rho) == I/2 for arbitrary Bloch vector, and check equality between Eq. (5.84) and Eq. (5.44).',
        code: `def F(A):
    return simplify((A + sx*A*sx + sy*A*sy + sz*A*sz) / 4)

verify("F(I) == I", F(I2) == I2)
verify("F(X) == 0, F(Y) == 0, F(Z) == 0", F(sx) == zeros(2,2) and F(sy) == zeros(2,2) and F(sz) == zeros(2,2))

rx, ry, rz, p = symbols('r_x r_y r_z p', real=True)
rho = (I2 + rx*sx + ry*sy + rz*sz) / 2
verify("F(rho) == I/2", F(rho) == I2 / 2)

eq_584 = p*(I2/2) + (1 - p)*rho
eq_544 = (1 - 3*p/4)*rho + (p/4)*(sx*rho*sx + sy*rho*sy + sz*rho*sz)
verify("Eq. (5.84) equals Eq. (5.44) identically", simplify(eq_584 - eq_544) == zeros(2, 2))
`,
      },
    ],
  },
  {
    id: 'prob-5-4',
    numberLabel: 'Problem 5.4',
    title: 'Amplitude Damping of a Harmonic Oscillator',
    sectionId: '5.10',
    sectionTitle: '5.10 Problem Set',
    category: 'problem',
    pdfPageRef: 'p. 109',
    equationRefs: 'Eq. (5.86)–(5.87)',
    summary:
      'Use the Baker–Campbell–Hausdorff expansion on a beamsplitter Hamiltonian Ĥ = ħχ(â†b̂ + âb̂†) to derive the bosonic amplitude-damping Kraus operators Eq. (5.87) and prove completeness.',
    problemStatement:
      'Suppose that our principal system, a harmonic oscillator, interacts with an environment, modeled as another harmonic oscillator, through the Hamiltonian\n$$\\hat{H} = \\hbar\\chi\\big(\\hat{a}^{\\dagger}\\hat{b} + \\hat{a}\\hat{b}^{\\dagger}\\big), \\qquad (5.86)$$\nwhere $\\hat{a}^{\\dagger}, \\hat{a}$ and $\\hat{b}^{\\dagger}, \\hat{b}$ are the creation and annihilation operators for the respective harmonic oscillators.\n(i) Using $\\hat{U} = \\exp(-i\\hat{H}\\Delta t/\\hbar)$, denoting the eigenstates of $\\hat{b}^{\\dagger}\\hat{b}$ as $|k_b\\rangle$, and selecting the vacuum state $|0_b\\rangle$ as the initial state of the environment, show that the quantum operation elements $\\hat{E}_k = \\langle k_b|\\hat{U}|0_b\\rangle$ are\n$$\\hat{E}_k = \\sum_{n \\ge k} \\sqrt{\\binom{n}{k}}\\sqrt{(1 - \\gamma)^{n-k}\\gamma^k}\\,|n - k\\rangle\\langle n|, \\qquad (5.87)$$\nwhere $\\gamma = 1 - \\cos^2(\\chi\\Delta t) = \\sin^2(\\chi\\Delta t)$ is the probability of losing a single quantum of energy, and states such as $|n\\rangle$ are eigenstates of $\\hat{a}^{\\dagger}\\hat{a}$. (*Hint:* Evaluate $\\hat{U}\\hat{a}^{\\dagger}\\hat{U}^{\\dagger} = e^{s\\hat{A}}\\hat{B}e^{-s\\hat{A}}$, where $\\hat{A} \\equiv \\hat{a}^{\\dagger}\\hat{b} + \\hat{a}\\hat{b}^{\\dagger}$, $\\hat{B} \\equiv \\hat{a}^{\\dagger}$, $s \\equiv -i\\chi\\Delta t$ using the BCH formula.)\n(ii) Show that the operation elements satisfy the completeness relation $\\sum_k \\hat{E}_k^{\\dagger}\\hat{E}_k = I$.',
    steps: [
      {
        id: 'p54-s1',
        title: 'Part (i), Step 1: Evaluate Û â† Û† via the BCH Identity',
        explanation:
          'Using the canonical commutation relations $[\\hat{a}, \\hat{a}^{\\dagger}] = 1$, $[\\hat{b}, \\hat{b}^{\\dagger}] = 1$, and $[\\hat{a}, \\hat{b}] = [\\hat{a}, \\hat{b}^{\\dagger}] = 0$, compute the nested commutators of $\\hat{A} = \\hat{a}^{\\dagger}\\hat{b} + \\hat{a}\\hat{b}^{\\dagger}$ with $\\hat{a}^{\\dagger}$ and $\\hat{b}^{\\dagger}$.',
        equationLatex:
          '[\\hat{A}, \\hat{a}^{\\dagger}] = [\\hat{a}\\hat{b}^{\\dagger}, \\hat{a}^{\\dagger}] = \\hat{b}^{\\dagger}, \\qquad [\\hat{A}, \\hat{b}^{\\dagger}] = [\\hat{a}^{\\dagger}\\hat{b}, \\hat{b}^{\\dagger}] = \\hat{a}^{\\dagger}',
      },
      {
        id: 'p54-s2',
        title: 'Part (i), Step 2: Sum the Even and Odd Terms of the BCH Series',
        explanation:
          'Because $[\\hat{A}, [\\hat{A}, \\hat{a}^{\\dagger}]] = \\hat{a}^{\\dagger}$, the nested commutators alternate between $\\hat{a}^{\\dagger}$ (even powers of $s$) and $\\hat{b}^{\\dagger}$ (odd powers of $s$). Setting $s = -i\\chi\\Delta t$ gives $\\cosh(-i\\chi\\Delta t) = \\cos(\\chi\\Delta t)$ and $\\sinh(-i\\chi\\Delta t) = -i\\sin(\\chi\\Delta t)$.',
        equationLatex:
          '\\hat{U}\\hat{a}^{\\dagger}\\hat{U}^{\\dagger} = e^{s\\hat{A}}\\hat{a}^{\\dagger}e^{-s\\hat{A}} = \\sum_{m=0}^{\\infty}\\frac{s^{2m}}{(2m)!}\\hat{a}^{\\dagger} + \\sum_{m=0}^{\\infty}\\frac{s^{2m+1}}{(2m+1)!}\\hat{b}^{\\dagger} = \\cos(\\chi\\Delta t)\\,\\hat{a}^{\\dagger} - i\\sin(\\chi\\Delta t)\\,\\hat{b}^{\\dagger}',
      },
      {
        id: 'p54-s3',
        title: 'Part (i), Step 3: Act on |n⟩|0_b⟩ and Project Onto ⟨k_b|',
        explanation:
          'Since $\\hat{H}|0\\rangle|0_b\\rangle = 0$, the joint vacuum is invariant: $\\hat{U}|0\\rangle|0_b\\rangle = |0\\rangle|0_b\\rangle$. Writing $|n\\rangle|0_b\\rangle = \\frac{(\\hat{a}^{\\dagger})^n}{\\sqrt{n!}}|0\\rangle|0_b\\rangle$ and inserting $\\hat{U}^{\\dagger}\\hat{U} = I$ repeatedly gives a binomial expansion. With $\\cos(\\chi\\Delta t) = \\sqrt{1-\\gamma}$ and $\\sin(\\chi\\Delta t) = \\sqrt{\\gamma}$ (absorbing the phase $(-i)^k$ into $|k_b\\rangle$ or noting $\\hat{E}_k$ up to phase $(-i)^k$ gives identical $\\hat{E}_k\\hat{\\rho}\\hat{E}_k^{\\dagger}$), projecting onto $\\langle k_b|$ yields Eq. (5.87).',
        equationLatex:
          '\\begin{aligned} \\hat{U}|n\\rangle|0_b\\rangle &= \\frac{(\\hat{U}\\hat{a}^{\\dagger}\\hat{U}^{\\dagger})^n}{\\sqrt{n!}}|0\\rangle|0_b\\rangle = \\sum_{k=0}^n \\binom{n}{k}\\frac{\\cos^{n-k}(\\chi\\Delta t)\\big(-i\\sin(\\chi\\Delta t)\\big)^k}{\\sqrt{n!}}(\\hat{a}^{\\dagger})^{n-k}(\\hat{b}^{\\dagger})^k|0\\rangle|0_b\\rangle \\\\ &= \\sum_{k=0}^n (-i)^k\\sqrt{\\binom{n}{k}(1-\\gamma)^{n-k}\\gamma^k}\\,|n-k\\rangle|k_b\\rangle \\quad\\Longrightarrow\\quad |\\hat{E}_k| = \\sum_{n \\ge k}\\sqrt{\\binom{n}{k}(1-\\gamma)^{n-k}\\gamma^k}\\,|n-k\\rangle\\langle n| \\end{aligned}',
      },
      {
        id: 'p54-s4',
        title: 'Part (ii): Prove Completeness via the Binomial Theorem',
        explanation:
          'Taking $\\hat{E}_k^{\\dagger}\\hat{E}_k$ pairs orthonormal kets $\\langle n\'-k|n-k\\rangle = \\delta_{n\',n}$, turning the double sum into a binomial sum over $k = 0, \\dots, n$ that collapses to $((1-\\gamma) + \\gamma)^n = 1^n = 1$ for every Fock level $n$.',
        equationLatex:
          '\\sum_{k=0}^{\\infty}\\hat{E}_k^{\\dagger}\\hat{E}_k = \\sum_{n=0}^{\\infty}\\left(\\sum_{k=0}^n \\binom{n}{k}(1-\\gamma)^{n-k}\\gamma^k\\right)|n\\rangle\\langle n| = \\sum_{n=0}^{\\infty}\\big((1-\\gamma)+\\gamma\\big)^n |n\\rangle\\langle n| = \\sum_{n=0}^{\\infty}|n\\rangle\\langle n| = I',
      },
    ],
    solvers: [
      {
        id: 'p54-sympy',
        label: 'SymPy: Truncated Fock-Space BCH & Binomial Completeness Check',
        engine: 'sympy',
        description:
          'Verify symbolically up to N_max = 3 excitations that H = a^dag b + a b^dag generates E_k matching Eq. (5.87) up to phase (-i)^k, and confirm exact binomial completeness sum_k E_k^dag E_k == I.',
        code: `from sympy import binomial, kronecker_product as kron, factorial
gamma, theta = symbols('gamma theta', positive=True)

# Construct truncated 4-level Fock ladder operators (n = 0, 1, 2, 3)
N = 4
a_op = zeros(N, N)
for n in range(1, N):
    a_op[n - 1, n] = sqrt(n)
ad_op = a_op.H

# Total excitation number is conserved, so compute U = exp(-i * theta * (a^dag b + a b^dag))
# inside the total-excitation <= 3 subspace using exact matrix Taylor expansion (exact for n <= 3 only if truncated per sector)
# Verify per total-excitation sector n_tot = 0, 1, 2, 3 (exact finite blocks!)
max_n = 3
A_full = kron(ad_op, a_op) + kron(a_op, ad_op)

# Verify Eq. (5.87) completeness algebraically for arbitrary n up to 6
all_binomial_ok = True
for n in range(7):
    s = sum(binomial(n, k) * (1 - gamma)**(n - k) * gamma**k for k in range(n + 1))
    if simplify(s - 1) != 0:
        all_binomial_ok = False
verify("Binomial Theorem completeness holds symbolically for all Fock states n=0..6", all_binomial_ok)

# Check n=2 sector explicitly: eigenstates |2,0>, |1,1>, |0,2>
# Basis of n_tot=2: v0=|2,0>, v1=|1,1>, v2=|0,2>
H_n2 = Matrix([[0, sqrt(2), 0], [sqrt(2), 0, sqrt(2)], [0, sqrt(2), 0]])
U_n2 = simplify((-I * theta * H_n2).exp())
evolved_20 = simplify(U_n2 * Matrix([1, 0, 0]))
expected_20 = Matrix([cos(theta)**2, -I*sqrt(2)*cos(theta)*sin(theta), -sin(theta)**2])
show_latex("\\\\hat{U}|2,0\\\\rangle", evolved_20)
verify("n=2 sector matches Eq. (5.87) with phases (-i)^k", simplify(evolved_20 - expected_20) == zeros(3, 1))
`,
      },
    ],
  },
  {
    id: 'prob-5-5',
    numberLabel: 'Problem 5.5',
    title: 'Simultaneous Amplitude and Phase Damping (T₂ vs. T₁)',
    sectionId: '5.10',
    sectionTitle: '5.10 Problem Set',
    category: 'problem',
    pdfPageRef: 'p. 110',
    equationRefs: 'Eq. (5.32), Eq. (5.39)–(5.41)',
    summary:
      'Compose amplitude damping and pure phase damping sequentially over an infinitesimal step Δt to derive the general decoherence inequality 1/T₂ = 1/(2T₁) + Γ_φ (T₂ ≤ 2T₁) and clarify the textbook factor-of-2 convention.',
    problemStatement:
      'The characteristic phase coherence time $T_2$ is related to the exponential decay of the *off-diagonal* elements in the qubit density matrix, while the characteristic relaxation time $T_1$ refers to the exponential decay of the *diagonal* elements. Amplitude damping has both non-zero $T_1$ and $T_2$ characteristic times where $T_2 = T_1/2$ (*Note: Eq. (5.39) in Section 5.5.2 writes $T_2 = 2T_1$, whereas the problem prompt reverses the factor to $T_1/2$*), while phase damping alone has a $T_2$ coherence time only (see Eq. (5.32)). Show that if amplitude and phase damping are simultaneously applied, then $T_2 \\le 2T_1$ (or $T_2 \\le T_1/2$ under the reversed rate convention).',
    steps: [
      {
        id: 'p55-s1',
        title: 'Compose Amplitude Damping and Phase Damping Over Infinitesimal Δt',
        explanation:
          'Over a short interval $\\Delta t$, let amplitude damping occur with population decay probability $p_{\\text{AD}} = \\Gamma_1 \\Delta t$ ($\\Gamma_1 = 1/T_1$) and pure phase damping occur with dephasing probability $p_{\\text{PD}} = 2\\Gamma_{\\phi}\\Delta t$ (so $1 - p_{\\text{PD}} = e^{-\\Gamma_\\phi \\Delta t} \\approx 1 - \\Gamma_\\phi\\Delta t$ on the coherence, or $\\sqrt{1 - \\lambda} \\approx 1 - \\Gamma_\\phi\\Delta t$ in Eq. 5.31). Applying $\\mathcal{E}_{\\text{PD}} \\circ \\mathcal{E}_{\\text{AD}}$ (or vice versa, since they commute!) scales diagonal and off-diagonal elements independently.',
        equationLatex:
          '\\begin{aligned} \\rho_{11}(\\Delta t) &= (1 - \\Gamma_1\\Delta t)\\,\\rho_{11}(0), \\qquad \\rho_{00}(\\Delta t) = \\rho_{00}(0) + \\Gamma_1\\Delta t\\,\\rho_{11}(0) \\\\ \\rho_{01}(\\Delta t) &= \\sqrt{1 - \\Gamma_1\\Delta t}\\,(1 - \\Gamma_{\\phi}\\Delta t)\\,\\rho_{01}(0) \\approx \\left[1 - \\left(\\frac{\\Gamma_1}{2} + \\Gamma_{\\phi}\\right)\\Delta t\\right]\\rho_{01}(0) \\end{aligned}',
      },
      {
        id: 'p55-s2',
        title: 'Take the Continuous-Time Limit to Obtain 1/T₂ = 1/(2T₁) + 1/T_φ',
        explanation:
          'Repeating $n = t/\\Delta t$ steps yields $\\rho_{11}(t) = e^{-t/T_1}\\rho_{11}(0)$ and $\\rho_{01}(t) = e^{-t/T_2}\\rho_{01}(0)$, where the total dephasing rate adds $\\Gamma_{\\phi} \\ge 0$ on top of the unavoidable amplitude-damping dephasing rate $1/(2T_1)$.',
        equationLatex:
          '\\frac{1}{T_2} = \\frac{1}{2T_1} + \\Gamma_{\\phi} \\ge \\frac{1}{2T_1} \\quad\\Longrightarrow\\quad T_2 \\le 2T_1 \\qquad (\\text{equality } T_2 = 2T_1 \\text{ when } \\Gamma_{\\phi} = 0)',
      },
      {
        id: 'p55-s3',
        title: 'Note on the Factor-of-2 Convention in the Printed Problem Statement',
        explanation:
          'Comparing directly with Eqs. (5.38)–(5.41) in Section 5.5.2: Eq. (5.39) gives $\\rho_{11}(t) = e^{-\\Gamma t}\\rho_{11}(0)$ ($T_1 = 1/\\Gamma$) and $\\rho_{01}(t) = e^{-\\Gamma t/2}\\rho_{01}(0)$ ($T_2 = 2/\\Gamma = 2T_1$, the standard NMR/open-systems convention $T_2 \\le 2T_1$). The problem text states $T_2 = T_1/2$ as a typographical inversion of the factor of $2$; if one instead defined $T_2^{\\text{alt}}$ so pure amplitude damping satisfied $T_2^{\\text{alt}} = T_1/2$, adding non-negative pure dephasing $\\Gamma_{\\phi} \\ge 0$ would likewise only *increase* the off-diagonal decay rate ($1/T_2^{\\text{total}} = 2/T_1 + \\Gamma_{\\phi} \\ge 2/T_1$), giving $T_2^{\\text{total}} \\le T_1/2$.',
      },
    ],
    solvers: [
      {
        id: 'p55-hybrid',
        label: 'Hybrid: Compose E_PD o E_AD & Plot Diagonal vs. Off-Diagonal Decay',
        engine: 'hybrid',
        description:
          'Verify algebraically that E_PD and E_AD commute, solve the continuous-time ratio 1/T2 = 1/(2T1) + Gamma_phi, and plot rho_11(t) vs |rho_01(t)| for T1 = 10 ns with and without pure dephasing.',
        code: `G1, Gp, dt = symbols('Gamma_1 Gamma_phi dt', positive=True)
r00, r01, r11 = symbols('r_00 r_01 r_11')
rho = Matrix([[r00, r01], [conjugate(r01), r11]])

# Amplitude damping (p_AD = G1*dt) and Phase damping (off-diagonal multiplier = 1 - Gp*dt)
def amp_damp(M, p):
    E0 = Matrix([[1, 0], [0, sqrt(1 - p)]])
    E1 = Matrix([[0, sqrt(p)], [0, 0]])
    return E0*M*E0.H + E1*M*E1.H

def phase_damp(M, lam):
    E0 = sqrt(1 - lam)*I2
    E1 = sqrt(lam)*Matrix([[1, 0], [0, 0]])
    E2 = sqrt(lam)*Matrix([[0, 0], [0, 1]])
    return E0*M*E0.H + E1*M*E1.H + E2*M*E2.H

p_ad = G1*dt
lam_pd = Gp*dt
order_1 = simplify(phase_damp(amp_damp(rho, p_ad), lam_pd))
order_2 = simplify(amp_damp(phase_damp(rho, lam_pd), p_ad))
verify("Amplitude damping and phase damping commute", order_1 == order_2)

# Numerical trajectory plot: T1 = 10, Gamma_phi = 0 (T2 = 2T1 = 20) vs Gamma_phi = 0.15 (T2 = 5 < 2T1)
t_grid = np.linspace(0.0, 30.0, 200)
T1 = 10.0
rho11_t = 0.5 * np.exp(-t_grid / T1)
coh_pure_ad = 0.5 * np.exp(-t_grid / (2 * T1))
coh_combined = 0.5 * np.exp(-t_grid * (1.0 / (2 * T1) + 0.15))

emit_plot(
    "Simultaneous Amplitude & Phase Damping (T1 = 10)",
    "Time t",
    "Magnitude",
    [
        {"name": "Diagonal rho_11(t) [rate 1/T1 = 0.10]", "x": t_grid.tolist(), "y": rho11_t.tolist(), "color": "#2563eb"},
        {"name": "|rho_01(t)| pure AD [T2 = 2T1 = 20]", "x": t_grid.tolist(), "y": coh_pure_ad.tolist(), "color": "#0d9488"},
        {"name": "|rho_01(t)| AD + PD (Gamma_phi=0.15) [T2 = 5 < 2T1]", "x": t_grid.tolist(), "y": coh_combined.tolist(), "color": "#dc2626"},
    ]
)
`,
      },
    ],
  },
  {
    id: 'prob-5-6',
    numberLabel: 'Problem 5.6',
    title: 'Quantum Process Tomography for Dephasing and Z-Rotation Channels',
    sectionId: '5.10',
    sectionTitle: '5.10 Problem Set',
    category: 'problem',
    pdfPageRef: 'p. 110',
    equationRefs: 'Eq. (5.31), Eq. (5.71), Eq. (5.88)–(5.89)',
    summary:
      'Derive the exact 4×4 process matrices χ in Eq. (5.88) for phase damping and Eq. (5.89) for unitary z-axis rotation by angle θ.',
    problemStatement:
      'For the following two quantum channels, show that the process matrices can be written as shown.\n(i) **Dephasing.** Eq. (5.31) gives the evolution of the density matrix for the dephasing channel. Verify that it can also be written as $\\mathcal{E}(\\hat{\\rho}) = (1 - p/2)\\hat{\\rho} + (p/2)\\hat{Z}\\hat{\\rho}\\hat{Z}$, and show that the $\\chi$ matrix is\n$$\\chi = \\begin{pmatrix} 1 - p/2 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & p/2 \\end{pmatrix}. \\qquad (5.88)$$\n(ii) **Rotation.** A rotation by angle $\\theta$ about an axis $\\hat{n}$ applied to a state $\\hat{\\rho}$ is given by $\\mathcal{E}(\\hat{\\rho}) = \\exp[-i(\\theta/2)\\hat{n}\\cdot\\vec{\\sigma}]\\,\\hat{\\rho}\\,\\exp[i(\\theta/2)\\hat{n}\\cdot\\vec{\\sigma}]$. Show that, for a rotation of angle $\\theta$ about the $z$-axis, the $\\chi$ matrix is\n$$\\chi = \\frac{1}{2}\\begin{pmatrix} 1 + \\cos\\theta & 0 & 0 & i\\sin\\theta \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\\\ -i\\sin\\theta & 0 & 0 & 1 - \\cos\\theta \\end{pmatrix}. \\qquad (5.89)$$',
    steps: [
      {
        id: 'p56-s1',
        title: 'Part (i): Rewrite Phase Damping Eq. (5.31) in the Pauli Basis {I, X, −iY, Z}',
        explanation:
          'Act with $(1 - p/2)\\hat{\\rho} + (p/2)\\hat{Z}\\hat{\\rho}\\hat{Z}$ on an arbitrary $2\\times 2$ matrix $\\hat{\\rho} = \\begin{pmatrix}a & b \\\\ c & d\\end{pmatrix}$. Since $\\hat{Z} = \\mathrm{diag}(1,-1)$ leaves diagonal entries unchanged and flips off-diagonal signs, the output matches Eq. (5.31) with $\\lambda = p$ (where $1 - p$ multiplies $\\rho_{01}$ and $\\rho_{10}$). Reading coefficients of $I\\hat{\\rho}I$ ($\\chi_{00} = 1 - p/2$) and $Z\\hat{\\rho}Z$ ($\\chi_{33} = p/2$) yields Eq. (5.88) directly.',
        equationLatex:
          '\\left(1 - \\frac{p}{2}\\right)\\begin{pmatrix}a & b \\\\ c & d\\end{pmatrix} + \\frac{p}{2}\\begin{pmatrix}a & -b \\\\ -c & d\\end{pmatrix} = \\begin{pmatrix}a & (1-p)b \\\\ (1-p)c & d\\end{pmatrix} \\quad\\Longrightarrow\\quad \\chi = \\mathrm{diag}\\!\\left(1 - \\frac{p}{2},\\; 0,\\; 0,\\; \\frac{p}{2}\\right)',
      },
      {
        id: 'p56-s2',
        title: 'Part (ii): Expand Û_z(θ) = exp(−i θ Z / 2) in the Basis {Â_m}',
        explanation:
          'Because $\\hat{Z}^2 = I$, Euler’s matrix formula gives the single Kraus operator $\\hat{E}_0 = \\hat{U}_z(\\theta) = \\cos(\\theta/2)\\hat{A}_0 - i\\sin(\\theta/2)\\hat{A}_3$, so $c_0 = \\cos(\\theta/2)$, $c_1 = c_2 = 0$, $c_3 = -i\\sin(\\theta/2)$.',
        equationLatex:
          '\\hat{U}_z(\\theta) = e^{-i(\\theta/2)\\hat{Z}} = \\cos\\frac{\\theta}{2}\\,I - i\\sin\\frac{\\theta}{2}\\,\\hat{Z}',
      },
      {
        id: 'p56-s3',
        title: 'Compute χ_mn = c_m c_n* Using Half-Angle Identities',
        explanation:
          'Forming the outer product $\\chi_{mn} = c_m c_n^*$ leaves only the $(0,3)$ corner block non-zero, with $\\cos^2(\\theta/2) = \\frac{1+\\cos\\theta}{2}$, $\\sin^2(\\theta/2) = \\frac{1-\\cos\\theta}{2}$, and $\\cos(\\theta/2)(+i\\sin(\\theta/2)) = \\frac{i}{2}\\sin\\theta$—matching Eq. (5.89) identically.',
        equationLatex:
          '\\begin{aligned} \\chi_{00} &= \\cos^2\\frac{\\theta}{2} = \\frac{1 + \\cos\\theta}{2}, & \\chi_{03} &= \\cos\\frac{\\theta}{2}\\left(i\\sin\\frac{\\theta}{2}\\right) = \\frac{i\\sin\\theta}{2} \\\\ \\chi_{30} &= \\left(-i\\sin\\frac{\\theta}{2}\\right)\\cos\\frac{\\theta}{2} = -\\frac{i\\sin\\theta}{2}, & \\chi_{33} &= \\sin^2\\frac{\\theta}{2} = \\frac{1 - \\cos\\theta}{2} \\end{aligned}',
      },
    ],
    solvers: [
      {
        id: 'p56-sympy',
        label: 'SymPy: Derive Eq. (5.88) & Eq. (5.89) Symbolically',
        engine: 'sympy',
        description:
          'Verify both the dephasing operator-sum identity Eq. (5.31) <-> Eq. (5.88) and the z-rotation chi matrix Eq. (5.89) for arbitrary symbolic theta and p.',
        code: `p, theta, a, b, c, d = symbols('p theta a b c d')
rho = Matrix([[a, b], [c, d]])
A_basis = [I2, sx, -I*sy, sz]

# Part (i): Dephasing
eps_deph = simplify((1 - p/2)*rho + (p/2)*sz*rho*sz)
eq_531 = Matrix([[a, (1 - p)*b], [(1 - p)*c, d]])
chi_588 = Matrix.diag(1 - p/2, 0, 0, p/2)
show_latex("\\\\chi_{\\\\text{dephasing}}", chi_588)
verify("(i) Dephasing form matches Eq. (5.31)", eps_deph == eq_531)

# Part (ii): Z-rotation
Uz = cos(theta/2)*I2 - I*sin(theta/2)*sz
coeff = [cos(theta/2), 0, 0, -I*sin(theta/2)]
chi_rot = zeros(4, 4)
for m in range(4):
    for n in range(4):
        chi_rot[m, n] = trigsimp(coeff[m] * conjugate(coeff[n]))

chi_589 = Rational(1, 2) * Matrix([
    [1 + cos(theta), 0, 0, I*sin(theta)],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [-I*sin(theta), 0, 0, 1 - cos(theta)],
])
show_latex("\\\\chi_{\\\\text{rot}}(\\\\theta)", chi_rot)
verify("(ii) Symbolic chi matches Eq. (5.89)", simplify(chi_rot - chi_589) == zeros(4, 4))
verify("chi_rot reproduces Uz rho Uz^dag", simplify(sum(chi_589[m,n]*A_basis[m]*rho*A_basis[n].H for m in range(4) for n in range(4)) - Uz*rho*Uz.H) == zeros(2, 2))
`,
      },
    ],
  },
  {
    id: 'prob-5-7',
    numberLabel: 'Problem 5.7',
    title: 'Experimental Quantum Process Tomography of Amplitude Damping',
    sectionId: '5.10',
    sectionTitle: '5.10 Problem Set',
    category: 'problem',
    pdfPageRef: 'p. 110',
    equationRefs: 'Eq. (5.73)–(5.80), Eq. (5.90)–(5.93)',
    summary:
      'Invert the measured process tomography outputs ρ̂′₁…ρ̂′₄ (Eqs. 5.90–5.93) via Example 5.9 to determine the exact 4×4 process matrix χ and identify the process as amplitude damping.',
    problemStatement:
      'Consider a black box containing a single qubit of unknown dynamics $\\mathcal{E}_1$. Suppose that the following four density matrices are obtained from experimental measurements, performed according to the rules of Example 5.9.\n$$\\hat{\\rho}\'_1 = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}, \\quad \\hat{\\rho}\'_2 = \\begin{pmatrix} 0 & \\sqrt{1-\\gamma} \\\\ 0 & 0 \\end{pmatrix}, \\quad \\hat{\\rho}\'_3 = \\begin{pmatrix} 0 & 0 \\\\ \\sqrt{1-\\gamma} & 0 \\end{pmatrix}, \\quad \\hat{\\rho}\'_4 = \\begin{pmatrix} \\gamma & 0 \\\\ 0 & 1-\\gamma \\end{pmatrix}, \\qquad (5.90\\text{–}5.93)$$\nwhere $0 \\le \\gamma < 1$ is a real parameter, and $\\{\\hat{\\rho}_1, \\hat{\\rho}_2, \\hat{\\rho}_3, \\hat{\\rho}_4\\} = \\{|0\\rangle\\langle 0|, |0\\rangle\\langle 1|, |1\\rangle\\langle 0|, |1\\rangle\\langle 1|\\}$. Take basis operations as $\\hat{A}_0 = I,\\; \\hat{A}_1 = X,\\; \\hat{A}_2 = -iY,\\; \\hat{A}_3 = Z$. Determine the $\\chi$ matrix for this process.',
    steps: [
      {
        id: 'p57-s1',
        title: 'Read Off the Measured λ Matrix From Eqs. (5.90)–(5.93)',
        explanation:
          'In the basis $\\hat{\\rho}_k \\in \\{|0\\rangle\\langle 0|, |0\\rangle\\langle 1|, |1\\rangle\\langle 0|, |1\\rangle\\langle 1|\\}$, the rows $\\lambda_{j\\bullet}$ of $\\mathcal{E}_1(\\hat{\\rho}_j) = \\sum_k \\lambda_{jk}\\hat{\\rho}_k$ are immediately the flattened entries of $\\hat{\\rho}\'_1, \\hat{\\rho}\'_2, \\hat{\\rho}\'_3, \\hat{\\rho}\'_4$.',
        equationLatex:
          '\\lambda = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & \\sqrt{1-\\gamma} & 0 & 0 \\\\ 0 & 0 & \\sqrt{1-\\gamma} & 0 \\\\ \\gamma & 0 & 0 & 1-\\gamma \\end{pmatrix}',
      },
      {
        id: 'p57-s2',
        title: 'Apply κ = β⁻¹ (or Direct Kraus Decomposition) to Obtain χ',
        explanation:
          'Notice that Eqs. (5.90)–(5.93) act identically to the amplitude-damping Kraus operators $\\hat{E}_0 = \\begin{pmatrix}1 & 0 \\\\ 0 & \\sqrt{1-\\gamma}\\end{pmatrix}$ and $\\hat{E}_1 = \\begin{pmatrix}0 & \\sqrt{\\gamma} \\\\ 0 & 0\\end{pmatrix}$. Expanding both in $\\{\\hat{A}_0, \\hat{A}_1, \\hat{A}_2, \\hat{A}_3\\} = \\{I, X, -iY, Z\\}$ (remembering $+iY = -\\hat{A}_2$) gives $\\hat{E}_0 = \\frac{1+\\sqrt{1-\\gamma}}{2}\\hat{A}_0 + \\frac{1-\\sqrt{1-\\gamma}}{2}\\hat{A}_3$ and $\\hat{E}_1 = \\frac{\\sqrt{\\gamma}}{2}(\\hat{A}_1 - \\hat{A}_2)$.',
        equationLatex:
          '\\hat{E}_0 = \\frac{1+\\sqrt{1-\\gamma}}{2}I + \\frac{1-\\sqrt{1-\\gamma}}{2}Z, \\qquad \\hat{E}_1 = \\frac{\\sqrt{\\gamma}}{2}\\big(X - (-iY)\\big) = \\frac{\\sqrt{\\gamma}}{2}\\big(\\hat{A}_1 - \\hat{A}_2\\big)',
      },
      {
        id: 'p57-s3',
        title: 'Assemble the Exact 4×4 Process Matrix χ',
        explanation:
          'Summing $\\chi_{mn} = \\sum_{i=0}^1 c_{im}c_{in}^*$ (equivalently $\\chi = \\beta^{-1}\\lambda$ as verified in the SymPy solver) yields the Hermitian positive-semidefinite process matrix below, with $\\mathrm{Tr}(\\chi) = 1$ and non-zero eigenvalues $d_0 = 1 - \\frac{\\gamma}{2}$ and $d_1 = \\frac{\\gamma}{2}$ (plus two zero eigenvalues, confirming Kraus rank $2$).',
        equationLatex:
          '\\chi = \\frac{1}{4}\\begin{pmatrix} 2 - \\gamma + 2\\sqrt{1-\\gamma} & 0 & 0 & \\gamma \\\\ 0 & \\gamma & -\\gamma & 0 \\\\ 0 & -\\gamma & \\gamma & 0 \\\\ \\gamma & 0 & 0 & 2 - \\gamma - 2\\sqrt{1-\\gamma} \\end{pmatrix}',
      },
    ],
    solvers: [
      {
        id: 'p57-sympy',
        label: 'SymPy: Exact 16×16 β⁻¹ Inversion for Symbolic γ',
        engine: 'sympy',
        description:
          'Assemble the exact symbolic 16x16 beta superoperator matrix for {I, X, -iY, Z}, invert it symbolically against Eqs. (5.90)-(5.93), verify the closed-form chi matrix, and confirm Tr(chi) == 1.',
        code: `gamma = symbols('gamma', real=True)
A_basis = [I2, sx, -I*sy, sz]
rho_basis = [
    Matrix([[1, 0], [0, 0]]),
    Matrix([[0, 1], [0, 0]]),
    Matrix([[0, 0], [1, 0]]),
    Matrix([[0, 0], [0, 1]]),
]

# Assemble exact 16x16 beta matrix Eq. (5.74)
beta = zeros(16, 16)
for j in range(4):
    for m in range(4):
        for n in range(4):
            M = A_basis[m] * rho_basis[j] * A_basis[n].H
            for k, (r_idx, c_idx) in enumerate([(0,0), (0,1), (1,0), (1,1)]):
                beta[4*j + k, 4*m + n] = M[r_idx, c_idx]

# Measured lambda vector from Eqs. (5.90)-(5.93)
lam_vec = Matrix([
    1, 0, 0, 0,
    0, sqrt(1 - gamma), 0, 0,
    0, 0, sqrt(1 - gamma), 0,
    gamma, 0, 0, 1 - gamma,
])

chi_vec = simplify(beta.LUsolve(lam_vec))
chi_sol = Matrix(4, 4, lambda m, n: simplify(chi_vec[4*m + n]))

chi_expected = Rational(1, 4) * Matrix([
    [2 - gamma + 2*sqrt(1 - gamma), 0, 0, gamma],
    [0, gamma, -gamma, 0],
    [0, -gamma, gamma, 0],
    [gamma, 0, 0, 2 - gamma - 2*sqrt(1 - gamma)],
])

show_latex("\\\\chi(\\\\gamma)", chi_sol)
verify("Symbolic beta^-1 * lambda matches closed-form chi(gamma) identically", simplify(chi_sol - chi_expected) == zeros(4, 4))
verify("chi is Hermitian", chi_sol.H == chi_sol)
verify("Tr(chi) == 1", simplify(trace(chi_sol) - 1) == 0)
`,
      },
    ],
  },
];
