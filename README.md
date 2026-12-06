# PH3406 Open Quantum Systems — Interactive Course Notebooks

**Live Webpage:** [https://kts-physics.github.io/PH3406-Open-Quantum-Systems/](https://kts-physics.github.io/PH3406-Open-Quantum-Systems/)  
**Author & Instructor:** Dr. Koh Teck Seng (School of Physical and Mathematical Sciences, Nanyang Technological University, Singapore)

---

## Course Overview

Interactive lecture notes, worked examples, problem sets, source PDFs, and in-browser computational verification for **PH3406: Open Quantum Systems** (*Version 4, Jan 2026*).

- **Front Matter:** Cover Page, Interactive Table of Contents, and Foreword
- **Chapter 1:** Basic Quantum Mechanics *(Bloch sphere & Stern–Gerlach labs)*
- **Chapter 2:** Entanglement *(EPR, Bell basis, and CHSH violation explorer)*
- **Chapter 3:** Density Matrix Formalism *(Purity, von Neumann entropy, partial trace)*
- **Chapter 4:** Decoherence *(Einselection, which-path interference, central-spin model)*
- **Chapter 5:** Quantum Operations Formalism *(CPTP maps, Kraus operators, noisy channels, tomography)*
- **Chapter 6:** Master Equation Formalism *(GKSL Lindblad equation, Wiener–Khinchin–Einstein theorem, canonical models)*

All symbolic (`SymPy`) and numerical (`NumPy`) verifications run **100% client-side in your browser** via Pyodide WebAssembly—no local Python installation is required to read the notes or run any code cell.

---

## Assessment Overview

**No Final Exam.** Course assessment consists of:

- **Midterm 1 (20%):** Closed book, **Week 7**.
- **Midterm 2 (20%):** Closed book, **Week 13**.
- **Weekly Concept Quizzes (20%):** Closed book, running weekly from **Week 2 to Week 12**; your **best 10 out of 11** quiz scores count.
- **Project — "Student as Builder" (40%):** Runs from **Week 8 to Week 13**, with **oral presentation (start of Week 14)** and **peer review (end of Week 14)** (see [`STUDENT_PROJECT.md`](./STUDENT_PROJECT.md)).

---

## "Faculty as Builder" → "Student as Builder"

This repository is intentionally structured as a transparent exemplar for the **PH3406 Student as Builder** project:

- **[`AI_USE_LOG.md`](./AI_USE_LOG.md)** documents the chronological human–AI build process across the entire semester's materials—including where the instructor authored the physics, caught conceptual or pedagogical errors (such as reclassifying Bohr's principles out of definition boxes and hiding the CHSH plot until students attempt the derivation first), pruned unneeded features, and debugged deployment.
- **[`STUDENT_PROJECT.md`](./STUDENT_PROJECT.md)** contains the complete **Student as Builder** project brief, dual-track setup guide (`Google AI Studio + GitHub` or `Google Colab`), examples, timeline, and assessment rubric.
- **How to use this repo as a reference:** Inspect the modular data vs. UI separation (`src/data/` vs. `src/components/`), how independent checks (`verify(...)` assertions in `SymPy`/`NumPy`) test physics identities against analytic results, and how `AI_USE_LOG.md` records both successes and errors honestly.

---

## Repository Structure

```text
├── README.md                  # Project overview & exemplar guide
├── AI_USE_LOG.md              # Transparent human–AI development log (kept outside student app)
├── .github/workflows/         # Automated GitHub Pages build & deployment
├── public/
│   ├── pyodide-worker.js      # In-browser Python (NumPy + SymPy) Web Worker
│   └── assets/                # Source chapter PDFs and extracted figures
└── src/
    ├── App.tsx                # Main notebook workspace & chapter router
    ├── components/            # MathText (KaTeX), PdfViewer, PythonCell & physics labs
    └── data/                  # Front matter (ch0) & Chapters 1–6 structured units
```

---

## Running Locally (Optional)

You can use the hosted webpage directly, or run the project locally with Node.js (v20+):

```bash
npm install --legacy-peer-deps
npm run dev
```

Open `http://localhost:3000` in your browser.
