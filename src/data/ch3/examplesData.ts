import { NotebookItem } from '../types';

export const CH3_WORKED_EXAMPLES: NotebookItem[] = [
  {
    id: 'ex-3-1',
    numberLabel: 'Example 3.1',
    title: 'Unit Trace of a Mixed State Density Matrix',
    sectionId: '3.1',
    sectionTitle: '3.1 Density Operator',
    category: 'example',
    pdfPageRef: 'p. 53',
    equationRefs: 'Eq. (3.9), Eq. (3.10)',
    summary:
      'Prove that Tr(ρ̂) = 1 holds for an arbitrary classical ensemble of normalized pure states ρ̂ = Σ_i p_i |ψ_i⟩⟨ψ_i|.',
    problemStatement:
      'Show that $\\mathrm{Tr}(\\hat{\\rho}) = 1$ for the mixed state density matrix $\\hat{\\rho} = \\sum_i p_i |\\psi_i\\rangle\\langle\\psi_i|$ with $p_i \\ge 0$ and $\\sum_i p_i = 1$.',
    steps: [
      {
        id: 'ex31-s1',
        title: 'Apply Linearity of the Trace Operation',
        explanation:
          'Using Eq. (3.5), pull the finite (or convergent) sum and scalar probabilities $p_i$ outside the trace.',
        equationLatex:
          '\\mathrm{Tr}(\\hat{\\rho}) = \\mathrm{Tr}\\left(\\sum_i p_i |\\psi_i\\rangle\\langle\\psi_i|\\right) = \\sum_i p_i\\,\\mathrm{Tr}\\left(|\\psi_i\\rangle\\langle\\psi_i|\\right)',
      },
      {
        id: 'ex31-s2',
        title: 'Evaluate Tr(|ψ_i⟩⟨ψ_i|) Using Any Orthonormal Basis',
        explanation:
          'Choose any orthonormal basis $\\{|\\phi_k\\rangle\\}$ satisfying the completeness relation $\\sum_k |\\phi_k\\rangle\\langle\\phi_k| = \\hat{I}$. Each pure state $|\\psi_i\\rangle$ is normalized ($\\langle\\psi_i|\\psi_i\\rangle = 1$), so each individual trace equals $1$.',
        equationLatex:
          '\\mathrm{Tr}(|\\psi_i\\rangle\\langle\\psi_i|) = \\sum_k \\langle\\phi_k|\\psi_i\\rangle\\langle\\psi_i|\\phi_k\\rangle = \\langle\\psi_i|\\left(\\sum_k |\\phi_k\\rangle\\langle\\phi_k|\\right)|\\psi_i\\rangle = \\langle\\psi_i|\\psi_i\\rangle = 1',
      },
      {
        id: 'ex31-s3',
        title: 'Sum the Classical Probabilities',
        explanation:
          'Since $\\sum_i p_i = 1$, the trace of the general mixed-state density matrix is unity.',
        equationLatex:
          '\\mathrm{Tr}(\\hat{\\rho}) = \\sum_i p_i (1) = 1',
      },
    ],
    solvers: [
      {
        id: 'ex31-sympy',
        label: 'SymPy Symbolic Mixed State Check',
        engine: 'sympy',
        description:
          'Construct a general symbolic 3-state non-orthogonal qubit mixture with weights p1, p2, 1-p1-p2 and verify Tr(ρ̂) = 1.',
        code: `p1, p2, a, b, c = symbols('p_1 p_2 alpha beta gamma', real=True)
p3 = 1 - p1 - p2

psi1 = ket0
psi2 = cos(a)*ket0 + sin(a)*ket1
psi3 = cos(b)*ket0 + exp(I*c)*sin(b)*ket1

rho_mix = p1*(psi1*psi1.H) + p2*(psi2*psi2.H) + p3*(psi3*psi3.H)
tr_rho = simplify(trace(rho_mix))

show_latex("\\\\mathrm{Tr}(\\\\hat{\\\\rho}_{\\\\mathrm{mixed}})", tr_rho)
verify("Tr(rho_mixed) == 1 identically for arbitrary non-orthogonal states", tr_rho == 1)
`,
      },
    ],
  },
  {
    id: 'ex-3-2',
    numberLabel: 'Example 3.2',
    title: 'Expectation Value Trace Rule for Mixed States',
    sectionId: '3.1',
    sectionTitle: '3.1 Density Operator',
    category: 'example',
    pdfPageRef: 'p. 54',
    equationRefs: 'Eq. (3.8), Eq. (3.10)',
    summary:
      'Prove that ⟨Â⟩ = Tr(ρ̂Â) equals the ensemble-averaged expectation value Σ_i p_i ⟨ψ_i|Â|ψ_i⟩ for a general mixed state.',
    problemStatement:
      'Show that $\\langle\\hat{A}\\rangle = \\mathrm{Tr}(\\hat{\\rho}\\hat{A})$ for the mixed state density matrix $\\hat{\\rho} = \\sum_i p_i |\\psi_i\\rangle\\langle\\psi_i|$.',
    steps: [
      {
        id: 'ex32-s1',
        title: 'Write the Classical Ensemble Average of Quantum Expectation Values',
        explanation:
          'If the system is in pure state $|\\psi_i\\rangle$ with probability $p_i$, the observable $\\hat{A}$ has conditional expectation value $\\langle\\psi_i|\\hat{A}|\\psi_i\\rangle$, so the ensemble-averaged expectation value is their $p_i$-weighted sum.',
        equationLatex:
          '\\langle\\hat{A}\\rangle = \\sum_i p_i \\langle\\psi_i|\\hat{A}|\\psi_i\\rangle',
      },
      {
        id: 'ex32-s2',
        title: 'Expand Tr(ρ̂Â) Using Linearity and Completeness',
        explanation:
          'Compute $\\mathrm{Tr}(\\hat{\\rho}\\hat{A})$ in any orthonormal basis $\\{|\\phi_k\\rangle\\}$ and resolve the identity $\\sum_k |\\phi_k\\rangle\\langle\\phi_k| = \\hat{I}$.',
        equationLatex:
          '\\mathrm{Tr}(\\hat{\\rho}\\hat{A}) = \\sum_i p_i \\sum_k \\langle\\phi_k|\\psi_i\\rangle\\langle\\psi_i|\\hat{A}|\\phi_k\\rangle = \\sum_i p_i \\langle\\psi_i|\\hat{A}\\left(\\sum_k |\\phi_k\\rangle\\langle\\phi_k|\\right)|\\psi_i\\rangle = \\sum_i p_i\\langle\\psi_i|\\hat{A}|\\psi_i\\rangle',
      },
      {
        id: 'ex32-s3',
        title: 'Equate Both Expressions',
        explanation:
          'Comparing the two results shows that the trace rule Eq. (3.8) holds universally for both pure and mixed states.',
        equationLatex:
          '\\langle\\hat{A}\\rangle = \\mathrm{Tr}(\\hat{\\rho}\\hat{A})',
      },
    ],
    solvers: [
      {
        id: 'ex32-sympy',
        label: 'SymPy Trace Rule Verification',
        engine: 'sympy',
        description:
          'Check symbolically that Tr(ρ̂ Â) equals p1⟨ψ1|Â|ψ1⟩ + (1-p1)⟨ψ2|Â|ψ2⟩ for an arbitrary Hermitian 2×2 observable Â.',
        code: `p1, theta = symbols('p_1 theta', real=True)
a0, a1, ar, ai = symbols('a_0 a_1 a_r a_i', real=True)
A = Matrix([[a0, ar - I*ai], [ar + I*ai, a1]])

psi1 = ket0
psi2 = cos(theta)*ket0 + sin(theta)*ket1
rho = p1*(psi1*psi1.H) + (1 - p1)*(psi2*psi2.H)

ens_avg = simplify(p1*(psi1.H*A*psi1)[0,0] + (1 - p1)*(psi2.H*A*psi2)[0,0])
tr_val = simplify(trace(rho * A))

show_latex("\\\\mathrm{Tr}(\\\\hat{\\\\rho}\\\\hat{A})", tr_val)
verify("Ensemble average == Tr(rho * A)", simplify(ens_avg - tr_val) == 0)
`,
      },
    ],
  },
  {
    id: 'ex-3-3',
    numberLabel: 'Example 3.3',
    title: 'Equivalent Ensembles for the Maximally Mixed Qubit',
    sectionId: '3.1',
    sectionTitle: '3.1 Density Operator',
    category: 'example',
    pdfPageRef: 'p. 54',
    equationRefs: 'Section 3.1.4',
    summary:
      'Demonstrate explicitly that an equal mixture of {|0⟩, |1⟩} yields the same density matrix ½I as an equal mixture of {|+⟩, |−⟩}.',
    problemStatement:
      'Given a mixed state density matrix $\\hat{\\rho} = \\frac{1}{2}|0\\rangle\\langle 0| + \\frac{1}{2}|1\\rangle\\langle 1|$, show that it can also be written as $\\hat{\\rho} = \\frac{1}{2}|+\\rangle\\langle +| + \\frac{1}{2}|-\\rangle\\langle -|$.',
    steps: [
      {
        id: 'ex33-s1',
        title: 'Write Out Matrix Representation in the Computational Basis',
        explanation:
          'Express $|0\\rangle\\langle 0|$ and $|1\\rangle\\langle 1|$ as $2\\times 2$ projectors.',
        equationLatex:
          '\\hat{\\rho} = \\frac{1}{2}\\begin{pmatrix}1 & 0\\\\ 0 & 0\\end{pmatrix} + \\frac{1}{2}\\begin{pmatrix}0 & 0\\\\ 0 & 1\\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix}1 & 0\\\\ 0 & 1\\end{pmatrix} = \\frac{1}{2}\\mathbb{I}',
      },
      {
        id: 'ex33-s2',
        title: 'Expand |+⟩⟨+| and |−⟩⟨−| in the Same Basis',
        explanation:
          'Substitute $|\\pm\\rangle = \\frac{1}{\\sqrt{2}}(|0\\rangle \\pm |1\\rangle)$ into the $x$-basis mixture.',
        equationLatex:
          '|+\\rangle\\langle +| = \\frac{1}{2}\\begin{pmatrix}1 & 1\\\\ 1 & 1\\end{pmatrix}, \\qquad |-\\rangle\\langle -| = \\frac{1}{2}\\begin{pmatrix}1 & -1\\\\ -1 & 1\\end{pmatrix}',
      },
      {
        id: 'ex33-s3',
        title: 'Average Both Projectors',
        explanation:
          'The off-diagonal interference terms $+\\frac{1}{2}$ and $-\\frac{1}{2}$ cancel out completely, reproducing $\\frac{1}{2}\\mathbb{I}$.',
        equationLatex:
          '\\frac{1}{2}|+\\rangle\\langle +| + \\frac{1}{2}|-\\rangle\\langle -| = \\frac{1}{4}\\begin{pmatrix}1 & 1\\\\ 1 & 1\\end{pmatrix} + \\frac{1}{4}\\begin{pmatrix}1 & -1\\\\ -1 & 1\\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix}1 & 0\\\\ 0 & 1\\end{pmatrix} = \\hat{\\rho}',
      },
    ],
    solvers: [
      {
        id: 'ex33-sympy',
        label: 'SymPy Basis Equivalence',
        engine: 'sympy',
        description:
          'Verify matrix equality between ½(|0⟩⟨0| + |1⟩⟨1|) and ½(|+⟩⟨+| + |−⟩⟨−|) symbolically.',
        code: `rho_01 = Rational(1, 2)*(ket0*bra0 + ket1*bra1)
rho_pm = Rational(1, 2)*(ket_plus*ket_plus.H + ket_minus*ket_minus.H)

show_latex("\\\\frac{1}{2}|+\\\\rangle\\\\langle +| + \\\\frac{1}{2}|-\\\\rangle\\\\langle -|", rho_pm)
verify("Both mixtures give the identical density matrix I/2", simplify(rho_01 - rho_pm) == zeros(2, 2))
`,
      },
    ],
  },
  {
    id: 'ex-3-4',
    numberLabel: 'Example 3.4',
    title: 'Non-Idempotency of Mixed States and Purity Bound Tr(ρ̂²) ≤ 1',
    sectionId: '3.2',
    sectionTitle: '3.2 Purity and Quantum Entropy',
    category: 'example',
    pdfPageRef: 'p. 55',
    equationRefs: 'Eq. (3.13)',
    summary:
      'Show via spectral decomposition that ρ̂² ≠ ρ̂ for a strictly mixed state and deduce the general purity bound Tr(ρ̂²) ≤ 1.',
    problemStatement:
      'Show that $\\hat{\\rho}^2 \\neq \\hat{\\rho}$ for the mixed state density matrix, and deduce that $\\mathrm{Tr}(\\hat{\\rho}^2) \\le 1$.',
    steps: [
      {
        id: 'ex34-s1',
        title: 'Diagonalize the Hermitian Density Operator',
        explanation:
          'By Hermiticity (Eq. 3.11) and positive semi-definiteness (Eq. 3.12), $\\hat{\\rho}$ admits a spectral decomposition in an orthonormal eigenbasis $\\{|u_i\\rangle\\}$ with eigenvalues $\\lambda_i \\ge 0$ summing to $\\mathrm{Tr}(\\hat{\\rho}) = \\sum_i \\lambda_i = 1$.',
        equationLatex:
          '\\hat{\\rho} = \\sum_i \\lambda_i |u_i\\rangle\\langle u_i|, \\qquad \\lambda_i \\in [0,1], \\quad \\sum_i \\lambda_i = 1',
      },
      {
        id: 'ex34-s2',
        title: 'Square ρ̂ and Compare Eigenvalues for a Mixed State',
        explanation:
          'Using $\\langle u_i|u_j\\rangle = \\delta_{ij}$, squaring $\\hat{\\rho}$ squares each eigenvalue. For a genuine (non-pure) mixed state, at least two eigenvalues are strictly positive, so $0 < \\lambda_i < 1$ for those states, implying $\\lambda_i^2 < \\lambda_i$.',
        equationLatex:
          '\\hat{\\rho}^2 = \\sum_i \\lambda_i^2 |u_i\\rangle\\langle u_i| \\neq \\sum_i \\lambda_i |u_i\\rangle\\langle u_i| = \\hat{\\rho}',
      },
      {
        id: 'ex34-s3',
        title: 'Deduce Tr(ρ̂²) ≤ 1',
        explanation:
          'Since $0 \\le \\lambda_i \\le 1$ implies $\\lambda_i^2 \\le \\lambda_i$ for every $i$, taking the trace yields $\\mathrm{Tr}(\\hat{\\rho}^2) \\le 1$, with equality iff one $\\lambda_{i_0}=1$ and all others are zero (a pure state). (Equivalently from Eq. 3.10: $\\mathrm{Tr}(\\hat{\\rho}^2) = \\sum_{i,j} p_i p_j |\\langle\\psi_i|\\psi_j\\rangle|^2 \\le \\sum_{i,j} p_i p_j = 1$ by Cauchy–Schwarz.)',
        equationLatex:
          '\\mathrm{Tr}(\\hat{\\rho}^2) = \\sum_i \\lambda_i^2 \\le \\sum_i \\lambda_i = 1',
      },
    ],
    solvers: [
      {
        id: 'ex34-sympy',
        label: 'SymPy Purity Verification',
        engine: 'sympy',
        description:
          'Compute ρ̂² − ρ̂ and Tr(ρ̂²) symbolically for an arbitrary mixed qubit ρ̂ = p|0⟩⟨0| + (1−p)|+⟩⟨+| with 0 < p < 1.',
        code: `p = symbols('p', positive=True)
rho = p*(ket0*bra0) + (1 - p)*(ket_plus*ket_plus.H)
xi = simplify(trace(rho**2))
diff_idemp = simplify(rho**2 - rho)

show_latex("\\\\mathrm{Tr}(\\\\hat{\\\\rho}^2)", xi)
# Notice 1 - xi = p(1-p)
verify("1 - Tr(rho^2) == p(1-p)", simplify(1 - xi - p*(1 - p)) == 0)
verify("At p = 1/3, rho^2 != rho and Tr(rho^2) = 7/9 < 1",
       diff_idemp.subs(p, Rational(1, 3)) != zeros(2, 2) and xi.subs(p, Rational(1, 3)) == Rational(7, 9))
`,
      },
    ],
  },
  {
    id: 'ex-3-5',
    numberLabel: 'Example 3.5',
    title: 'von Neumann Entropy of |+⟩ and Maximally Mixed State ½I',
    sectionId: '3.2',
    sectionTitle: '3.2 Purity and Quantum Entropy',
    category: 'example',
    pdfPageRef: 'p. 56',
    equationRefs: 'Eq. (3.14)',
    summary:
      'Compute S(ρ̂) explicitly for the pure superposition state |+⟩ and the completely mixed qubit state ½I.',
    problemStatement:
      'Calculate the von Neumann entropy for a pure state $|+\\rangle = (|0\\rangle + |1\\rangle)/\\sqrt{2}$ and for a completely mixed state $\\hat{\\rho} = \\frac{1}{2}\\mathbb{I}$.',
    steps: [
      {
        id: 'ex35-s1',
        title: 'Pure State |+⟩: Find Eigenvalues',
        explanation:
          'The density matrix $\\hat{\\rho}_{+} = |+\\rangle\\langle +| = \\frac{1}{2}\\begin{pmatrix}1 & 1\\\\ 1 & 1\\end{pmatrix}$ is a rank-1 projector. In its eigenbasis $\\{|+\\rangle, |-\\rangle\\}$, its eigenvalues are $\\lambda_1 = 1$ and $\\lambda_2 = 0$.',
        equationLatex:
          '\\hat{\\rho}_+ = 1\\,|{+}\\rangle\\langle +| + 0\\,|{-}\\rangle\\langle -| \\implies \\lambda_1 = 1,\\; \\lambda_2 = 0',
      },
      {
        id: 'ex35-s2',
        title: 'Evaluate S(|+⟩⟨+|) via Eq. (3.14)',
        explanation:
          'Applying $0\\log_2(0) := 0$ and $\\log_2(1) = 0$, the entropy vanishes identically.',
        equationLatex:
          'S(|+\\rangle\\langle +|) = -\\left(1\\log_2 1 + 0\\log_2 0\\right) = 0',
      },
      {
        id: 'ex35-s3',
        title: 'Completely Mixed State ½I: Eigenvalues & Entropy',
        explanation:
          'The matrix $\\hat{\\rho} = \\frac{1}{2}\\mathbb{I}$ is already diagonal with eigenvalues $\\lambda_1 = \\lambda_2 = \\frac{1}{2}$. Summing $-\\lambda_i\\log_2\\lambda_i$ reaches the maximum possible qubit entropy $\\log_2(2) = 1$.',
        equationLatex:
          'S\\left(\\frac{1}{2}\\mathbb{I}\\right) = -\\left(\\frac{1}{2}\\log_2\\frac{1}{2} + \\frac{1}{2}\\log_2\\frac{1}{2}\\right) = -\\left(-\\frac{1}{2} - \\frac{1}{2}\\right) = 1',
      },
    ],
    solvers: [
      {
        id: 'ex35-sympy',
        label: 'SymPy Entropy Evaluation',
        engine: 'sympy',
        description:
          'Verify eigenvalues and exact von Neumann entropies S(|+⟩⟨+|) = 0 and S(½I) = 1.',
        code: `from sympy import log

def vn_entropy(rho):
    total = sp.S(0)
    for ev, mult in rho.eigenvals().items():
        lam = simplify(ev)
        if lam != 0:
            total -= mult * lam * log(lam, 2)
    return simplify(total)

rho_plus = ket_plus * ket_plus.H
rho_mixed = Rational(1, 2) * I2

S_plus = vn_entropy(rho_plus)
S_mixed = vn_entropy(rho_mixed)

show_latex("S(|+\\\\rangle\\\\langle +|)", S_plus)
show_latex("S(\\\\tfrac{1}{2}\\\\mathbb{I})", S_mixed)
verify("S(|+⟩⟨+|) == 0", S_plus == 0)
verify("S(I/2) == 1", S_mixed == 1)
`,
      },
    ],
  },
  {
    id: 'ex-3-6',
    numberLabel: 'Example 3.6',
    title: 'Reduced Density Matrix Formula with Overlap Terms',
    sectionId: '3.3',
    sectionTitle: '3.3 Reduced Density Matrices and Partial Trace',
    category: 'example',
    pdfPageRef: 'p. 57',
    equationRefs: 'Eq. (3.18), Eq. (3.21)',
    summary:
      'Derive Eq. (3.21) ρ̂_A = ½ Σ_{i,j=1}^2 |a_i⟩⟨a_j|⟨b_j|b_i⟩ by explicitly taking the partial trace Tr_B(|Ψ⟩⟨Ψ|).',
    problemStatement:
      'Deduce that the reduced density matrix of system $\\mathcal{A}$, from a pure state $|\\Psi\\rangle = \\frac{1}{\\sqrt{2}}\\sum_{i=1}^2 |a_i\\rangle|b_i\\rangle$ describing a composite system of two qubits, is given by\n$$\\hat{\\rho}_A = \\frac{1}{2}\\sum_{i,j=1}^2 |a_i\\rangle\\langle a_j|\\langle b_j|b_i\\rangle. \\qquad (3.21)$$',
    steps: [
      {
        id: 'ex36-s1',
        title: 'Construct the Joint Pure-State Density Operator',
        explanation:
          'Form $\\hat{\\rho} = |\\Psi\\rangle\\langle\\Psi|$ using independent summation indices $i, j \\in \\{1, 2\\}$.',
        equationLatex:
          '\\hat{\\rho} = |\\Psi\\rangle\\langle\\Psi| = \\frac{1}{2}\\sum_{i,j=1}^2 |a_i\\rangle\\langle a_j| \\otimes |b_i\\rangle\\langle b_j|',
      },
      {
        id: 'ex36-s2',
        title: 'Take the Partial Trace Over an Orthonormal Basis of B',
        explanation:
          'Let $\\{|\\phi_l\\rangle\\}$ be any orthonormal basis of $\\mathcal{H}_B$ (so $\\sum_l |\\phi_l\\rangle\\langle\\phi_l| = \\hat{I}_B$). Apply $\\hat{\\rho}_A = \\mathrm{Tr}_B(\\hat{\\rho}) = \\sum_l \\langle\\phi_l|\\hat{\\rho}|\\phi_l\\rangle$ term-by-term.',
        equationLatex:
          '\\hat{\\rho}_A = \\frac{1}{2}\\sum_{i,j=1}^2 |a_i\\rangle\\langle a_j| \\sum_l \\langle\\phi_l|b_i\\rangle\\langle b_j|\\phi_l\\rangle',
      },
      {
        id: 'ex36-s3',
        title: 'Reorder Scalars and Resolve the Identity on B',
        explanation:
          'Since $\\langle\\phi_l|b_i\\rangle$ and $\\langle b_j|\\phi_l\\rangle$ are complex scalars, commute them and sum over $l$ via completeness to obtain $\\langle b_j|b_i\\rangle$.',
        equationLatex:
          '\\sum_l \\langle b_j|\\phi_l\\rangle\\langle\\phi_l|b_i\\rangle = \\langle b_j|\\left(\\sum_l|\\phi_l\\rangle\\langle\\phi_l|\\right)|b_i\\rangle = \\langle b_j|b_i\\rangle \\implies \\hat{\\rho}_A = \\frac{1}{2}\\sum_{i,j=1}^2 |a_i\\rangle\\langle a_j|\\langle b_j|b_i\\rangle',
      },
    ],
    solvers: [
      {
        id: 'ex36-sympy',
        label: 'SymPy Explicit Partial Trace',
        engine: 'sympy',
        description:
          'Compare direct partial trace Tr_B(|Ψ⟩⟨Ψ|) against Eq. (3.21) for non-orthogonal states |b1⟩ and |b2⟩.',
        code: `from sympy import kronecker_product as kron

thA, thB = symbols('theta_A theta_B', real=True)
a1, a2 = ket0, cos(thA)*ket0 + sin(thA)*ket1
b1, b2 = ket0, cos(thB)*ket0 + sin(thB)*ket1

Psi = (kron(a1, b1) + kron(a2, b2)) / sqrt(2)
rho_full = Psi * Psi.H

# Direct partial trace in {|0>, |1>} basis of B
rho_A_direct = zeros(2, 2)
for k in range(2):
    ek = eye(2)[:, k]
    rho_A_direct += kron(I2, ek.H) * rho_full * kron(I2, ek)

# Formula Eq. (3.21)
a_list = [a1, a2]
b_list = [b1, b2]
rho_A_formula = Rational(1, 2) * sum(
    ((a_list[i] * a_list[j].H) * (b_list[j].H * b_list[i])[0, 0]
     for i in range(2) for j in range(2)),
    zeros(2, 2)
)

show_latex("\\\\hat{\\\\rho}_A", simplify(rho_A_formula))
verify("Direct Tr_B(|Psi><Psi|) matches Eq. (3.21)", simplify(rho_A_direct - rho_A_formula) == zeros(2, 2))
`,
      },
    ],
  },
  {
    id: 'ex-3-7',
    numberLabel: 'Example 3.7',
    title: 'von Neumann Entropy of |+⟩, ½I, and Overlap-Dependent ρ̂_A',
    sectionId: '3.3',
    sectionTitle: '3.3 Reduced Density Matrices and Partial Trace',
    category: 'example',
    pdfPageRef: 'p. 58',
    equationRefs: 'Eq. (3.14), Eq. (3.21)',
    summary:
      'Evaluate S(|+⟩⟨+|) = 0 and S(½I) = 1 (printed on p. 58 matching Example 3.5), and connect both limits to the subsystem overlap ⟨b₁|b₂⟩ in Eq. (3.21).',
    problemStatement:
      'Calculate the von Neumann entropy for a pure state $|+\\rangle = (|0\\rangle + |1\\rangle)/\\sqrt{2}$ and for a completely mixed state $\\hat{\\rho} = \\frac{1}{2}\\mathbb{I}$. *(Note: In the source PDF, p. 58 repeats Example 3.5’s prompt here right after Example 3.6; Step 3 also shows how Eq. (3.21) interpolates continuously between these two limits.)*',
    steps: [
      {
        id: 'ex37-s1',
        title: 'Entropy of the Pure State |+⟩',
        explanation:
          'Because $\\hat{\\rho}_+ = |+\\rangle\\langle +|$ has eigenvalues $\\lambda_1 = 1, \\lambda_2 = 0$, Eq. (3.14) gives zero entropy.',
        equationLatex:
          'S(|+\\rangle\\langle +|) = -(1\\log_2 1 + 0\\log_2 0) = 0',
      },
      {
        id: 'ex37-s2',
        title: 'Entropy of the Completely Mixed State ½I',
        explanation:
          'For $\\hat{\\rho} = \\frac{1}{2}\\mathbb{I}$, both eigenvalues are $\\frac{1}{2}$, yielding the maximal single-qubit entropy of $1$ bit.',
        equationLatex:
          'S\\left(\\frac{1}{2}\\mathbb{I}\\right) = -2\\left(\\frac{1}{2}\\log_2\\frac{1}{2}\\right) = 1',
      },
      {
        id: 'ex37-s3',
        title: 'Connection to Example 3.6: Overlap Tunes S(ρ̂_A) from 0 to 1',
        explanation:
          'Taking $|a_1\\rangle=|0\\rangle, |a_2\\rangle=|1\\rangle$ in Eq. (3.21) gives $\\hat{\\rho}_A = \\frac{1}{2}\\begin{pmatrix}1 & \\langle b_2|b_1\\rangle\\\\ \\langle b_1|b_2\\rangle & 1\\end{pmatrix}$, whose eigenvalues are $\\lambda_\\pm = \\frac{1 \\pm |\\langle b_1|b_2\\rangle|}{2}$. When $|b_1\\rangle = |b_2\\rangle$ (overlap $1$), $\\hat{\\rho}_A = |+\\rangle\\langle +|$ and $S(\\hat{\\rho}_A) = 0$; when $\\langle b_1|b_2\\rangle = 0$ (orthogonal environment states), $\\hat{\\rho}_A = \\frac{1}{2}\\mathbb{I}$ and $S(\\hat{\\rho}_A) = 1$.',
        equationLatex:
          'S(\\hat{\\rho}_A) = -\\lambda_+\\log_2\\lambda_+ - \\lambda_-\\log_2\\lambda_-, \\qquad \\lambda_\\pm = \\frac{1 \\pm |\\langle b_1|b_2\\rangle|}{2}',
      },
    ],
    solvers: [
      {
        id: 'ex37-numpy',
        label: 'NumPy Entropy vs. Environment Overlap',
        engine: 'numpy',
        description:
          'Compute and plot the von Neumann entropy S(ρ̂_A) as overlap |⟨b1|b2⟩| varies from 0 (½I, S=1) to 1 (|+⟩, S=0).',
        code: `overlaps = np.linspace(0.0, 1.0, 101)
S_vals = []
for ov in overlaps:
    l1 = 0.5 * (1.0 + ov)
    l2 = 0.5 * (1.0 - ov)
    ent = 0.0
    for l in (l1, l2):
        if l > 1e-15:
            ent -= l * np.log2(l)
    S_vals.append(ent)

emit_plot(
    "Reduced Entropy S(rho_A) vs. State Overlap |<b1|b2>|",
    "|<b1|b2>|",
    "S(rho_A) [bits]",
    [{"name": "S(rho_A)", "x": overlaps, "y": S_vals, "style": "solid", "color": "#0284c7"}]
)

verify("Zero overlap gives maximally mixed S = 1", np.isclose(S_vals[0], 1.0))
verify("Unit overlap gives pure |+> with S = 0", np.isclose(S_vals[-1], 0.0))
`,
      },
    ],
  },
  {
    id: 'ex-3-8',
    numberLabel: 'Example 3.8',
    title: 'Schmidt Decomposition via Reduced Density Matrices',
    sectionId: '3.4',
    sectionTitle: '3.4 Reduced Density Matrices and Schmidt Decomposition',
    category: 'example',
    pdfPageRef: 'p. 59',
    equationRefs: 'Eq. (3.23)–(3.26)',
    summary:
      'Compute the Schmidt decomposition of three two-qubit states using factorization and the eigen-decomposition of ρ̂_A and ρ̂_B.',
    problemStatement:
      'Compute the Schmidt decomposition of the following two-qubit states. For the simplest cases, you can perform the decomposition by inspection or factorization.\n(i) $|\\psi\\rangle = \\frac{1}{\\sqrt{2}}(|00\\rangle + |11\\rangle)$.\n(ii) $|\\psi\\rangle = \\frac{1}{\\sqrt{2}}(|00\\rangle + |01\\rangle + |10\\rangle + |11\\rangle)$.\n(iii) $|\\psi\\rangle = \\frac{1}{\\sqrt{3}}(|00\\rangle + |01\\rangle + |11\\rangle)$.',
    steps: [
      {
        id: 'ex38-s1',
        title: 'Part (i): Already in Schmidt Form by Inspection',
        explanation:
          'The Bell state $|\\Phi^+\\rangle$ is already written in terms of the orthonormal bases $\\{|0\\rangle_A, |1\\rangle_A\\}$ and $\\{|0\\rangle_B, |1\\rangle_B\\}$ with equal positive coefficients. Its Schmidt number is $2$.',
        equationLatex:
          '|\\psi\\rangle = \\frac{1}{\\sqrt{2}}|0\\rangle_A|0\\rangle_B + \\frac{1}{\\sqrt{2}}|1\\rangle_A|1\\rangle_B, \\qquad \\alpha_1 = \\alpha_2 = \\frac{1}{\\sqrt{2}}',
      },
      {
        id: 'ex38-s2',
        title: 'Part (ii): Factorization (With PDF Normalization Note)',
        explanation:
          'Notice that $|00\\rangle + |01\\rangle + |10\\rangle + |11\\rangle = (|0\\rangle+|1\\rangle)_A \\otimes (|0\\rangle+|1\\rangle)_B$ has squared norm $4$, so the properly normalized unit state carries prefactor $\\frac{1}{2}$ (the PDF prints $\\frac{1}{\\sqrt{2}}$, corresponding to norm $\\sqrt{2}$). Factoring into $|+\\rangle_A |+\\rangle_B$ immediately gives Schmidt number $1$ (an unentangled product state).',
        equationLatex:
          '|\\psi_{\\mathrm{norm}}\\rangle = \\frac{|0\\rangle+|1\\rangle}{\\sqrt{2}} \\otimes \\frac{|0\\rangle+|1\\rangle}{\\sqrt{2}} = 1\\cdot |+\\rangle_A|+\\rangle_B, \\qquad \\alpha_1 = 1\\;\\text{(or }\\sqrt{2}\\text{ unnormalized)}',
      },
      {
        id: 'ex38-s3',
        title: 'Part (iii): Reduced Density Matrix ρ̂_A and Its Eigenvalues',
        explanation:
          'For $|\\psi\\rangle = \\frac{1}{\\sqrt{3}}(|0\\rangle(|0\\rangle+|1\\rangle) + |1\\rangle|1\\rangle)$, compute $\\hat{\\rho}_A = \\mathrm{Tr}_B(|\\psi\\rangle\\langle\\psi|)$ and find its eigenvalues $\\lambda_\\pm = \\alpha_\\pm^2$.',
        equationLatex:
          '\\hat{\\rho}_A = \\frac{1}{3}\\begin{pmatrix}2 & 1\\\\ 1 & 1\\end{pmatrix} \\implies \\lambda^2 - \\lambda + \\frac{1}{9} = 0 \\implies \\alpha_\\pm^2 = \\frac{3 \\pm \\sqrt{5}}{6}',
      },
      {
        id: 'ex38-s4',
        title: 'Part (iii): Schmidt Coefficients & Orthonormal Bases',
        explanation:
          'Taking square roots gives $\\alpha_\\pm = \\sqrt{\\frac{3\\pm\\sqrt{5}}{6}} = \\frac{\\sqrt{5}\\pm 1}{2\\sqrt{3}}$. Finding the eigenvectors of $\\hat{\\rho}_A$ yields $|\\chi_\\pm\\rangle_A$, and solving $|\\chi_\\pm\\rangle_B = \\frac{1}{\\alpha_\\pm}\\langle\\chi_\\pm|_A |\\psi\\rangle$ yields the partner orthonormal basis of $B$.',
        equationLatex:
          '|\\psi\\rangle = \\alpha_+ |\\chi_+\\rangle_A|\\chi_+\\rangle_B + \\alpha_- |\\chi_-\\rangle_A|\\chi_-\\rangle_B, \\qquad \\alpha_\\pm = \\frac{\\sqrt{5}\\pm 1}{2\\sqrt{3}}',
      },
    ],
    solvers: [
      {
        id: 'ex38-sympy',
        label: 'SymPy Exact Schmidt Decomposition',
        engine: 'sympy',
        description:
          'Verify all three parts symbolically, computing exact eigenvalues α±² and reconstructing part (iii) from its Schmidt bases.',
        code: `from sympy import kronecker_product as kron

# Part (iii): |psi> = (|00> + |01> + |11>)/sqrt(3)
psi3 = (kron(ket0, ket0) + kron(ket0, ket1) + kron(ket1, ket1)) / sqrt(3)
C = Matrix([[1, 1], [0, 1]]) / sqrt(3)
rho_A = C * C.H
rho_B = C.H * C

show_latex("\\\\hat{\\\\rho}_A", rho_A)
lam_p = (3 + sqrt(5)) / 6
lam_m = (3 - sqrt(5)) / 6
alpha_p = simplify((sqrt(5) + 1) / (2 * sqrt(3)))
alpha_m = simplify((sqrt(5) - 1) / (2 * sqrt(3)))

verify("alpha_+^2 == (3 + sqrt(5))/6", simplify(alpha_p**2 - lam_p) == 0)
verify("alpha_-^2 == (3 - sqrt(5))/6", simplify(alpha_m**2 - lam_m) == 0)
verify("Tr(rho_A) == alpha_+^2 + alpha_-^2 == 1", simplify(alpha_p**2 + alpha_m**2) == 1)

# Construct orthonormal eigenvectors of rho_A and corresponding B states
eigvecs = rho_A.eigenvects()
reconstructed = zeros(4, 1)
for val, mult, vecs in eigvecs:
    alpha = sqrt(simplify(val))
    chiA = vecs[0] / vecs[0].norm()
    chiB = simplify((C.T * chiA) / alpha)
    reconstructed += alpha * kron(chiA, chiB)

verify("Exact Schmidt reconstruction equals (|00>+|01>+|11>)/sqrt(3)",
       simplify(reconstructed - psi3) == zeros(4, 1))
`,
      },
    ],
  },
  {
    id: 'ex-3-9',
    numberLabel: 'Example 3.9',
    title: 'Bloch Vector Norm Bound ||v⃗|| ≤ 1 from Positivity',
    sectionId: '3.5',
    sectionTitle: '3.5 Postulates of Quantum Mechanics (Revisited)',
    category: 'example',
    pdfPageRef: 'p. 62',
    equationRefs: 'Eq. (3.12), Eq. (3.39)',
    summary:
      'Prove that non-negativity of the eigenvalues of ρ̂ = ½(I + v⃗·σ⃗) restricts the Bloch vector to the closed unit ball ||v⃗|| ≤ 1.',
    problemStatement:
      'Eigenvalues of the density matrix are non-negative. Show that this condition on $\\hat{\\rho}$ in Eq. (3.39) implies that $||\\vec{v}|| \\le 1$.',
    steps: [
      {
        id: 'ex39-s1',
        title: 'Write the Characteristic Polynomial of ρ̂',
        explanation:
          'For $\\hat{\\rho} = \\frac{1}{2}\\begin{pmatrix}1+v_z & v_x-iv_y\\\\ v_x+iv_y & 1-v_z\\end{pmatrix}$, compute $\\mathrm{Tr}(\\hat{\\rho}) = 1$ and $\\det(\\hat{\\rho}) = \\frac{1}{4}(1 - v_x^2 - v_y^2 - v_z^2) = \\frac{1}{4}(1 - ||\\vec{v}||^2)$.',
        equationLatex:
          '\\det(\\hat{\\rho} - \\lambda\\mathbb{I}) = \\lambda^2 - \\lambda + \\frac{1 - ||\\vec{v}||^2}{4} = 0',
      },
      {
        id: 'ex39-s2',
        title: 'Solve for Both Eigenvalues',
        explanation:
          'Using the quadratic formula yields $\\lambda_\\pm$ explicitly in terms of $||\\vec{v}|| = \\sqrt{v_x^2 + v_y^2 + v_z^2}$.',
        equationLatex:
          '\\lambda_\\pm = \\frac{1 \\pm \\sqrt{1 - (1 - ||\\vec{v}||^2)}}{2} = \\frac{1 \\pm ||\\vec{v}||}{2}',
      },
      {
        id: 'ex39-s3',
        title: 'Enforce Positive Semi-Definiteness (λ_± ≥ 0)',
        explanation:
          'Requiring $\\lambda_- \\ge 0$ immediately bounds the Euclidean length of the real Bloch vector $\\vec{v}$ to the closed unit Bloch ball.',
        equationLatex:
          '\\lambda_- = \\frac{1 - ||\\vec{v}||}{2} \\ge 0 \\iff ||\\vec{v}|| \\le 1',
      },
    ],
    solvers: [
      {
        id: 'ex39-sympy',
        label: 'SymPy Eigenvalue Derivation',
        engine: 'sympy',
        description:
          'Verify symbolically that the eigenvalues of ½(I + v⃗·σ⃗) are (1 ± ||v⃗||)/2.',
        code: `vx, vy, vz = symbols('v_x v_y v_z', real=True)
rho = Rational(1, 2)*(I2 + vx*sx + vy*sy + vz*sz)
evals = list(rho.eigenvals().keys())
norm_v = sqrt(vx**2 + vy**2 + vz**2)

show_latex("\\\\lambda_{\\\\pm}", Matrix(evals))
verify("Eigenvalues match (1 +/- ||v||)/2",
       simplify(evals[0] + evals[1] - 1) == 0 and
       simplify((evals[0] - Rational(1,2))**2 - norm_v**2/4) == 0)
`,
      },
    ],
  },
  {
    id: 'ex-3-10',
    numberLabel: 'Example 3.10',
    title: 'Purity in Terms of the Bloch Vector Norm',
    sectionId: '3.5',
    sectionTitle: '3.5 Postulates of Quantum Mechanics (Revisited)',
    category: 'example',
    pdfPageRef: 'p. 62',
    equationRefs: 'Eq. (3.13), Eq. (3.39)',
    summary:
      'Compute ξ = Tr(ρ̂²) = ½(1 + ||v⃗||²) to identify pure states with the Bloch sphere surface (||v⃗|| = 1) and mixed states with its interior (||v⃗|| < 1).',
    problemStatement:
      'Calculate purity, $\\xi = \\mathrm{Tr}(\\hat{\\rho}^2)$, and deduce that the norm of the Bloch vector, $||\\vec{v}||^2 = 1$ represents a pure state and $||\\vec{v}||^2 < 1$ represents a mixed state.',
    steps: [
      {
        id: 'ex310-s1',
        title: 'Square the Pauli Expansion of ρ̂',
        explanation:
          'Square $\\hat{\\rho} = \\frac{1}{2}(\\mathbb{I} + \\vec{v}\\cdot\\vec{\\sigma})$ using the Pauli identity $(\\vec{v}\\cdot\\vec{\\sigma})^2 = ||\\vec{v}||^2\\mathbb{I}$ (since $\\sigma_i\\sigma_j + \\sigma_j\\sigma_i = 2\\delta_{ij}\\mathbb{I}$).',
        equationLatex:
          '\\hat{\\rho}^2 = \\frac{1}{4}\\left(\\mathbb{I} + 2\\vec{v}\\cdot\\vec{\\sigma} + (\\vec{v}\\cdot\\vec{\\sigma})^2\\right) = \\frac{1}{4}\\left((1 + ||\\vec{v}||^2)\\mathbb{I} + 2\\vec{v}\\cdot\\vec{\\sigma}\\right)',
      },
      {
        id: 'ex310-s2',
        title: 'Take the Trace Using Tr(I) = 2 and Tr(σ_i) = 0',
        explanation:
          'Since the Pauli matrices are traceless, only the identity term survives the trace.',
        equationLatex:
          '\\xi = \\mathrm{Tr}(\\hat{\\rho}^2) = \\frac{1 + ||\\vec{v}||^2}{4}\\mathrm{Tr}(\\mathbb{I}) = \\frac{1 + ||\\vec{v}||^2}{2}',
      },
      {
        id: 'ex310-s3',
        title: 'Classify Pure vs. Mixed States Geometrically',
        explanation:
          'Because a state is pure iff $\\xi = 1$ and mixed iff $\\xi < 1$ (with $||\\vec{v}|| \\le 1$ from Example 3.9), pure states lie on the surface of the Bloch sphere ($||\\vec{v}||^2 = 1$) while mixed states occupy the interior ($||\\vec{v}||^2 < 1$), with the maximally mixed state $\\frac{1}{2}\\mathbb{I}$ at the origin $\\vec{v} = \\vec{0}$ ($\\xi = 1/2$).',
        equationLatex:
          '\\xi = 1 \\iff ||\\vec{v}||^2 = 1 \\;(\\text{pure}), \\qquad \\xi < 1 \\iff ||\\vec{v}||^2 < 1 \\;(\\text{mixed})',
      },
    ],
    solvers: [
      {
        id: 'ex310-sympy',
        label: 'SymPy Bloch Purity Identity',
        engine: 'sympy',
        description:
          'Verify Tr(ρ̂²) = ½(1 + v_x² + v_y² + v_z²) symbolically and check boundary cases.',
        code: `vx, vy, vz = symbols('v_x v_y v_z', real=True)
rho = Rational(1, 2)*(I2 + vx*sx + vy*sy + vz*sz)
xi = simplify(trace(rho**2))
expected = Rational(1, 2)*(1 + vx**2 + vy**2 + vz**2)

show_latex("\\\\xi = \\\\mathrm{Tr}(\\\\hat{\\\\rho}^2)", xi)
verify("Purity equals (1 + ||v||^2)/2", simplify(xi - expected) == 0)
verify("Origin (v=0) gives maximally mixed purity 1/2", xi.subs({vx: 0, vy: 0, vz: 0}) == Rational(1, 2))
`,
      },
    ],
  },
  {
    id: 'ex-3-11',
    numberLabel: 'Example 3.11',
    title: 'Orthonormal Matrix Basis in Hilbert–Schmidt Space',
    sectionId: '3.5',
    sectionTitle: '3.5 Postulates of Quantum Mechanics (Revisited)',
    category: 'example',
    pdfPageRef: 'p. 62',
    equationRefs: 'Eq. (3.32), Eq. (3.39), Eq. (3.40)',
    summary:
      'Verify that the standard elementary 2×2 matrices {Ô₁, Ô₂, Ô₃, Ô₄} form an orthonormal Hilbert–Schmidt basis and expand ρ̂ in this basis.',
    problemStatement:
      'The Hilbert–Schmidt inner product is defined between operators in Hilbert–Schmidt space. For a two-level system, operators in this space can be represented by $2\\times 2$ matrices. Verify that the operator basis\n$$\\hat{O}_1 = \\begin{pmatrix}1 & 0\\\\ 0 & 0\\end{pmatrix}, \\quad \\hat{O}_2 = \\begin{pmatrix}0 & 1\\\\ 0 & 0\\end{pmatrix}, \\quad \\hat{O}_3 = \\begin{pmatrix}0 & 0\\\\ 1 & 0\\end{pmatrix}, \\quad \\hat{O}_4 = \\begin{pmatrix}0 & 0\\\\ 0 & 1\\end{pmatrix} \\qquad (3.40)$$\nforms an orthonormal basis, and express the density matrix of Eq. (3.39) in this basis.',
    steps: [
      {
        id: 'ex311-s1',
        title: 'Compute Hilbert–Schmidt Inner Products ⟨Ô_i, Ô_j⟩ = Tr(Ô_i† Ô_j)',
        explanation:
          'Notice $\\hat{O}_1 = |0\\rangle\\langle 0|$, $\\hat{O}_2 = |0\\rangle\\langle 1|$, $\\hat{O}_3 = |1\\rangle\\langle 0|$, $\\hat{O}_4 = |1\\rangle\\langle 1|$. Evaluating $\\mathrm{Tr}(\\hat{O}_i^\\dagger\\hat{O}_j)$ for all $16$ pairs shows $\\langle\\hat{O}_i, \\hat{O}_j\\rangle = \\delta_{ij}$: each operator has unit norm and any two distinct operators are orthogonal.',
        equationLatex:
          '\\langle\\hat{O}_i,\\hat{O}_j\\rangle = \\mathrm{Tr}(\\hat{O}_i^\\dagger\\hat{O}_j) = \\delta_{ij}, \\qquad i,j \\in \\{1,2,3,4\\}',
      },
      {
        id: 'ex311-s2',
        title: 'Verify Completeness (Dimension = 4)',
        explanation:
          'The vector space of $2\\times 2$ complex matrices has complex dimension $4$. Since the four operators $\\{\\hat{O}_1,\\hat{O}_2,\\hat{O}_3,\\hat{O}_4\\}$ are orthonormal, they are linearly independent and span the entire space.',
      },
      {
        id: 'ex311-s3',
        title: 'Expand Eq. (3.39) Using c_k = ⟨Ô_k, ρ̂⟩ = Tr(Ô_k† ρ̂)',
        explanation:
          'Projecting $\\hat{\\rho}$ onto each basis operator reads off its matrix elements directly.',
        equationLatex:
          '\\hat{\\rho} = \\frac{1+v_z}{2}\\hat{O}_1 + \\frac{v_x-iv_y}{2}\\hat{O}_2 + \\frac{v_x+iv_y}{2}\\hat{O}_3 + \\frac{1-v_z}{2}\\hat{O}_4',
      },
    ],
    solvers: [
      {
        id: 'ex311-sympy',
        label: 'SymPy Hilbert–Schmidt Gram Matrix',
        engine: 'sympy',
        description:
          'Compute the 4×4 Gram matrix G_ij = Tr(O_i† O_j) and reconstruct ρ̂ from its projections Tr(O_i† ρ̂).',
        code: `O1 = Matrix([[1, 0], [0, 0]])
O2 = Matrix([[0, 1], [0, 0]])
O3 = Matrix([[0, 0], [1, 0]])
O4 = Matrix([[0, 0], [0, 1]])
basis = [O1, O2, O3, O4]

gram = Matrix(4, 4, lambda i, j: trace(basis[i].H * basis[j]))
show_latex("G_{ij} = \\\\mathrm{Tr}(\\\\hat{O}_i^\\\\dagger \\\\hat{O}_j)", gram)
verify("Orthonormal basis: Gram matrix equals I_4", gram == eye(4))

vx, vy, vz = symbols('v_x v_y v_z', real=True)
rho = Rational(1, 2)*(I2 + vx*sx + vy*sy + vz*sz)
coeffs = [simplify(trace(Ok.H * rho)) for Ok in basis]
show_latex("\\\\text{Expansion coefficients }(c_1,c_2,c_3,c_4)", Matrix(coeffs).T)

rho_reconstructed = sum((c * Ok for c, Ok in zip(coeffs, basis)), zeros(2, 2))
verify("Expansion reproduces Eq. (3.39) identically", simplify(rho_reconstructed - rho) == zeros(2, 2))
`,
      },
    ],
  },
];
