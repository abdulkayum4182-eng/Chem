# Rules for Writing Organic Chemistry Content (`gooddex`)

> **Scope:** Specialized authoring, diagramming, mechanism, stereochemistry, and JEE PYQ verification rules for **Organic Chemistry** units in **gooddex** (built on top of `CHEMISTRY_CONTENT_RULES.md`).

---

## 1. Conserved-Unit Atom Mapping (Visual Pedagogy Standard)

Organic reactions become effortless when learners can visually track *every piece of the reactant* into the intermediate and product (`src/components/ConservedReactionSvg.tsx` & `src/data/wolffKishnerGeometry.ts`).

### Fixed Color-to-Role Assignment
Maintain **one unchanging color per conserved molecular fragment** across Reactant $\rightarrow$ Intermediate $\rightarrow$ Product:

| Role (`ConservedUnitId` / `PALETTE`) | Hex Token | Organic Chemistry Usage |
| :--- | :--- | :--- |
| **`backbone` / `unitCarbon`** | `#0F172A` / `#243B63` | Conserved carbon skeleton, aromatic rings, carbonyl carbon, migrating `R` group |
| **`incoming` / `nucleophile`** | `#1659E8` (or `#6D3FB5` in `DECK_PALETTE`) | Incoming `Rᵟ⁻` (Grignard/Gilman), `H⁻`/`D⁻` hydride, carbene `:CCl₂`, `CO₂` electrophile |
| **`oxygen` / `unitOxygen`** | `#C83244` / `#C63646` | Carbonyl `=O`, alcoholic/phenolic `—OH`, ether `—OR`, peroxide `—O—O—`, cleaved `C—O` bond |
| **`proton` / `nitrogen`** | `#12785C` / `#0C8262` | Tracked `H⁺`/`D⁺` (`H₂O`/`D₂O` workup), `—C≡N`, imines, `—NH₂`, `N₂↑` extrusion |
| **`leaving` / `unitHydrogen`** | `#D96B27` / `#B85D08` | Leaving groups (`—Cl`, `—Br`, `—I`, `—OTs`, `—OCOR`), mobile α/β-hydrogens |
| **`electrons` / `unitElectrons`** | `#0280C2` / `#7C3AED` | Curved two-electron arrows, lone pairs, formal charges (`⊕`, `⊖`) |
| **`reactionArrow`** | `#B83988` | Forward / mechanistic transformation arrow (neutral `#64748B` in MCQs) |

**Interactive Highlighting:** In `ConservedReactionSvg`, tag each SVG group with its unit ID so clicking a legend pill dims non-selected units cleanly (`opacity: 0.2` vs `1.0`).

---

## 2. Skeletal Bond-Line SVG Rules (`McqSvgPrimitives.tsx`)

Never represent complex organic ring or stereochemical MCQ structures purely as text strings when learners must inspect connectivity, ring aromaticity, or `ortho/meta/para` orientation.

### A. Aromatic Rings vs. Saturated Rings (Strict Visual Separation)
- **Benzene / Phenols / Aryl Ethers:** Always draw `HexRing` with `aromatic = true` (inner circle or 3 alternating Kekulé double bonds). **Never omit the aromatic circle/double bonds** on phenyl rings.
- **Cyclohexane / Cyclohexanols / Cycloalkenes:** Draw `HexRing` with `aromatic = false` (empty hexagon, plus explicit double bond for alkenes/quinones).
- *Why:* Exam questions routinely pit `Ph—O—Et` (gives phenol + `EtBr`) against `cyclohexyl—O—Et` (gives `C₆H₁₁Br` + `EtOH`). Missing or extra circles invert the chemistry!

### B. Ring Geometry & Vertex Indexing (`HexRing`)
`HexRing` (`cx, cy, r`) uses a **pointy-top regular hexagon**:
- `12 o'clock`: `(cx, cy - r)`
- `2 o'clock`: `(cx + 0.866r, cy - 0.5r)`
- `4 o'clock`: `(cx + 0.866r, cy + 0.5r)`
- `6 o'clock`: `(cx, cy + r)`
- `8 o'clock`: `(cx - 0.866r, cy + 0.5r)`
- `10 o'clock`: `(cx - 0.866r, cy - 0.5r)`
- **Exact vertex attachment:** Exocyclic substituents (`—OH`, `—CH₂OH`, `—NO₂`, `—Br`, `—CH₃`) must terminate strictly at the exact `(x, y)` coordinates of a vertex—never floating near an edge.
- **Multiple bonds (`VDoubleBond` / `HDoubleBond` / ring alkenes):** Keep parallel bond spacing clean (`gap ≈ 4.6`), with internal double bonds inset by `~3–4 px` inside cyclic polygons. Never cross bond lines or leave unclosed polygons.

### C. Stereochemical Wedges, Dashes & Conformation Rules
- Use `SolidWedge` for bonds pointing **toward** the viewer and hatched dashed wedges for bonds **away**.
- **Verify Cahn–Ingold–Prelog (`R`/`S`) and `E`/`Z` assignments independently** after rotating or reflecting any structure! When showing a rotated product (e.g., $\mathrm{S_N2}$ inversion rotated $180^\circ$ in the plane of the page or around the vertical axis), explicitly confirm the $(R)/(S)$ descriptor matches the drawing.
- **Never attach orphan bonds:** A `3°` vertex has max 4 total bonds (`H` implicit); `sp²` alkene carbons have trigonal `120°` geometry; `sp` alkynes (`—C≡C—`) **must be drawn collinear (`180°`)**, never bent.

### D. SMILES Rendering (`SmilesStructureView.tsx`)
- For Atlas / Chemistry Lens 2D previews, supply **valid canonical or isomeric SMILES** (e.g., `Oc1ccccc1C=O` for salicylaldehyde).
- Remember that `smiles-drawer` displays stereochemistry (`@`/`@@`, `/`/`\`) only when explicitly encoded—verify every Chemistry Lens SMILES renders accurately in `.chem-svg-plate` and supply `formula` as fallback.

---

## 3. Mechanism, Reactivity & Electron-Pushing Rules

1. **Always Check Priority Before Pushing Arrows:**
   - **Acid–base first:** Active protons (`—SO₃H`, `—COOH`, `—OH`, `—SH`, `—NH`, `—C≡C—H`, active methylene) react *diffusion-controlled* before nucleophilic addition (`C=O`, `C≡N`) or substitution (`C—X`, epoxides) with strong bases (`RMgX`, `RLi`, `LiAlH₄`, `NaH`).
   - **Carbocation rearrangements:** Whenever a reaction forms a carbocation intermediate (`H₂SO₄`/`H₃PO₄` alcohol dehydration, `HX` substitution on `2°`/`1°` alcohols, `S_N1` solvolysis, Friedel–Crafts alkylation), explicitly check for:
     1. **1,2-Hydride shift**,
     2. **1,2-Methyl / Phenyl shift**,
     3. **Ring expansion** (e.g., `4 → 5`, `5 → 6` strained cycloalkylmethyl cations), and
     4. **Bredt's rule** (no bridgehead `C=C` or planar bridgehead `C⁺` in small bridged bicyclic rings).
2. **Distinguish Competing Reagents & Conditions Explicitly:**
   - **Hydrides:** `NaBH₄` (aldehydes, ketones, acid chlorides only; leaves esters/acids/nitriles/isolated `C=C` untouched) vs. `LiAlH₄` (reduces almost everything including esters, acids, amides, nitriles, epoxides) vs. `B₂H₆/THF` (selectively reduces `—COOH` over ester/halide/nitro, *and* hydroborates `C=C`!).
   - **Deoxygenation:** Clemmensen (`Zn(Hg)/conc. HCl` — acid-sensitive `—OH`, ethers, acetals, `C=C` fail) vs. Wolff–Kishner (`NH₂NH₂/KOH, Δ` — base-sensitive halogens/esters undergo E2/hydrolysis) vs. Mozingo (`HS(CH₂)₂SH`, Raney `Ni` — neutral).
   - **Oxidizers:** Mild/anhydrous (`PCC`, `PDC`, `Collins`, `MnO₂` allylic/benzylic, `Cu/573 K` dehydrogenation) vs. strong aqueous (`Jones CrO₃/H₂SO₄`, `KMnO₄/H⁺`, `K₂Cr₂O₇/H₂SO₄` oxidizing `1°` alcohol $\rightarrow$ `—COOH`).
   - **Ether Cleavage (`HI`):**
     - `Ar—O—R + HI`: `C(sp²)–O` **never breaks** $\rightarrow$ always forms `ArOH + R—I` (even with excess hot `HI`).
     - `1° / 2°` alkyl ethers with `1 eq` cold `HI` $\rightarrow$ **$\mathrm{S_N2}$** puts `I` on the **less hindered** group.
     - `3°`, **benzylic**, or **allylic** `sp³` ethers with `HI` $\rightarrow$ **$\mathrm{S_N1}$** puts `I` on the **carbocation-stabilized** group (e.g., `PhCH₂—O—CH₃ + 1 eq HI → PhCH₂I + CH₃OH`; `Ph—O—t-Bu + HI → PhOH + t-BuI`).
   - **Phenol EAS & Tests:**
     - `Br₂ / H₂O` (polar) $\rightarrow$ `2,4,6-tribromophenol` (also via `4-hydroxybenzenesulfonic acid` or salicylic acid ipso-displacement) vs. `Br₂ / CS₂` or `CHCl₃` (low-polarity, `< 5 °C`) $\rightarrow$ `4-bromophenol` major.
     - **Phthalein dye test** (`phthalic anhydride + conc. H₂SO₄`, then `NaOH`): requires a **free *para* position** to phenolic `—OH` (`p-cresol` fails; `phenol`, `2-ethylphenol`, `resorcinol` give colour).
     - **Diagnostic tests:** `FeCl₃` (enol/phenolic `—OH`), `NaHCO₃` (`—COOH`, `—SO₃H`, picric acid — *not* simple phenols), `NaOI` (`CH₃—C(=O)—` or `CH₃—CH(OH)—`), `Lucas` (`3° > 2° >> 1°`), `Victor Meyer` (`1°` red, `2°` blue, `3°` colourless), `CAN` (alcohols red/amber), `Carbylamine` (`1°` amines).

---

## 4. Lesson & Interactive Walkthrough Rules (`UNIT` Design)

When writing or extending organic units (like Alcohols, Phenols, and Ethers / Aldehydes–Ketones):
1. **Curved-Arrow Clarity:** Never describe multi-bond rearrangements in words alone if a step can break into `Act 1` reaction-scheme beats + `ConservedReactionSvg` + a `SolveTogetherCheck` fork asking *"Which bond breaks first?"* or *"Sₙ1 or Sₙ2 at this carbon?"*.
2. **Protect Chemoselectivity Traps:** Always highlight untouched spectator groups (`—Cl`, `C=C`, `—OMe`, `—COOR`) inside `trapNote` and `rightSub` so learners learn what does **not** react.
3. **Interactive Simulations (`ConceptVisualStage.tsx`):** When toggling substrate variants (`1 eq` vs `excess`, `aldehyde` vs `ketone`, `Clemmensen` vs `Wolff–Kishner`), keep carbon counts and conserved substituents identical across modes so learners compare *only* the mechanistic variable.

---

## 5. PYQ & Chapter-End Practice Verification Rules

Before converting any source PDF or external problem bank into live app questions (`McqQuestion` + `McqVisuals*`):

1. **Inspect Rendered Diagrams Visually—Never Trust Text Extraction Alone:**
   - PDF text extraction drops aromatic circles, wedges/dashes, `C=C` positions, charges, and rasterized substituents. Render every source page and strip watermarks if any bond or heteroatom is obscured (e.g., heterocyclic `O` inside dihydropyran or tiny `C=C` ticks).
2. **Audit Every Source Diagram for Known Publisher Typos Before Coding SVG:**
   - Verify atom valences (`C ≤ 4` bonds), exact carbon chain length across prompt & options, ring aromaticity (`HexRing aromatic={true|false}`), and `ortho/meta/para` substituent symmetry.
   - Check whether two options are accidentally drawn identically (e.g., `cyclohex-3-en-1-ol` drawn twice instead of `cyclohex-2-en-1-ol` vs `cyclohex-3-en-1-ol`) and fix the SVG in code rather than reproducing the broken drawing.
   - Remove stray SVG vector ticks (`C3` extra methyl-like line, broken bridgehead bonds, mis-positioned `–OH`) and cross-check the corrected SVG against the official answer key.
3. **Document Exam-Authority Divergences:**
   - If an exam key uses a simplified rule (e.g., unrearranged `pent-1-ol` dehydration, `+M > +H` acidity ranking of *p*-OMe vs *p*-Me phenol, or percentage-point `%O` difference), implement the official answer key so scoring matches the exam, **and state the nuance honestly in `trapNote`**.
4. **Separate Numerical vs. MCQ Rendering:**
   - Never force an integer/numerical PYQ into a fake 4-option MCQ if it was designed as a numerical calculation (`'numerical'` mode) unless explicitly noted as adapted; better yet, preserve numerical mode with unit/scaling instructions in the prompt.
5. **Monochrome Check on All Newly Drawn Option SVGs:**
   - Ensure every vertex, substituent, and bond inside `McqVisuals*.tsx` reads its stroke/fill from `ink = getMcqInk(colored)`—never hardcode `#C83244` or `#1659E8` inside an unrevealed MCQ card!
