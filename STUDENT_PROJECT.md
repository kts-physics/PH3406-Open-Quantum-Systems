# PH3406 Open Quantum Systems — "Student as Builder" Project Guide

- **Weight:** 40% of final course grade (`100` points total)
- **Format:** Individual project (**Weeks 8–13** build + **Week 14** oral presentation & peer review)
- **Faculty Exemplar:** [Live Notebooks](https://kts-physics.github.io/PH3406-Open-Quantum-Systems/) · [GitHub Repository (`README.md` & `AI_USE_LOG.md`)](https://github.com/kts-physics/PH3406-Open-Quantum-Systems)

---

## Why You Are Doing This Project

Like you, I am actively exploring how to use AI while keeping **human agency** intact. Like many educators and researchers, I have been cautious about becoming overly reliant on AI, yet I also see its tremendous potential for creating, experimenting, and building real tools.

In my view, technology functions as a **lever**—an idea rooted in social determinism: technology amplifies existing human intention and capacity rather than dictating them. If you are inclined to learn and know *how* to learn, technology (in whatever form) will amplify that intention and capacity. If you hand over your thinking to it, it amplifies passivity instead.

Using AI responsibly also requires confronting its real ethical concerns and harms rather than ignoring them:
- **Environmental damage:** Frontier AI infrastructure consumes significant land, water, and electricity.
- **Intellectual property & labor:** Foundation models rely on large-scale training data with unresolved intellectual property theft concerns, alongside broader job displacement.
- **Cognitive offloading, loss of agency & "neverskilling":** Outsourcing struggle too early can prevent learners from ever acquiring foundational technical and physical judgment in the first place.

That is why this project pairs AI-assisted building with strict accountability: you verify every claim against independent checks, separate human from AI contributions in `AI_USE_LOG.md` (including estimating the carbon footprint of your AI usage), and defend your work live without AI.

---

## 1. Overview & Project Theme

In this project, you step into the role of **builder**: you identify a physics, computational, or research-workflow problem connected to **Open Quantum Systems**, design a working tool/simulation/notebook/webpage to address it, verify it against independent checks, and document your human–AI collaboration transparently.

Your topic may be **directly** or **indirectly** related to open quantum systems:
- **Direct topics:** Lindblad master equations, decoherence/einselection, CPTP/Kraus channels, quantum state/process tomography, Bell/CHSH tests, or Bloch-sphere/entanglement explorers.
- **Indirect topics:** Tools supporting research or learning in adjacent quantum hardware/theory areas—for example, scraping paper links to build an interactive **knowledge tree** around keywords such as *spin qubits*, *exchange interaction*, or *non-Markovian dynamics*, or analyzing noisy qubit/measurement datasets—provided your **1-page plan** explicitly states how course ideas anchor your design.

AI tools (coding agents and assistants) are **encouraged** throughout the build. However, you remain responsible for the physical model, the verification checks, and explaining every design choice live.

---

## 2. Intended Learning Goals

*Note: These intended learning goals are not meant to be assessment items; your actual learning outcomes may differ depending on the specific project you choose to build.*

### Open Quantum Systems (Course Theme)
1. Connect core ideas from open quantum systems—such as system–environment interaction, noise, decoherence, or adjacent research concepts—to a problem of your choice, clearly articulating your conceptual framework, assumptions, and scope.
2. Evaluate your build's behavior and outputs against an independent reference or sanity check (such as limiting cases, analytical benchmarks, reference literature, or hand-verified examples).

### Student as Builder (Project Theme)
3. Direct AI tools iteratively with clear specifications and incremental Git version history rather than single-shot prompting.
4. Detect, document, and resolve AI mistakes honestly in an AI-use log (`AI_USE_LOG.md`), revising your model or software in response to evidence.
5. Communicate your design, run live demonstrations, and answer technical questions without AI assistance, and evaluate peers' builds through hands-on reproduction.

---

## 3. Exemplar & Project Examples

Before starting, inspect the instructor's **"Faculty as Builder"** repository ([`PH3406-Open-Quantum-Systems`](https://github.com/kts-physics/PH3406-Open-Quantum-Systems)) to see how `README.md`, `AI_USE_LOG.md`, modular code, and independent `SymPy`/`NumPy` verification checks (`verify(...)`) fit together.

The two examples below illustrate the intended scale and spirit (not required topics):

| Aspect | Example 1: Web Visualization of Open-System Dynamics *(Direct)* | Example 2: Research Knowledge Tree from arXiv / Citation APIs *(Indirect)* |
| :--- | :--- | :--- |
| **Problem & personal stake** | Static figures of relaxation and dephasing make intuition hard; build an interactive web tool to explore and teach them. | Starting a literature review (e.g., on *spin qubits*, *exchange interaction*, or *non-Markovian dynamics*) and needing a map of which papers matter and how they connect. |
| **What gets built** | A webpage with controls for relaxation time `T₁`, pure dephasing time `T_φ`, and drive, showing the Bloch vector, population, and coherence plots via a Lindblad numerical solver (optionally fitting approved data). | A tool taking keywords and seed papers, collecting citation/reference links, scoring relevance, and rendering an interactive knowledge tree with depth and threshold controls. |
| **Concept anchor** | The two-level Lindblad master equation with amplitude damping and pure dephasing, and `1/T₂ = 1/(2T₁) + 1/T_φ`. Physics drives both the solver and the checks. | Judging relevance and grouping approaches requires field knowledge (e.g., Markovian vs. non-Markovian descriptions, spin-qubit decoherence mechanisms). Explicitly argued in the 1-page plan and relevance scoring. |
| **Success criteria (in 1-page plan)** | Reproduces analytic population/coherence decay within stated tolerance; preserves `Tr(ρ) = 1` and positivity; two classmates can use it unassisted in under 5 minutes. | For 3 pre-selected seed papers, the top 10 returned papers are judged relevant by you and a peer with course knowledge, and overlap with a recent review's reference list is reported. |
| **Independent checks** | Analytic solutions and limiting cases (zero dissipation ⇒ undamped precession); trace and positivity checked at every time step. | A hand-built reference tree from a review article compared against the tool's output; checks for missing links, duplicate arXiv versions, and generic high-citation papers dominating ranks. |
| **Where AI output may go wrong** | Mixing up decay-rate conventions (`γ` vs. `1/T₁`) or numerical integration errors breaking positivity. | Fabricated/incomplete citation metadata, misleading relevance scores, or violating API rate limits/terms of use (note: arXiv's raw search API does not supply citation graphs directly, so verify which metadata source provides links). |
| **Strong Week 10 check-in** | *"The solver matches the analytic decay, and I can explain why coherence decays at rate `1/T₂` rather than `1/T₁`."* | *"Here is the tree for one seed paper, the relevance metric I defined, and the review-article comparison I will test next."* |

---

## 4. Setup Instructions: GitHub + Choosing Your Builder Track

Choose **Track A** (for interactive webpages/apps/visualizers) or **Track B** (for Python/ML/simulation notebooks). Both tracks use **GitHub** to maintain verifiable version history.

### Step 1: Set Up GitHub & Starter Files (All Students, Week 8)
1. **Create a GitHub account** at [`github.com`](https://github.com) if you do not already have one.
2. **Create a repository** named e.g. `ph3406-builder-<yourname>`.
   - **Visibility (Private vs. Public):** Keep it **Private** (and add your instructor/TA as collaborators) if you do not need web hosting, **or set it to Public if you want to publish a live webpage using GitHub Pages**—GitHub's **free plan requires a Public repository for GitHub Pages** (this course's exemplar repo is Public for that reason).
3. **Add four starter files** at the beginning:
   - `README.md` — Problem statement, how to run/open the project, and how to reproduce your main result.
   - `PLAN.md` — Your 1-page plan (see Section 5).
   - `AI_USE_LOG.md` — Initially empty log file with header (see Section 6).
   - `tests/` — Verification scripts or test cells checking analytic/known limits.
4. **Version Control, API Keys & Lab Data Rules:**
   - Commit **small and often**—before and after every substantial AI-assisted change, with messages explaining what changed and why.
   - **Never squash, rewrite, or delete commit history.**
   - **API Keys (Not Provided by NTU — And Why That's Fine):** NTU does **not** issue individual Gemini/LLM API keys to students. An API key only helps if *your finished app or script itself* calls an external AI model or authenticated API programmatically at runtime (for example, an automated summarizer querying a live LLM endpoint, or a gated citation API). **Not having an API key is completely fine:** physics simulators, Bloch-sphere/dynamics visualizers, data-fitting notebooks, and knowledge-tree tools using open unauthenticated APIs (such as OpenAlex, Crossref, or arXiv) require **zero API keys** to run—you still use AI Studio Build, Colab Gemini, or NTU Gemini Enterprise interactively as your coding assistant. *(If you choose to use your own personal/free-tier API key for an optional service, store it in `.env` or Colab Secrets and never commit `.env`, passwords, or keys to GitHub.)*
   - **Lab Data (Public by Default):** While PH3406 itself is not a teaching lab, students may make use of **Dr Xue Kai's NMR lab facilities** (which is a teaching lab). Data from this teaching lab **may be placed in public repositories by default**, **unless** the lab's research fellows specify otherwise for a particular dataset. (If you use unpublished data from another research group, check with that lab first, and always avoid committing personal identifiable information (PII) or private credentials.)

---

### Step 2A: Track A — Google AI Studio + GitHub (`<username>@e.ntu.edu.sg`)
*Best for interactive web apps, physics visualizers, or browser tools.*

1. **Sign In:** Open an **Incognito / Private browser window** (or a separate browser profile so personal Gmail does not conflict) and sign into [`aistudio.google.com`](https://aistudio.google.com) using your NTU student email (**`<username>@e.ntu.edu.sg`**).
2. **Start in Build Mode:** Open **Build** from the left menu and create your web project.
3. **Connect GitHub:** Click the **GitHub / Connect to GitHub** icon in the toolbar, authorize your GitHub account, and link your `ph3406-builder-<yourname>` repository.
4. **Build & Test in Sandbox:**
   - Use the **Live Preview** pane and open Browser DevTools (**F12** or **Cmd+Option+I**) to verify zero Console/Network errors.
   - Test edge cases (empty inputs, extreme parameters) and run your independent physics/logic checks (`tests/`).
   - Push milestones incrementally to GitHub and update `AI_USE_LOG.md` alongside each session. *(Optional: enable GitHub Pages to host a live URL for peers and examiners—remember that GitHub's **free plan requires the repository to be set to Public** for GitHub Pages.)*

---

### Step 2B: Track B — Google Colab (`@gmail.com`) + GitHub
*Best for Python simulations (`NumPy`, `SciPy`, `QuTiP`), data/literature pipelines, or machine learning (`PyTorch`, `scikit-learn`).*

1. **Sign In to Google Colab:** Open [`colab.research.google.com`](https://colab.research.google.com) using your **personal `@gmail.com`** account (institutional `@e.ntu.edu.sg` Workspace accounts generally do not enable consumer Colab).
2. **Use Built-In AI Assistance:**
   - Use Colab's built-in **Gemini** side panel or inline cell assistant to write, debug, and test Python code.
   - *(Optional)* You may also sign into **NTU Gemini Enterprise** ([`auth.business.gemini.google/login`](https://auth.business.gemini.google/login) using **`<username>@e.ntu.edu.sg`** in an Incognito window) for conceptual brainstorming or derivation checks under NTU enterprise privacy terms.
3. **Data & Privacy Rule:** Data from **Dr Xue Kai's NMR teaching lab** may be used in Colab and public repositories by default **unless** the lab's research fellows specify otherwise. However, never paste personal passwords, private API keys, or personal identifiable information (PII) into Colab.
4. **Version via GitHub:**
   - After each working milestone, save your `.ipynb` directly to your repository via **File → Save a copy in GitHub** with a descriptive commit message.
   - Keep `README.md`, `PLAN.md`, `AI_USE_LOG.md`, and independent verification/assertion cells (`assert ...`) in the same repository.

---

### Token Usage, Timeouts & Practical Estimates (Both Tracks)

AI coding tools measure and throttle usage in **tokens** (~4 characters or ~0.75 words per token, counting *both* the prompt/files sent to the model and the response generated). As a project grows or a chat thread lengthens, each turn re-sends accumulated context—which can cause **request timeouts, stalled generations, or temporary rate-limit cool-downs**.

| Aspect | Track A: Google AI Studio Build | Track B: Google Colab Gemini (+ Gemini Enterprise) |
| :--- | :--- | :--- |
| **Why tokens add up** | Agentic multi-file workflow sends repository files, configs, and build logs on each turn. | Cell-level / single-notebook scope typically sends only active cells or short snippets. |
| **Typical single turn** | ~10k–40k+ input tokens; ~2k–8k output tokens per build step. | ~2k–10k input tokens; ~500–2.5k output tokens per turn. |
| **Focused session (5–10 turns)** | ~100k–300k+ tokens | ~20k–100k tokens |
| **Full project (Weeks 8–13)** | ~1M–3M+ tokens *(higher with large files or long debug loops)* | ~300k–1M tokens *(plus standard Colab idle-runtime timeouts)* |
| **Est. carbon footprint (full project)** | **~105–310+ Wh (`~42–125+ g CO₂e`)** — ≈ 6–17+ smartphone charges *(operational inference only; see Section 6)* | **~35–115 Wh (`~14–46 g CO₂e`)** — ≈ 2–6 smartphone charges *(operational inference only; see Section 6)* |

**Practical habits to avoid timeouts and wasted tokens:**
- **Work in small, modular steps:** Ask for one component, function, or fix at a time rather than full-project rewrites (this also supports rubric behavior **B1**).
- **Start fresh threads between milestones:** Once a feature works and is pushed to GitHub, open a new session so old conversation history is not re-sent on every turn.
- **Trim what you paste:** Never paste large datasets, full simulation arrays, PDF dumps, or long console logs into prompts—share only a few sample rows, the schema, or the exact error lines.
- **Save before large prompts:** Commit/push to GitHub (Track A) or save a copy in GitHub (Track B) *before* heavy edits so a timeout never wipes out working code.

---

## 5. The 1-Page Plan & Concept Anchor (Due Week 8)

Your 1-page plan (`PLAN.md`) defines what you are building and how you will test it. It can evolve as you learn, provided revisions are logged. Include all six fields plus the **Concept Anchor** statement:

| Field | What to Write |
| :--- | :--- |
| **Problem** | The real-world or physics/research problem in 1–2 sentences. |
| **Personal stake** | Why this problem matters to you specifically. |
| **What I will build** | The deliverable (webpage, simulation, Colab notebook, tool) and what it does. |
| **Concept anchor** | Complete: *"My project relies on **[open-quantum-systems concept]**. In my build it appears as **[specific component / criterion]**."* |
| **Success criteria** | Concrete checks that someone else could run to tell if it works. |
| **Scope** | What is included and what is deliberately left out given Weeks 8–13. |
| **Biggest risk & what would change my mind** | Main technical/physics unknown, and what result would force you to revise your plan. |

---

## 6. Maintaining Your AI-Use Log (`AI_USE_LOG.md`)

Update `AI_USE_LOG.md` for every session that changes your model or main code (aim for at least **2–3 entries per week**). Finding and documenting an AI error **helps** your grade; missing or misreporting AI use is penalized. Save key prompt/response exports in an `ai-sessions/` folder when helpful.

**Tip — Let Your AI Tool Help Maintain the Log:** You can explicitly task the AI assistant you are working with—either **Google AI Studio Build** or **Gemini inside Google Colab**—to draft or append entries to `AI_USE_LOG.md` at the end of a build step (e.g., *"Append an entry to `AI_USE_LOG.md` summarizing what we changed, the error we caught, and the check we ran"*). You remain responsible for reviewing and verifying every entry—especially what independent check you ran and why you accepted, modified, or rejected the output—since examiners will ask about specific entries live.

Each entry should include **8 parts**, explicitly color-coding ![Human][human], ![AI][ai], and ![Human/AI][human-ai] responsibility on each line, ending with a **Human audit** and a **Carbon footprint** estimate *(Markdown has no native text-color syntax and GitHub strips inline HTML `style` attributes, so this template uses color-coded Shields.io badges that render on GitHub and standard Markdown previews)*:

- **Asked for** ![Human][human] — What *you* asked the AI to do (goal, constraints, and prompt reference).
- **Produced** ![AI][ai] — What the *AI* generated or modified (linked to commit/cell).
- **Checked** ![Human][human] — What independent test, analytic comparison, or sanity check *you* designed/verified (even if executed in sandbox).
- **Outcome** ![Human][human] — *Your* decision (`accepted`, `modified`, or `rejected`) and why.
- **What was wrong** ![Human/AI][human-ai] — Any bug, physics error, or false claim caught (by you or a test), or `"Nothing found."`
- **Human audit** ![Human][human] — *Your* sign-off confirming you personally inspected the generated code/outputs and verified every claim in this log entry (especially if an AI drafted the log).
- **Carbon footprint** ![AI][ai] — Estimated input/output tokens, operational electricity (Wh), emissions (g CO₂e), and an everyday comparison.

```markdown
## YYYY-MM-DD HH:MM, <Tool & Mode (e.g., AI Studio Build / Colab Gemini / Gemini Enterprise)>
**Asked for** ![Human][human] — a function that evolves a two-level density matrix under amplitude damping (prompt saved in ai-sessions/YYYY-MM-DD.md).  
**Produced** ![AI][ai] — solver function and population/coherence plot; see commit a1b2c3d.  
**Checked** ![Human][human] — compared excited-state population against analytic exp(-t/T1); matched, but Tr(rho) drifted at large step sizes.  
**Outcome** ![Human][human] — modified: reduced integration step size and added an automatic trace-conservation check in tests/.  
**What was wrong** ![Human/AI][human-ai] — initial solver did not enforce trace preservation at large dt (caught by human check).  
**Human audit** ![Human][human] — inspected the solver update line-by-line, confirmed decay-rate conventions match lecture notes, and verified this AI-drafted log entry against commit a1b2c3d.  
**Carbon footprint** ![AI][ai] — ~45k input + ~8k output tokens -> ~5.3 Wh, ~2.1 g CO2e (≈ 0.30 of a full smartphone charge, or running a 10 W LED bulb for ~32 min).

<!-- Put these three badge definitions once at the bottom of your AI_USE_LOG.md -->
[human]: https://img.shields.io/badge/%5BHuman%5D-2563EB?style=flat-square
[ai]: https://img.shields.io/badge/%5BAI%5D-EA580C?style=flat-square
[human-ai]: https://img.shields.io/badge/%5BHuman%2FAI%5D-0D9488?style=flat-square
```

### Carbon Footprint Methodology & Final Project Total

Because AI providers do not expose exact per-prompt power or water telemetry, use the transparent order-of-magnitude model below for every `AI_USE_LOG.md` entry, and **log a `## Final Project Carbon Footprint` summary at the bottom of `AI_USE_LOG.md` when submitting in Week 13**:

1. **Estimate tokens:** Count or estimate thousands of input tokens (`N_in_k`, including re-sent conversation/file context) and output tokens (`N_out_k`). If your tool does not display token counts, use ~`4 characters ≈ 1 token` or the Track A/B turn estimates in Section 4.
2. **Operational inference energy (Wh):**
   `E_Wh = (0.05 × N_in_k + 0.30 × N_out_k) × 1.15`
   *(Uses ~0.05 Wh per 1k prefill/input tokens, ~0.30 Wh per 1k sequential decode/output tokens for frontier-class models, and a hyperscale data-center PUE of `1.15`.)*
3. **Emissions (g CO₂e):** Multiply energy by a representative global grid intensity of `400 g CO₂e/kWh` (`0.40 g/Wh`):
   `Emissions (g CO₂e) = E_Wh × 0.40`
4. **Everyday equivalents (pick one or more per entry):**
   - **Full smartphone charge:** `~18 Wh` (`~7.2 g CO₂e`)
   - **Boiling 1 L of water (electric kettle):** `~105 Wh` (`~42 g CO₂e`)
   - **10 W LED bulb (1 hour):** `10 Wh` (`4.0 g CO₂e`)
   - **Petrol car driving:** `~180 g CO₂e / km` (`~0.18 g CO₂e / meter`)
5. **Scope & honesty note:** This covers **operational inference electricity only**. Amortized model training, hardware manufacturing, data-center land use, and cooling water consumption add real environmental costs not captured here—explicitly noting these limits aligns with rubric criterion **B5**.

[human]: https://img.shields.io/badge/%5BHuman%5D-2563EB?style=flat-square
[ai]: https://img.shields.io/badge/%5BAI%5D-EA580C?style=flat-square
[human-ai]: https://img.shields.io/badge/%5BHuman%2FAI%5D-0D9488?style=flat-square

---

## 7. Weekly Schedule & Rules (Weeks 8–14)

| Week | Milestone / Activity | Deliverable / Format | Criteria Fed |
| :---: | :--- | :--- | :---: |
| **8** | **Project Kickoff & Plan** | Submit 1-page `PLAN.md` + link to initialized GitHub repo | 1, 2 |
| **9** | **Check-in 1** *(5 min, in-class)* | Explain problem framing & draft model orally (no AI live) | 5 |
| **10** | **Check-in 2** *(5 min, in-class)* | Show early prototype/notebook & independent verification plan | 5 |
| **11** | **Progress Note** *(200–300 words)* | Written note citing specific GitHub commits & `AI_USE_LOG.md` entries | 3 |
| **12** | **Check-in 3** *(5 min, in-class)* | Discuss a specific build decision & error/check from your Progress Note | 5 |
| **13 (Start)** | **Final Submission** | Final deliverable/URL, full Git repo, `AI_USE_LOG.md` (with final carbon footprint), Reflection (≥ 3 cited commits/logs) | 2, 3, 4 |
| **14 (Start of Week)** | **Final Oral** *(15 min, 2 examiners)* | Live demo + parameter/case requests + Q&A (recorded; **no AI/online tools**) | 5 |
| **14 (End of Week)** | **Peer Review** *(2 projects reviewed)* | Run each assigned peer's build, ask ≥ 1 question, submit scores & feedback (**no AI**) | 6 |

### Important Rules
- **Missed Check-Ins:** A missed check-in scores `0` unless excused with a valid **Medical Certificate (MC)**. If you miss a check-in on MC, you must **request an outside-class-hour make-up check-in** (conducted either **online or in-person**).
- **Live Segments (Check-ins & Week 14 Oral):** No AI tools or online assistance may be used during live segments.
- **Peer Reviews:** You must run each assigned peer's build yourself and ask at least one question. **AI tools may not be used to draft or edit the wording of peer reviews.**

---

## 8. Assessment Rubric (100 Points = 40% of Course Grade)

| No. | Criterion | Points | How It Is Scored |
| :---: | :--- | :---: | :--- |
| **1** | **Framing** | **5** | Strong (`5`): Specific personal problem, feasible scope, testable success criteria set before building, plus what would change your mind. Adequate (`3`), Weak (`1`), Missing (`0`). |
| **2** | **Modeling & Concept Anchor** | **5** | Strong (`5`): Explicit model with justified assumptions and substantive open-quantum-systems concept anchor you can explain. Adequate (`3`), Weak (`1`), Missing (`0`). |
| **3** | **Iterative Build, Verification & Interpretation** | **20** | Scored across **5 observable behaviors** (`4` High / `2` Med / `0` Low each) using repo history, `AI_USE_LOG.md`, Progress Note, and check-ins:<br>• **B1:** Directs build in steps with clear specifications<br>• **B2:** Checks against something independent (analytic limit, reference data, hand calc)<br>• **B3:** Catches and handles an error (documents wrong AI output or failed check and fix)<br>• **B4:** Revises model/design in response to evidence<br>• **B5:** Makes claims proportionate to evidence, stating limits and uncertainty |
| **4** | **Reflection** | **10** | Strong (`10`): Honest personal reflection + cites ≥ 3 specific commits or log entries with a balanced account of what AI contributed vs. what you did. Adequate (`6`), Weak (`3`), Missing (`0`). |
| **5** | **Oral Assessment** | **40** | **In-class Check-ins (`10`):** Week 9 (`3`) + Week 10 (`3`) + Week 12 (`4`).<br>**Week 14 Final Oral (`30`, 15 min, 2 examiners averaged):** Explains design & assumptions (`8`), Live working demo (`10`), Handles live parameter requests & Q&A (`7`), Accurate account matching repo/log (`5`). |
| **6** | **Peer Review** | **20** | **Reviews received (`12`):** Mean of 2 peer reviewers scoring Clarity (`1–4`), Reproducibility (`1–4`), Evidence (`1–4`) + written strength & concern.<br>**Reviews given (`8`):** `4` pts per review (`2` for running the peer's build + `2` for asking a meaningful question; `0` if neither). |
| | **Total** | **100** | Contributes **40%** toward your final PH3406 grade. |
