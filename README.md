# HLM Interpretation Trainer

[![License: MIT](https://img.shields.io/badge/License-MIT-lightgrey.svg)](https://opensource.org/licenses/MIT)
[![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)

An interactive, adaptive exam trainer for Hierarchical Linear Models (HLM) at university level. Covers all standard and repeated-measures HLM model types with real-time correction, per-model mastery tracking, and generous answer recognition optimized for non-native German speakers.

---

<!-- Add a screenshot of the app here -->
![HLM Trainer Screenshot](docs/screenshot.png)

---

## Features

- 🎯 **Adaptive Difficulty** — Questions scale from basic coefficient interpretation to complex exam traps across 4 difficulty levels (*leicht, mittel, schwer, prüfungsnah*)
- 🧠 **13 HLM Models** — Full coverage of standard HLM (IOM, RIM, RCM, IAOM, SAOM) and repeated-measures models (trend and contrast variants)
- 📊 **Mastery Tracking** — Per-model mastery scores (0–100) with progressive unlocking of A-Fragen and K-Prim question formats
- ✅ **Generous Answer Recognition** — Keyword matching with synonym map, morphological normalization, stem matching, and Levenshtein fuzzy matching (≤ 2 typos) — optimized for non-native German speakers
- 💻 **R Code Library** — Complete `lme4` code snippets for all 13 models, copyable with one click
- 📋 **Paste Real Output** — Paste your own `lmer` summary output; the app parses it and generates targeted questions from it
- 🔒 **No Backend** — Runs entirely in the browser; mastery state persists via `localStorage`
- 🌐 **Multilingual-Friendly** — Questions in German; answer recognition accepts German, English, and Italian terminology

---

## Models Covered

**Standard HLM**

| Abbreviation | Model |
|---|---|
| IOM | Intercept-Only Model |
| RIM | Random-Intercept Model |
| RCM | Random-Coefficients Model |
| IAOM | Intercept-as-Outcome / Contextual Effect Model |
| SAOM | Slope-as-Outcome Model with Cross-Level Interaction |

**Repeated Measures**

| Abbreviation | Model |
|---|---|
| RM-IOM | Intercept-Only (Repeated Measures) |
| RM-Trend-RI | Random-Intercept Linear Trend Model |
| RM-Trend-RC | Random-Coefficients Linear Trend Model |
| RM-Trend-SAOM | Slope-as-Outcome Linear Trend Model |
| RM-Kontrast-RI | Random-Intercept Contrast Model |
| RM-Kontrast-RC | Random-Coefficients Contrast Model |
| RM-Kontrast-SAOM | Slope-as-Outcome Contrast Model |

---

## Question Types

The trainer covers 19 distinct question types across all models:

- **Fixed effects** — Interpret γ₀₀ (grand mean intercept), γ₁₀ (fixed slope), γ₀₁ (Level-2 predictor effect)
- **Cross-level interaction** — Interpret γ₁₁ and its simple slopes
- **Random effects** — Random intercept variance (τ₀₀), random slope variance (τ₁₁), intercept–slope correlation
- **ICC** — Compute and interpret the Intraclass Correlation Coefficient; assess whether HLM is warranted
- **Variance explained** — Level-1, Level-2, and cross-level pseudo-R²
- **Model comparison** — Likelihood-ratio tests, deviance difference, AIC/BIC interpretation
- **Centering** — Grand-mean vs. group-mean centering and its implications
- **Within vs. between effects** — Composition effects, contextual effects, disaggregation
- **Repeated measures** — Trend vs. contrast coding, dummy-coded time contrasts (k1, k2, k3)
- **Exam traps** — Common misinterpretations (e.g. ICC as causal, negative pseudo-R², reference category confusion)

---

## Adaptive Mastery System

Each of the 13 models has its own mastery score, updated via a weighted running average (30% new answer, 70% prior history).

```
Mastery 0–40%   Level 1 · Basic interpretation · ICC · Variance components · Fixed effects
Mastery 40–60%  Level 2 · Model comparison · R² · Random effects · Contextual effects
Mastery 60–75%  Level 3 · Exam traps · Within vs. between · Trend vs. contrast
Mastery ≥75%    Level 4 · A-Fragen (MCQ) · K-Prim · Mixed theory/application  [UNLOCKED]
```

Advanced question formats unlock progressively per model:

| Format | Unlock condition |
|---|---|
| A-Fragen (multiple choice) | Mastery ≥ 60% **and** ≥ 5 open questions answered |
| K-Prim (true/false clusters) | Mastery ≥ 70% **and** ≥ 8 open questions answered |

---

## Getting Started

```bash
# Clone the repository
git clone https://github.com/USERNAME/hlm-trainer.git
cd hlm-trainer

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Opens at `http://localhost:5173` — no backend, no API keys required.

### One-command setup (macOS)

For non-technical users or sharing the app with students:

```bash
./setup   # installs Node.js if missing, installs deps, builds the app
./start   # serves the built app at http://localhost:3000 and opens the browser
```

`setup` handles Node.js installation automatically — via nvm, Homebrew, or the official Node.js installer from nodejs.org, whichever is available.

---

## Project Structure

```
src/
├── data/           # Question bank, R code snippets, sample lmer outputs, datasets
├── lib/            # Answer evaluator, mastery system, question generator, output parser
├── components/     # Reusable UI: CodeBlock, CorrectionPanel, MasteryBadge, QuestionCard, …
├── pages/          # Training, Data, Models, R-Code, Output, Mastery pages
└── types/          # TypeScript interfaces (Question, RubricItem, CorrectionResult, …)
```

---

## Answer Recognition

The evaluator applies five matching levels per rubric keyword, in order:

1. **Direct match** — after Unicode normalization (ä→a, ö→o, ü→u, ß→ss, hyphens→spaces)
2. **Synonym map** — 400+ entries covering German, English, and Italian terminology variants
3. **Stem matching** — first 75% of the keyword (min. 4 characters), handles inflected forms
4. **Numeric tolerance** — extracts floats from the answer, allows ±0.005 or ×100 for percentages
5. **Levenshtein fuzzy matching** — ≤ 2 character edits per word (≥ 6 characters), catches typos

**Scoring rules** — designed to reward understanding over exact phrasing:
- Any answer with substantive content (> 5 words) scores at least **2.0 / 10**
- Matching one required keyword guarantees at least **5.0 / 10**
- Longer answers (≥ 20 words: +0.5 bonus; ≥ 40 words: +1.0 bonus)
- Scores are always rounded **up** to the nearest 0.5

---

## Contributing

Contributions are welcome, especially new exam-quality questions.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-questions`)
3. Commit your changes and open a pull request

The question bank lives in `src/data/questions.ts`. Each question requires a `rubric` array with human-readable `description` fields — see existing questions for the format.

Issues are open for:
- New questions or model coverage gaps
- Additional language support in the synonym map
- UI improvements or accessibility fixes

---

## License & Attribution

```
© Max-Josef Amberg

Licensed under the MIT License.
You are free to use, modify, and distribute this software for any purpose,
provided the original copyright notice is retained.
```

---

## Acknowledgements

- Output format and terminology based on [lme4](https://github.com/lme4/lme4) and [lmerTest](https://github.com/runehaubo/lmerTestR)
- Question design follows German *Statistik IV* curriculum conventions (psychology / social sciences)
- R code snippets compatible with `lme4` + `lmerTest` running on R ≥ 4.0
