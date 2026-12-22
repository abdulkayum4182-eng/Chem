/**
 * Wave 3 — Batch 2B: All 21 Unit 4 MCQ Visual Solutions (Clemmensen, Wolff–Kishner,
 * Red P/HI Deoxygenations, Acid/Base Chemoselectivity, Symmetry Loss & Multi-Step Relays).
 *
 * Need-based 5-archetype authoring (transformation, mechanism, compare, ladder, gallery).
 */

import type { ChemVisualSpec } from '../mechanismTypes';
import { registerMcqVisuals } from '../mechanismRegistry';

const UNIT4_MCQ_VISUALS: Record<string, ChemVisualSpec> = {
  // Q110–111: Simple Carbonyls Across Three Deoxygenations (Compare!)
  'q110-111': {
    kind: 'compare',
    id: 'mcq-q110-111',
    title: 'Simple Carbonyls: C.R., W.K.R. & Red P/HI Give Identical Alkanes!',
    kicker: 'Complete 4-Electron Deoxygenation (C=O → CH₂) Without Sensitive Groups',
    branches: [
      {
        id: 'q110-br1',
        title: 'Q110: Acetaldehyde (CH₃CHO)',
        reagentTag: 'All 3 routes identical',
        verdict: 'favored',
        verdictLabel: 'Ethane (CH₃—CH₃)',
        items: [
          {
            kind: 'carbonyl',
            left: { text: 'Me', unit: 'backbone' },
            right: { text: 'H', unit: 'proton' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          },
          { kind: 'arrow', top: 'C.R. / W.K.R.', topUnit: 'reagent', bottom: 'or Red P/HI', bottomUnit: 'proton' },
          {
            kind: 'linear',
            segments: [
              { text: 'Me', unit: 'backbone', bondAfter: 'single' },
              { text: 'CH₃', unit: 'proton' },
            ],
            subLabel: 'Ethane',
          },
        ],
        shortNote: 'Aldehyde —CHO becomes —CH₃ under all three conditions.',
      },
      {
        id: 'q110-br2',
        title: 'Q111: Acetone (Me₂C=O)',
        reagentTag: 'All 3 routes identical',
        verdict: 'favored',
        verdictLabel: 'Propane (CH₃CH₂CH₃)',
        items: [
          {
            kind: 'carbonyl',
            left: { text: 'Me', unit: 'backbone' },
            right: { text: 'Me', unit: 'backbone' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          },
          { kind: 'arrow', top: 'C.R. / W.K.R.', topUnit: 'reagent', bottom: 'or Red P/HI', bottomUnit: 'proton' },
          {
            kind: 'linear',
            segments: [
              { text: 'Me', unit: 'backbone', bondAfter: 'single' },
              { text: 'CH₂', unit: 'proton', bondAfter: 'single' },
              { text: 'Me', unit: 'backbone' },
            ],
            subLabel: 'Propane',
          },
        ],
        shortNote: 'Ketone C=O becomes —CH₂— cleanly with no acid/base side reactions.',
      },
    ],
    shortCaption: 'With no acid- or base-sensitive groups present, Clemmensen, Wolff–Kishner, and Red P/HI all convert CH₃CHO to ethane and acetone to propane.',
  },

  // Q112: γ-Keto Acid with C.R., W.K.R. & Red P/HI (Compare!)
  q112: {
    kind: 'compare',
    id: 'mcq-q112',
    title: 'γ-Keto Acid: C.R. & W.K.R. Spare —COOH; Red P/HI Strips EVERYTHING!',
    kicker: 'Red P/HI Reduces —COOH to —CH₃, Whereas C.R. & W.K.R. Touch Only the Ketone',
    branches: [
      {
        id: 'q112-br1',
        title: 'Clemmensen & Wolff–Kishner (+ H⁺)',
        reagentTag: 'Spares —COOH!',
        verdict: 'favored',
        verdictLabel: '4-Phenylbutanoic Acid',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'PhCH₂', unit: 'proton', bondAfter: 'single' },
              { text: '(CH₂)₂', unit: 'backbone', bondAfter: 'single' },
              { text: 'COOH', unit: 'reactiveSite' },
            ],
          },
        ],
        shortNote: 'Ketone C=O → CH₂ while —COOH survives (via —COO⁻K⁺ in W.K.R.).',
      },
      {
        id: 'q112-br2',
        title: 'Red P / HI (Universal Deoxygenator)',
        reagentTag: 'Kills —COOH too!',
        verdict: 'alt',
        verdictLabel: 'n-Butylbenzene',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 1, label: 'n-Bu', unit: 'proton' }],
          },
        ],
        shortNote: 'Deoxygenates BOTH ketone & —COOH → n-butylbenzene (aromatic ring stays safe!).',
      },
    ],
    shortCaption: 'Both C.R. and W.K.R. give 4-phenylbutanoic acid; Red P/HI reduces both C=O and —COOH to n-butylbenzene without touching the benzene ring.',
  },

  // Q113–114: Loss of Optical Activity on Deoxygenating (3R) & (3S)-3-Methylcyclohexanone (Compare!)
  'q113-114': {
    kind: 'compare',
    id: 'mcq-q113-114',
    title: 'Both Enantiomers Collapse to the SAME Achiral Methylcyclohexane!',
    kicker: 'Turning C1=O Into —CH₂— Creates an Internal Plane of Symmetry Through C3',
    branches: [
      {
        id: 'q113-br1',
        title: 'Q113: (3R)-3-Methylcyclohexanone (Dashed Me)',
        reagentTag: 'Initially chiral',
        verdict: 'favored',
        verdictLabel: 'Methylcyclohexane (Achiral)',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [
              { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
              { vertex: 2, label: 'Me', unit: 'incoming', bond: 'dash' },
            ],
            subLabel: 'Chiral C3*',
          },
          { kind: 'arrow', top: 'C=O → CH₂', topUnit: 'proton' },
          {
            kind: 'ring',
            size: 6,
            substituents: [{ vertex: 2, label: 'Me', unit: 'incoming' }],
            subLabel: 'Achiral (POS)',
          },
        ],
        shortNote: 'C1=O → CH₂ makes both ring paths around C3 identical.',
      },
      {
        id: 'q113-br2',
        title: 'Q114: (3S)-3-Methylcyclohexanone (Wedged Me)',
        reagentTag: 'Mirror-image enantiomer',
        verdict: 'favored',
        verdictLabel: 'EXACT Same Product!',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [
              { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
              { vertex: 2, label: 'Me', unit: 'incoming', bond: 'wedge' },
            ],
            subLabel: 'Chiral C3*',
          },
          { kind: 'arrow', top: 'C=O → CH₂', topUnit: 'proton' },
          {
            kind: 'ring',
            size: 6,
            substituents: [{ vertex: 2, label: 'Me', unit: 'incoming' }],
            subLabel: 'Achiral (POS)',
          },
        ],
        shortNote: 'Both enantiomers converge to the same optically inactive alkane.',
      },
    ],
    shortCaption: 'Deoxygenating C1=O destroys the asymmetry between the two ring paths around C3, so both (3R) and (3S) give optically inactive methylcyclohexane.',
  },

  // Q115–116: Benzene-1,3,5-tricarbaldehyde vs Benzoic Acid (Compare!)
  'q115-116': {
    kind: 'compare',
    id: 'mcq-q115-116',
    title: 'Trialdehyde (Q115) vs Benzoic Acid (Q116) Under C.R., W.K.R. & Red P/HI',
    kicker: 'All 3 Reagents Reduce —CHO; ONLY Red P/HI Reduces —COOH!',
    branches: [
      {
        id: 'q115-br1',
        title: 'Q115: Benzene-1,3,5-tricarbaldehyde',
        reagentTag: 'All 3 reagents work!',
        verdict: 'favored',
        verdictLabel: 'Mesitylene',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'Me', unit: 'proton' },
              { vertex: 2, label: 'Me', unit: 'proton' },
              { vertex: 4, label: 'Me', unit: 'proton' },
            ],
          },
        ],
        shortNote: 'All three —CHO groups reduce cleanly to —CH₃ (1,3,5-trimethylbenzene).',
      },
      {
        id: 'q115-br2',
        title: 'Q116: Benzoic Acid (Ph—COOH)',
        reagentTag: 'C.R./W.K.R. fail!',
        verdict: 'alt',
        verdictLabel: 'Toluene ONLY w/ Red P/HI',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 0, label: 'Me', unit: 'incoming' }],
          },
        ],
        shortNote: 'C.R. & W.K.R. cannot reduce —COOH; only Red P/HI gives toluene.',
      },
    ],
    shortCaption: 'Benzene-1,3,5-tricarbaldehyde gives mesitylene with all three reagents, whereas benzoic acid yields toluene ONLY with Red P/HI.',
  },

  // Q117: Complete Deoxygenation of 2,6-Diisopropylcyclohexane-1,4-dione
  q117: {
    kind: 'transformation',
    id: 'mcq-q117',
    title: 'Diketone Deoxygenation: Both C=O → CH₂ Gives 1,3-Diisopropylcyclohexane!',
    kicker: 'Re-Number the Ring After Removing Both Ketone Carbonyls (2,6 → 1,3!)',
    items: [
      {
        kind: 'ring',
        size: 6,
        substituents: [
          { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
          { vertex: 1, label: 'i-Pr', unit: 'incoming' },
          { vertex: 3, label: 'O', unit: 'reactiveSite', bond: 'double' },
          { vertex: 5, label: 'i-Pr', unit: 'incoming' },
        ],
      },
      { kind: 'arrow', top: 'Excess C.R. / W.K.R.', topUnit: 'reagent', bottom: 'or Red P/HI', bottomUnit: 'proton' },
      {
        kind: 'ring',
        size: 6,
        substituents: [
          { vertex: 1, label: 'i-Pr', unit: 'incoming' },
          { vertex: 5, label: 'i-Pr', unit: 'incoming' },
        ],
        subLabel: '1,3-Diisopropylcyclohexane',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'incoming', 'reagent', 'proton'],
    shortCaption: 'Removing both C1=O and C4=O leaves the two isopropyl groups separated by one CH₂ (C1), giving 1,3-diisopropylcyclohexane.',
  },

  // Q118: Acid-Sensitive —OH Group: 1-(4-Hydroxycyclohexyl)ethanone (Compare!)
  q118: {
    kind: 'compare',
    id: 'mcq-q118',
    title: 'Acid-Sensitive —OH: Choose W.K.R. to Save —OH; C.R. Destroys It!',
    kicker: 'Hot Conc. HCl Protonates & Eliminates/Reduces Secondary —OH',
    branches: [
      {
        id: 'q118-br1',
        title: 'Clemmensen (Zn–Hg / conc. HCl)',
        reagentTag: 'Acid kills —OH!',
        verdict: 'blocked',
        verdictLabel: 'Ethylcyclohexane',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [{ vertex: 0, label: 'Et', unit: 'proton' }],
          },
        ],
        shortNote: 'Ketone → Et AND conc. HCl strips the 2° —OH away.',
      },
      {
        id: 'q118-br2',
        title: 'Wolff–Kishner (N₂H₄ / KOH, Δ)',
        reagentTag: 'Basic — saves —OH!',
        verdict: 'favored',
        verdictLabel: '4-Ethylcyclohexanol',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [
              { vertex: 0, label: 'Et', unit: 'proton' },
              { vertex: 3, label: 'OH', unit: 'reagent' },
            ],
          },
        ],
        shortNote: 'Basic conditions deoxygenate only the ketone while preserving —OH.',
      },
    ],
    shortCaption: 'Clemmensen (conc. HCl) eliminates the acid-sensitive —OH to yield ethylcyclohexane, whereas basic W.K.R. preserves —OH giving 4-ethylcyclohexan-1-ol.',
  },

  // Q119: Quaternary Ammonium Salt + Aldehyde: C.R. vs W.K.R. Hofmann Elimination (Compare!)
  q119: {
    kind: 'compare',
    id: 'mcq-q119',
    title: 'Base-Sensitive —CH₂CH₂N⁺Me₃: W.K.R. Triggers Hofmann Elimination!',
    kicker: 'Hot KOH + Δ Eliminates NMe₃ to Form 4-Methylstyrene; Acidic C.R. Keeps Salt Safe',
    branches: [
      {
        id: 'q119-br1',
        title: 'Clemmensen (Zn–Hg / HCl)',
        reagentTag: 'Acid spares N⁺Me₃!',
        verdict: 'favored',
        verdictLabel: '4-Me-Ar—CH₂CH₂N⁺Me₃',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'Me', unit: 'proton' },
              { vertex: 3, label: '(CH₂)₂N⁺Me₃', unit: 'reagent' },
            ],
          },
        ],
        shortNote: 'Deoxygenates —CHO → —Me while quaternary ammonium salt survives.',
      },
      {
        id: 'q119-br2',
        title: 'Wolff–Kishner (N₂H₄ / KOH, Δ)',
        reagentTag: 'Hot base → Hofmann E2!',
        verdict: 'alt',
        verdictLabel: '4-Methylstyrene!',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'Me', unit: 'proton' },
              { vertex: 3, label: 'CH=CH₂', unit: 'reactiveSite' },
            ],
          },
        ],
        shortNote: 'Hot KOH eliminates NMe₃ from the side chain alongside —CHO → —Me.',
      },
    ],
    shortCaption: 'Acidic Clemmensen leaves the quaternary ammonium group intact, whereas hot basic W.K.R. drives Hofmann elimination to 4-methylstyrene.',
  },

  // Q120: D-Glucose & D-Fructose with Red P/HI vs Excess Ac₂O/Pyridine (Compare!)
  q120: {
    kind: 'compare',
    id: 'mcq-q120',
    title: 'D-Glucose & D-Fructose: Both Give n-Hexane (Red P/HI) & Pentaacetate (Ac₂O)!',
    kicker: 'Same Straight C6 Chain + 5 Hydroxyl Groups + 1 Carbonyl Group',
    branches: [
      {
        id: 'q120-br1',
        title: '(i) Red P / HI, Δ',
        reagentTag: 'Strips ALL 6 oxygens!',
        verdict: 'favored',
        verdictLabel: 'n-Hexane (Both!)',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'CH₃', unit: 'proton', bondAfter: 'single' },
              { text: '(CH₂)₄', unit: 'backbone', bondAfter: 'single' },
              { text: 'CH₃', unit: 'proton' },
            ],
          },
        ],
        shortNote: 'Proves BOTH glucose and fructose have an unbranched 6-carbon skeleton.',
      },
      {
        id: 'q120-br2',
        title: '(ii) Excess Ac₂O / Pyridine',
        reagentTag: 'Acetylates 5 —OH only',
        verdict: 'favored',
        verdictLabel: 'Pentaacetate (5 —OAc)',
        items: [
          { kind: 'badge', title: '5 × —OAc Groups', subtitle: 'C=O is NOT acetylated!', tone: 'teal' },
        ],
        shortNote: 'Confirms exactly five —OH groups in both D-glucose and D-fructose.',
      },
    ],
    shortCaption: 'Both D-glucose and D-fructose have straight C6 chains with five —OH groups: Red P/HI yields n-hexane and excess Ac₂O/Py forms a pentaacetate.',
  },

  // Q121: Base-Induced Decomposition of Cyclopentanone Hydrazone (Mechanism!)
  q121: {
    kind: 'mechanism',
    id: 'mcq-q121',
    title: 'Wolff–Kishner Base Decomposition: N₂↑ Expulsion Drives Cyclopentane!',
    kicker: 'Pre-Formed Hydrazone + KOH / Ethylene Glycol (Δ) → Cyclopentane + N₂↑',
    overallReaction: {
      items: [
        {
          kind: 'ring',
          size: 5,
          substituents: [{ vertex: 0, label: 'NNH₂', unit: 'reagent', bond: 'double' }],
          subLabel: 'Hydrazone',
        },
        { kind: 'arrow', top: 'KOH / glycol', topUnit: 'reactiveSite', bottom: 'Δ (−N₂↑)', bottomUnit: 'reagent' },
        {
          kind: 'ring',
          size: 5,
          subLabel: 'Cyclopentane',
        },
      ],
    },
    rows: [
      {
        id: 'q121-s1',
        stepNumber: 1,
        title: 'Base Deprotonation & Tautomerization Generates Diazene Intermediate',
        items: [
          {
            kind: 'ring',
            size: 5,
            substituents: [{ vertex: 0, label: 'NNH₂', unit: 'reagent', bond: 'double' }],
          },
          { kind: 'plus' },
          { kind: 'reagent', text: 'HO', unit: 'reactiveSite', charge: '-', lonePair: 'left', anchor: 'oh' },
          { kind: 'arrow', top: 'H⁺ shift', topUnit: 'proton' },
          {
            kind: 'ring',
            size: 5,
            substituents: [{ vertex: 0, label: 'N=NH', unit: 'reagent' }],
            subLabel: 'Alkyl diazene',
          },
        ],
        curvedArrows: [
          { from: { item: 2, anchor: 'oh', dx: -14, dy: -2 }, to: { item: 0, anchor: 'sub0', dx: 18, dy: 0 }, bend: 'up' },
        ],
        shortCaption: 'Hydroxide removes a terminal N—H proton; protonation at ring C1 shifts the double bond to N=N.',
      },
      {
        id: 'q121-s2',
        stepNumber: 2,
        title: 'Second Deprotonation Expels N₂↑ Gas to Form Cyclopentane',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'c-C₅H₉', unit: 'backbone', bondAfter: 'single', bondUnit: 'reactiveSite', anchor: 'c1', bondAnchor: 'cN' },
              { text: 'N=N⁻', unit: 'reagent', anchor: 'n2' },
            ],
          },
          { kind: 'arrow', top: '−N₂↑ (RDS)', topUnit: 'reagent', bottom: 'H₂O', bottomUnit: 'proton' },
          {
            kind: 'ring',
            size: 5,
            subLabel: 'Cyclopentane',
          },
          { kind: 'plus' },
          { kind: 'reagent', text: 'N≡N↑', unit: 'reagent' },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'cN', dx: 0, dy: -6 }, to: { item: 0, anchor: 'c1', dx: 4, dy: -10 }, bend: 'up' },
        ],
        shortCaption: 'Irreversible loss of N₂ gas generates a transient carbanion that rapidly picks up H⁺ from solvent → cyclopentane.',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'reagent', 'proton', 'electrons'],
  },

  // Q122: Base-Sensitive Secondary Chloride: 5-Chloro-6-methylheptanal (Compare!)
  q122: {
    kind: 'compare',
    id: 'mcq-q122',
    title: 'Base-Sensitive 2° Alkyl Chloride: C.R. Reduces Cl; W.K.R. Drives E2!',
    kicker: 'Hot KOH + Δ Performs Saytzeff E2 Elimination on the 2° —CH(Cl)— Site',
    branches: [
      {
        id: 'q122-br1',
        title: 'Clemmensen (Zn–Hg / HCl)',
        reagentTag: 'Zn reduces C—Cl too!',
        verdict: 'favored',
        verdictLabel: '2-Methylheptane',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Me₂CH', unit: 'backbone', bondAfter: 'single' },
              { text: '(CH₂)₄', unit: 'proton', bondAfter: 'single' },
              { text: 'Me', unit: 'proton' },
            ],
          },
        ],
        shortNote: 'Deoxygenates —CHO → —Me and Zn/HCl reduces —Cl → —H.',
      },
      {
        id: 'q122-br2',
        title: 'Wolff–Kishner (N₂H₄ / KOH, Δ)',
        reagentTag: 'Hot KOH → E2 alkene!',
        verdict: 'alt',
        verdictLabel: '2-Methylhept-2-ene',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Me₂C', unit: 'backbone', bondAfter: 'double', bondUnit: 'reactiveSite' },
              { text: 'CH(CH₂)₃Me', unit: 'proton' },
            ],
          },
        ],
        shortNote: 'Eliminates HCl toward the 3° H to give the trisubstituted Saytzeff alkene!',
      },
    ],
    shortCaption: 'Clemmensen reduces both —CHO and C—Cl to 2-methylheptane, while hot basic W.K.R. eliminates HCl (E2) to give 2-methylhept-2-ene.',
  },

  // Q123: Cyclic Acetal Protecting Group: 3-(1,3-Dioxolan-2-yl)cyclohexanone (Compare!)
  q123: {
    kind: 'compare',
    id: 'mcq-q123',
    title: 'Cyclic Acetal Protecting Group: Stable to W.K.R. Base, Destroyed by C.R. Acid!',
    kicker: 'Acetals Are Acid-Labile & Base-Proof — Classic Protecting-Group Test',
    branches: [
      {
        id: 'q123-br1',
        title: 'Clemmensen (Zn–Hg / conc. HCl)',
        reagentTag: 'Acid unmasks acetal!',
        verdict: 'blocked',
        verdictLabel: 'Methylcyclohexane',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [{ vertex: 2, label: 'Me', unit: 'proton' }],
          },
        ],
        shortNote: 'Conc. HCl hydrolyzes acetal → —CHO, then reduces BOTH C=O → methylcyclohexane!',
      },
      {
        id: 'q123-br2',
        title: 'Wolff–Kishner (N₂H₄ / KOH, Δ)',
        reagentTag: 'Base preserves acetal!',
        verdict: 'favored',
        verdictLabel: '2-Cyclohexyl-1,3-dioxolane',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [{ vertex: 2, label: 'Dioxolane', unit: 'reagent' }],
          },
        ],
        shortNote: 'Reduces only the free ketone C=O → CH₂ while acetal stays 100% protected.',
      },
    ],
    shortCaption: 'Acidic Clemmensen unmasks and deoxygenates the acetal to methylcyclohexane, whereas basic W.K.R. keeps the dioxolane intact.',
  },

  // Q124: Nitro-Aldehyde Chemoselectivity: 3-Nitrobenzaldehyde (Compare!)
  q124: {
    kind: 'compare',
    id: 'mcq-q124',
    title: '3-Nitrobenzaldehyde: C.R. Reduces BOTH (—NO₂ → —NH₂); W.K.R. Spares —NO₂!',
    kicker: 'Zn + HCl Is a Classic Nitro-to-Aniline Dissolving-Metal Reducer',
    branches: [
      {
        id: 'q124-br1',
        title: 'Clemmensen (Zn–Hg / HCl → OH⁻)',
        reagentTag: 'Zn/HCl reduces —NO₂!',
        verdict: 'alt',
        verdictLabel: 'm-Toluidine',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'Me', unit: 'proton' },
              { vertex: 2, label: 'NH₂', unit: 'reagent' },
            ],
          },
        ],
        shortNote: 'Reduces —CHO → —Me AND —NO₂ → —NH₂ (3-methylaniline).',
      },
      {
        id: 'q124-br2',
        title: 'Wolff–Kishner (N₂H₄ / KOH, Δ)',
        reagentTag: 'Spares —NO₂!',
        verdict: 'favored',
        verdictLabel: '3-Nitrotoluene',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'Me', unit: 'proton' },
              { vertex: 2, label: 'NO₂', unit: 'reactiveSite' },
            ],
          },
        ],
        shortNote: 'Deoxygenates only —CHO → —Me while —NO₂ stays completely untouched.',
      },
    ],
    shortCaption: 'Zn–Hg/HCl reduces both —CHO and —NO₂ to give m-toluidine; Wolff–Kishner leaves —NO₂ untouched to give 3-nitrotoluene.',
  },

  // Q125: Keto-Amide Behavior: 4-Oxopentanamide Under C.R. & W.K.R. (Compare!)
  q125: {
    kind: 'compare',
    id: 'mcq-q125',
    title: '4-Oxopentanamide: Ketone → CH₂, Amide NEVER Reduced to Amine!',
    kicker: 'Strong Amide Resonance Blocks C.R. & W.K.R. Reduction (Only Hydrolysis Under Prolonged Heat)',
    branches: [
      {
        id: 'q125-br1',
        title: 'Selective Ketone Deoxygenation',
        reagentTag: 'Both C.R. & W.K.R.',
        verdict: 'favored',
        verdictLabel: 'Ketone C=O → CH₂ ✓',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'CH₃(CH₂)₃', unit: 'proton', bondAfter: 'single' },
              { text: 'CONH₂', unit: 'reagent' },
            ],
          },
        ],
        shortNote: 'Neither C.R. nor W.K.R. can reduce —CONH₂ to —CH₂NH₂.',
      },
      {
        id: 'q125-br2',
        title: 'Prolonged Hot Acid or Base',
        reagentTag: 'Hydrolysis only!',
        verdict: 'alt',
        verdictLabel: 'Pentanoic Acid / Salt',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'CH₃(CH₂)₃', unit: 'proton', bondAfter: 'single' },
              { text: 'COOH / COO⁻', unit: 'reactiveSite' },
            ],
          },
        ],
        shortNote: 'Hot conc. HCl or hot KOH hydrolyzes —CONH₂ to pentanoic acid/pentanoate.',
      },
    ],
    shortCaption: 'Both C.R. and W.K.R. deoxygenate only the ketone to CH₂; the amide is never reduced to an amine (prolonged heat only hydrolyzes it to acid/salt).',
  },

  // Q127: 4-Hydroxycyclohexan-1-one Under Hot Clemmensen Conditions
  q127: {
    kind: 'transformation',
    id: 'mcq-q127',
    title: '4-Hydroxycyclohexanone + Hot Clemmensen → Plain Cyclohexane!',
    kicker: 'Both the Ketone C=O AND the Acid-Sensitive 2° —OH Are Completely Stripped',
    items: [
      {
        kind: 'ring',
        size: 6,
        substituents: [
          { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
          { vertex: 3, label: 'OH', unit: 'reactiveSite' },
        ],
      },
      { kind: 'arrow', top: 'Zn–Hg / conc. HCl', topUnit: 'reagent', bottom: 'Δ (kills both!)', bottomUnit: 'proton' },
      {
        kind: 'ring',
        size: 6,
        subLabel: 'Cyclohexane',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'reagent', 'proton'],
    shortCaption: 'Hot conc. HCl converts the 2° —OH to —Cl (then Zn reduces C—Cl → C—H) while Clemmensen reduces C=O → CH₂, giving cyclohexane.',
  },

  // Q128: Base-Sensitive Acid Chloride + W.K.R.
  q128: {
    kind: 'transformation',
    id: 'mcq-q128',
    title: 'Formyl Acid Chloride + W.K.R. → Acid Chloride Hydrolyzes; —CHO → —Me!',
    kicker: 'Hot NaOH Immediately Converts —COCl Into Unreactive —COO⁻Na⁺',
    items: [
      {
        kind: 'ring',
        size: 5,
        substituents: [
          { vertex: 0, label: 'CHO', unit: 'reagent' },
          { vertex: 2, label: 'COCl', unit: 'reactiveSite' },
        ],
      },
      { kind: 'arrow', top: 'N₂H₄ / NaOH, Δ', topUnit: 'reagent', bottom: 'then H₃O⁺', bottomUnit: 'proton' },
      {
        kind: 'ring',
        size: 5,
        substituents: [
          { vertex: 0, label: 'Me', unit: 'proton' },
          { vertex: 2, label: 'COOH', unit: 'reactiveSite' },
        ],
        subLabel: '3-Me-cyclopentanecarboxylic acid',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'reagent', 'proton'],
    shortCaption: 'Hot aqueous NaOH hydrolyzes —COCl to carboxylate (—COO⁻), while W.K.R. deoxygenates —CHO → —Me; acid workup restores —COOH.',
  },

  // Q129: Counting Optically Active Carbonyl Isomers (M = 100 g/mol) → Achiral Alkanes (Gallery!)
  q129: {
    kind: 'gallery',
    id: 'mcq-q129',
    title: 'All Optically Active C₆H₁₂O Carbonyls (M = 100) → Achiral C₆H₁₄ Alkanes!',
    kicker: 'Every C₆H₁₄ Alkane Is Achiral (Smallest Chiral Alkane Is C₇H₁₆): 4 × 2 = 8!',
    groups: [
      {
        id: 'q129-g1',
        heading: '3 Chiral C₆H₁₂O Aldehydes + 1 Chiral C₆H₁₂O Ketone',
        subtotalLabel: '(3 + 1) × 2 = 8 compounds',
        cards: [
          {
            id: 'q129-c1',
            name: '2-Methylpentanal',
            countBadge: '2 enantiomers (±)',
            chiralStars: 1,
            molecule: {
              kind: 'tetrahedral',
              chiralStar: true,
              top: { text: 'CHO', unit: 'reactiveSite' },
              left: { text: 'Pr', unit: 'backbone' },
              right: { text: 'Me', unit: 'incoming' },
              bottom: { text: 'H', unit: 'proton' },
            },
            note: '→ 2-Me-pentane (achiral)',
          },
          {
            id: 'q129-c2',
            name: '3-Methylpentanal',
            countBadge: '2 enantiomers (±)',
            chiralStars: 1,
            molecule: {
              kind: 'tetrahedral',
              chiralStar: true,
              top: { text: 'CH₂CHO', unit: 'reactiveSite' },
              left: { text: 'Et', unit: 'backbone' },
              right: { text: 'Me', unit: 'incoming' },
              bottom: { text: 'H', unit: 'proton' },
            },
            note: '→ 3-Me-pentane (achiral)',
          },
          {
            id: 'q129-c3',
            name: '2,3-Dimethylbutanal',
            countBadge: '2 enantiomers (±)',
            chiralStars: 1,
            molecule: {
              kind: 'tetrahedral',
              chiralStar: true,
              top: { text: 'CHO', unit: 'reactiveSite' },
              left: { text: 'i-Pr', unit: 'backbone' },
              right: { text: 'Me', unit: 'incoming' },
              bottom: { text: 'H', unit: 'proton' },
            },
            note: '→ 2,3-DiMe-butane (achiral)',
          },
          {
            id: 'q129-c4',
            name: '3-Me-pentan-2-one',
            countBadge: '2 enantiomers (±)',
            chiralStars: 1,
            molecule: {
              kind: 'tetrahedral',
              chiralStar: true,
              top: { text: 'COMe', unit: 'reactiveSite' },
              left: { text: 'Et', unit: 'backbone' },
              right: { text: 'Me', unit: 'incoming' },
              bottom: { text: 'H', unit: 'proton' },
            },
            note: '→ 3-Me-pentane (achiral)',
          },
        ],
      },
    ],
    totalSummary: { label: 'Total Optically Active C₆H₁₂O', value: '6 + 2 = 8' },
    shortCaption: 'M = 100 fixes acyclic C₆H₁₂O: 3 chiral aldehydes (6) + 1 chiral ketone (2) = 8 optically active compounds, all giving achiral C₆H₁₄ alkanes.',
  },

  // Q106: Six-Step Benzene Synthesis via Sandmeyer & Stephen's Reduction
  q106: {
    kind: 'transformation',
    id: 'mcq-q106',
    title: '6-Step Relay: Benzene → PhCN (Sandmeyer) → Benzaldehyde (Stephen)!',
    kicker: 'SnCl₂ / HCl Followed by H₃O⁺ Stops Nitrile Reduction Cleanly at —CHO',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        subLabel: 'Benzene',
      },
      { kind: 'arrow', top: 'Nitration → Sn/HCl', topUnit: 'reagent', bottom: 'HNO₂ → CuCN', bottomUnit: 'incoming' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'CN', unit: 'reagent' }],
        subLabel: 'Ph—CN',
      },
      { kind: 'arrow', top: 'SnCl₂ / HCl', topUnit: 'proton', bottom: 'H₃O⁺ (Stephen)', bottomUnit: 'reactiveSite' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'CHO', unit: 'reactiveSite' }],
        subLabel: 'Benzaldehyde',
      },
    ],
    traceLegend: ['backbone', 'reagent', 'incoming', 'reactiveSite', 'proton'],
    shortCaption: 'Nitration, reduction, diazotization, and Sandmeyer CuCN give Ph—CN; Stephen reduction (SnCl₂/HCl, then H₃O⁺) converts Ph—CN to benzaldehyde.',
  },

  // Q107: Five-Step Conversion of 1,3,5-Trinitrobenzene via Stephen & Clemmensen
  q107: {
    kind: 'transformation',
    id: 'mcq-q107',
    title: '1,3,5-Trinitrobenzene → Tri-CN → Tri-CHO → Mesitylene!',
    kicker: 'Every 1,3,5 —NO₂ Site Walks Through —NH₂ → —CN → —CHO → —CH₃',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'NO₂', unit: 'reactiveSite' },
          { vertex: 2, label: 'NO₂', unit: 'reactiveSite' },
          { vertex: 4, label: 'NO₂', unit: 'reactiveSite' },
        ],
      },
      { kind: 'arrow', top: 'Sn/HCl → HNO₂/CuCN', topUnit: 'reagent', bottom: 'Stephen → C.R.', bottomUnit: 'proton' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'Me', unit: 'proton' },
          { vertex: 2, label: 'Me', unit: 'proton' },
          { vertex: 4, label: 'Me', unit: 'proton' },
        ],
        subLabel: 'Mesitylene',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'reagent', 'proton'],
    shortCaption: 'All three —NO₂ groups convert in parallel via Sandmeyer (—CN), Stephen (—CHO), and Clemmensen (—CH₃) into 1,3,5-trimethylbenzene.',
  },

  // Q108: Seven-Step Synthesis from Magnesium Carbide (Mg₂C₃) to Red P/HI
  q108: {
    kind: 'transformation',
    id: 'mcq-q108',
    title: 'Mg₂C₃ → Propyne → Mesitylene → Tri-CHO → Red P/HI → Mesitylene!',
    kicker: 'Red-Hot Fe Trimerizes 3 Propyne Molecules Into Symmetrical 1,3,5-Trimethylbenzene',
    items: [
      { kind: 'linear', segments: [{ text: 'Mg₂C₃', unit: 'reagent' }], subLabel: '+ H₂O → MeC≡CH' },
      { kind: 'arrow', top: 'Red-hot Fe', topUnit: 'incoming', bottom: 'KMnO₄ → SOCl₂', bottomUnit: 'reactiveSite' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'CHO', unit: 'reactiveSite' },
          { vertex: 2, label: 'CHO', unit: 'reactiveSite' },
          { vertex: 4, label: 'CHO', unit: 'reactiveSite' },
        ],
        subLabel: 'Rosenmund',
      },
      { kind: 'arrow', top: 'Red P / HI', topUnit: 'proton' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'Me', unit: 'proton' },
          { vertex: 2, label: 'Me', unit: 'proton' },
          { vertex: 4, label: 'Me', unit: 'proton' },
        ],
        subLabel: 'Mesitylene',
      },
    ],
    traceLegend: ['backbone', 'reagent', 'incoming', 'reactiveSite', 'proton'],
    shortCaption: 'Mg₂C₃ hydrolyzes to propyne, trimerizes to mesitylene, oxidizes/Rosenmund-reduces to the trialdehyde, and Red P/HI restores mesitylene.',
  },

  // Q109: Dual Five-Step Pathways Starting from Benzamide (P and Q) (Compare!)
  q109: {
    kind: 'compare',
    id: 'mcq-q109',
    title: 'Dual Benzamide Relays: AgNO₂ Route Gives PhCH₂NH₂ [P]; AgCN Gives PhCH₂NC [Q]!',
    kicker: 'Ambident Nucleophiles: AgNO₂ Gives Nitroalkane (→ 1° Amine); AgCN Gives Isocyanide!',
    branches: [
      {
        id: 'q109-br1',
        title: 'Left Relay → Product [P]',
        reagentTag: 'B₂H₆ → HNO₂ → PBr₃ → AgNO₂ → Sn/HCl',
        verdict: 'favored',
        verdictLabel: 'Ph—CH₂—NH₂',
        items: [
          { kind: 'linear', segments: [{ text: 'PhCONH₂', unit: 'backbone' }] },
          { kind: 'arrow', top: '→ PhCH₂NO₂', topUnit: 'reagent', bottom: 'Sn / HCl', bottomUnit: 'proton' },
          {
            kind: 'linear',
            segments: [
              { text: 'PhCH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
              { text: 'NH₂', unit: 'reagent' },
            ],
            subLabel: 'P (Benzylamine)',
          },
        ],
        shortNote: 'PhCH₂Br + AgNO₂ → PhCH₂NO₂, then Sn/HCl reduces —NO₂ to —NH₂.',
      },
      {
        id: 'q109-br2',
        title: 'Right Relay → Product [Q]',
        reagentTag: 'LAH → HNO₂ → PBr₃ → AgCN',
        verdict: 'alt',
        verdictLabel: 'Ph—CH₂—NC',
        items: [
          { kind: 'linear', segments: [{ text: 'PhCONH₂', unit: 'backbone' }] },
          { kind: 'arrow', top: '→ PhCH₂Br', topUnit: 'reactiveSite', bottom: 'AgCN (N-attack)', bottomUnit: 'incoming' },
          {
            kind: 'linear',
            segments: [
              { text: 'PhCH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'incoming' },
              { text: 'N≡C', unit: 'incoming' },
            ],
            subLabel: 'Q (Isocyanide!)',
          },
        ],
        shortNote: 'Covalent AgCN attacks through nitrogen to yield benzyl isocyanide.',
      },
    ],
    shortCaption: 'Both paths form PhCH₂Br from benzamide: AgNO₂ + Sn/HCl produces benzylamine (P), whereas covalent AgCN produces benzyl isocyanide (Q).',
  },

  // Q126: Four-Step Haworth-Style Synthesis of Tetralin from Benzene (2-Stage Compare!)
  q126: {
    kind: 'compare',
    id: 'mcq-q126',
    title: 'Haworth Synthesis: Benzene → α-Tetralone → Tetralin!',
    kicker: 'Stage 1 Builds the 4-Carbon Acid Chain; Stage 2 Cyclizes & Deoxygenates',
    branches: [
      {
        id: 'q126-br1',
        title: 'Steps 1–2: Acylation + Clemmensen',
        reagentTag: 'Succ. anh / AlCl₃ → Zn–Hg/HCl',
        verdict: 'favored',
        verdictLabel: '4-Phenylbutanoic Acid',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            subLabel: 'Benzene',
          },
          { kind: 'arrow', top: '1. Succ. anh', topUnit: 'reactiveSite', bottom: '2. C.R.', bottomUnit: 'proton' },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 1, label: '(CH₂)₃COOH', unit: 'backbone' }],
          },
        ],
        shortNote: 'Friedel–Crafts acylation + Clemmensen spares —COOH while reducing the ketone.',
      },
      {
        id: 'q126-br2',
        title: 'Steps 3–4: Cyclization + W.K.R.',
        reagentTag: 'H₂SO₄, Δ → N₂H₄ / NaOH, Δ',
        verdict: 'favored',
        verdictLabel: 'Tetralin (Bicyclic)',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 1, label: 'α-Tetralone', unit: 'reagent' }],
          },
          { kind: 'arrow', top: 'N₂H₄ / NaOH', topUnit: 'reagent', bottom: 'Δ (W.K.R.)', bottomUnit: 'proton' },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 1, label: 'CH₂', unit: 'proton' },
              { vertex: 2, label: '(CH₂)₃', unit: 'proton' },
            ],
            subLabel: 'Tetralin',
          },
        ],
        shortNote: 'H₂SO₄ closes the fused 6-ring ketone, and W.K.R. deoxygenates it to tetralin.',
      },
    ],
    shortCaption: 'Friedel–Crafts acylation + Clemmensen builds 4-phenylbutanoic acid; H₂SO₄ cyclizes it to α-tetralone, and W.K.R. deoxygenates it to tetralin.',
  },
};

export function registerUnit4McqVisuals(): void {
  registerMcqVisuals(UNIT4_MCQ_VISUALS);
}
