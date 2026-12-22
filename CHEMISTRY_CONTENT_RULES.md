# Rules for Writing Chemistry Content (`gooddex`)

> **Scope:** Applies to every chemistry unit, concept lesson, worked example, reference note, Chemistry Lens entry, and practice/assessment item authored for **gooddex**. For organic-specific drawing geometry, conserved-unit mapping, mechanisms, and JEE PYQ verification, pair this file with `ORGANIC_CHEMISTRY_CONTENT_RULES.md`.

---

## 1. Core Pedagogical Architecture (3-Act Mastery Loop)

Every concept node in `COURSE_UNITS` (`src/data/courseGraph.ts`) follows a strict **3-act progression** designed for active reasoning rather than passive reading:

1. **Act 1 — Teach Them (`TeachLessonData` in `src/data/teachLessonsData.ts`)**
   - Break the concept into **3–4 progressive beats** (`TeachBeat`), revealed one at a time (*Idea 1 of N*). Never dump an entire chapter into a single scrolling wall of text.
   - **One idea per beat:** Each beat must have:
     - `kicker`: Short locator (`Idea 1 · <Principle Name>`).
     - `heading`: Active, claim-style headline (states *what happens or why*, never a vague topic label like `"Introduction"`).
     - `body`: **2–4 crisp sentences** (target ~45–80 words). Lead with mechanism/causality (*why* electrons, protons, or energies move), not rote memorization.
     - `visual`: Structured visual block (`reaction`, `compare`, `ladder`, or `interactive` Stage + `ConservedReactionSvg`).
     - `keyPoint`: Single crisp takeaway sentence learners can recall under exam pressure.
   - End the lesson with a **1–2 sentence `ruleSummary`** that unifies the beats into a decision rule.

2. **Act 2 — Solve Together (`LessonWorkedExample` in `src/data/workedExamplesLessons.ts`)**
   - **Mask the answer first:** Render the reaction diagram with `hideProduct = true` until the learner completes the midway decision check.
   - **Step 1 only at start:** Show `steps[0]` (problem setup / bond & group identification) and immediately pause for **`interactiveCheck`** (`SolveTogetherCheck` — 3 focused choices probing the *crucial mechanistic fork*).
   - **Unlock Steps 2–N + Product** only after the learner commits to a choice, with targeted `correctFeedback` and diagnostic `wrongFeedback` (explain *why* the misconception fails).

3. **Act 3 — Let Them Solve (`McqQuestion` across `COURSE_UNITS`)**
   - Only assign problems whose prerequisites were explicitly taught in Act 1 & Act 2 of that lesson or earlier lessons.
   - Group multi-concept synthesis and previous-year exam (PYQ) marathons into dedicated **Checkpoint** or **Chapter-End Practice** nodes.

---

## 2. Chemical Typography, Formulas & Symbols

Use clean, accessible Unicode chemistry notation with `.chem-text` styling (`Plus Jakarta Sans`) in all prose, options, and labels. **Never write raw Markdown/LaTeX delimiters** (`$...$`, `\rightarrow`, `_{2}`) inside UI strings unless a dedicated math parser wraps that field.

| Element | Standard Format | Avoid |
| :--- | :--- | :--- |
| Subscripts | Unicode subscripts: `H₂O`, `H₂SO₄`, `C₆H₆`, `KMnO₄`, `NH₄⁺` | `H2O`, `H_2O` in prose |
| Superscripts & Charges | Unicode superscripts / symbols: `Mg²⁺`, `O⁻`, `H₃O⁺`, `e⁻`, `δ⁺`, `δ⁻`, `⊖`, `⊕`, `1°`, `2°`, `3°` | `O-`, `delta+`, `1 deg` |
| Chemical Bonds (inline) | Em-dash `—` for single, `=` for double, `≡` for triple (`R—OH`, `R₂C=O`, `R—C≡N`) | Bare `-` that breaks awkwardly across lines (`R-OH`) |
| Arrows & Conditions | `→`, `⇌`, `↑` (gas), `↓` (precipitate), `Δ` (heat), `hν` (light) | ASCII `->`, `<->` in learner-facing copy |
| Quantities & Units | Non-breaking / spaced SI units: `413 K`, `25 °C`, `4–7 atm`, `22.4 L`, `pKₐ ≈ 4.7` | `413K`, `25C`, `pKa` without subscript |
| Equilibria & Phases | `(s)`, `(l)`, `(g)`, `(aq)`, `(alc.)`, `anhyd.`, `conc.`, `dil.`, `1 eq`, `excess` | Undefined abbreviations |

---

## 3. Universal Chemistry Color-Coding Rules

Color in **gooddex** is **semantic, conserved, and pedagogically gated**—never decorative rainbow styling.

### A. Semantic Accent & Diagnostic Palette
- **Warm Paper / Midnight Plum Neutral Surface (`#FBF8F3` / `#FFFDF9`):** Every chemical formula card, reaction plate, and SVG **must** sit inside a `.chem-svg-plate` container so dark carbon ink remains high-contrast in **Dark Mode** (`[data-theme='dark']` forces `#f8f3eb` plate background).
- **Conserved Functional Ink Tokens (`McqInkPalette` / `CONSERVED_UNIT_COLORS`):**
  - **Conserved Carbon / Framework:** `#0F172A` / `#243B63` (Deep slate / indigo-navy)
  - **Incoming Reagent / Nucleophile / Electron-rich partner:** `#1659E8` (Horizon blue) or `#6D3FB5` (Royal violet for base/hydride/metal)
  - **Oxygen / Leaving Group / Oxidized Site (`=O`, `—OH`, `—OR`):** `#C83244` / `#C63646` (Crimson)
  - **Nitrogen / Tracked Proton or Hydride (`H⁺`, `D⁺`, `H⁻`, `—CN`, `—NH₂`):** `#12785C` / `#0C8262` (Emerald / Sage teal)
  - **Cleaved Fragment / Leaving Halide / Tracked H tag:** `#D96B27` / `#B85D08` (Amber)
  - **Curved Arrows & Charges:** `#0280C2` / `#7C3AED` (Cerulean / Violet)
  - **Reaction Arrow:** `#B83988` or `#64748B` (neutral)

### B. Strict Monochrome-Until-Reveal Rule (Zero Spoiler Leakage)
- **Rule (`shouldShowQuestionColor` in `src/data/mcqQuestionsData.ts`):**
  - In **unanswered questions** and **masked worked examples**, all structures in the prompt and all 4 option cards **must render in strict monochrome (`MONO_INK`)**.
  - Color (`COLOR_INK`) unlocks **only** after the learner submits an answer, opens the Hint, or opens the Solution.
  - **Why:** Highlighting the leaving group in amber or incoming group in blue *before* the attempt leaks the reactive site and defeats pattern recognition.
- **In Act 1 (`TeachThemView`) and Revealed Solutions:** Full conserved color-coding is **mandatory** whenever tracing how reactants reorganize into products.

### C. Study Highlight & Pin Colors (`src/data/studyAnnotations.ts`)
- **Amber (`study-hl-amber`):** Key rules, core definitions, governing orders.
- **Rose (`study-hl-rose`):** Exam traps, exceptions, inversion/fail conditions.
- **Teal dotted underline (`study-hl-pin`):** Pinned Chemistry Lens vocabulary terms.
- Any learner-facing prose paragraph in a lesson or worked example must carry a stable `data-block-id` so `AnnotatedText` can render highlights cleanly.

---

## 4. Question & Assessment Authoring Rules (`McqQuestion`)

### A. Supported Question Modes & Answer Key Hygiene
- **Modes:** `'single'` (1 correct choice), `'multiple'` (1–4 correct choices; enforce `selectedLetters` array matching exact set), and `'numerical'` (exact integer / rounded value for Chapter-End PYQs; requires numerical input UI extension where used).
- **Zero positional bias (`pedagogyEngine.ts`):** Options are deterministically shuffled at runtime via `buildShuffledQuestionView`, so **never** rely on `"All of the above"` / `"Both (A) and (B)"` phrasings that break when A–D reorder! Rewrite compound choices explicitly (e.g., `"I and II only"`, `"Both Statement I and Statement II are true"`).
- **Accessible labels always required:** Even when an option renders an SVG (`visualKey`), populate `option.label` with an accurate text/formula description for screen readers, review logs, and fallback rendering.

### B. Required Pedagogical Fields on Every Question
Every `McqQuestion` must include all four instructional fields:
1. **`hint`:** Points to the *governing principle* (thermodynamic vs. kinetic control, $\mathrm{p}K_a$ gap, steric hindrance, solvent polarity) **without naming the winning option**.
2. **`verdict`:** One crisp sentence stating *what* happens and *why* (shown immediately on submit).
3. **`solutionSteps` (2–4 steps):** Ordered causal chain from substrate inspection $\rightarrow$ reactive intermediate / rate-determining step $\rightarrow$ final product & stereochemistry/stoichiometry check.
4. **`trapNote`:** Calls out the #1 mistake students make on this problem (or distinguishes a close look-alike reagent/condition).

### C. Assertion–Reason & Two-Statement Questions
- Keep statements mathematically and chemically independent until evaluating the causal link.
- Explicitly note in `solutionSteps` whether Statement I is true/false, Statement II is true/false, and *why* II does or does not govern I's mechanism/property.

### D. Numerical / Stoichiometry Questions
- Always specify:
  1. Exact basis (`1 mol` of substrate, `x g` sample, or `% by mass`).
  2. Exact multiplier & rounding rule in the stem (e.g., `"nearest integer"`, `"__ × 10⁻² mol"`, `"__ × 10⁻¹ %"`).
  3. Whether `"percentage-point difference"` ($\Delta\% = \%_2 - \%_1$) vs. `"relative % change"` is intended (match official exam conventions and state clearly).

---

## 5. Chemistry Lens & "Explain" Rules (`src/data/chemistryExplainEngine.ts`)

Every term, reagent, or sentence highlighted by a learner goes through `ChemistryLensResult` with **zone awareness (`StudyZone`)**:

1. **Spoiler Lock (`question-locked`, `example-locked`):**
   - Never reveal the answer, final product name, or winning reaction pathway while a question or guided example check is still locked.
   - Return `HintLayers`:
     - `focusCue` (what structural feature to inspect),
     - `principleCue` (general chemical law or scale),
     - `safeguardCue` (what false assumption to avoid).
2. **Unlocked Zones (`theory`, `example-open`, `solution`):**
   - Return `StructuredExplainBlock` with 5 concise, scannable layers:
     - `quickSummary` (1–2 sentences),
     - `keyRule` (governing chemical rule),
     - `pathwaySteps` (step-by-step arrow sequence),
     - `comparisonRows` (`Reagent / Variant` vs `Outcome`),
     - `watchOut` (exam trap / chemo- or regioselectivity exception).
   - Provide canonical `smiles`, `formula`, and `pka` whenever a compound entry is added to `CHEMISTRY_ATLAS`.

---

## 6. Scientific Accuracy & Editorial QA Checklist

Before shipping any chemistry lesson or question batch, verify **every** item below:
- [ ] **Mass & Charge Balance:** Stoichiometry, electron counts, formal charges (`+`, `−`), and leaving-group byproducts match on both sides (especially in numerical & excess-reagent problems).
- [ ] **Conditions Specified:** Temperature (`413 K` vs `443 K`, `< 5 °C` vs `Δ`), solvent (`dry Et₂O`, `THF`, `H₂O` vs `CS₂`/`CHCl₃`), and stoichiometry (`1 eq` vs `excess`) are stated explicitly whenever they alter the product.
- [ ] **No Textbook Contradiction Flagged:** Where official exam keys (e.g., NCERT/NTA) differ from edge experimental values (or simplify a minor rearrangement), explicitly document the exam convention inside `trapNote`.
- [ ] **Dark & Light Mode Check:** Every SVG, table, and diagram plate wraps dark ink in `.chem-svg-plate` and keeps monochrome gating intact on question cards.
- [ ] **Zero Wall of Text:** Every `TeachBeat` body stays concise and visual-first, and every worked example pauses for `interactiveCheck`.

---

## 7. Fluid Textbook Write-Up & Inline SVG Authoring (`src/data/textbookBlocks.ts`)

For upcoming units, reaction sequences, stoichiometry derivations, and rich concept narratives, authors can bypass rigid single-format note boxes by supplying composable **`TextbookBlock[]`** arrays (`writeup`, `overviewWriteup`, `closingWriteup`, `statementWriteup`, `walkthroughWriteup`, `promptWriteup`, `solutionWriteup`).

### Available Composable Blocks (`TextbookBlocks.tsx`)
Mix and match freely in any natural order:
- **`heading` / `prose`:** Editorial headings (`kicker?`, `title`) and clear textbook paragraphs (`lead?: boolean`). Supports safe declarative inline markup: `**bold**`, `*italic*`, `` `formula/reagent` ``, `==highlight==`, and `{teal:...}` / `{amber:...}` / `{crimson:...}` / `{violet:...}` (leaves chiral `C*` untouched; zero raw HTML).
- **`step`:** ExamSIDE-style step-anchored block pairing `title`, explanatory `body`, an optional aligned `equation`, an inline `svgKey` (resolved via `ChemVisualStage` or `McqVisual`), an inline `chemVisual`, or a `smiles` diagram, plus an `outcome` line.
- **`reactionFlow`:** Connected multi-stage SVG reaction arrow chain (`stages` with `formula`, `label`, `reagentAbove`, `reagentBelow`, `highlight`) ideal for `A → B → C` synthesis sequences and stoichiometry mole chains.
- **`equation`:** Centered, dark-mode-safe stoichiometry or balanced reaction plate (`label`, `expression`, optional highlighted final answer `highlight`, `note`).
- **`svg` / `chemVisual` / `smiles`:** Embeds any registered SVG (`visualKey`), 5-archetype `ChemVisualSpec`, or `SmilesStructureView` directly inside a narrative or solution with an optional `caption`.
- **`table` / `bullets` / `callout`:** Comparison tables, ordered/unordered elimination lists, and clean hairline textbook callouts (`tone: 'insight' | 'rule' | 'trap' | 'example'`).

### Authoring Guidance
- **Lead with the decisive pivot:** Open solutions with *what decides the path* before expanding algebra or curved arrows.
- **No duplicate visuals:** When `solutionWriteup` embeds `solutionVisualKey` or an inline `chemVisual`, the player automatically skips duplicating the standalone header diagram above it and keeps the full textbook walkthrough visible immediately on reveal.

