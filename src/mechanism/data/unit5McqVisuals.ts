/**
 * Wave 3 — Batch 3A: All 21 Unit 5 MCQ Visual Solutions
 * (Ketone Oxidation / Popoff's Rule, 1°/2°/3° Alcohol Oxidation Matrices 1–10,
 * Copper Dehydrogenation, Tollens'/Fehling's Tests & α-Hydroxyketone Enediol).
 *
 * Need-based 5-archetype authoring, responsive-safe for 390px iPhone & 1440px Desktop.
 */

import type { ChemVisualSpec } from '../mechanismTypes';
import { registerMcqVisuals } from '../mechanismRegistry';

const UNIT5_MCQ_VISUALS: Record<string, ChemVisualSpec> = {
  // Q130: Vigorous Oxidation of Acetone with Hot K₂Cr₂O₇
  'q130-acetone-oxid': {
    kind: 'transformation',
    id: 'mcq-q130-acetone',
    title: 'Acetone + Hot K₂Cr₂O₇ → CH₃COOH + CO₂ (via Enol Cleavage)',
    kicker: '1-Carbon Cleavage Piece (HCOOH) Over-Oxidizes Completely to CO₂ + H₂O',
    items: [
      {
        kind: 'carbonyl',
        left: { text: 'Me', unit: 'backbone' },
        right: { text: 'Me', unit: 'reactiveSite' },
        top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
      },
      { kind: 'arrow', top: 'H⁺ tautomer', topUnit: 'proton' },
      {
        kind: 'linear',
        segments: [
          { text: 'MeC(OH)', unit: 'backbone', bondAfter: 'double', bondUnit: 'reactiveSite' },
          { text: 'CH₂', unit: 'reactiveSite' },
        ],
        subLabel: 'Enol intermediate',
      },
      { kind: 'arrow', top: 'K₂Cr₂O₇, Δ', topUnit: 'reagent' },
      {
        kind: 'linear',
        segments: [
          { text: 'CH₃COOH', unit: 'backbone', bondAfter: 'single' },
          { text: 'CO₂↑', unit: 'reactiveSite' },
        ],
        subLabel: 'Via HCOOH → CO₂',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'reagent', 'proton'],
    shortCaption: 'Acetone enolizes to CH₂=C(OH)CH₃; oxidative cleavage gives acetic acid plus formic acid, which further oxidizes to CO₂ + H₂O.',
  },

  // Q132: Popoff's Rule on Butan-2-one (Compare!)
  'q132-butanone-popoff': {
    kind: 'compare',
    id: 'mcq-q132-butanone',
    title: 'Popoff’s Rule on Butan-2-one: Internal Enol Wins → 2 CH₃COOH!',
    kicker: 'More Substituted Internal Enol (3+3 α-H) Beats Terminal Enol',
    branches: [
      {
        id: 'q132-br1',
        title: 'Major Internal Enol (C2=C3)',
        reagentTag: 'More substituted (trisubst.)',
        verdict: 'favored',
        verdictLabel: '2 × CH₃COOH ✓',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'MeC(OH)', unit: 'backbone', bondAfter: 'double', bondUnit: 'reagent' },
              { text: 'CHMe', unit: 'incoming' },
            ],
          },
          { kind: 'arrow', top: 'K₂Cr₂O₇, Δ', topUnit: 'reagent' },
          { kind: 'badge', title: 'CH₃COOH + CH₃COOH', subtitle: '2C + 2C = 2 eq acetic acid', tone: 'teal' },
        ],
        shortNote: 'C=O stays with smaller Me; cleavage of C2=C3 gives 2 eq acetic acid.',
      },
      {
        id: 'q132-br2',
        title: 'Minor Terminal Enol (C1=C2)',
        reagentTag: 'Less substituted (disubst.)',
        verdict: 'blocked',
        verdictLabel: 'EtCOOH + CO₂ (minor)',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'CH₂', unit: 'reactiveSite', bondAfter: 'double' },
              { text: 'C(OH)Et', unit: 'backbone' },
            ],
          },
        ],
        shortNote: 'Higher barrier due to fewer hyperconjugative α-H atoms.',
      },
    ],
    shortCaption: 'Butan-2-one enolizes predominantly toward C3 (internal enol), so oxidative cleavage produces 2 equivalents of CH₃COOH.',
  },

  // Q133: Symmetrical Ketone Cleavage: Pentan-3-one
  'q133-pentan3one': {
    kind: 'transformation',
    id: 'mcq-q133-pentan3one',
    title: 'Pentan-3-one Has Only ONE Enol → Propanoic + Acetic Acid!',
    kicker: 'Symmetric Ethyl Flanks Split Asymmetric 5C Chain Into 3C + 2C Acids',
    items: [
      {
        kind: 'carbonyl',
        left: { text: 'Et', unit: 'backbone' },
        right: { text: 'Et', unit: 'incoming' },
        top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
      },
      { kind: 'arrow', top: 'Enolize', topUnit: 'proton' },
      {
        kind: 'linear',
        segments: [
          { text: 'EtC(OH)', unit: 'backbone', bondAfter: 'double', bondUnit: 'reagent' },
          { text: 'CHMe', unit: 'incoming' },
        ],
      },
      { kind: 'arrow', top: 'K₂Cr₂O₇, Δ', topUnit: 'reagent' },
      {
        kind: 'linear',
        segments: [
          { text: 'EtCOOH', unit: 'backbone' },
        ],
        subLabel: '+ CH₃COOH',
        subLabelUnit: 'incoming',
      },
    ],
    traceLegend: ['backbone', 'incoming', 'reactiveSite', 'reagent'],
    shortCaption: 'Pentan-3-one forms a single enol CH₃CH₂C(OH)=CHCH₃, cleaving cleanly into 1 eq propanoic acid (3C) + 1 eq acetic acid (2C).',
  },

  // Q131: Oxidation of 1-Phenylpropan-2-one (Compare!)
  'q131-phenylacetone-popoff': {
    kind: 'compare',
    id: 'mcq-q131-phenylacetone',
    title: '1-Phenylpropan-2-one: Ph-Conjugated Enol Wins → PhCOOH + AcOH!',
    kicker: 'Conjugation With the Benzene Ring Makes Benzylic Enolization Overwhelming',
    branches: [
      {
        id: 'q131-br1',
        title: 'Benzylic Enol (Conjugated w/ Ph)',
        reagentTag: 'Extended π-system ✓',
        verdict: 'favored',
        verdictLabel: 'PhCOOH + CH₃COOH',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'PhCH', unit: 'reagent', bondAfter: 'double', bondUnit: 'reactiveSite' },
              { text: 'C(OH)Me', unit: 'backbone' },
            ],
          },
          { kind: 'arrow', top: 'K₂Cr₂O₇, Δ', topUnit: 'reagent' },
          { kind: 'badge', title: 'Ph—COOH + CH₃COOH', subtitle: 'Benzoic + Acetic acid', tone: 'teal' },
        ],
        shortNote: 'Cleaving the C1=C2 conjugated enol gives benzoic acid + acetic acid.',
      },
      {
        id: 'q131-br2',
        title: 'Terminal Enol (Unconjugated)',
        reagentTag: 'Isolated C=C ✗',
        verdict: 'blocked',
        verdictLabel: 'No conjugation',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'PhCH₂C(OH)', unit: 'backbone', bondAfter: 'double' },
              { text: 'CH₂', unit: 'reactiveSite' },
            ],
          },
        ],
        shortNote: 'Lacks aryl conjugation; cannot compete with the benzylic enol.',
      },
    ],
    shortCaption: 'Aryl conjugation strongly favors the internal Ph—CH=C(OH)—CH₃ enol, cleaving to benzoic acid (PhCOOH) + acetic acid (CH₃COOH).',
  },

  // Q139: Branched Ketone: 3-Methylpentan-2-one (Compare!)
  'q139-3-methylpentan-2-one': {
    kind: 'compare',
    id: 'mcq-q139-3mepentan2one',
    title: '3-Methylpentan-2-one: 3° α-H Enol Cleaves C3 to Butan-2-one + AcOH!',
    kicker: 'Tetrasubstituted C2=C3 Enol Beats Terminal C1=C2 Enol Under Hot KMnO₄',
    branches: [
      {
        id: 'q139-br1',
        title: 'Major Tetrasubstituted Enol (C2=C3)',
        reagentTag: '3° α-H enolizes fastest ✓',
        verdict: 'favored',
        verdictLabel: 'AcOH + Butan-2-one',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'MeC(OH)', unit: 'backbone', bondAfter: 'double', bondUnit: 'reagent' },
              { text: 'C(Me)Et', unit: 'incoming' },
            ],
          },
          { kind: 'arrow', top: 'KMnO₄, Δ', topUnit: 'reagent' },
          { kind: 'badge', title: 'CH₃COOH + Butan-2-one', subtitle: 'Further → 3 eq AcOH', tone: 'teal' },
        ],
        shortNote: 'C=O stays on smaller Me; C3 oxidizes to a ketone (butan-2-one).',
      },
      {
        id: 'q139-br2',
        title: 'Minor Terminal Enol (C1=C2)',
        reagentTag: 'Disubstituted alkene ✗',
        verdict: 'blocked',
        verdictLabel: 'Cannot compete',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'CH₂', unit: 'reactiveSite', bondAfter: 'double' },
              { text: 'C(OH)CH(Me)Et', unit: 'backbone' },
            ],
          },
        ],
        shortNote: 'Much higher barrier than the tetrasubstituted C2=C3 enol.',
      },
    ],
    shortCaption: 'Branched C3 forms a tetrasubstituted enol; initial Popoff cleavage yields CH₃COOH + butan-2-one (which further oxidizes to 2 more AcOH).',
  },

  // Q134 & Q137: Acetylcyclohexane with H₂CrO₄ (Q134) & Hot KMnO₄ (Q137) (Compare!)
  'q134-q137-acetylcyclohexane': {
    kind: 'compare',
    id: 'mcq-q134-q137',
    title: 'Acetylcyclohexane: Stage 1 Popoff Cleavage vs Stage 2 Ring Opening!',
    kicker: '3° Ring α-H Forms Tetrasubstituted Exocyclic Enol → Cyclohexanone → Adipic Acid',
    branches: [
      {
        id: 'q134-br1',
        title: 'Q134 (H₂CrO₄): Initial Cleavage',
        reagentTag: 'Exocyclic C=C breaks',
        verdict: 'favored',
        verdictLabel: 'Cyclohexanone + AcOH',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [{ vertex: 0, label: '=C(OH)Me', unit: 'reagent', bond: 'double' }],
          },
          { kind: 'arrow', top: 'H₂CrO₄', topUnit: 'reagent' },
          {
            kind: 'ring',
            size: 6,
            substituents: [{ vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' }],
            subLabel: '+ CH₃COOH',
          },
        ],
        shortNote: 'C=O stays with smaller Me → cyclohexanone + CH₃COOH.',
      },
      {
        id: 'q134-br2',
        title: 'Q137 (Hot KMnO₄): Exhaustive Oxidation',
        reagentTag: 'Ring ketone cleaved',
        verdict: 'alt',
        verdictLabel: 'Adipic Acid + AcOH',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [{ vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' }],
          },
          { kind: 'arrow', top: 'KMnO₄, Δ', topUnit: 'reagent' },
          { kind: 'badge', title: 'HOOC(CH₂)₄COOH', subtitle: '6C Adipic acid + AcOH', tone: 'amber' },
        ],
        shortNote: 'Continued vigorous oxidation opens cyclohexanone into 6-carbon adipic acid.',
      },
    ],
    shortCaption: 'Exocyclic enol cleavage gives cyclohexanone + CH₃COOH first (Q134); prolonged hot KMnO₄ then opens cyclohexanone to adipic acid (Q137).',
  },

  // Q135: Ring-Opening Oxidation of Cyclopentanone
  'q135-cyclopentanone-glutaric': {
    kind: 'transformation',
    id: 'mcq-q135-glutaric',
    title: 'Cyclopentanone + Hot H₂CrO₄ → Glutaric Acid (HOOC—(CH₂)₃—COOH)',
    kicker: 'Carbon Count Conserved: 5-Carbon Ring Opens Cleanly to a 5-Carbon Diacid',
    items: [
      {
        kind: 'ring',
        size: 5,
        substituents: [{ vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' }],
      },
      { kind: 'arrow', top: 'H⁺ enol', topUnit: 'proton' },
      {
        kind: 'ring',
        size: 5,
        doubleEdges: [0],
        substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }],
      },
      { kind: 'arrow', top: 'Hot H₂CrO₄', topUnit: 'reagent' },
      {
        kind: 'linear',
        segments: [
          { text: 'HOOC', unit: 'reactiveSite', bondAfter: 'single' },
          { text: '(CH₂)₃', unit: 'backbone', bondAfter: 'single' },
          { text: 'COOH', unit: 'reactiveSite' },
        ],
        subLabel: 'Glutaric Acid (5C)',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'reagent', 'proton'],
    shortCaption: 'Cyclopentanone enolizes to cyclopent-1-en-1-ol; oxidative cleavage breaks C1=C2 cleanly without losing carbon → 5-carbon glutaric acid.',
  },

  // Q136: Popoff's Rule on 2-Methylcyclohexanone (Compare!)
  'q136-2-methylcyclohexanone': {
    kind: 'compare',
    id: 'mcq-q136-2mecycle',
    title: '2-Methylcyclohexanone Cleaves at C1—C2 → 6-Oxoheptanoic Acid!',
    kicker: 'Tetrasubstituted C1=C2 Enol Keeps All 7 Carbons in One Keto-Acid Chain',
    branches: [
      {
        id: 'q136-br1',
        title: 'Major C1=C2 Enol (Tetrasubst.)',
        reagentTag: 'Breaks C1—C2 bond ✓',
        verdict: 'favored',
        verdictLabel: '6-Oxoheptanoic Acid',
        items: [
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [0],
            cleaveEdges: [0],
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 1, label: 'Me', unit: 'incoming' },
            ],
          },
          { kind: 'arrow', top: 'H₂CrO₄', topUnit: 'reagent' },
          {
            kind: 'linear',
            segments: [
              { text: 'MeCO', unit: 'incoming', bondAfter: 'single' },
              { text: '(CH₂)₄COOH', unit: 'backbone' },
            ],
          },
        ],
        shortNote: 'C2 (with Me) becomes ketone; C1 becomes —COOH (zero C lost!).',
      },
      {
        id: 'q136-br2',
        title: 'Minor C1=C6 Enol (Trisubst.)',
        reagentTag: 'Breaks C1—C6 bond',
        verdict: 'blocked',
        verdictLabel: '2-Me-adipic (minor)',
        items: [
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [5],
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 1, label: 'Me', unit: 'incoming' },
            ],
          },
        ],
        shortNote: 'Less substituted alkene enol forms much slower.',
      },
    ],
    shortCaption: 'Enolization toward the substituted C2 carbon breaks the C1—C2 bond cleanly, producing the open-chain keto acid CH₃CO(CH₂)₄COOH.',
  },

  // Q138: Oxidation of 1-Cyclopentylpropan-1-one (Compare!)
  'q138-cyclopentylpropanone': {
    kind: 'compare',
    id: 'mcq-q138-cp-prop',
    title: '1-Cyclopentylpropan-1-one: Ring Cleaves First → Cyclopentanone + EtCOOH!',
    kicker: '3° Ring α-H Out-Enolizes 2° Ethyl CH₂; C=O Stays With Smaller Ethyl Side',
    branches: [
      {
        id: 'q138-br1',
        title: 'Primary Popoff Cleavage (Tetrasubst. Enol)',
        reagentTag: 'Ring-to-C=O bond cuts ✓',
        verdict: 'favored',
        verdictLabel: 'Cyclopentanone + EtCOOH',
        items: [
          {
            kind: 'ring',
            size: 5,
            substituents: [{ vertex: 0, label: '=C(OH)Et', unit: 'reagent', bond: 'double' }],
          },
          { kind: 'arrow', top: 'KMnO₄', topUnit: 'reagent' },
          { kind: 'badge', title: 'Cyclopentanone + EtCOOH', subtitle: 'Further → Glutaric acid', tone: 'teal' },
        ],
        shortNote: 'Exocyclic enol cleaves first to cyclopentanone (+ propionic acid), then glutaric acid.',
      },
      {
        id: 'q138-br2',
        title: 'Minor Ethyl-Side Cleavage',
        reagentTag: 'Trisubst. enol ✗',
        verdict: 'blocked',
        verdictLabel: 'Minor pathway',
        items: [
          { kind: 'badge', title: 'Cp—COOH + AcOH', subtitle: 'Less stable enol', tone: 'crimson' },
        ],
        shortNote: 'Violates both enol stability and Popoff’s rule.',
      },
    ],
    shortCaption: 'The 3° cyclopentyl carbon forms the tetrasubstituted exocyclic enol, cleaving to cyclopentanone (→ glutaric acid) + propanoic acid.',
  },

  // Q140: Methanol Oxidation Across Reagents 1–10 (Interactive Matrix!)
  'q140-methanol-1-10': {
    kind: 'ladder',
    id: 'mcq-q140-meoh',
    title: 'Methanol (CH₃OH) Oxidation Across Reagents 1–10',
    kicker: 'Tap Any Category: Strong 1–3 Destroy Methanol All the Way to CO₂!',
    mode: 'matrix',
    reagents: [
      { id: 'r-strong', label: 'Strong 1–3', subLabel: 'KMnO₄ / Jones', tone: 'reactiveSite' },
      { id: 'r-mild', label: 'Mild 4–9', subLabel: 'PCC / PDC', tone: 'reagent' },
      { id: 'r-cu', label: 'Cu · 300 °C', subLabel: 'Reagent 10', tone: 'proton' },
    ],
    targets: [
      {
        id: 't-meoh',
        label: 'Methanol (CH₃—OH)',
        molecule: {
          kind: 'linear',
          segments: [
            { text: 'H—CH₂', unit: 'proton', bondAfter: 'single' },
            { text: 'OH', unit: 'reactiveSite' },
          ],
        },
        outcomes: {
          'r-strong': { status: 'reacts', productLabel: 'CO₂ + H₂O (via HCOOH!)' },
          'r-mild': { status: 'partial', productLabel: 'H—CHO (stops at aldehyde)' },
          'r-cu': { status: 'partial', productLabel: 'H—CHO + H₂↑' },
        },
      },
    ],
    shortCaption: 'Mild/anhydrous oxidizers (4–10) stop methanol at formaldehyde (HCHO); strong aqueous oxidizers (1–3) push past HCOOH to CO₂ + H₂O.',
  },

  // Q141 & Q142: Ethanol (1°) vs Propan-2-ol (2°) Matrix (Interactive Matrix!)
  'q141-q142-primary-vs-secondary': {
    kind: 'ladder',
    id: 'mcq-q141-q142',
    title: 'Ethanol (1°) vs Propan-2-ol (2°) Across Oxidizers 1–10',
    kicker: '1° Alcohols Diverge (Acid vs Aldehyde); 2° Alcohols Always Stop at Acetone!',
    mode: 'matrix',
    reagents: [
      { id: 'r-strong', label: 'Strong 1–3', subLabel: 'KMnO₄ / H⁺', tone: 'reactiveSite' },
      { id: 'r-mild', label: 'Mild 4–9', subLabel: 'PCC / PDC', tone: 'reagent' },
      { id: 'r-cu', label: 'Cu · 573 K', subLabel: 'Reagent 10', tone: 'proton' },
    ],
    targets: [
      {
        id: 't-etoh',
        label: 'Q141: Ethanol (1°)',
        molecule: {
          kind: 'linear',
          segments: [
            { text: 'CH₃CH₂', unit: 'backbone', bondAfter: 'single' },
            { text: 'OH', unit: 'reactiveSite' },
          ],
        },
        outcomes: {
          'r-strong': { status: 'reacts', productLabel: 'CH₃COOH (Acid)' },
          'r-mild': { status: 'partial', productLabel: 'CH₃CHO (Aldehyde)' },
          'r-cu': { status: 'partial', productLabel: 'CH₃CHO + H₂↑' },
        },
      },
      {
        id: 't-ipr',
        label: 'Q142: Propan-2-ol (2°)',
        molecule: {
          kind: 'linear',
          segments: [
            { text: 'Me₂CH', unit: 'backbone', bondAfter: 'single' },
            { text: 'OH', unit: 'reactiveSite' },
          ],
        },
        outcomes: {
          'r-strong': { status: 'reacts', productLabel: 'Me₂C=O (Acetone)' },
          'r-mild': { status: 'reacts', productLabel: 'Me₂C=O (Acetone)' },
          'r-cu': { status: 'reacts', productLabel: 'Me₂C=O + H₂↑' },
        },
      },
    ],
    shortCaption: 'Ethanol stops at CH₃CHO with mild reagents (4–10) but gives CH₃COOH with strong aqueous reagents (1–3); propan-2-ol gives acetone with all 1–10.',
  },

  // Q143: tert-Butanol Across Strong (1–3), Mild (4–9) & Hot Cu (10) (Interactive Matrix!)
  'q143-tert-butanol-1-10': {
    kind: 'ladder',
    id: 'mcq-q143-tbuoh',
    title: 'tert-Butanol (3° Alcohol, Zero α-H) Across Reagents 1–10',
    kicker: 'Mild Reagents Fail; Hot Cu Dehydrates; Hot Strong Acid Cleaves Alkene!',
    mode: 'matrix',
    reagents: [
      { id: 'r-mild', label: 'Mild 4–9', subLabel: 'PCC / PDC', tone: 'reagent' },
      { id: 'r-cu', label: 'Cu · 300 °C', subLabel: 'Reagent 10', tone: 'proton' },
      { id: 'r-strong', label: 'Hot 1–3', subLabel: 'Acid / KMnO₄', tone: 'reactiveSite' },
    ],
    targets: [
      {
        id: 't-tbuoh',
        label: 'tert-Butanol ((CH₃)₃C—OH)',
        molecule: {
          kind: 'tetrahedral',
          top: { text: 'OH', unit: 'reactiveSite' },
          left: { text: 'Me', unit: 'backbone' },
          right: { text: 'Me', unit: 'backbone' },
          bottom: { text: 'Me', unit: 'backbone' },
        },
        outcomes: {
          'r-mild': { status: 'inert', productLabel: 'No Reaction! (0 α-H)' },
          'r-cu': { status: 'partial', productLabel: 'Isobutylene + H₂O (β-E)' },
          'r-strong': { status: 'reacts', productLabel: 'Acetone + CO₂ (dehyd. + cleave)' },
        },
      },
    ],
    shortCaption: 'With zero α-H, tert-butanol ignores mild oxidizers (4–9), dehydrates to isobutylene over Cu/300 °C, and cleaves under hot acidic 1–3 to acetone + CO₂.',
  },

  // Q146: Catalytic Dehydrogenation of Butan-2-ol Over Hot Copper (573 K)
  'q146-butan2ol-copper': {
    kind: 'transformation',
    id: 'mcq-q146-cu',
    title: 'Hot Cu (573 K): 2° Alcohol Dehydrogenates to Ketone + H₂↑ (Not Dehydration!)',
    kicker: 'Only 3° Alcohols Dehydrate Over Hot Copper; 1° → Aldehyde & 2° → Ketone',
    items: [
      {
        kind: 'tetrahedral',
        top: { text: 'OH', unit: 'reactiveSite' },
        left: { text: 'Et', unit: 'backbone' },
        right: { text: 'Me', unit: 'backbone' },
        bottom: { text: 'H', unit: 'proton' },
      },
      { kind: 'arrow', top: 'Cu / 573 K', topUnit: 'reagent', bottom: '−H₂↑', bottomUnit: 'proton' },
      {
        kind: 'carbonyl',
        left: { text: 'Et', unit: 'backbone' },
        right: { text: 'Me', unit: 'backbone' },
        top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
        subLabel: 'Butan-2-one (+ H₂↑)',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'proton', 'reagent'],
    shortCaption: 'Passing 2° butan-2-ol vapor over heated copper at 573 K removes H₂ across C—O to produce butan-2-one cleanly.',
  },

  // Q147: Selective Oxidation of Benzyl Alcohol with PCC
  'q147-benzyl-alcohol-pcc': {
    kind: 'transformation',
    id: 'mcq-q147-pcc',
    title: 'Benzyl Alcohol + PCC / CH₂Cl₂ → Benzaldehyde (Zero Over-Oxidation!)',
    kicker: 'Anhydrous CH₂Cl₂ Prevents Aldehyde Hydration to Gem-Diol',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'CH₂OH', unit: 'reactiveSite' }],
      },
      { kind: 'arrow', top: 'PCC', topUnit: 'reagent', bottom: 'CH₂Cl₂ (dry)', bottomUnit: 'backbone' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'CHO', unit: 'reagent' }],
        subLabel: 'Benzaldehyde',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'reagent'],
    shortCaption: 'Pyridinium chlorochromate (PCC) in anhydrous CH₂Cl₂ oxidizes benzyl alcohol cleanly to benzaldehyde without forming benzoic acid.',
  },

  // Q144: Chemoselective Oxidation of a Multifunctional Aromatic Triol (Compare!)
  'q144-aromatic-triol': {
    kind: 'compare',
    id: 'mcq-q144-triol',
    title: 'Aromatic Triol: Phenolic —OH Safe; Strong vs Mild Diverges ONLY at 1° —CH₂OH!',
    kicker: '2° —CH(OH)Me Goes to —COMe Under BOTH; Phenolic —OH Lacks Any α-H',
    branches: [
      {
        id: 'q144-br1',
        title: 'Strong Oxidizers (1–3)',
        reagentTag: '1° —CH₂OH → —COOH',
        verdict: 'favored',
        verdictLabel: 'Phenolic OH + COMe + COOH',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH (intact)', unit: 'backbone' },
              { vertex: 2, label: 'COOH', unit: 'reactiveSite' },
              { vertex: 4, label: 'COMe', unit: 'reagent' },
            ],
          },
        ],
        shortNote: '2° benzylic → —COMe; 1° benzylic → —COOH; phenolic —OH stays intact.',
      },
      {
        id: 'q144-br2',
        title: 'Mild Oxidizers (4–10)',
        reagentTag: '1° —CH₂OH → —CHO',
        verdict: 'alt',
        verdictLabel: 'Phenolic OH + COMe + CHO',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH (intact)', unit: 'backbone' },
              { vertex: 2, label: 'CHO', unit: 'incoming' },
              { vertex: 4, label: 'COMe', unit: 'reagent' },
            ],
          },
        ],
        shortNote: '2° benzylic → —COMe; 1° benzylic stops cleanly at —CHO.',
      },
    ],
    shortCaption: 'Phenolic —OH is spared by both sets; strong reagents oxidize 1° —CH₂OH to —COOH whereas mild reagents stop at —CHO (both oxidize 2° → —COMe).',
  },

  // Q145: Stereochemical Oxidation of cis-3-(Hydroxymethyl)-5-formylcyclohexanol (Compare!)
  'q145-stereo-cyclohexanol': {
    kind: 'compare',
    id: 'mcq-q145-stereo',
    title: 'Chiral → Meso! Both Strong (1–3) & Mild (4–10) Create a Vertical Mirror Plane',
    kicker: 'Left Wedge (—CH₂OH) & Right Wedge (—CHO) Become Identical cis Groups!',
    branches: [
      {
        id: 'q145-br1',
        title: 'Strong (1–3): cis-5-Oxo-1,3-diacid',
        reagentTag: 'CH₂OH & CHO → COOH',
        verdict: 'favored',
        verdictLabel: 'Meso Diacid (POS!)',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [
              { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
              { vertex: 2, label: 'COOH', unit: 'reactiveSite', bond: 'wedge' },
              { vertex: 4, label: 'COOH', unit: 'reactiveSite', bond: 'wedge' },
            ],
          },
        ],
        shortNote: '2° —OH → =O; BOTH wedges become —COOH → optically inactive (meso).',
      },
      {
        id: 'q145-br2',
        title: 'Mild (4–10): cis-5-Oxo-1,3-dialdehyde',
        reagentTag: 'CH₂OH → CHO; CHO safe',
        verdict: 'alt',
        verdictLabel: 'Meso Dialdehyde (POS!)',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [
              { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
              { vertex: 2, label: 'CHO', unit: 'reagent', bond: 'wedge' },
              { vertex: 4, label: 'CHO', unit: 'reagent', bond: 'wedge' },
            ],
          },
        ],
        shortNote: '2° —OH → =O; wedge —CH₂OH → —CHO while wedge —CHO is intact → meso!',
      },
    ],
    shortCaption: 'Strong oxidizers give the cis-diacid while mild oxidizers give the cis-dialdehyde; both acquire a C5–C2 mirror plane and become optically inactive (meso).',
  },

  // Q149: Benzaldehyde with Tollens' vs Fehling's Reagent (Compare!)
  'q149-phcho-tollens-fehling': {
    kind: 'compare',
    id: 'mcq-q149-phcho',
    title: 'Benzaldehyde Trap: Positive Tollens’ (Ag⁰), NEGATIVE Fehling’s (Cu²⁺)!',
    kicker: 'Conjugation With the Benzene Ring Makes Ph—CHO Too Weak to Reduce Cu²⁺/Tartrate',
    branches: [
      {
        id: 'q149-br1',
        title: 'Tollens’ ([Ag(NH₃)₂]⁺ / OH⁻)',
        reagentTag: 'Stronger oxidant',
        verdict: 'favored',
        verdictLabel: 'Positive (Ag⁰ mirror) ✓',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 0, label: 'CHO', unit: 'reagent' }],
          },
          { kind: 'arrow', top: 'Ag(NH₃)₂⁺', topUnit: 'reagent' },
          { kind: 'badge', title: 'PhCOO⁻ + Ag↓', subtitle: 'Silver mirror forms!', tone: 'teal' },
        ],
        shortNote: 'Silver(I) complex is strong enough to oxidize aromatic aldehydes.',
      },
      {
        id: 'q149-br2',
        title: 'Fehling’s (Cu²⁺ / Tartrate)',
        reagentTag: 'Weaker oxidant',
        verdict: 'blocked',
        verdictLabel: 'Negative (Stays Blue) ✗',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 0, label: 'CHO', unit: 'backbone' }],
          },
          { kind: 'arrow', style: 'no-reaction', top: 'Cu²⁺ / OH⁻', topUnit: 'reactiveSite' },
          { kind: 'badge', title: 'No Cu₂O ppt', subtitle: 'Aromatic —CHO fails', tone: 'crimson' },
        ],
        shortNote: 'Fehling’s reduces ONLY aliphatic aldehydes (+ HCOOH), never PhCHO.',
      },
    ],
    shortCaption: 'Benzaldehyde reduces Tollens’ reagent to a metallic Ag⁰ silver mirror, but fails Fehling’s test (no brick-red Cu₂O precipitate).',
  },

  // Q150: Identifying the Reducing Carboxylic Acid (Gallery!)
  'q150-formic-acid-tests': {
    kind: 'gallery',
    id: 'mcq-q150-formic',
    title: 'Only Formic Acid (H—COOH) Reduces BOTH Tollens’ & Fehling’s Reagents!',
    kicker: 'Look for the Hidden Aldehydic H—C(=O) Motif Inside H—C(=O)—OH',
    groups: [
      {
        id: 'q150-g1',
        heading: 'Carboxylic Acids & Ketone Screened With Tollens’ + Fehling’s',
        subtotalLabel: '1 positive · 3 negative',
        cards: [
          {
            id: 'q150-c1',
            name: 'Formic Acid',
            countBadge: 'BOTH + ✓',
            molecule: {
              kind: 'carbonyl',
              left: { text: 'H', unit: 'reagent' },
              right: { text: 'OH', unit: 'reactiveSite' },
              top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
            },
            note: 'Has aldehydic H—C=O!',
          },
          {
            id: 'q150-c2',
            name: 'Acetic Acid',
            countBadge: 'Negative ✗',
            molecule: {
              kind: 'carbonyl',
              left: { text: 'Me', unit: 'backbone' },
              right: { text: 'OH', unit: 'backbone' },
              top: { text: 'O', unit: 'backbone', bond: 'double' },
            },
            note: 'No C—H on C=O',
          },
          {
            id: 'q150-c3',
            name: 'Benzoic Acid',
            countBadge: 'Negative ✗',
            molecule: {
              kind: 'carbonyl',
              left: { text: 'Ph', unit: 'backbone' },
              right: { text: 'OH', unit: 'backbone' },
              top: { text: 'O', unit: 'backbone', bond: 'double' },
            },
            note: 'No C—H on C=O',
          },
          {
            id: 'q150-c4',
            name: 'Acetone',
            countBadge: 'Negative ✗',
            molecule: {
              kind: 'carbonyl',
              left: { text: 'Me', unit: 'backbone' },
              right: { text: 'Me', unit: 'backbone' },
              top: { text: 'O', unit: 'backbone', bond: 'double' },
            },
            note: 'Simple ketone',
          },
        ],
      },
    ],
    totalSummary: { label: 'Reducing Carboxylic Acid', value: 'H—COOH (→ CO₂ + H₂O)' },
    shortCaption: 'Unlike acetic or benzoic acid, formic acid carries an aldehydic H directly on C=O and reduces both Tollens’ (Ag⁰) and Fehling’s (Cu₂O).',
  },

  // Q151: Base-Catalyzed Enediol Tautomerization in α-Hydroxyketones (Mechanism!)
  'q151-alpha-hydroxy-ketone': {
    kind: 'mechanism',
    id: 'mcq-q151-enediol',
    title: 'Why α-Hydroxyketones Pass Tollens’: Base-Catalyzed Enediol Tautomerization!',
    kicker: 'OH⁻ Shuttles α-Hydroxyketones Through a 1,2-Enediol Into a Reducing Aldehyde / Diketone',
    overallReaction: {
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'PhCO', unit: 'reactiveSite', bondAfter: 'single' },
            { text: 'CH₂OH', unit: 'reagent' },
          ],
          subLabel: 'α-Hydroxyketone',
        },
        { kind: 'arrow', top: 'OH⁻ / Ag(NH₃)₂⁺', topUnit: 'reagent' },
        { kind: 'badge', title: 'Ag⁰ Mirror ↓', subtitle: 'β-OH & simple ketones fail!', tone: 'teal' },
      ],
    },
    rows: [
      {
        id: 'q151-s1',
        stepNumber: 1,
        title: 'OH⁻ Deprotonates the α-Carbon Next to C=O to Form 1,2-Enediol',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Ph—C(=O)', unit: 'reactiveSite', bondAfter: 'single', anchor: 'c1' },
              { text: 'CH(OH)', unit: 'reagent', bondAfter: 'single', anchor: 'c2', bondAnchor: 'chBond' },
              { text: 'H', unit: 'proton', anchor: 'hAlpha' },
            ],
          },
          { kind: 'plus' },
          { kind: 'reagent', text: 'HO', unit: 'reagent', charge: '-', lonePair: 'left', anchor: 'oh' },
          { kind: 'arrow', top: 'Enediol', topUnit: 'reagent' },
          {
            kind: 'linear',
            segments: [
              { text: 'PhC(OH)', unit: 'reactiveSite', bondAfter: 'double', bondUnit: 'reagent' },
              { text: 'CH(OH)', unit: 'reagent' },
            ],
            subLabel: '1,2-Enediol',
          },
        ],
        curvedArrows: [
          { from: { item: 2, anchor: 'oh', dx: -14, dy: -2 }, to: { item: 0, anchor: 'hAlpha', dx: 4, dy: -8 }, bend: 'up' },
          { from: { item: 0, anchor: 'chBond', dx: 0, dy: 4 }, to: { item: 0, anchor: 'c2', dx: -6, dy: 8 }, bend: 'down' },
        ],
        shortCaption: 'Hydroxide removes the acidic α-proton between C=O and —OH, converting PhCOCH₂OH into a conjugated 1,2-enediol.',
      },
      {
        id: 'q151-s2',
        stepNumber: 2,
        title: 'Re-Protonation Generates α-Hydroxyaldehyde PhCH(OH)CHO → Ag⁰ Mirror',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'PhC(OH)', unit: 'reactiveSite', bondAfter: 'double', bondUnit: 'reagent', anchor: 'en1', bondAnchor: 'enPi' },
              { text: 'CH(OH)', unit: 'reagent', anchor: 'en2' },
            ],
          },
          { kind: 'arrow', top: 'H₂O', topUnit: 'proton', bottom: 'Ag(NH₃)₂⁺', bottomUnit: 'reagent' },
          {
            kind: 'linear',
            segments: [
              { text: 'PhCH(OH)', unit: 'backbone', bondAfter: 'single' },
              { text: 'CHO', unit: 'reagent' },
            ],
            subLabel: '→ Ag⁰ mirror!',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'enPi' }, to: { item: 0, anchor: 'en1', dx: -4, dy: -8 }, bend: 'up' },
        ],
        shortCaption: 'Both terminal α-hydroxyketones (PhCOCH₂OH) and internal ones (acetoin) tautomerize/oxidize cleanly in basic Tollens’ (β-hydroxyketones fail).',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'reagent', 'proton', 'electrons'],
  },

  // Q152: Cyclic Hemiacetal vs Locked Acetal Reducing Behavior (Compare!)
  'q152-hemiacetal-vs-acetal': {
    kind: 'compare',
    id: 'mcq-q152-hemiacetal',
    title: 'Hemiacetal vs Acetal in Base: Only the Free —OH Unlocks the Aldehyde!',
    kicker: 'Why Glucose Reduces Tollens’ & Benedict’s While Sucrose / Glycosides Do Not',
    branches: [
      {
        id: 'q152-br1',
        title: 'Cyclic Hemiacetal (C—OH + C—OR)',
        reagentTag: 'Free anomeric —OH ✓',
        verdict: 'favored',
        verdictLabel: 'Reducing Sugar (+ Ag⁰ & Cu₂O)',
        items: [
          {
            kind: 'ring',
            size: 6,
            heteroatoms: { 1: { label: 'O', unit: 'reactiveSite' } },
            substituents: [{ vertex: 2, label: 'OH', unit: 'reagent' }],
          },
          { kind: 'arrow', top: 'OH⁻ opens ring', topUnit: 'reagent' },
          {
            kind: 'linear',
            segments: [{ text: 'HO—(CH₂)₄—CHO', unit: 'reagent' }],
          },
        ],
        shortNote: 'Base deprotonates —OH, popping open the ring into an aliphatic aldehyde.',
      },
      {
        id: 'q152-br2',
        title: 'Full Acetal / Ketal (C—OR + C—OR′)',
        reagentTag: 'Zero free —OH ✗',
        verdict: 'blocked',
        verdictLabel: 'Non-Reducing (Inert in Base)',
        items: [
          {
            kind: 'ring',
            size: 6,
            heteroatoms: { 1: { label: 'O', unit: 'backbone' } },
            substituents: [{ vertex: 2, label: 'OMe', unit: 'backbone' }],
          },
          { kind: 'arrow', style: 'no-reaction', top: 'OH⁻', topUnit: 'reactiveSite' },
          { kind: 'badge', title: 'Locked Ring', subtitle: 'Acetals resist base', tone: 'crimson' },
        ],
        shortNote: 'With —OMe blocking both oxygens, aqueous base cannot unseal the carbonyl.',
      },
    ],
    shortCaption: 'Cyclic hemiacetals equilibrium-open in alkaline Tollens’/Benedict’s solutions to give a free aldehyde; locked full acetals/ketals remain completely inert.',
  },

  // Q153: Terminal Alkyne vs Aliphatic Aldehyde with Tollens' Reagent (Compare!)
  'q153-terminal-alkyne-trap': {
    kind: 'compare',
    id: 'mcq-q153-alkyne',
    title: 'Tollens’ Trap: Aldehyde Gives Ag⁰ Mirror; Terminal Alkyne Gives White Salt!',
    kicker: 'Redox Oxidation (Aldehyde → RCOO⁻ + Ag⁰) vs Acid–Base Precipitation (RC≡CAg↓)',
    branches: [
      {
        id: 'q153-br1',
        title: 'Butanal (Aliphatic Aldehyde)',
        reagentTag: '2e⁻ Oxidation + Cu₂O!',
        verdict: 'favored',
        verdictLabel: 'Shiny Ag⁰ Mirror!',
        items: [
          { kind: 'linear', segments: [{ text: 'PrCHO', unit: 'reagent' }] },
          { kind: 'arrow', top: 'Ag(NH₃)₂⁺', topUnit: 'reagent' },
          { kind: 'badge', title: 'PrCOO⁻ + Ag⁰↓', subtitle: '+ Red Cu₂O in Fehling’s', tone: 'teal' },
        ],
        shortNote: 'Reduces Ag⁺ → metallic Ag⁰ mirror and Fehling’s Cu²⁺ → brick-red Cu₂O.',
      },
      {
        id: 'q153-br2',
        title: '1-Butyne (Terminal sp C—H)',
        reagentTag: 'Acid–base ONLY (Not redox!)',
        verdict: 'alt',
        verdictLabel: 'White EtC≡CAg↓',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'EtC≡C', unit: 'backbone', bondAfter: 'single' },
              { text: 'H', unit: 'proton' },
            ],
          },
          { kind: 'arrow', top: 'Ag(NH₃)₂⁺', topUnit: 'reactiveSite' },
          { kind: 'badge', title: 'EtC≡C⁻Ag⁺↓', subtitle: 'White ppt; Fehling’s neg.', tone: 'amber' },
        ],
        shortNote: 'Ag⁺ simply replaces acidic sp H⁺ to form insoluble silver acetylide (not Ag⁰!).',
      },
    ],
    shortCaption: 'Butanal reduces Tollens’ to an Ag⁰ mirror (and Fehling’s to Cu₂O), while 1-butyne reacts by acid–base deprotonation to precipitate white silver acetylide.',
  },
};

export function registerUnit5McqVisuals(): void {
  registerMcqVisuals(UNIT5_MCQ_VISUALS);
}
