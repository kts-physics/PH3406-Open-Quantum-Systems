import { NotebookItem } from '../types';

export const CH4_WORKED_EXAMPLES: NotebookItem[] = [
  {
    id: 'ex-4-1',
    numberLabel: 'Example 4.1',
    title: 'Pointer States for Position–Environment Coupling H_int = x̂ ⊗ Ê',
    sectionId: '4.7',
    sectionTitle: '4.7 Einselection & Pointer States',
    category: 'example',
    pdfPageRef: 'p. 80',
    equationRefs: 'Eq. (4.33), Eq. (4.34)',
    summary:
      'Use the commutativity criterion [Ô_S, Ĥ_int] = 0 to identify the pointer basis for position-coupled environmental scattering and compute the resulting non-entangling evolution.',
    problemStatement:
      'Consider a particle in the quantum-measurement limit ($\\hat{H} \\approx \\hat{H}_{\\text{int}}$) coupled to an environment via the position-monitoring interaction\n$$\\hat{H}_{\\text{int}} = \\hat{x} \\otimes \\hat{E}. \\qquad (4.34)$$\n(i) Identify the pointer states of the system, and (ii) determine how a pointer state initialized with the environment in $|E_0\\rangle$ evolves in time.',
    steps: [
      {
        id: 'ex41-s1',
        title: 'Part (i): Apply the Commutativity Criterion [Ô_S, Ĥ_int] = 0',
        explanation:
          'We seek a system observable $\\hat{O}_S$ such that $[\\hat{O}_S \\otimes \\hat{I}_E, \\hat{x} \\otimes \\hat{E}] = [\\hat{O}_S, \\hat{x}] \\otimes \\hat{E} = 0$. Taking $\\hat{O}_S = \\hat{x}$ (or any smooth function $f(\\hat{x})$) trivially satisfies $[\\hat{x}, \\hat{x}] = 0$. Therefore, the pointer states are the localized position eigenstates $|x\\rangle$ satisfying $\\hat{x}|x\\rangle = x|x\\rangle$.',
        equationLatex:
          '\\big[\\hat{x} \\otimes \\hat{I}_E, \\hat{x} \\otimes \\hat{E}\\big] = [\\hat{x}, \\hat{x}] \\otimes \\hat{E} = 0 \\quad\\Longrightarrow\\quad \\text{pointer basis} = \\{|x\\rangle\\}',
      },
      {
        id: 'ex41-s2',
        title: 'Part (ii): Evolve |x⟩|E₀⟩ Under exp(−i Ĥ_int t / ħ)',
        explanation:
          'Expand the unitary time-evolution operator $\\hat{U}(t) = \\exp(-i\\hat{x}\\otimes\\hat{E}\\,t/\\hbar)$ in a power series and replace $\\hat{x}^n |x\\rangle = x^n |x\\rangle$ inside each term. Because $|x\\rangle$ is an eigenstate of $\\hat{x}$, the system factorizes completely from the environment.',
        equationLatex:
          'e^{-i(\\hat{x}\\otimes\\hat{E})t/\\hbar}|x\\rangle|E_0\\rangle = \\sum_{n=0}^{\\infty} \\frac{1}{n!}\\left(-\\frac{it}{\\hbar}\\right)^n (\\hat{x}^n|x\\rangle)\\otimes(\\hat{E}^n|E_0\\rangle) = |x\\rangle \\otimes e^{-ix\\hat{E}t/\\hbar}|E_0\\rangle \\equiv |x\\rangle|E_x(t)\\rangle',
      },
      {
        id: 'ex41-s3',
        title: 'Physical Interpretation: Localized States Resist Entanglement',
        explanation:
          'Each individual position eigenstate $|x\\rangle$ remains a strict product state $|x\\rangle|E_x(t)\\rangle$ with purity $1$, while any spatial superposition $\\int c(x)|x\\rangle\\,dx$ rapidly entangles into $\\int c(x)|x\\rangle|E_x(t)\\rangle\\,dx$ and loses interference between distinct locations $x \\neq x’$.',
        equationLatex:
          '\\left(\\int c(x)|x\\rangle\\,dx\\right)|E_0\\rangle \\longrightarrow \\int c(x)|x\\rangle|E_x(t)\\rangle\\,dx',
      },
    ],
    solvers: [
      {
        id: 'ex41-sympy',
        label: 'SymPy: Discretized Position-Coupling Pointer Check',
        engine: 'sympy',
        description:
          'Represent discretized positions x1, x2, x3 via a 3-level position operator X_S coupled to an environment qubit sigma_x^(E), verify [X_S, H_int] == 0, and confirm localized states stay unentangled while spatial superpositions decohere.',
        code: `from sympy import kronecker_product as kron
x1, x2, x3, t = symbols('x_1 x_2 x_3 t', real=True)

X_S = Matrix.diag(x1, x2, x3)
H_int = kron(X_S, sx)  # Eq. (4.34) with E = sigma_x

verify("[X_S x I_E, H_int] == 0", comm(kron(X_S, I2), H_int) == zeros(6, 6))

# Exact evolution for E = sigma_x: exp(-i*x_k*t*sigma_x) = cos(x_k*t)*I - i*sin(x_k*t)*sigma_x
def E_k(xk):
    return (cos(xk*t)*I2 - I*sin(xk*t)*sx) * ket0

# Compare localized |x_1>|0>_E vs delocalized (|x_1> + |x_2>)/sqrt(2) |0>_E
e1_vec = Matrix([1, 0, 0])
e2_vec = Matrix([0, 1, 0])

psi_loc_t = kron(e1_vec, E_k(x1))
rho_loc = psi_loc_t * psi_loc_t.H

# Reduced density matrix of S for superposition (|x1>+|x2>)/sqrt(2)
psi_sup_t = (kron(e1_vec, E_k(x1)) + kron(e2_vec, E_k(x2))) / sqrt(2)
rho_sup_SE = psi_sup_t * psi_sup_t.H
rho_sup_S = zeros(3, 3)
for m in range(2):
    em = eye(2)[:, m]
    rho_sup_S += kron(eye(3), em.H) * rho_sup_SE * kron(eye(3), em)
rho_sup_S = simplify(rho_sup_S)

coherence_12 = simplify(rho_sup_S[0, 1])
show_latex("\\\\rho_S^{(12)}(t)", coherence_12)
verify("Superposition coherence decays as cos((x1 - x2)t)/2", simplify(coherence_12 - Rational(1, 2)*cos((x1 - x2)*t)) == 0)
`,
      },
    ],
  },
];
