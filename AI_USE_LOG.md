# AI-Use Log — PH3406 Open Quantum Systems Interactive Notebooks

- **Course / Project:** PH3406 *Open Quantum Systems* — Interactive Web Notebooks ("Faculty as Builder" Exemplar)
- **Instructor / Author:** Dr. Koh Teck Seng (School of Physical and Mathematical Sciences, Nanyang Technological University, Singapore)
- **Repository:** `https://github.com/kts-physics/PH3406-Open-Quantum-Systems`
- **AI Environment:** Google AI Studio Build (coding agent)
- **Format Note:** Formatted to match the **8-part template** in [`STUDENT_PROJECT.md`](./STUDENT_PROJECT.md), with color-coded ![Human][human] (blue), ![AI][ai] (orange), and ![Human/AI][human-ai] (teal) responsibility badges on every line, a **Human audit** sign-off, and a per-entry **Carbon footprint** estimate summed at the bottom. Earlier phases list exact session order where per-minute timestamps were not recorded; later phases include exact timestamps. All physics derivations, conventions, figures, references, and pedagogical choices originate from the instructor's authored lecture note PDFs (`0`–`6`).

---

## Carbon Footprint Estimation Methodology

Because AI coding tools do not report exact per-request electricity, water, or hardware telemetry, every phase below uses a consistent order-of-magnitude operational estimate matching [`STUDENT_PROJECT.md`](./STUDENT_PROJECT.md):

1. **Token accounting (`N_in_k`, `N_out_k` in thousands):** Estimated thousands of input tokens (accumulated prompt + multi-file codebase context re-sent across turns) and output tokens (generated code, explanations, and tool outputs) per phase.
2. **Operational electricity (Wh):**
   `E_Wh = (0.05 × N_in_k + 0.30 × N_out_k) × 1.15`
   *Assumes `~0.05 Wh` per 1k prefill/input tokens, `~0.30 Wh` per 1k autoregressive decode/output tokens for frontier-scale coding models, and a hyperscale data-center Power Usage Effectiveness (PUE) of `1.15`.*
3. **Carbon emissions (g CO₂e):** Using a representative grid intensity of `400 g CO₂e / kWh` (`0.40 g CO₂e / Wh`):
   `Emissions (g CO₂e) = E_Wh × 0.40`
4. **Everyday equivalents used for comparison:**
   - **Smartphone charge:** `~18 Wh` wall energy (`~7.2 g CO₂e`) per full charge
   - **Boiling water (electric kettle):** `~105 Wh / L` (`~42 g CO₂e / L`)
   - **10 W LED light bulb:** `10 Wh` (`4.0 g CO₂e`) per hour
   - **Average petrol passenger car:** `~180 g CO₂e / km` (`0.18 g CO₂e / meter`)
5. **Scope limitation:** Estimates cover **operational inference electricity only**. Amortized model training, GPU/server embodied emissions, data-center land footprint, and cooling water evaporation add significant unquantified environmental costs beyond these figures.

---

## Source Materials Provided by the Instructor

- `0_Front_Matter_62b012f3.pdf` — Cover Page, Edition Colophon (Version 4, Jan 2026), Table of Contents, and Foreword
- `1_Basic_Quantum_Mechanics_0e3f3949.pdf` — Chapter 1: Basic Quantum Mechanics
- `2_Entanglement_ce924c29.pdf` — Chapter 2: Entanglement
- `3_Density_Matrix_Formalism_f8f9f050.pdf` — Chapter 3: Density Matrix Formalism
- `4_Decoherence_d651f0a5.pdf` — Chapter 4: Decoherence
- `5_Quantum_Operations_Formalism_351b8dec.pdf` — Chapter 5: Quantum Operations Formalism
- `6_Master_Equation_Formalism_e35fab56.pdf` — Chapter 6: Master Equation Formalism
- `NTU_logo_497172a3.jpeg` — Institutional masthead logo

---

## 2026-12-05 (Phase 1), Google AI Studio Build (coding agent)
**Asked for** ![Human][human] — Build interactive browser-based notebooks for Chapters 1 and 2 from the instructor's lecture note PDFs, with KaTeX math rendering, client-side Python verification (`SymPy`/`NumPy` via Pyodide), source PDF viewing, and interactive physics labs.  
**Produced** ![AI][ai] — Core React/TypeScript application, `MathText` (KaTeX), `PdfViewer`, `pyodide-worker.js`, `ch1` and `ch2` data modules, and interactive simulations (`BlochSphereLab`, `SternGerlachLab`, `RabiPlotter`, `BellChshLab`).  
**Checked** ![Human][human] — Reviewed rendered chapters and labs in the browser preview against Chapters 1–2 source PDFs; AI also executed `tsc --noEmit`, Vite build, and Python verification scripts.  
**Outcome** ![Human][human] — accepted (as initial foundation; later audited for omitted figures and pedagogical tuning in Phase 6).  
**What was wrong** ![Human/AI][human-ai] — Three figures in Chapter 1 and four figures in Chapter 2 were initially omitted from the web notebook units; `BellChshLab` initially showed the `⟨S⟩_QM(θ)` curve immediately rather than prompting students to derive it first (caught and fixed in Phase 6).  
**Human audit** ![Human][human] — Inspected rendered notebooks and simulations in preview; confirmed mathematical fidelity with source PDFs while flagging figure coverage and active-learning improvements for follow-up.  
**Carbon footprint** ![Human/AI][human-ai] — ~650k input + ~140k output tokens → **~85.7 Wh**, **~34.3 g CO₂e** *(≈ 4.8 full smartphone charges, boiling ~820 mL of water, or driving ~190 m in a petrol car)*.

---

## 2026-12-05 (Phase 2), Google AI Studio Build (coding agent)
**Asked for** ![Human][human] — *"Make the chapter 3 notebook"* from `3_Density_Matrix_Formalism_f8f9f050.pdf`.  
**Produced** ![AI][ai] — Structured Chapter 3 units (`ch3`), worked examples, end-of-chapter problems, `SymPy`/`NumPy` verification cells (purity, von Neumann entropy, partial trace), and source PDF page mappings.  
**Checked** ![Human][human] — Reviewed Chapter 3 equations, worked examples, and PDF links against `3_Density_Matrix_Formalism_f8f9f050.pdf`; AI ran `tsc --noEmit` and Vite build checks.  
**Outcome** ![Human][human] — accepted (with end-of-chapter References later backfilled during the Phase 5 audit).  
**What was wrong** ![Human/AI][human-ai] — End-of-chapter **References** section from the PDF was omitted until audited in Phase 5.  
**Human audit** ![Human][human] — Audited Chapter 3 units against the lecture PDF and verified density-matrix derivations and PDF page mappings.  
**Carbon footprint** ![Human/AI][human-ai] — ~160k input + ~35k output tokens → **~21.3 Wh**, **~8.5 g CO₂e** *(≈ 1.2 full smartphone charges, running a 10 W LED bulb for ~2.1 hrs, or driving ~47 m)*.

---

## 2026-12-05 (Phase 3), Google AI Studio Build (coding agent)
**Asked for** ![Human][human] — Highlight definition boxes in a distinct color frame, and build the Chapter 4 notebook from `4_Decoherence_d651f0a5.pdf`.  
**Produced** ![AI][ai] — Distinct colored callout framing for definitions in `LectureRenderer` and initial Chapter 4 notebook module (`ch4`) covering decoherence, einselection, and central-spin models.  
**Checked** ![Human][human] — Inspected rendered Chapter 4 units directly against `4_Decoherence_d651f0a5.pdf` and tested the **Source PDF** button in the browser.  
**Outcome** ![Human][human] — modified in Phase 4 after instructor review caught conceptual labeling, PDF offset, and missing figure issues.  
**What was wrong** ![Human/AI][human-ai] — AI over-applied `"Definition"` box framing to conceptual principles (Bohr's correspondence/complementarity principles and the Measurement Problem), configured the Chapter 4 PDF mapping incorrectly, and omitted Figures 4.1–4.6.  
**Human audit** ![Human][human] — Reviewed live Chapter 4 rendering and identified all three issues (conceptual misclassification, broken Source PDF link, and missing figures) for immediate correction.  
**Carbon footprint** ![Human/AI][human-ai] — ~190k input + ~40k output tokens → **~24.7 Wh**, **~9.9 g CO₂e** *(≈ 1.4 full smartphone charges, boiling ~235 mL of water, or driving ~55 m)*.

---

## 2026-12-05 (Phase 4), Google AI Studio Build (coding agent)
**Asked for** ![Human][human] — Remove definition framing/labels from Bohr's correspondence and complementarity principles (not definitions) and keep box framing without `"Definition"` labels on the Measurement Problem; fix the broken Chapter 4 **Source PDF** viewer mapping; extract and insert missing Figures 4.1–4.6.  
**Produced** ![AI][ai] — Updated `LectureRenderer` and `ch4` callout classifications, corrected Chapter 4 PDF page offset mapping, and extracted/embedded `fig-4-1` through `fig-4-6`.  
**Checked** ![Human][human] — Inspected rendered Chapter 4 pages in preview and verified the Source PDF button opened Chapter 4 cleanly; AI ran `tsc --noEmit` + Vite build.  
**Outcome** ![Human][human] — accepted: conceptual classifications, figures, and PDF links matched the source PDF.  
**What was wrong** ![Human/AI][human-ai] — Nothing found after the Phase 4 revisions.  
**Human audit** ![Human][human] — Confirmed that Bohr's principles, Measurement Problem framing, Figures 4.1–4.6, and Source PDF navigation now match the instructor's notes.  
**Carbon footprint** ![Human/AI][human-ai] — ~150k input + ~20k output tokens → **~15.5 Wh**, **~6.2 g CO₂e** *(≈ 0.86 of a smartphone charge, ~93 min of a 10 W LED bulb, or driving ~34 m)*.

---

## 2026-12-05 (Phase 5), Google AI Studio Build (coding agent)
**Asked for** ![Human][human] — Build Chapter 5 from `5_Quantum_Operations_Formalism_351b8dec.pdf` including all figures, and audit all earlier chapters to restore any omitted end-of-chapter **References** sections.  
**Produced** ![AI][ai] — Chapter 5 notebook module (`ch5`) with CPTP maps, Kraus operators, noisy channels, tomography, Figures 5.1–5.9, and restored References sections across Chapters 1–4.  
**Checked** ![Human][human] — Checked Chapter 5 figures, equations, and References sections across Chapters 1–5 against the source PDFs; AI ran `tsc --noEmit` + Vite build.  
**Outcome** ![Human][human] — accepted.  
**What was wrong** ![Human/AI][human-ai] — Nothing found in Chapter 5; this audit resolved the missing References from Phases 1–3.  
**Human audit** ![Human][human] — Verified completeness of Figures 5.1–5.9 and bibliographic references across Chapters 1–5.  
**Carbon footprint** ![Human/AI][human-ai] — ~260k input + ~55k output tokens → **~33.9 Wh**, **~13.6 g CO₂e** *(≈ 1.9 full smartphone charges, boiling ~320 mL of water, or driving ~75 m)*.

---

## 2026-12-05 (Phase 6), Google AI Studio Build (coding agent)
**Asked for** ![Human][human] — Audit Chapters 1 and 2 for omitted figures and confirm each with the instructor before adding; revise `BellChshLab` so students calculate `⟨S⟩_QM(θ)` independently before revealing the plot, with progressive hints.  
**Produced** ![AI][ai] — Embedded Chapter 1 Figs. 1.1–1.3 and approved Chapter 2 Figs. 2.1, 2.2, 2.3, and 2.5 (explicitly excluding Fig. 2.4 static CHSH plot); updated `BellChshLab` with a hidden-by-default plot, show/hide toggle, student calculation prompt, and three-stage expandable hints per state.  
**Checked** ![Human][human] — Reviewed the omitted-figure list item by item, approved specific figures while excluding Fig. 2.4, and tested `BellChshLab` hint/plot toggling; AI ran `tsc --noEmit` + Vite build.  
**Outcome** ![Human][human] — accepted: excluding Fig. 2.4 and hiding the interactive curve until toggled preserved active-learning pedagogy.  
**What was wrong** ![Human/AI][human-ai] — Nothing found after the audit and instructor approval step.  
**Human audit** ![Human][human] — Verified that students cannot see the `⟨S⟩_QM(θ)` plot prematurely and that every included figure serves the intended pedagogical purpose.  
**Carbon footprint** ![Human/AI][human-ai] — ~160k input + ~22k output tokens → **~16.8 Wh**, **~6.7 g CO₂e** *(≈ 0.93 of a smartphone charge, ~101 min of a 10 W LED bulb, or driving ~37 m)*.

---

## 2026-12-05 (Phase 7), Google AI Studio Build (coding agent)
**Asked for** ![Human][human] — *"Now work on chapter 6"* using `6_Master_Equation_Formalism_e35fab56.pdf`.  
**Produced** ![AI][ai] — Chapter 6 notebook module (`ch6`: GKSL Lindblad master equation, Wiener–Khinchin–Einstein theorem, canonical open-system models, Figures 6.1–6.5, References, end-of-chapter problems, and `SymPy`/`NumPy` verification cells).  
**Checked** ![Human][human] — Reviewed Chapter 6 derivations, figures, and PDF page offsets against `6_Master_Equation_Formalism_e35fab56.pdf`; AI ran `tsc --noEmit` + Vite build.  
**Outcome** ![Human][human] — accepted.  
**What was wrong** ![Human/AI][human-ai] — Nothing found.  
**Human audit** ![Human][human] — Checked Lindblad derivations, Figures 6.1–6.5, and end-of-chapter problems against the Chapter 6 PDF.  
**Carbon footprint** ![Human/AI][human-ai] — ~200k input + ~45k output tokens → **~27.0 Wh**, **~10.8 g CO₂e** *(≈ 1.5 full smartphone charges, boiling ~255 mL of water, or driving ~60 m)*.

---

## 2026-12-05 (Phase 8), Google AI Studio Build (coding agent)
**Asked for** ![Human][human] — Build Front Matter from `0_Front_Matter_62b012f3.pdf` (Cover Page, Table of Contents, Foreword) with **no computation** panels; initially include an editable Foreword, then lock it down as static once confirmed.  
**Produced** ![AI][ai] — `ch0` data module (`noComputation: true`), `FrontMatterCover`, `FrontMatterContents` (interactive section navigation), PDF-extracted cover/galaxy art, and initially `EditableForeword` (`localStorage`), later replaced by read-only `ForewordView`.  
**Checked** ![Human][human] — Reviewed Cover/Contents/Foreword rendering and verbatim Foreword text (`4 Jan 2024`), then verified removal of editing UI and verification tabs on `ch0`; AI ran `tsc --noEmit` + Vite build.  
**Outcome** ![Human][human] — modified then accepted: temporary `EditableForeword` component was removed once the Foreword text was finalized.  
**What was wrong** ![Human/AI][human-ai] — Nothing found; editing feature was cleanly pruned after fulfilling its temporary review purpose.  
**Human audit** ![Human][human] — Confirmed final Foreword wording and verified that Front Matter displays cleanly with zero computation controls.  
**Carbon footprint** ![Human/AI][human-ai] — ~160k input + ~25k output tokens → **~17.8 Wh**, **~7.1 g CO₂e** *(≈ 1.0 full smartphone charge, ~107 min of a 10 W LED bulb, or driving ~40 m)*.

---

## 2026-12-05 (Phase 9), Google AI Studio Build (coding agent)
**Asked for** ![Human][human] — Demonstrate whether Reveal.js slides could be built from the lecture notes/notebooks via a small 2-slide Chapter 2 teaser.  
**Produced** ![AI][ai] — Local `reveal.js` setup with `/public/slides/ch2-teaser.html` (KaTeX math, Chapter 2 figures, fragments, speaker notes, inline CHSH plot) and `RevealTeaserModal.tsx`.  
**Checked** ![Human][human] — Previewed the 2-slide Reveal.js teaser to evaluate suitability for course teaching; AI verified script loading and `tsc --noEmit` + Vite build.  
**Outcome** ![Human][human] — rejected (after inspection): instructor confirmed existing course slides were already prepared and requested full removal; deleted `public/slides/`, `RevealTeaserModal.tsx`, UI triggers, and `reveal.js` dependency.  
**What was wrong** ![Human/AI][human-ai] — Initial script path pointed to a non-existent `vendor/katex/contrib/` subpath and `new Reveal(...)` did not expose `.slide()`/`.on()` as expected until switched to `Reveal.initialize(...)`; resolved prior to removal.  
**Human audit** ![Human][human] — Decided not to keep Reveal.js slides in the notebook app and confirmed complete removal of all temporary files and dependencies.  
**Carbon footprint** ![Human/AI][human-ai] — ~130k input + ~20k output tokens → **~14.4 Wh**, **~5.8 g CO₂e** *(≈ 0.80 of a smartphone charge, ~86 min of a 10 W LED bulb, or driving ~32 m — even discarded experiments carry real energy cost)*.

---

## 2026-12-05 (Phase 10), Google AI Studio Build (coding agent)
**Asked for** ![Human][human] — Explain GitHub push behavior and client-side Pyodide hosting; configure the repository (`kts-physics/PH3406-Open-Quantum-Systems`) for GitHub Pages and debug failed GitHub Actions builds.  
**Produced** ![AI][ai] — `src/lib/assetUrl.ts` (`BASE_URL`-aware image/PDF/worker paths), `vite.config.ts` `VITE_BASE_PATH` support, and `.github/workflows/deploy.yml` configured with Node 24 actions and `npm install --legacy-peer-deps`.  
**Checked** ![Human][human] — Pushed commits to GitHub, updated repo visibility and GitHub Pages settings, and tested live workflow runs; AI reproduced `npm install` failure with `--dry-run` and verified subpath build (`VITE_BASE_PATH=/PH3406-Open-Quantum-Systems/ npx vite build`).  
**Outcome** ![Human][human] — modified twice after CI failures, then accepted.  
**What was wrong** ![Human/AI][human-ai] — Two CI errors occurred before stabilization: (1) initial workflow actions (`checkout@v4`, `setup-node@v4`) triggered GitHub's Node 20 runner deprecation failure (fixed by upgrading to `@v5`/`@v6` and `node-version: 24`); (2) `npm install` exited with code `1` due to an `ERESOLVE` optional peer conflict between `esbuild@^0.25.0` and `vite@8.4.1` (fixed with `--legacy-peer-deps`, since the workspace uses `bun.lock` with no `package-lock.json`). Also clarified that GitHub Free requires switching the repo from `Private` to `Public` for Pages.  
**Human audit** ![Human][human] — Verified actual GitHub Actions error logs against the proposed workflow fixes and confirmed repository visibility and GitHub Pages settings.  
**Carbon footprint** ![Human/AI][human-ai] — ~150k input + ~18k output tokens → **~14.8 Wh**, **~5.9 g CO₂e** *(≈ 0.82 of a smartphone charge, ~89 min of a 10 W LED bulb, or driving ~33 m)*.

---

## 2026-12-05 17:11 (Phase 11), Google AI Studio Build (coding agent)
**Asked for** ![Human][human] — Create a standalone AI-use log outside the interactive notebooks, plus a repository `README.md` and a student-facing `STUDENT_PROJECT.md` guide (`Week 8–14`, `40%` weight, ~20 students) supporting both **Google AI Studio + GitHub** (`@e.ntu.edu.sg`) and **Google Colab** (`@gmail.com`), expanded direct/indirect Open Quantum Systems examples, and MC make-up policy (guided by two uploaded PDFs).  
**Produced** ![AI][ai] — Created `/AI_USE_LOG.md`, `/README.md`, and `/STUDENT_PROJECT.md` in the repository root.  
**Checked** ![Human][human] — Requested full display of `STUDENT_PROJECT.md` and reviewed every section against course constraints and the two source PDFs; AI ran `compile_applet` + `lint_applet` (`tsc --noEmit`).  
**Outcome** ![Human][human] — accepted as initial draft, then refined in Phases 12–13 upon instructor review.  
**What was wrong** ![Human/AI][human-ai] — Nothing technically broken, though instructor review in Phases 12–13 identified policy clarifications and wording improvements needed for student release.  
**Human audit** ![Human][human] — Read the full generated `STUDENT_PROJECT.md` text and verified rubric points, dual-track setup, MC make-up rules, and separation from the hosted notebook app.  
**Carbon footprint** ![Human/AI][human-ai] — ~140k input + ~25k output tokens → **~16.7 Wh**, **~6.7 g CO₂e** *(≈ 0.93 of a smartphone charge, ~100 min of a 10 W LED bulb, or driving ~37 m)*.

---

## 2026-12-05 17:53 (Phase 12), Google AI Studio Build (coding agent)
**Asked for** ![Human][human] — Rename `2. Learning Goals` in `STUDENT_PROJECT.md` to `2. Intended Learning Goals` with a subtext stating they are not assessment items and outcomes vary by project; generalize the Open Quantum Systems goals; add token-usage timeout warnings and token estimates for both tracks.  
**Produced** ![AI][ai] — Updated Section 2 (`Intended Learning Goals` + non-assessment disclaimer + broadened conceptual/verification goals) and added a `Token Usage, Timeouts & Practical Estimates` comparison table and mitigation habits in Section 4 of `STUDENT_PROJECT.md`.  
**Checked** ![Human][human] — Reviewed updated intended learning goals and track token estimates against expected student workflows across both direct and indirect project topics.  
**Outcome** ![Human][human] — accepted.  
**What was wrong** ![Human/AI][human-ai] — Previous course-theme goals assumed every project builds a density-matrix numerical solver (`Tr(ρ) = 1`, Hermiticity, positivity), which was too narrow for indirect projects such as literature knowledge-tree builders.  
**Human audit** ![Human][human] — Confirmed that the disclaimer clearly separates intended learning goals from assessment criteria and that Track A vs. Track B token estimates realistically reflect expected usage.  
**Carbon footprint** ![Human/AI][human-ai] — ~35k input + ~6k output tokens → **~4.1 Wh**, **~1.6 g CO₂e** *(≈ 0.23 of a smartphone charge, ~24 min of a 10 W LED bulb, or driving ~9 m)*.

---

## 2026-12-05 18:01–18:21 (Phase 13), Google AI Studio Build (coding agent)
**Asked for** ![Human][human] — Add the course Assessment Overview to `README.md` (Midterm 1 Week 7, Midterm 2 Week 13, Weekly Quizzes Weeks 2–12 best 10 of 11, Project Weeks 8–14, no final exam), clarify lack of NTU API keys, public repo requirement for free GitHub Pages, AI-assisted log maintenance, and correct the lab data policy (`PH3406` is not a teaching lab, while **Dr Xue Kai's NMR lab facilities** are a teaching lab whose data may be public by default unless research fellows specify otherwise).  
**Produced** ![AI][ai] — Updated `README.md` Assessment Overview and `STUDENT_PROJECT.md` Sections 4 and 6 across three quick iterations.  
**Checked** ![Human][human] — Checked assessment weights across `README.md` and `STUDENT_PROJECT.md` (catching an initial `20%` typo and confirming `40%`) and reviewed lab data wording line-by-line.  
**Outcome** ![Human][human] — modified during review, then accepted.  
**What was wrong** ![Human/AI][human-ai] — Two errors were caught and resolved during iteration: (1) initial `20%` project weight typo caused `README.md` (80% total) to disagree with `STUDENT_PROJECT.md` (40%); (2) an intermediate AI edit mistakenly wrote *"Because PH3406 is a teaching lab"*, which the instructor corrected to accurately name **Dr Xue Kai's NMR teaching lab facilities**.  
**Human audit** ![Human][human] — Verified that `README.md` weights sum to `100%` (`20+20+20+40`) and that lab-facility attribution accurately reflects NTU course arrangements.  
**Carbon footprint** ![Human/AI][human-ai] — ~70k input + ~10k output tokens → **~7.5 Wh**, **~3.0 g CO₂e** *(≈ 0.42 of a smartphone charge, ~45 min of a 10 W LED bulb, or driving ~17 m)*.

---

## 2026-12-05 18:25–19:03 (Phase 14), Google AI Studio Build (coding agent)
**Asked for** ![Human][human] — Reformat `AI_USE_LOG.md` to match the `STUDENT_PROJECT.md` template, explicitly state Human/AI responsibility and include a **`Human audit`** line item, switch color-coding to visible badges that preserve `[Human]`, `[AI]`, and `[Human/AI]`, and fix GitHub's disallowed `\operatorname` LaTeX macro error.  
**Produced** ![AI][ai] — Updated Section 6 of `/STUDENT_PROJECT.md` and all entries in `/AI_USE_LOG.md` to use Shields.io color badges (`[Human]` blue, `[AI]` orange, `[Human/AI]` teal), and replaced `\operatorname{Tr}` with `\mathrm{Tr}` across both files.  
**Checked** ![Human][human] — Instructor checked AI Studio's Markdown Preview pane and GitHub's rendered Markdown view, catching both the non-rendering `\textcolor` syntax and GitHub's disallowed `\operatorname` macro; AI grepped all root `.md` files for remaining LaTeX macros.  
**Outcome** ![Human][human] — modified after preview and GitHub inspection, then accepted.  
**What was wrong** ![Human/AI][human-ai] — (1) `\textcolor` relied on MathJax, which AI Studio's `.md` Preview pane does not run; (2) GitHub's MathJax strict macro allowlist rejected `\operatorname{Tr}(\rho)=1` in `STUDENT_PROJECT.md` and `AI_USE_LOG.md`.  
**Human audit** ![Human][human] — Verified that `[Human]`, `[AI]`, and `[Human/AI]` badges render cleanly, `\mathrm{Tr}(\rho)=1` replaces every `\operatorname` occurrence, and Phase 1–14 audit statements accurately reflect instructor reviews.  
**Carbon footprint** ![Human/AI][human-ai] — ~90k input + ~18k output tokens → **~11.4 Wh**, **~4.6 g CO₂e** *(≈ 0.63 of a smartphone charge, ~68 min of a 10 W LED bulb, or driving ~25 m)*.

---

## 2026-12-05 19:15 (Phase 15), Google AI Studio Build (coding agent)
**Asked for** ![Human][human] — Update Week 14 timeline so Final Oral is at the start of Week 14 and Peer Review is at the end of Week 14; add a section explaining *why* students are doing this project (human agency, technology as a social-determinism lever, and ethical/environmental harms of AI); add carbon footprint methodology, per-entry estimates with everyday comparisons, and a final project carbon footprint total.  
**Produced** ![AI][ai] — Added `## Why You Are Doing This Project` to `/STUDENT_PROJECT.md`, updated Section 6 to an 8-part template with carbon footprint methodology and Section 7 Week 14 schedule (`README.md` synced), and added per-phase + final cumulative carbon footprint estimates across `/AI_USE_LOG.md`.  
**Checked** ![Human][human] — AI verified arithmetic for all 15 phases via Python script (`python3`) and grepped Week 13/14 schedule references across all root Markdown files; instructor reviewing final prose and environmental framing.  
**Outcome** ![Human][human] — accepted.  
**What was wrong** ![Human/AI][human-ai] — Nothing found after verification; earlier log omitted environmental accounting completely.  
**Human audit** ![Human][human] — Reviewed the motivation section for faithful reflection of the instructor's views on agency, social determinism, and AI harms, and checked carbon-estimation assumptions and arithmetic totals.  
**Carbon footprint** ![Human/AI][human-ai] — ~60k input + ~15k output tokens → **~8.6 Wh**, **~3.5 g CO₂e** *(≈ 0.48 of a smartphone charge, ~52 min of a 10 W LED bulb, or driving ~19 m)*.

---

## Final Project Carbon Footprint (Phases 1–15 Summary)

| Metric | Cumulative Project Estimate | Everyday Comparison / Notes |
| :--- | :---: | :--- |
| **Estimated Input Tokens** | **~2,605k tokens** | Accumulated multi-file context + lecture PDF transcription across 15 phases |
| **Estimated Output Tokens** | **~494k tokens** | Generated React/TS/Python code, simulations, CI configs, and project docs |
| **Total Tokens** | **~3,099k (~3.10M) tokens** | Roughly ~150+ interactive turns across the full build |
| **Operational Electricity** | **~320.2 Wh (~0.320 kWh)** | Includes `1.15` hyperscale data-center PUE |
| **Operational Emissions** | **~128.1 g CO₂e (~0.13 kg CO₂e)** | At `400 g CO₂e / kWh` global grid intensity |
| **Everyday Equivalents** | — | **~17.8 full smartphone charges** · boiling **~3.05 L** of water · running a **10 W LED bulb for ~32 hours** · driving **~712 m** in a petrol car |
| **Unquantified Lifecycle Scope** | *Not included above* | Amortized model training, GPU/chip embodied carbon, land use, and cooling water evaporation |

[human]: https://img.shields.io/badge/%5BHuman%5D-2563EB?style=flat-square
[ai]: https://img.shields.io/badge/%5BAI%5D-EA580C?style=flat-square
[human-ai]: https://img.shields.io/badge/%5BHuman%2FAI%5D-0D9488?style=flat-square
