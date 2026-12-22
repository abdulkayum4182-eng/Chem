/**
 * Wave 3 — Batch 5: Unit 9 Extra Practice / PYQs Part 1 (Q1–Q48 = 48 MCQs)
 * - EP1 (Q1–Q15): HI Cleavage, Cu/573 K, Phenolphthalein, Polyols, Ac₂O & Williamson
 * - EP2 (Q16–Q30): Aryl vs Cyclohexyl HBr, Dow's Process, p-Benzoquinone, Boiling Points & Nitration
 * - EP3 (Q31–Q48): Catechol/Resorcinol/Quinol, pKₐ Matching, Reimer–Tiemann, Michael Thiol & D₂O Quench
 *
 * Need-based 5-archetype authoring, responsive-safe for 390px iPhone & 1440px Desktop.
 */

import type { ChemVisualSpec } from '../mechanismTypes';
import { registerMcqVisuals } from '../mechanismRegistry';

const UNIT9_PYQ_PART1_MCQ_VISUALS: Record<string, ChemVisualSpec> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // EP1 · EXTRA PRACTICE SET 1 (PYQ-1 TO PYQ-15)
  // ═══════════════════════════════════════════════════════════════════════════

  // PYQ-1: Benzyl phenyl ether + HI
  'u9-pyq-01': {
    kind: 'compare',
    id: 'mcq-pyq-01',
    title: 'Benzyl Phenyl Ether + HI: Cleave the sp³ O—CH₂Ph Bond, Spare sp² Ph—O!',
    kicker: 'Statement I False (No Ph—I or PhCH₂OH); Statement II True (—O—CH₂— Breaks Cleanly)',
    branches: [
      {
        id: 'pyq1-br1',
        title: 'Benzylic O—CH₂Ph Cleavage ✓',
        reagentTag: 'sp³ C—O · Activated Sₙ2/Sₙ1',
        verdict: 'favored',
        verdictLabel: 'PhOH + PhCH₂—I',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'PhO', unit: 'reactiveSite', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
              { text: 'CH₂Ph', unit: 'incoming' },
            ],
            subLabel: 'I⁻ attacks —CH₂Ph',
          },
          { kind: 'arrow', top: 'HI', topUnit: 'proton' },
          { kind: 'linear', segments: [{ text: 'PhOH + PhCH₂I', unit: 'reagent' }] },
        ],
        shortNote: 'Protonated oxygen leaves as neutral phenol while I⁻ captures the benzylic carbon.',
      },
      {
        id: 'pyq1-br2',
        title: 'Aryl Ph—O Cleavage (Never!) ✗',
        reagentTag: 'sp² C—O partial π-bond',
        verdict: 'blocked',
        verdictLabel: 'No Ph—I Forms',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }],
            subLabel: 'Ph—O never breaks',
          },
        ],
        shortNote: 'Phenol stays intact even with excess hot HI; iodobenzene cannot form.',
      },
    ],
    shortCaption: 'Statement I is false because PhOH + PhCH₂I form (not PhI + PhCH₂OH); Statement II is true because only the benzylic —O—CH₂— bond cleaves.',
  },

  // PYQ-2: t-BuOH + Cu/573 K -> H+, PhCOOH
  'u9-pyq-02': {
    kind: 'mechanism',
    id: 'mcq-pyq-02',
    title: '3° Alcohol + Hot Cu (573 K) Dehydrates First, Then Esterifies via t-Bu⁺!',
    kicker: 'Zero α-H Switches Cu/573 K From Oxidation to −H₂O; Markovnikov H⁺ Builds C₆H₅COO—t-Bu',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 't-Bu—OH', unit: 'backbone' }] },
        { kind: 'arrow', top: '1. Cu / 573 K', topUnit: 'reagent', bottom: '2. H⁺, PhCOOH', bottomUnit: 'incoming' },
        {
          kind: 'carbonyl',
          left: { text: 'Ph', unit: 'incoming' },
          right: { text: 'O—t-Bu', unit: 'backbone' },
          top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          subLabel: 'tert-Butyl benzoate!',
        },
      ],
    },
    rows: [
      {
        id: 'pyq2-s1',
        stepNumber: 1,
        title: '3° t-BuOH Dehydrates (−H₂O) Over Cu at 573 K to Isobutene',
        items: [
          { kind: 'linear', segments: [{ text: 'Me₂C(OH)—CH₃', unit: 'backbone' }] },
          { kind: 'arrow', top: 'Cu · 573 K', topUnit: 'reagent', bottom: '−H₂O (0 α-H)', bottomUnit: 'reactiveSite' },
          {
            kind: 'alkene',
            tl: { text: 'Me', unit: 'backbone' },
            bl: { text: 'Me', unit: 'backbone' },
            tr: { text: 'H', unit: 'proton' },
            br: { text: 'H', unit: 'proton' },
          },
        ],
        shortCaption: 'Unlike 1°/2° alcohols, 3° alcohols have no α-H and dehydrate to alkenes over heated copper.',
      },
      {
        id: 'pyq2-s2',
        stepNumber: 2,
        title: 'Markovnikov Protonation → 3° t-Bu⁺ → Trapped by PhCOOH',
        items: [
          { kind: 'linear', segments: [{ text: 't-Bu⁺', unit: 'backbone', anchor: 'tbu' }] },
          { kind: 'plus' },
          {
            kind: 'linear',
            segments: [
              { text: 'HO', unit: 'reagent', lonePair: 'top', anchor: 'acid', bondAfter: 'single' },
              { text: 'COPh', unit: 'incoming' },
            ],
          },
          { kind: 'arrow', top: '−H⁺', topUnit: 'proton' },
          {
            kind: 'linear',
            segments: [{ text: 'PhCOO—t-Bu', unit: 'incoming' }],
            subLabel: 'tert-Butyl benzoate',
          },
        ],
        curvedArrows: [
          { from: { item: 2, anchor: 'acid', dx: 0, dy: -10 }, to: { item: 0, anchor: 'tbu', dx: 2, dy: -8 }, bend: 'up' },
        ],
        shortCaption: 'PhCOOH traps the Markovnikov 3° tert-butyl cation cleanly (deactivated —COOH ring avoids Friedel–Crafts).',
      },
    ],
    traceLegend: ['backbone', 'reagent', 'reactiveSite', 'incoming', 'proton'],
  },

  // PYQ-3: Pentan-1-ol -> Pent-1-ene & Butane-1,3-diol -> Buta-1,3-diene
  'u9-pyq-03': {
    kind: 'transformation',
    id: 'mcq-pyq-03',
    title: 'Reagent D = Conc. H₂SO₄ / H₃PO₄; Excess D Double-Dehydrates 1,3-Diol → Buta-1,3-diene!',
    kicker: 'PCC Oxidizes Without Dehydrating; Strong Protic Acid Removes Both —OH Groups to Conjugated Diene',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'HOCH₂—CH₂', unit: 'backbone', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
          { text: 'CH(OH)Me', unit: 'reagent' },
        ],
        subLabel: 'Butane-1,3-diol (C)',
      },
      { kind: 'arrow', top: 'Excess H₂SO₄', topUnit: 'reactiveSite', bottom: '−2 H₂O (D)', bottomUnit: 'proton' },
      {
        kind: 'linear',
        segments: [
          { text: 'CH₂=CH', unit: 'incoming', bondAfter: 'single' },
          { text: 'CH=CH₂', unit: 'incoming' },
        ],
        subLabel: 'Buta-1,3-diene (E)',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'proton', 'incoming'],
    shortCaption: 'Pentan-1-ol → pent-1-ene needs a dehydrating acid (D = H₂SO₄ / H₃PO₄); excess D doubly dehydrates butane-1,3-diol to conjugated buta-1,3-diene (E).',
  },

  // PYQ-4: Phenolphthalein excess NaOH
  'u9-pyq-04': {
    kind: 'compare',
    id: 'mcq-pyq-04',
    title: 'Phenolphthalein Behaviour: Dilute NaOH (Pink sp²) vs Excess NaOH (Colourless sp³)!',
    kicker: 'Adding a Third OH⁻ to the Central Quinonoid Carbon Breaks Extended Conjugation',
    branches: [
      {
        id: 'pyq4-br1',
        title: 'Dilute NaOH (pH 8.3–10)',
        reagentTag: 'Planar sp² conjugated ring',
        verdict: 'favored',
        verdictLabel: 'Bright Pink Dianion',
        items: [
          {
            kind: 'badge',
            title: 'Planar sp² Quinonoid C⁺ Center',
            subtitle: 'Extended π-delocalization → Pink!',
            tone: 'crimson',
          },
        ],
        shortNote: 'Lactone opens and 2 phenolic OHs deprotonate into the classic pink indicator form.',
      },
      {
        id: 'pyq4-br2',
        title: 'Excess Conc. NaOH (pH > 12)',
        reagentTag: 'OH⁻ attacks central carbon ✓',
        verdict: 'alt',
        verdictLabel: 'Colourless Trianion (X)',
        items: [
          {
            kind: 'badge',
            title: 'Tetrahedral sp³ Carbinol C—OH',
            subtitle: 'Interrupts 3-ring conjugation → Clear!',
            tone: 'neutral',
          },
        ],
        shortNote: 'Nucleophilic OH⁻ destroys the sp² quinonoid chromophore, fading the dye cleanly.',
      },
    ],
    shortCaption: 'Excess NaOH attacks the central sp² carbon of pink phenolphthalein dianion to generate a non-conjugated tetrahedral sp³ tri-anionic carbinol (colourless).',
  },

  // PYQ-5: Controlled oxidations I–V producing alcohols
  'u9-pyq-05': {
    kind: 'gallery',
    id: 'mcq-pyq-05',
    title: 'Controlled Alkane & Alkene Oxidations: Only Routes III & IV Stop at Alcohols!',
    kicker: 'Memorize NCERT Catalyst Signatures: Cu/523 K → MeOH; Mo₂O₃ → HCHO; Mn(OAc)₂ → AcOH',
    groups: [
      {
        id: 'pyq5-g1',
        heading: 'Five Oxidation Routes Screened for Alcohol Product',
        subtotalLabel: '2 alcohol routes (III, IV)',
        cards: [
          {
            id: 'pyq5-c3',
            name: 'III. Isobutane + KMnO₄',
            countBadge: 't-BuOH (Alcohol) ✓',
            highlight: true,
            molecule: { kind: 'linear', segments: [{ text: 'Me₃C—H', unit: 'backbone' }, { text: '→ t-BuOH', unit: 'reagent' }] },
            note: '3° C—H selective oxidation',
          },
          {
            id: 'pyq5-c4',
            name: 'IV. CH₄ + O₂ (Cu · 523 K)',
            countBadge: 'CH₃OH (Alcohol) ✓',
            highlight: true,
            molecule: { kind: 'linear', segments: [{ text: 'CH₄', unit: 'backbone' }, { text: '→ CH₃OH', unit: 'reagent' }] },
            note: '100 atm industrial alcohol',
          },
          {
            id: 'pyq5-c1',
            name: 'I. CH₄ + O₂ (Mo₂O₃, Δ)',
            countBadge: 'HCHO (Aldehyde)',
            molecule: { kind: 'linear', segments: [{ text: 'CH₄ → HCHO', unit: 'reactiveSite' }] },
            note: 'Stops at methanal',
          },
          {
            id: 'pyq5-c2',
            name: 'II & V. Mn(OAc)₂ / KMnO₄',
            countBadge: 'CH₃COOH (Acid)',
            molecule: { kind: 'linear', segments: [{ text: '→ CH₃COOH', unit: 'reactiveSite' }] },
            note: 'II (C₂H₆) & V (but-2-ene) give acid',
          },
        ],
      },
    ],
    totalSummary: { label: 'Alcohol-Forming Routes', value: 'III (t-BuOH) and IV (CH₃OH)' },
    shortCaption: 'KMnO₄ oxidizes the 3° C—H of isobutane to t-BuOH (III) and Cu/523 K oxidizes CH₄ to CH₃OH (IV); I gives HCHO while II and V give CH₃COOH.',
  },

  // PYQ-6: Kolbe-Schmitt acidity & NaHCO3
  'u9-pyq-06': {
    kind: 'compare',
    id: 'mcq-pyq-06',
    title: 'Kolbe Product (y = Salicylic Acid, pKₐ 3.0) Beats Phenol (x, pKₐ 10.0) by 10⁷×!',
    kicker: 'Statement B ("x Is More Acidic Than y") Is FALSE — Salicylic Acid Bears —COOH & Evolves CO₂↑',
    branches: [
      {
        id: 'pyq6-br1',
        title: 'x = Phenol (C₆H₆O · MM 94)',
        reagentTag: 'pKₐ ≈ 10.0 (Weaker)',
        verdict: 'alt',
        verdictLabel: 'NaOH ✓ · NaHCO₃ ✗',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }],
            subLabel: 'Violet FeCl₃⁺',
          },
        ],
        shortNote: 'Dissolves in NaOH and burns with sooty flame, yet too weak for NaHCO₃.',
      },
      {
        id: 'pyq6-br2',
        title: 'y = Salicylic Acid (Kolbe)',
        reagentTag: 'pKₐ ≈ 2.98 (Stronger!)',
        verdict: 'favored',
        verdictLabel: 'NaOH ✓ · NaHCO₃ CO₂↑ ✓',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 1, label: 'COOH', unit: 'incoming' },
            ],
            subLabel: 'H-bonded COO⁻',
          },
        ],
        shortNote: 'Carboxylate monoanion gets extra ortho-OH H-bond boost → 10⁷× stronger than x.',
      },
    ],
    shortCaption: 'Vapour density 47 → MM 94 = phenol (x); Kolbe–Schmitt yields salicylic acid (y, pKₐ ≈ 3.0), which is far stronger than phenol (claiming x > y is INCORRECT).',
  },

  // PYQ-7: Classifying 2° alcohols across polyols I–VI
  'u9-pyq-07': {
    kind: 'gallery',
    id: 'mcq-pyq-07',
    title: 'Counting Secondary (2°) Alcohols Across Six Polyols: Three Compounds (II, IV, V)!',
    kicker: 'Count Carbons Directly Attached to C—OH: Two Attached Carbons = 2° (—CH(OH)—)',
    groups: [
      {
        id: 'pyq7-g1',
        heading: 'Compounds Screened for ≥ 1 Secondary (—CH(OH)—) Center',
        subtotalLabel: 'II, IV, V = 3 compounds',
        cards: [
          {
            id: 'pyq7-c1',
            name: 'II · IV · V (Have 2° —OH)',
            countBadge: '3 Compounds ✓',
            highlight: true,
            molecule: {
              kind: 'linear',
              segments: [
                { text: 'R', unit: 'backbone', bondAfter: 'single' },
                { text: 'CH(OH)', unit: 'reagent', bondAfter: 'single' },
                { text: 'R′', unit: 'backbone' },
              ],
            },
            note: 'Butane-1,2-diol (II), Furanose (IV), Pentanediol (V)',
          },
          {
            id: 'pyq7-c2',
            name: 'I. Triethanolamine',
            countBadge: '0 Secondary (All 1°)',
            molecule: { kind: 'linear', segments: [{ text: 'N(CH₂CH₂OH)₃', unit: 'backbone' }] },
            note: 'C—OH bonded to 1 C only',
          },
          {
            id: 'pyq7-c3',
            name: 'III & VI. Bridgehead / Gem-Me',
            countBadge: '0 Secondary (3° / 1°)',
            molecule: { kind: 'linear', segments: [{ text: 'R₃C—OH', unit: 'reactiveSite' }] },
            note: '3 attached carbons = 3° alcohol',
          },
        ],
      },
    ],
    totalSummary: { label: 'Count With ≥ 1 Secondary —OH', value: '3 (Compounds II, IV, and V)' },
    shortCaption: 'Only compounds II (C2 —CH(OH)—), IV (ring/chain —CH(OH)—), and V contain at least one 2° alcohol carbon; I, III, and VI have only 1°/3° OHs.',
  },

  // PYQ-8: Excess Ac2O stoichiometry (n = 4)
  'u9-pyq-08': {
    kind: 'transformation',
    id: 'mcq-pyq-08',
    title: 'Complete Acetylation: Each —OH→—OCOCH₃ Gains +42 g/mol → (290 − 122) / 42 = 4 OH!',
    kicker: 'Add Acetyl (+43) and Subtract Hydrogen (−1) → Net Mass Gain Per Hydroxyl Group = 42 g mol⁻¹',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'R—(OH)ₙ', unit: 'reactiveSite' },
        ],
        subLabel: 'M = 122 g/mol',
      },
      { kind: 'arrow', top: 'Excess Ac₂O', topUnit: 'incoming', bottom: 'ΔM = +42n', bottomUnit: 'reagent' },
      {
        kind: 'linear',
        segments: [
          { text: 'R—(OAc)ₙ', unit: 'incoming' },
        ],
        subLabel: 'M = 290 (Δ = 168)',
      },
      { kind: 'badge', title: 'n = 168 / 42 = 4', subtitle: 'Four —OH groups!', tone: 'teal' },
    ],
    traceLegend: ['reactiveSite', 'incoming', 'reagent'],
    shortCaption: 'Replacing —H (1) with —COCH₃ (43) adds exactly 42 g mol⁻¹ per —OH; total increase ΔM = 290 − 122 = 168 = 4 × 42 → 4 hydroxyl groups.',
  },

  // PYQ-9: Mixed ether + HI -> NaOH -> two NaOI+ alcohols
  'u9-pyq-09': {
    kind: 'transformation',
    id: 'mcq-pyq-09',
    title: '2-Ethoxybutane + Excess HI → EtI + sec-BuI → EtOH + Butan-2-ol (Both Iodoform⁺)!',
    kicker: 'Both Hydrolyzed Alcohols Must Carry the CH₃CH(OH)— Unit for Positive Yellow CHI₃↓',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'Et—O', unit: 'reagent', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
          { text: 'CH(Me)Et', unit: 'incoming' },
        ],
        subLabel: 'Mixed Ether P',
      },
      { kind: 'arrow', top: '1. Excess HI', topUnit: 'reactiveSite', bottom: '2. aq. NaOH', bottomUnit: 'proton' },
      {
        kind: 'linear',
        segments: [
          { text: 'CH₃CH₂OH', unit: 'reagent' },
        ],
        subLabel: 'Q: 1° NaOI⁺!',
      },
      { kind: 'plus' },
      {
        kind: 'linear',
        segments: [
          { text: 'CH₃CH(OH)Et', unit: 'incoming' },
        ],
        subLabel: 'R: 2° NaOI⁺!',
      },
    ],
    traceLegend: ['reagent', 'reactiveSite', 'incoming', 'proton'],
    shortCaption: 'Only 2-ethoxybutane cleaves and hydrolyzes into ethanol + butan-2-ol—the only pair where BOTH alcohols contain a CH₃CH(OH)— motif for yellow CHI₃↓.',
  },

  // PYQ-10: 5 routes to 3,3-dimethylbutan-2-ol (II & V fail)
  'u9-pyq-10': {
    kind: 'gallery',
    id: 'mcq-pyq-10',
    title: 'Five Routes to 3,3-Dimethylbutan-2-ol: Routes II & V FAIL!',
    kicker: 'Route II Builds the Wrong Skeleton (2,3-Me₂-butan-2-ol); Route V Stops at Pinacolone Ketone',
    groups: [
      {
        id: 'pyq10-g1',
        heading: 'Outcome Audit Across Synthetic Routes I–V',
        subtotalLabel: '2 fail (II, V) · 3 work',
        cards: [
          {
            id: 'pyq10-c2',
            name: 'II. Tetramethylethylene + H₃O⁺',
            countBadge: 'FAILS (Wrong 3°) ✗',
            highlight: true,
            molecule: { kind: 'linear', segments: [{ text: 'Me₂C(OH)CHMe₂', unit: 'reactiveSite' }] },
            note: 'Wrong 2,3-dimethyl skeleton',
          },
          {
            id: 'pyq10-c5',
            name: 'V. t-Bu—C≡CH + Hg²⁺/H⁺',
            countBadge: 'FAILS (Ketone) ✗',
            highlight: true,
            molecule: { kind: 'linear', segments: [{ text: 't-Bu—COMe', unit: 'reactiveSite' }] },
            note: 'Enol tautomerizes to ketone',
          },
          {
            id: 'pyq10-c134',
            name: 'I, III & IV (All Work)',
            countBadge: 'Target 2° ROH ✓',
            molecule: { kind: 'linear', segments: [{ text: 't-Bu—CH(OH)Me', unit: 'reagent' }] },
            note: 'Aldehyde+MeMgBr; O₃→NaBH₄; LiAlH₄',
          },
        ],
      },
    ],
    totalSummary: { label: 'Routes That CANNOT Prepare Target', value: 'II and V only' },
    shortCaption: 'Route II hydrates to symmetrical 2,3-dimethylbutan-2-ol and Route V hydrates an alkyne to pinacolone ketone; I, III, and IV deliver 3,3-dimethylbutan-2-ol.',
  },

  // PYQ-11: Reimer-Tiemann ortho major + steam distillation
  'u9-pyq-11': {
    kind: 'compare',
    id: 'mcq-pyq-11',
    title: 'Reimer–Tiemann: Ortho Salicylaldehyde Is MAJOR & Steam-Volatile (Intramolecular H-Bond)!',
    kicker: 'Statement I False (Says Para Major); Statement II True (Steam Distillation Separates Them Cleanly)',
    branches: [
      {
        id: 'pyq11-br1',
        title: 'Ortho: Salicylaldehyde (MAJOR ✓)',
        reagentTag: 'Chelated 6-ring H-bond',
        verdict: 'favored',
        verdictLabel: 'Steam-Volatile (Distills!)',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 1, label: 'CHO', unit: 'reagent' },
            ],
            subLabel: 'Low intermolecular pull',
          },
        ],
        shortNote: 'Na⁺/phenoxide coordination directs :CCl₂ ortho cleanly; internal chelation lowers b.p.',
      },
      {
        id: 'pyq11-br2',
        title: 'Para: p-Hydroxybenzaldehyde (Minor)',
        reagentTag: 'Intermolecular H-bond sheet',
        verdict: 'alt',
        verdictLabel: 'Non-Volatile (Pot Residue)',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 3, label: 'CHO', unit: 'backbone' },
            ],
            subLabel: 'Higher b.p. network',
          },
        ],
        shortNote: 'Cannot form an internal ring; strong intermolecular H-bonding holds it back in steam.',
      },
    ],
    shortCaption: 'Ortho-salicylaldehyde is both the major R–T isomer (falsifying Statement I) and steam-volatile via internal H-bonding (confirming Statement II).',
  },

  // PYQ-12: Williamson failure matrix (Compare / Matrix)
  'u9-pyq-12': {
    kind: 'compare',
    id: 'mcq-pyq-12',
    title: 'Williamson Rule: 2° Halide + Strong Alkoxide Suffers Dominant E2 Alkene Elimination!',
    kicker: 't-BuO⁻ + 1° EtBr Succeeds Cleanly; iso-BuO⁻ + 2° sec-BuBr Eliminates to But-2-ene',
    branches: [
      {
        id: 'pyq12-br1',
        title: 'iso-BuO⁻Na⁺ + sec-Bu—Br (2° Halide)',
        reagentTag: 'Hindered 2° C—Br ✗',
        verdict: 'blocked',
        verdictLabel: 'Fails → E2 But-2-ene!',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'iso-BuO⁻', unit: 'incoming' },
              { text: '+ sec-Bu—Br', unit: 'reactiveSite' },
            ],
          },
          { kind: 'arrow', top: 'E2 wins!', topUnit: 'reactiveSite' },
          { kind: 'linear', segments: [{ text: 'MeCH=CHMe', unit: 'backbone' }] },
        ],
        shortNote: 'Sterically hindered 2° electrophile undergoes β-H abstraction rather than ether formation.',
      },
      {
        id: 'pyq12-br2',
        title: 't-BuO⁻ + EtBr / CyO⁻ + MeBr / PhO⁻ + n-PrBr',
        reagentTag: 'CH₃X or 1° R—X ✓',
        verdict: 'favored',
        verdictLabel: 'Clean Sₙ2 Ether!',
        items: [
          { kind: 'badge', title: '1° / Me Halides Win', subtitle: 't-BuO⁻ + EtBr → t-BuOEt cleanly!', tone: 'teal' },
        ],
        shortNote: 'Placing the bulky 3° group on the alkoxide oxygen leaves primary C—Br wide open for Sₙ2.',
      },
    ],
    shortCaption: 'Combining basic iso-BuO⁻ with secondary sec-BuBr triggers E2 elimination (fails); all 1°/methyl halide pairs (even with 3° t-BuO⁻) give smooth Sₙ2 ethers.',
  },

  // PYQ-13: Ether solubility & Na drying
  'u9-pyq-13': {
    kind: 'compare',
    id: 'mcq-pyq-13',
    title: 'Me₂O Miscible vs Et₂O Sparing; Metallic Na Dries Et₂O Without Attacking Et₂O!',
    kicker: 'Both Statements TRUE: Hydrophobic Ethyl Bulk Cuts Solubility; Na Consumes H₂O Yet Spares Aprotic Et₂O',
    branches: [
      {
        id: 'pyq13-br1',
        title: 'Statement I: Water Miscibility ✓',
        reagentTag: 'Hydrophobic R bulk grows',
        verdict: 'favored',
        verdictLabel: 'Me₂O Full > Et₂O (~6%)',
        items: [
          { kind: 'badge', title: 'Me₂O Complete H-Bonding', subtitle: 'Larger C₂H₅ chains block water cage', tone: 'teal' },
        ],
        shortNote: 'Smaller methyl groups stay water-miscible; bulky ethyl groups make Et₂O sparingly soluble.',
      },
      {
        id: 'pyq13-br2',
        title: 'Statement II: Na Drying Solvent ✓',
        reagentTag: 'Needs zero acidic O—H!',
        verdict: 'favored',
        verdictLabel: 'Dries Et₂O ✓ · Reacts EtOH ✗',
        items: [
          { kind: 'badge', title: 'Et₂O + Na → Safe (Scavenges H₂O)', subtitle: 'EtOH + Na → EtO⁻Na⁺ + ½H₂↑!', tone: 'amber' },
        ],
        shortNote: 'Trace water reacts with Na wire while dry Et₂O stays untouched; EtOH destroys itself with Na.',
      },
    ],
    shortCaption: 'Both statements are true: bulkier ethyl chains sharply lower Et₂O water solubility, and Na safely dries aprotic Et₂O while reacting vigorously with EtOH.',
  },

  // PYQ-14: MeOH -> AcOH -> B2H6 -> EtOH -> 413 K -> Et2O
  'u9-pyq-14': {
    kind: 'transformation',
    id: 'mcq-pyq-14',
    title: 'Chain: MeOH (Toxic A) → AcOH (Vinegar B) → EtOH (C) → Diethyl Ether (D at 413 K)!',
    kicker: 'B₂H₆/THF Selectively Reduces Carboxylic Acids to 1° Alcohols; 413 K Intermolecular Dehydration Builds Et₂O',
    items: [
      { kind: 'linear', segments: [{ text: 'CH₃OH', unit: 'backbone' }], subLabel: 'A (Toxic)' },
      { kind: 'arrow', top: '→ CH₃COOH (B)', topUnit: 'incoming', bottom: 'B₂H₆ / THF', bottomUnit: 'reagent' },
      { kind: 'linear', segments: [{ text: 'CH₃CH₂OH', unit: 'reagent' }], subLabel: 'C (Fuel)' },
      { kind: 'arrow', top: 'H₂SO₄, 413 K', topUnit: 'reactiveSite' },
      { kind: 'linear', segments: [{ text: 'Et₂O', unit: 'incoming' }], subLabel: 'D (Anesthetic)' },
    ],
    traceLegend: ['backbone', 'incoming', 'reagent', 'reactiveSite'],
    shortCaption: 'Methanol (A) → acetic acid (B) → B₂H₆ reduces B to ethanol (C) → H₂SO₄ at 413 K (140 °C) yields diethyl ether (D).',
  },

  // PYQ-15: Benzene -> Oleum -> NaOH/Δ -> PhOH -> Zn dust -> Benzene
  'u9-pyq-15': {
    kind: 'transformation',
    id: 'mcq-pyq-15',
    title: 'Sulfonation–Fusion–Reduction Loop: Benzene → PhSO₃H [X] → Phenol [Y] → Benzene [Z]!',
    kicker: 'Do Not Stop at Y! Heating Phenol Over Zinc Dust Deoxygenates C—OH → C—H (+ ZnO)',
    items: [
      { kind: 'ring', size: 6, aromatic: true, subLabel: 'Benzene' },
      { kind: 'arrow', top: '1. Oleum [X]', topUnit: 'incoming', bottom: '2. NaOH/Δ, H⁺', bottomUnit: 'reagent' },
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }], subLabel: 'Y (Phenol)' },
      { kind: 'arrow', top: 'Zn dust, Δ', topUnit: 'reagent', bottom: '−ZnO', bottomUnit: 'reactiveSite' },
      { kind: 'ring', size: 6, aromatic: true, subLabel: 'Z = Benzene!' },
    ],
    traceLegend: ['backbone', 'incoming', 'reagent', 'reactiveSite'],
    shortCaption: 'Benzene + oleum → PhSO₃H (X) → molten NaOH/H⁺ → phenol (Y) → distillation over Zn dust strips oxygen to regenerate benzene (Z).',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // EP2 · EXTRA PRACTICE SET 2 (PYQ-16 TO PYQ-30)
  // ═══════════════════════════════════════════════════════════════════════════

  // PYQ-16: Anisole vs saturated cyclohexyl ethers with HBr
  'u9-pyq-16': {
    kind: 'compare',
    id: 'mcq-pyq-16',
    title: 'Phenol From HBr Requires an Aromatic Circle Ring (Anisole), Not Saturated Cyclohexane!',
    kicker: 'Empty Hexagons Are Cyclohexyl Rings (Yield Cyclohexanol); Benzene Circle + OMe Gives Phenol + MeBr',
    branches: [
      {
        id: 'pyq16-br1',
        title: 'Methoxybenzene (Anisole) + HBr ✓',
        reagentTag: 'Aromatic Ph—O intact!',
        verdict: 'favored',
        verdictLabel: 'PhOH (Phenol!) + CH₃Br',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 0, label: 'OMe → OH', unit: 'reagent' }],
            subLabel: 'Aromatic circle = PhOH',
          },
        ],
        shortNote: 'Br⁻ attacks sp³ methyl while sp² C—O remains bonded to benzene → true phenol.',
      },
      {
        id: 'pyq16-br2',
        title: 'Saturated Cyclohexane Ethers + HBr',
        reagentTag: 'sp³ ring (No benzene!)',
        verdict: 'alt',
        verdictLabel: 'Cyclohexanol (Not Phenol)',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [{ vertex: 0, label: 'O—tBu → OH', unit: 'backbone' }],
            subLabel: 'No double bonds in ring!',
          },
        ],
        shortNote: 'Empty cyclohexane hexagons lack aromaticity and cleave to aliphatic cyclohexanol + t-BuBr.',
      },
    ],
    shortCaption: 'Only anisole has an aromatic ring attached directly to oxygen (cleaves O—Me to yield phenol); saturated cyclohexane ethers give cyclohexanols.',
  },

  // PYQ-17: Boiling point trends Statements I & II
  'u9-pyq-17': {
    kind: 'ladder',
    id: 'mcq-pyq-17',
    title: 'Boiling Point Rules: Both C-Chain Growth (I) & O—H···O H-Bonding (II) Are True!',
    kicker: 'Alcohols/Phenols Boil Much Higher Than Comparable-Mass Ethers, Haloalkanes & Alkanes',
    mode: 'ranked',
    directionLabel: 'Highest Boiling Point → Lowest',
    rungs: [
      {
        id: 'pyq17-r1',
        molecule: { kind: 'linear', segments: [{ text: 'R—OH / Ar—OH', unit: 'reagent' }] },
        label: 'Alcohols & Phenols',
        metric: 'O—H···O H-bond',
        strength: 95,
        tone: 'reagent',
        highlight: true,
        note: 'Also increases steadily with C-chain length',
      },
      {
        id: 'pyq17-r2',
        molecule: { kind: 'linear', segments: [{ text: 'R—X', unit: 'reactiveSite' }] },
        label: 'Haloalkanes',
        metric: 'Dipole–Dipole',
        strength: 62,
        tone: 'reactiveSite',
      },
      {
        id: 'pyq17-r3',
        molecule: { kind: 'linear', segments: [{ text: 'R—O—R', unit: 'backbone' }] },
        label: 'Ethers',
        metric: 'Weak Dipole (No H-donor)',
        strength: 44,
        tone: 'backbone',
      },
    ],
    shortCaption: 'Both statements hold: more carbons strengthen van der Waals dispersion forces (I), and intermolecular O—H···O H-bonding places alcohols/phenols above ethers and haloalkanes (II).',
  },

  // PYQ-18: Dow's process -> Na2Cr2O7 -> p-benzoquinone
  'u9-pyq-18': {
    kind: 'transformation',
    id: 'mcq-pyq-18',
    title: 'Chlorobenzene → Dow’s Process (Phenol [A]) → Chromic Acid Oxidation (p-Benzoquinone [B])!',
    kicker: 'Acidic Dichromate Oxidizes Phenol Into Non-Aromatic Conjugated Diketone (Two Ring C=C + Two C=O)',
    items: [
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'Cl', unit: 'reactiveSite' }] },
      { kind: 'arrow', top: 'NaOH 623K', topUnit: 'reagent', bottom: '300 atm, H⁺', bottomUnit: 'proton' },
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }], subLabel: '[A] Phenol' },
      { kind: 'arrow', top: 'Na₂Cr₂O₇', topUnit: 'reactiveSite', bottom: 'H₂SO₄', bottomUnit: 'proton' },
      {
        kind: 'ring',
        size: 6,
        doubleEdges: [1, 4],
        substituents: [
          { vertex: 0, label: 'O', unit: 'incoming', bond: 'double' },
          { vertex: 3, label: 'O', unit: 'incoming', bond: 'double' },
        ],
        subLabel: '[B] p-Benzoquinone',
      },
    ],
    traceLegend: ['reactiveSite', 'reagent', 'proton', 'incoming'],
    shortCaption: 'Dow’s hydrolysis (623 K, 300 atm NaOH then H⁺) converts PhCl into phenol ([A]), and Na₂Cr₂O₇/H₂SO₄ oxidizes phenol cleanly to p-benzoquinone ([B]).',
  },

  // PYQ-19: 2 g phenol + Br2 stoichiometry
  'u9-pyq-19': {
    kind: 'transformation',
    id: 'mcq-pyq-19',
    title: 'Tribromination Stoichiometry: 1 Mol Phenol (94 g) Needs 3 Mol Br₂ (480 g) → 10.22 g!',
    kicker: 'Each Substitution Consumes 1 Br₂ (Releasing HBr): (2.0 / 94) × 3 × 160 g mol⁻¹ = 10.21–10.22 g',
    items: [
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }], subLabel: '2.0 g (MM 94)' },
      { kind: 'plus' },
      { kind: 'linear', segments: [{ text: '3 Br₂', unit: 'incoming' }], subLabel: '3 × 160 = 480 g' },
      { kind: 'arrow', top: 'H₂O', topUnit: 'proton' },
      {
        kind: 'badge',
        title: '10.22 g Br₂',
        subtitle: '(2/94) × 480 + 3 HBr!',
        tone: 'teal',
      },
    ],
    traceLegend: ['reactiveSite', 'incoming', 'proton'],
    shortCaption: 'Complete conversion of phenol to 2,4,6-tribromophenol releases 3 HBr and consumes 3 mol Br₂ per mol phenol → (2.0 / 94) × 3 × 160 = 10.22 g Br₂.',
  },

  // PYQ-20: Classical Phenol & Aniline Transformations Interactive Matrix
  'u9-pyq-20': {
    kind: 'ladder',
    id: 'mcq-pyq-20',
    title: 'Interactive Test Bench: Matching Classic Phenol & Aniline Transformations (I–IV)',
    kicker: 'Tap Each Reaction I–IV to Trace Its Exact Aromatic Transformation & Major Product',
    mode: 'matrix',
    reagents: [
      { id: 'r-i', label: 'I. NaNO₂/H⁺', subLabel: 'Diazonium + Δ', tone: 'reagent' },
      { id: 'r-ii', label: 'II. Cr(VI)', subLabel: 'Na₂Cr₂O₇/H⁺', tone: 'reactiveSite' },
      { id: 'r-iii', label: 'III. R–T', subLabel: 'CHCl₃/NaOH', tone: 'incoming' },
      { id: 'r-iv', label: 'IV. Kolbe', subLabel: 'NaOH + CO₂', tone: 'proton' },
    ],
    targets: [
      {
        id: 't-anil',
        label: 'Aniline (PhNH₂)',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'NH₂', unit: 'reagent' }] },
        outcomes: {
          'r-i': { status: 'reacts', productLabel: 'Phenol (2) + N₂↑ via PhN₂⁺!' },
          'r-ii': { status: 'inert', productLabel: 'Applies to Phenol in Reaction II' },
          'r-iii': { status: 'partial', productLabel: 'Isocyanide (Carbylamine) test on RNH₂' },
          'r-iv': { status: 'inert', productLabel: 'Applies to Phenol in Reaction IV' },
        },
      },
      {
        id: 't-phoh',
        label: 'Phenol (PhOH)',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }] },
        outcomes: {
          'r-i': { status: 'partial', productLabel: 'C-nitrosation only (not aniline diazo)' },
          'r-ii': { status: 'reacts', productLabel: 'p-Benzoquinone (4)!' },
          'r-iii': { status: 'reacts', productLabel: 'Salicylaldehyde (1) — ortho —CHO!' },
          'r-iv': { status: 'reacts', productLabel: 'Salicylic Acid (3) — ortho —COOH!' },
        },
      },
    ],
    shortCaption: 'Aniline diazotisation/H₂O → Phenol (I→2); Cr(VI) → p-Benzoquinone (II→4); R–T → Salicylaldehyde (III→1); Kolbe → Salicylic acid (IV→3).',
  },

  // PYQ-21: Readily reacts with dilute aq NaOH
  'u9-pyq-21': {
    kind: 'ladder',
    id: 'mcq-pyq-21',
    title: 'Acidity Cutoff for Dilute NaOH: Only Phenol (pKₐ 10) Beats Water (pKₐ 15.7)!',
    kicker: 'Benzyl Alcohol’s —CH₂— Spacer Blocks Ring Resonance, Leaving Aliphatic Alcohols Unconverted',
    mode: 'ranked',
    directionLabel: 'Strongest Acid (pKₐ 10.0) → Weakest (pKₐ 18.0)',
    rungs: [
      {
        id: 'pyq21-r1',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }] },
        label: 'Phenol (PhOH)',
        metric: 'pKₐ ≈ 10.0 (NaOH ✓)',
        strength: 95,
        tone: 'reagent',
        highlight: true,
        note: 'Dissolves quantitatively as PhO⁻Na⁺',
      },
      {
        id: 'pyq21-r2',
        molecule: { kind: 'linear', segments: [{ text: 'PhCH₂OH', unit: 'backbone' }] },
        label: 'Benzyl alcohol',
        metric: 'pKₐ ≈ 15.4',
        strength: 45,
        tone: 'backbone',
        note: 'CH₂ spacer insulates O⁻ from benzene',
      },
      {
        id: 'pyq21-r3',
        molecule: { kind: 'linear', segments: [{ text: 'C₂H₅OH', unit: 'backbone' }] },
        label: 'Ethanol',
        metric: 'pKₐ ≈ 15.9',
        strength: 38,
        tone: 'backbone',
      },
      {
        id: 'pyq21-r4',
        molecule: { kind: 'linear', segments: [{ text: 't-BuOH', unit: 'reactiveSite' }] },
        label: 'tert-Butanol',
        metric: 'pKₐ ≈ 18.0',
        strength: 22,
        tone: 'reactiveSite',
      },
    ],
    shortCaption: 'Resonance-stabilized phenoxide makes phenol (pKₐ 10) far stronger than water (15.7) so it reacts quantitatively with dilute NaOH, unlike BnOH, EtOH, or t-BuOH.',
  },

  // PYQ-22: 1-Methylcyclohexan-1-ol dehydration & O-acylation
  'u9-pyq-22': {
    kind: 'compare',
    id: 'mcq-pyq-22',
    title: '1-Methylcyclohexan-1-ol: H₂SO₄ Gives Endocyclic Zaitsev [A]; AcCl/Py Gives O-Ester [B]!',
    kicker: 'Trisubstituted Ring Alkene Beats Exocyclic =CH₂; Acid Chloride Attaches —COCH₃ Onto Oxygen',
    branches: [
      {
        id: 'pyq22-br1',
        title: '[A]: conc. H₂SO₄, Δ (E1 Zaitsev ✓)',
        reagentTag: '7 α-H trisubstituted alkene',
        verdict: 'favored',
        verdictLabel: '1-Methylcyclohexene',
        items: [
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [0],
            substituents: [{ vertex: 0, label: 'Me', unit: 'backbone' }],
            subLabel: 'Endocyclic major (not =CH₂)',
          },
        ],
        shortNote: 'More substituted endocyclic C=C beats disubstituted methylenecyclohexane.',
      },
      {
        id: 'pyq22-br2',
        title: '[B]: CH₃COCl / Pyridine (O-Acylation ✓)',
        reagentTag: '—OH attacks carbonyl C',
        verdict: 'favored',
        verdictLabel: 'O—COCH₃ Acetate Ester',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [
              { vertex: 0, label: 'OAc', unit: 'incoming' },
              { vertex: 1, label: 'Me', unit: 'backbone' },
            ],
            subLabel: 'O-ester (NOT C-acetyl!)',
          },
        ],
        shortNote: 'Pyridine traps HCl while nucleophilic —OH forms the acetate ester cleanly.',
      },
    ],
    shortCaption: 'Dehydration forms trisubstituted 1-methylcyclohexene ([A]), and CH₃COCl/Py performs O-acylation to 1-methylcyclohexyl acetate ([B], —OCOCH₃).',
  },

  // PYQ-23: Anisole -> p-NO2 -> excess Br2/Fe -> 2,6-dibromo-4-nitroanisole
  'u9-pyq-23': {
    kind: 'transformation',
    id: 'mcq-pyq-23',
    title: 'Anisole Nitration (p-NO₂ [A]) + Excess Br₂/Fe → 2,6-Dibromo-4-nitroanisole [B]!',
    kicker: 'Strong +M —OCH₃ (o/p) AND —NO₂ (meta) Both Reinforce Positions C2 & C6 Simultaneously',
    items: [
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OMe', unit: 'reagent' }] },
      { kind: 'arrow', top: 'HNO₃/H₂SO₄', topUnit: 'incoming' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OMe', unit: 'reagent' },
          { vertex: 3, label: 'NO₂', unit: 'incoming' },
        ],
        subLabel: '[A] p-Nitroanisole',
      },
      { kind: 'arrow', top: 'Excess Br₂ / Fe', topUnit: 'reactiveSite' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OMe', unit: 'reagent' },
          { vertex: 1, label: 'Br', unit: 'reactiveSite' },
          { vertex: 3, label: 'NO₂', unit: 'incoming' },
          { vertex: 5, label: 'Br', unit: 'reactiveSite' },
        ],
        subLabel: '[B] 2,6-DiBr-4-NO₂',
      },
    ],
    traceLegend: ['reagent', 'incoming', 'reactiveSite'],
    shortCaption: 'p-Nitroanisole ([A]) forms major; excess Br₂/Fe brominates BOTH reinforced C2 and C6 sites ortho to —OMe to produce 2,6-dibromo-4-nitroanisole ([B]).',
  },

  // PYQ-24: Reimer-Tiemann intermediate (Na+ -O-Ar-CHCl2)
  'u9-pyq-24': {
    kind: 'mechanism',
    id: 'mcq-pyq-24',
    title: 'Reimer–Tiemann Isolable Intermediate: Sodium 2-(Dichloromethyl)phenoxide!',
    kicker: 'In Aqueous NaOH Before Hydrolysis: Ring Stays Phenoxide (—O⁻Na⁺) While Ortho Site Holds —CHCl₂',
    overallReaction: {
      items: [
        { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }] },
        { kind: 'arrow', top: 'CHCl₃ / NaOH', topUnit: 'reagent', bottom: 'Step 1 → Interm.', bottomUnit: 'incoming' },
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'O⁻Na⁺', unit: 'reactiveSite' },
            { vertex: 1, label: 'CHCl₂', unit: 'incoming' },
          ],
          subLabel: 'Benzal chloride salt!',
        },
      ],
    },
    rows: [
      {
        id: 'pyq24-s1',
        stepNumber: 1,
        title: 'Ortho π-Bond Attacks Singlet :CCl₂ Carbene, Followed by Rearomatization',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'O⁻Na⁺', unit: 'reactiveSite' },
              { vertex: 1, label: 'H', unit: 'proton', anchor: 'orthoC' },
            ],
          },
          { kind: 'plus' },
          { kind: 'reagent', text: ':CCl₂', unit: 'incoming', lonePair: 'top', anchor: 'carbene' },
          { kind: 'arrow', top: 'Tautomerize', topUnit: 'proton' },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'O⁻Na⁺', unit: 'reactiveSite' },
              { vertex: 1, label: 'CHCl₂', unit: 'incoming' },
            ],
            subLabel: 'Target Intermediate',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'v1', dx: 0, dy: -2 }, to: { item: 2, anchor: 'carbene', dx: -8, dy: -2 }, bend: 'up' },
        ],
        shortCaption: 'Phenoxide attacks :CCl₂ ortho and tautomerizes cleanly into sodium 2-(dichloromethyl)phenoxide prior to Cl⁻ hydrolysis.',
      },
    ],
    traceLegend: ['reactiveSite', 'incoming', 'proton', 'reagent'],
  },

  // PYQ-25: Picric acid identity & disulfonic preparation
  'u9-pyq-25': {
    kind: 'transformation',
    id: 'mcq-pyq-25',
    title: 'Picric Acid Is 2,4,6-Trinitrophenol (Not TNT!), Built High-Yield via Disulfonic Acid!',
    kicker: 'Statement I False (Confusion With Trinitrotoluene); Statement II True (Protective Ipso Nitration Route)',
    items: [
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }] },
      { kind: 'arrow', top: 'conc. H₂SO₄', topUnit: 'reagent' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OH', unit: 'reactiveSite' },
          { vertex: 1, label: 'SO₃H', unit: 'reagent' },
          { vertex: 3, label: 'SO₃H', unit: 'reagent' },
        ],
        subLabel: '2,4-Disulphonic',
      },
      { kind: 'arrow', top: 'conc. HNO₃', topUnit: 'incoming', bottom: 'Ipso swap ✓', bottomUnit: 'proton' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OH', unit: 'reactiveSite' },
          { vertex: 1, label: 'NO₂', unit: 'incoming' },
          { vertex: 3, label: 'NO₂', unit: 'incoming' },
          { vertex: 5, label: 'NO₂', unit: 'incoming' },
        ],
        subLabel: 'Picric Acid!',
      },
    ],
    traceLegend: ['reactiveSite', 'reagent', 'incoming', 'proton'],
    shortCaption: 'Picric acid is 2,4,6-trinitrophenol (Statement I false); conc. H₂SO₄ → phenol-2,4-disulphonic acid followed by conc. HNO₃ prevents oxidation to give high-yield picric acid (II true).',
  },

  // PYQ-26: Ethanol -> Jones -> KMnO4 -> Soda-lime -> Methane
  'u9-pyq-26': {
    kind: 'transformation',
    id: 'mcq-pyq-26',
    title: 'C₂→C₁ Carbon Drop: EtOH → Ethanoic Acid → Soda-Lime (NaOH/CaO, Δ) → Methane!',
    kicker: 'Jones Oxidizes Complete to Acetic Acid; Soda-Lime Removes the Carboxyl Carbon as Na₂CO₃',
    items: [
      { kind: 'linear', segments: [{ text: 'CH₃', unit: 'backbone', bondAfter: 'single' }, { text: 'CH₂OH', unit: 'reactiveSite' }] },
      { kind: 'arrow', top: 'Jones / KMnO₄', topUnit: 'reactiveSite' },
      { kind: 'linear', segments: [{ text: 'CH₃', unit: 'backbone', bondAfter: 'single' }, { text: 'COOH', unit: 'reactiveSite' }], subLabel: '2 Carbons' },
      { kind: 'arrow', top: 'NaOH, CaO', topUnit: 'reagent', topHeat: true, bottom: '−Na₂CO₃', bottomUnit: 'proton' },
      { kind: 'linear', segments: [{ text: 'CH₄', unit: 'backbone' }], subLabel: 'Methane (1C!)' },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'reagent', 'proton'],
    shortCaption: 'Jones oxidizes ethanol to acetic acid (C₂); heating with soda-lime decarboxylates one carbon as Na₂CO₃ to yield methane (C₁).',
  },

  // PYQ-27: Impossible reaction PhOH + HCl -> PhCl
  'u9-pyq-27': {
    kind: 'compare',
    id: 'mcq-pyq-27',
    title: 'Why Phenol + HCl → PhCl Is IMPOSSIBLE: Strong C(sp²)–O Double-Bond Resonance!',
    kicker: 'All Three Other Choices Work Smoothly; Phenolic —OH Resists Direct Nucleophilic Substitution by Cl⁻',
    branches: [
      {
        id: 'pyq27-br1',
        title: 'Phenol + HCl → Chlorobenzene ✗',
        reagentTag: 'sp² C—OH never cleaves',
        verdict: 'blocked',
        verdictLabel: 'IMPOSSIBLE!',
        items: [
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }] },
          { kind: 'arrow', style: 'no-reaction', top: 'HCl', topUnit: 'reactiveSite' },
          { kind: 'badge', title: 'No Ph—Cl', subtitle: 'No Sₙ2 backside; unstable Ph⁺!', tone: 'crimson' },
        ],
        shortNote: 'Partial C=O π character locks C(sp²)—OH; Dow’s process only runs PhCl → PhOH at 623 K.',
      },
      {
        id: 'pyq27-br2',
        title: 'Anisole + HBr / EAS Cl₂ / Dow’s ✓',
        reagentTag: 'Feasible reactions',
        verdict: 'favored',
        verdictLabel: 'All 3 Work!',
        items: [
          { kind: 'badge', title: 'sp³ O—Me Breaks (PhOMe+HBr)', subtitle: 'While Ph—OH stays untouched!', tone: 'teal' },
        ],
        shortNote: 'Cleaving methyl—O or running EAS/Dow substitution proceeds smoothly under textbook conditions.',
      },
    ],
    shortCaption: 'Phenol + HCl cannot cleave the resonance-strengthened C(sp²)—O bond; Dow’s process, anisole EAS chlorination, and anisole + HBr all succeed.',
  },

  // PYQ-28: Bromination of phenol in CS2/CHCl3 without Lewis acid
  'u9-pyq-28': {
    kind: 'compare',
    id: 'mcq-pyq-28',
    title: 'Phenol + Br₂ / CS₂ Needs ZERO Lewis Acid; Separately, Lewis Acids Polarize Br₂!',
    kicker: 'Statement I False (Activated Phenol Needs No FeBr₃); Statement II True (General FeBr₃ Role on Br—Br)',
    branches: [
      {
        id: 'pyq28-br1',
        title: 'Phenol + Br₂ / CS₂ (273 K) — Statement I ✗',
        reagentTag: 'Zero FeBr₃ needed ✓',
        verdict: 'favored',
        verdictLabel: 'Direct 4-Bromophenol',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 3, label: 'Br', unit: 'reagent' },
            ],
            subLabel: '+M OH polarizes Br₂!',
          },
        ],
        shortNote: 'Electron-rich phenol attacks Br₂ directly in nonpolar CS₂/CHCl₃ without any catalyst.',
      },
      {
        id: 'pyq28-br2',
        title: 'Lewis Acid Role — Statement II ✓',
        reagentTag: 'True chemical fact',
        verdict: 'alt',
        verdictLabel: 'FeBr₃ + Br₂ ⇌ [FeBr₄⁻]Br⁺',
        items: [
          { kind: 'badge', title: 'Polarizes Br—Br Bond', subtitle: 'Generates electrophilic Br⁺ on benzene', tone: 'violet' },
        ],
        shortNote: 'Statement II accurately explains how Lewis acids activate Br₂ when used on unactivated rings.',
      },
    ],
    shortCaption: 'Phenol is strongly activated by —OH and brominates in CS₂/CHCl₃ without a Lewis acid (Statement I false), whereas Statement II correctly defines Lewis-acid Br₂ polarization.',
  },

  // PYQ-29: Boiling point order II < I < III < IV
  'u9-pyq-29': {
    kind: 'ladder',
    id: 'mcq-pyq-29',
    title: 'Boiling Point Ladder (5 Heavy Atoms): Alcohol > Ketone > Ether > Alkane!',
    kicker: 'Increasing Order: Pentane (II, 36 °C) < Ethoxypropane (I, 63 °C) < Pentan-3-one (III, 102 °C) < Pentan-2-ol (IV)',
    mode: 'ranked',
    directionLabel: 'Highest b.p. (H-Bond) → Lowest b.p. (Dispersion)',
    rungs: [
      {
        id: 'pyq29-r4',
        molecule: { kind: 'linear', segments: [{ text: 'MeCH(OH)Pr', unit: 'reagent' }] },
        label: 'IV. Pentan-2-ol',
        metric: '~119 °C (O—H···O)',
        strength: 96,
        tone: 'reagent',
        highlight: true,
      },
      {
        id: 'pyq29-r3',
        molecule: { kind: 'carbonyl', left: { text: 'Et', unit: 'backbone' }, right: { text: 'Et', unit: 'backbone' }, top: { text: 'O', unit: 'incoming', bond: 'double' } },
        label: 'III. Pentan-3-one',
        metric: '~102 °C (C=O dipole)',
        strength: 78,
        tone: 'incoming',
      },
      {
        id: 'pyq29-r1',
        molecule: { kind: 'linear', segments: [{ text: 'Et—O—Pr', unit: 'backbone' }] },
        label: 'I. Ethoxypropane',
        metric: '~63 °C (Weak C—O)',
        strength: 48,
        tone: 'backbone',
      },
      {
        id: 'pyq29-r2',
        molecule: { kind: 'linear', segments: [{ text: 'n-C₅H₁₂', unit: 'reactiveSite' }] },
        label: 'II. Pentane',
        metric: '~36 °C (Dispersion)',
        strength: 26,
        tone: 'reactiveSite',
      },
    ],
    shortCaption: 'Intermolecular attractions climb cleanly: nonpolar pentane (II) < weak-dipole ether (I) < strong-dipole ketone (III) < H-bonded alcohol (IV).',
  },

  // PYQ-30: Chlorobenzene -> Dow's -> Conc HNO3 -> Picric acid
  'u9-pyq-30': {
    kind: 'transformation',
    id: 'mcq-pyq-30',
    title: 'Chlorobenzene → Dow’s Hydrolysis (Phenol [Y]) → Conc. HNO₃ → Picric Acid [Z]!',
    kicker: 'Dilute HNO₃ Stops at o/p Mononitration; Concentrated HNO₃ Replaces ALL Three 2,4,6 Positions',
    items: [
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'Cl', unit: 'reactiveSite' }] },
      { kind: 'arrow', top: 'NaOH 623K', topUnit: 'reagent', bottom: 'then HCl [Y]', bottomUnit: 'proton' },
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }], subLabel: 'Y (Phenol)' },
      { kind: 'arrow', top: 'conc. HNO₃', topUnit: 'incoming' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OH', unit: 'reagent' },
          { vertex: 1, label: 'NO₂', unit: 'incoming' },
          { vertex: 3, label: 'NO₂', unit: 'incoming' },
          { vertex: 5, label: 'NO₂', unit: 'incoming' },
        ],
        subLabel: 'Z = Picric Acid',
      },
    ],
    traceLegend: ['reactiveSite', 'reagent', 'proton', 'incoming'],
    shortCaption: 'Dow’s hydrolysis + HCl acidification produces phenol (Y), which reacts with concentrated HNO₃ at C2, C4, and C6 to give 2,4,6-trinitrophenol (picric acid, Z).',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // EP3 · EXTRA PRACTICE SET 3 (PYQ-31 TO PYQ-48)
  // ═══════════════════════════════════════════════════════════════════════════

  // PYQ-31: Common name of Benzene-1,2-diol
  'u9-pyq-31': {
    kind: 'gallery',
    id: 'mcq-pyq-31',
    title: 'Trivial Diol Mnemonic C–R–Q: Benzene-1,2-diol = CATECHOL!',
    kicker: '1,2 = Catechol · 1,3 = Resorcinol · 1,4 = Quinol (Watch Out for o-Cresol = Methylphenol)',
    groups: [
      {
        id: 'pyq31-g1',
        heading: 'Three Benzenediol Positional Isomers & Cresol Trap',
        subtotalLabel: '1,2-isomer = Catechol',
        cards: [
          {
            id: 'pyq31-c1',
            name: 'Catechol (1,2-Diol)',
            countBadge: 'Target Name ✓',
            highlight: true,
            molecule: {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'OH', unit: 'reactiveSite' },
                { vertex: 1, label: 'OH', unit: 'reagent' },
              ],
            },
            note: 'C = 1,2-Dihydroxybenzene',
          },
          {
            id: 'pyq31-c2',
            name: 'Resorcinol (1,3-Diol)',
            countBadge: 'meta-Diol',
            molecule: {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'OH', unit: 'reactiveSite' },
                { vertex: 2, label: 'OH', unit: 'backbone' },
              ],
            },
            note: 'R = 1,3-isomer',
          },
          {
            id: 'pyq31-c3',
            name: 'Quinol (1,4-Diol)',
            countBadge: 'para-Diol',
            molecule: {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'OH', unit: 'reactiveSite' },
                { vertex: 3, label: 'OH', unit: 'backbone' },
              ],
            },
            note: 'Q = Hydroquinone',
          },
        ],
      },
    ],
    totalSummary: { label: 'Benzene-1,2-diol Common Name', value: 'Catechol' },
    shortCaption: 'Follow C–R–Q clockwise around the ring: 1,2-benzenediol is Catechol, 1,3 is Resorcinol, and 1,4 is Quinol (whereas o-cresol has one —OH and one —CH₃).',
  },

  // PYQ-32: Interactive Match List I (Phenol + Zn / RT / Kolbe / HNO3)
  'u9-pyq-32': {
    kind: 'ladder',
    id: 'mcq-pyq-32',
    title: 'Four Cornerstone Phenol Reactions Interactive Bench (A→III, B→I, C→II, D→IV)',
    kicker: 'Tap Each Reagent Set A–D on Phenol to Verify Its Signature Product',
    mode: 'matrix',
    reagents: [
      { id: 'r-zn', label: 'A. Zn / Δ', subLabel: 'Deoxygenation', tone: 'backbone' },
      { id: 'r-rt', label: 'B. CHCl₃/OH⁻', subLabel: 'Reimer–Tiemann', tone: 'reagent' },
      { id: 'r-kolbe', label: 'C. CO₂/OH⁻', subLabel: 'Kolbe–Schmitt', tone: 'incoming' },
      { id: 'r-hno3', label: 'D. Conc.HNO₃', subLabel: 'Nitration', tone: 'reactiveSite' },
    ],
    targets: [
      {
        id: 't-phoh',
        label: 'Phenol (C₆H₅OH)',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }] },
        outcomes: {
          'r-zn': { status: 'reacts', productLabel: 'III. Benzene (C₆H₆ + ZnO)' },
          'r-rt': { status: 'reacts', productLabel: 'I. Salicylaldehyde (o-OH-C₆H₄-CHO)' },
          'r-kolbe': { status: 'reacts', productLabel: 'II. Salicylic Acid (o-OH-C₆H₄-COOH)' },
          'r-hno3': { status: 'reacts', productLabel: 'IV. Picric Acid (2,4,6-Trinitrophenol)' },
        },
      },
    ],
    shortCaption: 'Phenol + Zn/Δ → Benzene (A→III); + CHCl₃/NaOH/H⁺ → Salicylaldehyde (B→I); + CO₂/NaOH/H⁺ → Salicylic acid (C→II); + conc. HNO₃ → Picric acid (D→IV).',
  },

  // PYQ-33: Highest boiling point among C4 classes
  'u9-pyq-33': {
    kind: 'ladder',
    id: 'mcq-pyq-33',
    title: 'Highest C₄ Boiling Point: Butan-1-ol (117 °C) Dominates via O—H···O Hydrogen Bonding!',
    kicker: 'Butanal (Dipole) & Diethyl Ether (Weak Dipole) Lack Any Hydrogen-Bond Donor Proton',
    mode: 'ranked',
    directionLabel: 'Highest Boiling Point → Lowest',
    rungs: [
      {
        id: 'pyq33-r1',
        molecule: { kind: 'linear', segments: [{ text: 'n-Bu—OH', unit: 'reagent' }] },
        label: 'Butan-1-ol',
        metric: '117 °C (H-Bond ✓)',
        strength: 95,
        tone: 'reagent',
        highlight: true,
      },
      {
        id: 'pyq33-r2',
        molecule: { kind: 'linear', segments: [{ text: 'n-Pr—CHO', unit: 'incoming' }] },
        label: 'Butanal',
        metric: '75 °C (C=O dipole)',
        strength: 65,
        tone: 'incoming',
      },
      {
        id: 'pyq33-r3',
        molecule: { kind: 'linear', segments: [{ text: 'Et—O—Et', unit: 'backbone' }] },
        label: 'Diethyl ether',
        metric: '35 °C (No O—H)',
        strength: 38,
        tone: 'backbone',
      },
      {
        id: 'pyq33-r4',
        molecule: { kind: 'linear', segments: [{ text: 'n-C₄H₁₀', unit: 'reactiveSite' }] },
        label: 'n-Butane',
        metric: '−0.5 °C (Dispersion)',
        strength: 18,
        tone: 'reactiveSite',
      },
    ],
    shortCaption: 'Intermolecular O—H···O hydrogen bonding raises butan-1-ol (117 °C) far above butanal (75 °C), diethyl ether (35 °C), and n-butane (−0.5 °C).',
  },

  // PYQ-34: A-R Alcohols nucleophiles & electrophiles vs Na/K/Al
  'u9-pyq-34': {
    kind: 'compare',
    id: 'mcq-pyq-34',
    title: 'Assertion–Reason Check: Both Statements True, Yet Na/K/Al Does NOT Explain Dual Behavior!',
    kicker: 'R Only Proves Brønsted O—H Acidity (H₂↑), Leaving Out Both Nucleophilic Lone Pairs & Electrophilic R—OH₂⁺',
    branches: [
      {
        id: 'pyq34-br1',
        title: 'Assertion A: Dual Role (TRUE ✓)',
        reagentTag: 'Nu: at R—OH & E⁺ at R—OH₂⁺',
        verdict: 'favored',
        verdictLabel: 'Breaks O—H OR C—O',
        items: [
          { kind: 'badge', title: 'Nu: R—O:⁻ Attacks C=O / C⁺', subtitle: 'E⁺: R—OH₂⁺ Undergoes Nu⁻ Attack at C', tone: 'teal' },
        ],
        shortNote: 'Alcohols cleave O—H as nucleophiles and cleave C—O as protonated electrophiles.',
      },
      {
        id: 'pyq34-br2',
        title: 'Reason R: Active Metals (TRUE, Not Causal)',
        reagentTag: 'Shows O—H acidity only',
        verdict: 'alt',
        verdictLabel: 'R—OH + Na → RO⁻ + ½H₂↑',
        items: [
          { kind: 'badge', title: 'Redox O—H Deprotonation', subtitle: 'Says nothing about R—OH₂⁺ C—O cleavage!', tone: 'amber' },
        ],
        shortNote: 'Both A and R are true NCERT facts, but R does not explain A’s amphoteric mechanism.',
      },
    ],
    shortCaption: 'Alcohols act as nucleophiles (via O lone pairs) and electrophiles (via R—OH₂⁺), so A is true; Na/K/Al reaction R is also true but only illustrates weak acidity, not A.',
  },

  // PYQ-35: pKa Phenol 10.0 vs Ethanol 15.9
  'u9-pyq-35': {
    kind: 'compare',
    id: 'mcq-pyq-35',
    title: 'Lower pKₐ = STRONGER Acid: Phenol (10.0) Beats Ethanol (15.9) by ~10⁶×!',
    kicker: 'Assertion A Is TRUE (10.0 vs 15.9); Reason R ("Ethanol Is Stronger") Directly Contradicts pKₐ = −log Kₐ!',
    branches: [
      {
        id: 'pyq35-br1',
        title: 'Phenol (pKₐ = 10.0 ✓ Stronger)',
        reagentTag: 'Phenoxide ring delocalization',
        verdict: 'favored',
        verdictLabel: 'Kₐ ≈ 10⁻¹⁰ (10⁶× stronger!)',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 0, label: 'O⁻', unit: 'reagent' }],
            subLabel: '5 resonance forms',
          },
        ],
        shortNote: 'Negative charge delocalizes over ortho & para ring carbons cleanly.',
      },
      {
        id: 'pyq35-br2',
        title: 'Ethanol (pKₐ = 15.9 · Reason R FALSE ✗)',
        reagentTag: '+I ethyl concentrates charge',
        verdict: 'blocked',
        verdictLabel: 'Kₐ ≈ 10⁻¹⁵·⁹ (Weaker!)',
        items: [
          { kind: 'linear', segments: [{ text: 'Et→', unit: 'backbone' }, { text: 'O⁻', unit: 'reactiveSite' }], subLabel: 'Localized +I destab.' },
        ],
        shortNote: 'Higher pKₐ means smaller Kₐ, proving Reason R ("ethanol stronger") is false.',
      },
    ],
    shortCaption: 'Since pKₐ = −log₁₀(Kₐ), phenol (pKₐ 10.0) is nearly a million times more acidic than ethanol (pKₐ 15.9), making Assertion A true and Reason R false.',
  },

  // PYQ-36: Salicylaldehyde via HCCl3/NaOH vs CO2/CCl4/HCOCl
  'u9-pyq-36': {
    kind: 'compare',
    id: 'mcq-pyq-36',
    title: 'Reimer–Tiemann Reagent Selector: HCCl₃/NaOH Gives Salicylaldehyde; CO₂ or CCl₄ Give Acid!',
    kicker: 'Carbene :CCl₂ Has 2 Chlorines → Hydrolyzes to —CHO; CCl₄ Hydrolyzes 3 Cls → —COOH (Salicylic Acid)',
    branches: [
      {
        id: 'pyq36-br1',
        title: 'HCCl₃, NaOH (Reimer–Tiemann ✓)',
        reagentTag: 'Neutral :CCl₂ → —CHCl₂',
        verdict: 'favored',
        verdictLabel: 'Salicylaldehyde (—CHO)',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 1, label: 'CHO', unit: 'reagent' },
            ],
          },
        ],
        shortNote: 'Singlet dichlorocarbene inserts ortho and hydrolyzes cleanly to 2-hydroxybenzaldehyde.',
      },
      {
        id: 'pyq36-br2',
        title: 'CO₂/NaOH or CCl₄/NaOH (Kolbe / Acid)',
        reagentTag: 'No —CHO formed',
        verdict: 'alt',
        verdictLabel: 'Salicylic Acid (—COOH)',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 1, label: 'COOH', unit: 'incoming' },
            ],
            subLabel: 'HCOCl decomposes in base!',
          },
        ],
        shortNote: 'Both CO₂ and CCl₄ install —COOH; formyl chloride breaks down immediately in aq. NaOH.',
      },
    ],
    shortCaption: 'HCCl₃ + NaOH generates :CCl₂ to make salicylaldehyde (ortho —CHO), whereas CO₂/NaOH or CCl₄/NaOH give salicylic acid (—COOH).',
  },

  // PYQ-37: IUPAC product of R–T reaction = 2-hydroxybenzaldehyde
  'u9-pyq-37': {
    kind: 'transformation',
    id: 'mcq-pyq-37',
    title: 'IUPAC Naming of Salicylaldehyde: —CHO Priority at C1 Places —OH at C2 → 2-Hydroxybenzaldehyde!',
    kicker: 'Avoid Confusing 2-Hydroxybenzaldehyde (R–T Product) With 2-Hydroxybenzoic Acid (Kolbe Product)',
    items: [
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }] },
      { kind: 'arrow', top: 'CHCl₃ / NaOH', topUnit: 'reagent', bottom: 'then H⁺', bottomUnit: 'proton' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'CHO (C1)', unit: 'reagent' },
          { vertex: 1, label: 'OH (C2)', unit: 'reactiveSite' },
        ],
        subLabel: '2-Hydroxybenzaldehyde',
      },
    ],
    traceLegend: ['reactiveSite', 'reagent', 'proton'],
    shortCaption: 'Reimer–Tiemann reaction of phenol with CHCl₃/NaOH + H⁺ gives salicylaldehyde, whose systematic IUPAC name is 2-hydroxybenzaldehyde.',
  },

  // PYQ-38: Match exact pKa values (Ethanol 15.9, Phenol 10.0, m-NO2 8.3, p-NO2 7.1)
  'u9-pyq-38': {
    kind: 'ladder',
    id: 'mcq-pyq-38',
    title: 'Exact pKₐ Calibration: p-NO₂ (7.1) < m-NO₂ (8.3) < Phenol (10.0) < Ethanol (15.9)!',
    kicker: 'Correct Match A–II, B–I, C–IV, D–III: Lower pKₐ = Stronger Stabilization of Conjugate Base',
    mode: 'ranked',
    directionLabel: 'Strongest Acid (Lowest pKₐ) → Weakest Acid (Highest pKₐ)',
    rungs: [
      {
        id: 'pyq38-d',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 3, label: 'NO₂', unit: 'incoming' }] },
        label: 'D. p-Nitrophenol',
        metric: 'pKₐ 7.1 (III) · −M & −I',
        strength: 95,
        tone: 'reagent',
        highlight: true,
      },
      {
        id: 'pyq38-c',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 2, label: 'NO₂', unit: 'incoming' }] },
        label: 'C. m-Nitrophenol',
        metric: 'pKₐ 8.3 (IV) · −I only',
        strength: 76,
        tone: 'incoming',
      },
      {
        id: 'pyq38-b',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }] },
        label: 'B. Phenol',
        metric: 'pKₐ 10.0 (I) · Baseline',
        strength: 52,
        tone: 'reactiveSite',
      },
      {
        id: 'pyq38-a',
        molecule: { kind: 'linear', segments: [{ text: 'C₂H₅OH', unit: 'backbone' }] },
        label: 'A. Ethanol',
        metric: 'pKₐ 15.9 (II) · +I alkoxide',
        strength: 20,
        tone: 'backbone',
      },
    ],
    shortCaption: 'p-Nitrophenol enjoys both −M and −I (7.1, III); m-nitrophenol has −I only (8.3, IV); phenol sits at 10.0 (I); ethanol sits highest at 15.9 (II).',
  },

  // PYQ-39: 4-Ethoxystyrene + excess conc. HBr, Heat
  'u9-pyq-39': {
    kind: 'mechanism',
    id: 'mcq-pyq-39',
    title: '4-Ethoxystyrene + Excess HBr: Cleave O—Et to —OH & Add Br⁻ at Benzylic C⁺!',
    kicker: 'Aryl sp² C—O Never Breaks; Alkene Protonation Builds Resonance-Stabilized Ar—CH⁺—Me',
    overallReaction: {
      items: [
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OEt', unit: 'reactiveSite' },
            { vertex: 3, label: 'CH=CH₂', unit: 'incoming' },
          ],
        },
        { kind: 'arrow', top: 'Excess conc. HBr', topUnit: 'reagent', topHeat: true },
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OH', unit: 'reactiveSite' },
            { vertex: 3, label: 'CH(Br)Me', unit: 'incoming' },
          ],
          subLabel: '4-(1-Bromoethyl)phenol',
        },
      ],
    },
    rows: [
      {
        id: 'pyq39-s1',
        stepNumber: 1,
        title: 'Site 1: Sₙ2 Attack by Br⁻ on Ethyl Leaves Phenolic —OH Intact (+ EtBr)',
        items: [
          {
            kind: 'linear',
            segments: [{ text: 'Br⁻', unit: 'reagent', lonePair: 'top', anchor: 'br1' }],
          },
          { kind: 'plus' },
          {
            kind: 'linear',
            segments: [
              { text: 'Et', unit: 'backbone', anchor: 'et', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
              { text: 'OH⁺Ar', unit: 'reactiveSite' },
            ],
          },
          { kind: 'arrow', top: 'Sₙ2', topUnit: 'reagent' },
          { kind: 'linear', segments: [{ text: 'Ar—OH + EtBr', unit: 'reactiveSite' }] },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'br1', dx: 6, dy: -6 }, to: { item: 2, anchor: 'et', dx: -4, dy: -8 }, bend: 'up' },
        ],
        shortCaption: 'Partial sp² double-bond character prevents Ar—O cleavage, giving phenol + ethyl bromide.',
      },
      {
        id: 'pyq39-s2',
        stepNumber: 2,
        title: 'Site 2: Markovnikov Protonation → Benzylic Cation → Trapped by Br⁻',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'HOAr—CH⁺—Me', unit: 'incoming', anchor: 'benz' },
            ],
            subLabel: '+p-OH resonance stabilized!',
          },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: 'Br⁻', unit: 'reagent', lonePair: 'top', anchor: 'br2' }] },
          { kind: 'arrow', top: 'Benzylic trap', topUnit: 'incoming' },
          { kind: 'linear', segments: [{ text: 'p-HOAr—CH(Br)Me', unit: 'incoming' }] },
        ],
        curvedArrows: [
          { from: { item: 2, anchor: 'br2', dx: -6, dy: -6 }, to: { item: 0, anchor: 'benz', dx: 8, dy: -8 }, bend: 'up' },
        ],
        shortCaption: 'Br⁻ captures the resonance-stabilized 2° benzylic carbocation to give p-(HO)—C₆H₄—CH(Br)CH₃.',
      },
    ],
    traceLegend: ['reactiveSite', 'incoming', 'reagent', 'backbone'],
  },

  // PYQ-40: tert-Butyl phenyl ether + HI
  'u9-pyq-40': {
    kind: 'mechanism',
    id: 'mcq-pyq-40',
    title: 'tert-Butyl Phenyl Ether + HI: Rapid Sₙ1 Heterolysis Yields PhOH + (CH₃)₃C—I!',
    kicker: 'Strong sp² Ph—O Never Cleaves While Weak 3° C—O Ionizes Cleanly to (CH₃)₃C⁺',
    overallReaction: {
      items: [
        { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'O—t-Bu', unit: 'reactiveSite' }] },
        { kind: 'arrow', top: 'HI', topUnit: 'proton' },
        { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }], subLabel: '+ (CH₃)₃C—I' },
      ],
    },
    rows: [
      {
        id: 'pyq40-s1',
        stepNumber: 1,
        title: 'Protonation & Sₙ1 Loss of Neutral Phenol Forms Stable 3° tert-Butyl Cation',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'PhOH⁺', unit: 'reactiveSite', anchor: 'oSite', bondAfter: 'cleave', bondUnit: 'reactiveSite', bondAnchor: 'cO' },
              { text: 't-Bu', unit: 'incoming' },
            ],
          },
          { kind: 'arrow', top: 'Slow Sₙ1', topUnit: 'reactiveSite' },
          { kind: 'linear', segments: [{ text: 'PhOH + t-Bu⁺', unit: 'incoming' }] },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'cO', dx: 0, dy: -6 }, to: { item: 0, anchor: 'oSite', dx: 6, dy: -8 }, bend: 'up' },
        ],
        shortCaption: 'Stable 3° carbocation forms cleanly as the weak sp³ C—O bond breaks.',
      },
      {
        id: 'pyq40-s2',
        stepNumber: 2,
        title: 'Iodide Traps t-Bu⁺ → (CH₃)₃C—I Alongside Intact Phenol',
        items: [
          { kind: 'linear', segments: [{ text: 't-Bu⁺', unit: 'incoming', anchor: 'cPlus' }] },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: 'I⁻', unit: 'reagent', lonePair: 'top', anchor: 'iodide' }] },
          { kind: 'arrow', top: 'Fast trap', topUnit: 'reagent' },
          { kind: 'linear', segments: [{ text: '(CH₃)₃C—I', unit: 'incoming' }], subLabel: '+ Ph—OH' },
        ],
        curvedArrows: [
          { from: { item: 2, anchor: 'iodide', dx: -6, dy: -6 }, to: { item: 0, anchor: 'cPlus', dx: 6, dy: -8 }, bend: 'up' },
        ],
        shortCaption: 'Always yields PhOH + t-Bu—I regardless of whether Sₙ1 or excess HI runs.',
      },
    ],
    traceLegend: ['reactiveSite', 'incoming', 'proton', 'reagent'],
  },

  // PYQ-41: Match Phenol Transformations A–D to Reagents I–IV
  'u9-pyq-41': {
    kind: 'gallery',
    id: 'mcq-pyq-41',
    title: 'Four Core Phenol Syntheses Paired With Exact Reagents (A–IV, B–III, C–I, D–II)',
    kicker: 'Kolbe (CO₂) · Reimer–Tiemann (CHCl₃) · Chromate (p-Benzoquinone) · Williamson (Anisole)',
    groups: [
      {
        id: 'pyq41-g1',
        heading: 'Verified Product–Reagent Matches for Phenol',
        subtotalLabel: '4 exact reagent matches',
        cards: [
          {
            id: 'pyq41-c1',
            name: 'A. Salicylic Acid (IV)',
            countBadge: 'NaOH + CO₂ → HCl ✓',
            highlight: true,
            molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }, { vertex: 1, label: 'COOH', unit: 'incoming' }] },
            note: 'Kolbe–Schmitt carboxylation',
          },
          {
            id: 'pyq41-c2',
            name: 'B. Salicylaldehyde (III)',
            countBadge: 'NaOH/CHCl₃ → HCl ✓',
            molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }, { vertex: 1, label: 'CHO', unit: 'reagent' }] },
            note: 'Reimer–Tiemann formylation',
          },
          {
            id: 'pyq41-c3',
            name: 'C. p-Benzoquinone (I)',
            countBadge: 'Na₂Cr₂O₇ / H₂SO₄ ✓',
            molecule: { kind: 'ring', size: 6, doubleEdges: [1, 4], substituents: [{ vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' }, { vertex: 3, label: 'O', unit: 'reactiveSite', bond: 'double' }] },
            note: 'Chromic acid oxidation',
          },
          {
            id: 'pyq41-c4',
            name: 'D. Anisole (II)',
            countBadge: 'NaOH → CH₃Cl ✓',
            molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OMe', unit: 'incoming' }] },
            note: 'Williamson O-methylation',
          },
        ],
      },
    ],
    totalSummary: { label: 'Correct Match Code', value: 'A–IV, B–III, C–I, D–II' },
    shortCaption: 'Kolbe (IV) installs ortho —COOH; R–T (III) installs ortho —CHO; chromic acid (I) oxidizes phenol to p-benzoquinone; NaOH/CH₃Cl (II) makes anisole.',
  },

  // PYQ-42: Styrene -> HBO -> HBr -> Mg/HCHO
  'u9-pyq-42': {
    kind: 'transformation',
    id: 'mcq-pyq-42',
    title: 'Styrene Chain Homologation: Anti-M HBO (2C) → HBr → Grignard + HCHO (+1C = 3C Alcohol)!',
    kicker: 'BH₃ Places Boron at Terminal CH₂ (Not Benzylic!), Extending to 3-Phenylpropan-1-ol',
    items: [
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'CH=CH₂', unit: 'backbone' }], subLabel: 'Styrene (2C side)' },
      { kind: 'arrow', top: '1. BH₃/H₂O₂', topUnit: 'reagent', bottom: '2. HBr', bottomUnit: 'reactiveSite' },
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: '(CH₂)₂Br', unit: 'reagent' }], subLabel: 'Anti-M 1° Br' },
      { kind: 'arrow', top: 'Mg, then HCHO', topUnit: 'incoming', bottom: 'H₃O⁺ (+1C)', bottomUnit: 'proton' },
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: '(CH₂)₃OH', unit: 'incoming' }], subLabel: '3-Ph-propan-1-ol' },
    ],
    traceLegend: ['backbone', 'reagent', 'reactiveSite', 'incoming', 'proton'],
    shortCaption: 'Anti-Markovnikov HBO gives PhCH₂CH₂OH; HBr gives PhCH₂CH₂Br; Grignard addition to formaldehyde appends one —CH₂OH carbon to give PhCH₂CH₂CH₂OH.',
  },

  // PYQ-43: Nitrophenol acidity p > o > m & EtOH Lucas
  'u9-pyq-43': {
    kind: 'compare',
    id: 'mcq-pyq-43',
    title: 'p-Nitrophenol (pKₐ 7.15) > o-Nitrophenol (7.23) > m-NO₂; 1° Ethanol FAILS Room-Temp Lucas!',
    kicker: 'Statement I True (Chelated o-NO₂ Holds H⁺ Tighter Than p-NO₂); Statement II False (No Instant Turbidity)',
    branches: [
      {
        id: 'pyq43-br1',
        title: 'Statement I: p-NO₂ Strongest Isomer ✓',
        reagentTag: 'p (7.15) > o (7.23) > m (8.35)',
        verdict: 'favored',
        verdictLabel: 'p-Nitrophenol Wins!',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 3, label: 'NO₂', unit: 'reagent' },
            ],
            subLabel: 'Free O—H + full −M',
          },
        ],
        shortNote: 'Intramolecular O—H···O=N H-bonding stabilizes neutral o-nitrophenol slightly vs para.',
      },
      {
        id: 'pyq43-br2',
        title: 'Statement II: Ethanol + Lucas Reagent ✗',
        reagentTag: '1° Et⁺ too unstable',
        verdict: 'blocked',
        verdictLabel: 'No Room-Temp Turbidity',
        items: [
          {
            kind: 'linear',
            segments: [{ text: 'CH₃CH₂OH', unit: 'backbone' }],
            subLabel: 'Clear (Only 3°/allylic/Bn instant)',
          },
        ],
        shortNote: '1° ethanol remains clear with anhydrous ZnCl₂/HCl at 25 °C; heating is required.',
      },
    ],
    shortCaption: 'p-Nitrophenol beats o-nitrophenol (no internal H-bond holding back H⁺) and m-nitrophenol (−I only), making I true; 1° ethanol fails cold Lucas turbidity, making II false.',
  },

  // PYQ-44: Ascending acidity A < C < D < B < E
  'u9-pyq-44': {
    kind: 'ladder',
    id: 'mcq-pyq-44',
    title: 'Acidity Order: 2,4-(NO₂)₂ [E] > p-NO₂ [B] > Phenol [D] > p-MeO [C] > BuOH [A]!',
    kicker: 'Ascending Acidity: A < C < D < B < E (Note: +M p-OCH₃ Weakens Phenol Below Unsubstituted Phenol)',
    mode: 'ranked',
    directionLabel: 'Strongest Acid [E] → Weakest Acid [A]',
    rungs: [
      { id: 'pyq44-e', molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 1, label: 'NO₂', unit: 'incoming' }, { vertex: 3, label: 'NO₂', unit: 'incoming' }] }, label: 'E. 2,4-Dinitrophenol', metric: 'pKₐ 4.1 (2× −M/−I)', strength: 98, tone: 'reagent', highlight: true },
      { id: 'pyq44-b', molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 3, label: 'NO₂', unit: 'incoming' }] }, label: 'B. p-Nitrophenol', metric: 'pKₐ 7.15 (−M & −I)', strength: 78, tone: 'incoming' },
      { id: 'pyq44-d', molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }] }, label: 'D. Phenol', metric: 'pKₐ 10.0 (Ref)', strength: 58, tone: 'reactiveSite' },
      { id: 'pyq44-c', molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'proton' }, { vertex: 3, label: 'OMe', unit: 'proton' }] }, label: 'C. p-Methoxyphenol', metric: 'pKₐ 10.2 (+M > −I)', strength: 48, tone: 'proton' },
      { id: 'pyq44-a', molecule: { kind: 'linear', segments: [{ text: 'Bu—OH', unit: 'backbone' }] }, label: 'A. Butan-1-ol', metric: 'pKₐ 16.0 (No res.)', strength: 20, tone: 'backbone' },
    ],
    shortCaption: 'Every phenol beats aliphatic BuOH (A); +M p-OMe (C) sits below phenol (D), while one (B) or two (E) —NO₂ groups drop pKₐ sharply → A < C < D < B < E.',
  },

  // PYQ-45: Acrylonitrile + HO-CH2-CH2-SH 1,4-Michael
  'u9-pyq-45': {
    kind: 'mechanism',
    id: 'mcq-pyq-45',
    title: '2-Mercaptoethanol + Acrylonitrile: Softer, Stronger —SH Outcompetes —OH in 1,4-Addition!',
    kicker: 'Polarizable Thiol Attacks Soft Conjugate β-Carbon, Leaving Hydroxyl (HO—CH₂CH₂—) Untouched',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 'HO—CH₂CH₂—SH', unit: 'reagent' }] },
        { kind: 'plus' },
        { kind: 'linear', segments: [{ text: 'CH₂=CH—CN', unit: 'incoming' }] },
        { kind: 'arrow', top: '1,4-Thia-Michael', topUnit: 'reagent' },
        { kind: 'linear', segments: [{ text: 'HO(CH₂)₂—S—(CH₂)₂CN', unit: 'reagent' }] },
      ],
    },
    rows: [
      {
        id: 'pyq45-s1',
        stepNumber: 1,
        title: 'Thiol Sulfur Attacks Conjugate β-CH₂ of Acrylonitrile (Leaving —OH Intact)',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'HO(CH₂)₂', unit: 'backbone', bondAfter: 'single' },
              { text: 'SH', unit: 'reagent', lonePair: 'top', anchor: 'thiolS' },
            ],
          },
          { kind: 'plus' },
          {
            kind: 'linear',
            segments: [
              { text: 'CH₂', unit: 'incoming', anchor: 'betaC', bondAfter: 'double', bondAnchor: 'piCC' },
              { text: 'CH', unit: 'incoming', bondAfter: 'single' },
              { text: 'CN', unit: 'proton' },
            ],
          },
          { kind: 'arrow', top: '1,4-shift', topUnit: 'proton' },
          {
            kind: 'linear',
            segments: [{ text: 'HO(CH₂)₂—S—(CH₂)₂CN', unit: 'reagent' }],
            subLabel: '—OH stays free!',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'thiolS', dx: 4, dy: -8 }, to: { item: 2, anchor: 'betaC', dx: -4, dy: -8 }, bend: 'up' },
        ],
        shortCaption: 'Soft sulfur lone pairs far surpass oxygen in conjugate Michael attack at the β-CH₂ carbon.',
      },
    ],
    traceLegend: ['backbone', 'reagent', 'incoming', 'proton'],
  },

  // PYQ-46: o-chlorophenol > p-fluorophenol > m-ethylphenol (A-R)
  'u9-pyq-46': {
    kind: 'ladder',
    id: 'mcq-pyq-46',
    title: 'Acidity A > B > C True, Reason R (F > Cl −I) True — Yet R Cannot Explain Why o-Cl Beats p-F!',
    kicker: 'Distance-Dependent Ortho −I of Cl + Strong 2p–2p +M Back-Donation of Para-F Flip the Halide Order',
    mode: 'ranked',
    directionLabel: 'Strongest Acid [A] → Weakest Acid [C]',
    rungs: [
      {
        id: 'pyq46-a',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 1, label: 'Cl', unit: 'reagent' }] },
        label: 'A. o-Chlorophenol',
        metric: 'pKₐ 8.56 (Close −I!)',
        strength: 92,
        tone: 'reagent',
        highlight: true,
      },
      {
        id: 'pyq46-b',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }, { vertex: 3, label: 'F', unit: 'incoming' }] },
        label: 'B. p-Fluorophenol',
        metric: 'pKₐ 9.89 (2p +M opposes −I)',
        strength: 60,
        tone: 'incoming',
      },
      {
        id: 'pyq46-c',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }, { vertex: 2, label: 'Et', unit: 'backbone' }] },
        label: 'C. m-Ethylphenol',
        metric: 'pKₐ 10.1 (+I donor)',
        strength: 38,
        tone: 'backbone',
      },
    ],
    shortCaption: 'Both A > B > C and F > Cl (−I) are true, yet if electronegativity alone governed acidity, p-F would beat o-Cl; proximity −I of ortho-Cl + strong para-F (+M) explain the true order.',
  },

  // PYQ-47: 2,5-dimethylphenol + NaNO2/HCl -> NH4SH/H2O
  'u9-pyq-47': {
    kind: 'transformation',
    id: 'mcq-pyq-47',
    title: '2,5-Dimethylphenol: Para C-Nitrosation (NO⁺) → NH₄SH Reduction → 4-Amino-2,5-dimethylphenol!',
    kicker: 'NaNO₂/HCl Nitrosates Phenols (No NH₂ Present!); Ammonium Sulfide Reduces —N=O to —NH₂ Without Touching —OH',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OH', unit: 'reactiveSite' },
          { vertex: 1, label: 'Me', unit: 'backbone' },
          { vertex: 4, label: 'Me', unit: 'backbone' },
        ],
      },
      { kind: 'arrow', top: 'NaNO₂ / HCl', topUnit: 'incoming', bottom: 'NO⁺ at para C4', bottomUnit: 'reagent' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OH', unit: 'reactiveSite' },
          { vertex: 1, label: 'Me', unit: 'backbone' },
          { vertex: 3, label: 'NO', unit: 'incoming' },
          { vertex: 4, label: 'Me', unit: 'backbone' },
        ],
        subLabel: 'A (p-Nitroso)',
      },
      { kind: 'arrow', top: 'NH₄SH / H₂O', topUnit: 'reagent', bottom: '−NO → −NH₂', bottomUnit: 'proton' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OH', unit: 'reactiveSite' },
          { vertex: 1, label: 'Me', unit: 'backbone' },
          { vertex: 3, label: 'NH₂', unit: 'reagent' },
          { vertex: 4, label: 'Me', unit: 'backbone' },
        ],
        subLabel: 'B: 4-NH₂-2,5-Me₂-PhOH',
      },
    ],
    traceLegend: ['reactiveSite', 'backbone', 'incoming', 'reagent', 'proton'],
    shortCaption: 'Nitrosonium (NO⁺) attacks para to —OH to give 2,5-dimethyl-4-nitrosophenol (A), and NH₄SH/H₂O selectively reduces —N=O to 4-amino-2,5-dimethylphenol (B).',
  },

  // PYQ-48: Butan-2-ol + NaI/H3PO4 -> Mg/ether -> D2O
  'u9-pyq-48': {
    kind: 'transformation',
    id: 'mcq-pyq-48',
    title: 'Butan-2-ol → 2-Iodobutane (NaI/H₃PO₄) → sec-BuMgI → D₂O Quench → 2-Deuteriobutane!',
    kicker: 'Non-Oxidizing H₃PO₄ Generates HI Cleanly; Strongly Basic Carbanion Abstracts D⁺ at C2',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'sec-Bu', unit: 'backbone', bondAfter: 'single' },
          { text: 'OH', unit: 'reactiveSite' },
        ],
      },
      { kind: 'arrow', top: 'NaI/H₃PO₄', topUnit: 'reactiveSite', bottom: 'then Mg', bottomUnit: 'reagent' },
      {
        kind: 'linear',
        segments: [
          { text: 'sec-Bu', unit: 'backbone', bondAfter: 'single' },
          { text: 'MgI', unit: 'reagent' },
        ],
        subLabel: 'Grignard at C2',
      },
      { kind: 'arrow', top: 'D₂O', topUnit: 'proton' },
      {
        kind: 'linear',
        segments: [
          { text: 'EtCHD', unit: 'backbone', bondAfter: 'single' },
          { text: 'Me', unit: 'proton' },
        ],
        subLabel: '2-Deuteriobutane [X]!',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'reagent', 'proton'],
    shortCaption: 'NaI/H₃PO₄ converts butan-2-ol to 2-iodobutane cleanly (no I₂ oxidation); Mg insertion + D₂O deuterolysis installs D at C2 to form CH₃CH₂CHDCH₃.',
  },
};

export function registerUnit9PyqPart1McqVisuals(): void {
  registerMcqVisuals(UNIT9_PYQ_PART1_MCQ_VISUALS);
}
