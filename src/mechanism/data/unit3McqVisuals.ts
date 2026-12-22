/**
 * Wave 3 — Batch 2A: All 30 Unit 3 MCQ Visual Solutions (Metallic Hydrides,
 * 5-Reagent Selectivity Matrices, DIBAL-H, B₂H₆, Imine & Multi-Step Synthesis).
 *
 * Need-based 5-archetype authoring (transformation, mechanism, compare, ladder/matrix, gallery).
 * Every visual is audited for mobile iPhone readability (>= 12px atom scale) and zero floating arrows.
 */

import type { ChemVisualSpec } from '../mechanismTypes';
import { registerMcqVisuals } from '../mechanismRegistry';

const UNIT3_MCQ_VISUALS: Record<string, ChemVisualSpec> = {
  // Q33: Primary Amide + LiAlH₄ or B₂H₆ → Primary Amine (Mechanism!)
  q33: {
    kind: 'mechanism',
    id: 'mcq-q33',
    title: 'Amide Deoxygenation: O Leaves as O—Al / O—B → 1° Amine!',
    kicker: 'Both LAH & B₂H₆ Convert —CONH₂ → —CH₂NH₂ (B₂H₆ Preferred)',
    overallReaction: {
      items: [
        {
          kind: 'carbonyl',
          left: { text: 'R', unit: 'backbone' },
          right: { text: 'NH₂', unit: 'reagent' },
          top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
        },
        { kind: 'arrow', top: 'B₂H₆ or LAH', topUnit: 'proton', bottom: 'H₂O workup', bottomUnit: 'backbone' },
        {
          kind: 'linear',
          segments: [
            { text: 'R', unit: 'backbone', bondAfter: 'single' },
            { text: 'CH₂', unit: 'proton', bondAfter: 'single', bondUnit: 'reagent' },
            { text: 'NH₂', unit: 'reagent' },
          ],
          subLabel: '1° Amine (C=O → CH₂)',
        },
      ],
    },
    rows: [
      {
        id: 'q33-s1',
        stepNumber: 1,
        title: 'Hydride Attack + Elimination of O—Al/B Gives Imine Intermediate',
        items: [
          { kind: 'reagent', text: 'H', unit: 'proton', charge: '-', lonePair: 'right', anchor: 'h1' },
          { kind: 'plus' },
          {
            kind: 'carbonyl',
            left: { text: 'R', unit: 'backbone' },
            right: { text: 'NH₂', unit: 'reagent' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          },
          { kind: 'arrow', top: '−O—M', topUnit: 'reactiveSite' },
          {
            kind: 'linear',
            segments: [
              { text: 'RCH', unit: 'backbone', bondAfter: 'double', bondUnit: 'reagent' },
              { text: 'NH', unit: 'reagent' },
            ],
            subLabel: 'Imine',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'h1', dx: 12, dy: 2 }, to: { item: 2, anchor: 'carbonylC', dx: -4, dy: 4 }, bend: 'down' },
          { from: { item: 2, anchor: 'piBond' }, to: { item: 2, anchor: 'carbonylO', dx: 4, dy: -6 }, bend: 'up' },
        ],
        shortCaption: 'Strong O—Al/O—B coordination makes oxygen the leaving group instead of —NH₂, forming an imine.',
      },
      {
        id: 'q33-s2',
        stepNumber: 2,
        title: 'Second Hydride Reduces Imine to 1° Amine',
        items: [
          { kind: 'reagent', text: 'H', unit: 'proton', charge: '-', lonePair: 'right', anchor: 'h2' },
          { kind: 'plus' },
          {
            kind: 'linear',
            segments: [
              { text: 'RCH', unit: 'backbone', bondAfter: 'double', bondUnit: 'reagent', anchor: 'imC', bondAnchor: 'imPi' },
              { text: 'NH', unit: 'reagent', anchor: 'imN' },
            ],
          },
          { kind: 'arrow', top: 'H₂O', topUnit: 'backbone' },
          {
            kind: 'linear',
            segments: [
              { text: 'RCH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
              { text: 'NH₂', unit: 'reagent' },
            ],
            subLabel: '1° Amine',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'h2', dx: 12, dy: 2 }, to: { item: 2, anchor: 'imC', dx: -4, dy: 6 }, bend: 'down' },
          { from: { item: 2, anchor: 'imPi' }, to: { item: 2, anchor: 'imN', dx: 0, dy: -8 }, bend: 'up' },
        ],
        shortCaption: 'A second hydride reduces R—CH=NH cleanly to R—CH₂—NH₂; B₂H₆ is faster and more chemoselective than LAH.',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'reagent', 'proton', 'electrons'],
  },

  // Q88–90: LiAlH₄ Reduction of Nitrogen Functional Groups (Gallery!)
  'q88-90': {
    kind: 'gallery',
    id: 'mcq-q88-90',
    title: 'LiAlH₄ on Nitrogen Groups: Which Give a 1° Amine?',
    kicker: 'R—NO₂, R—N₃ & R—CN Give 1° Amines; Isocyanide R—NC Gives a 2° Amine!',
    groups: [
      {
        id: 'q88-g1',
        heading: 'All 4 Nitrogen Substrates + Excess LiAlH₄ / H₂O',
        subtotalLabel: '3 give 1° · 1 gives 2°',
        cards: [
          {
            id: 'q88-c1',
            name: 'Aliphatic Nitro',
            countBadge: '1° Amine ✓',
            molecule: {
              kind: 'linear',
              segments: [
                { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
                { text: 'NH₂', unit: 'reagent' },
              ],
            },
            note: 'R—NO₂ → R—NH₂ (ArNO₂ → azo)',
          },
          {
            id: 'q88-c2',
            name: 'Alkyl Azide',
            countBadge: '1° Amine ✓',
            molecule: {
              kind: 'linear',
              segments: [
                { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
                { text: 'NH₂', unit: 'reagent' },
              ],
            },
            note: 'R—N₃ → R—NH₂ + N₂↑',
          },
          {
            id: 'q88-c3',
            name: 'Alkyl Nitrile',
            countBadge: '1° Amine ✓',
            molecule: {
              kind: 'linear',
              segments: [
                { text: 'RCH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
                { text: 'NH₂', unit: 'reagent' },
              ],
            },
            note: 'R—CN → RCH₂NH₂ (+1 C)',
          },
          {
            id: 'q88-c4',
            name: 'Isocyanide (Trap!)',
            countBadge: '2° Amine ✗',
            molecule: {
              kind: 'linear',
              segments: [
                { text: 'RNH', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'incoming' },
                { text: 'Me', unit: 'incoming' },
              ],
            },
            note: 'R—NC → R—NH—CH₃ (2°!)',
          },
        ],
      },
    ],
    totalSummary: { label: '1° Amine Producers', value: 'R—NO₂, R—N₃, R—CN' },
    shortCaption: 'Aliphatic R—NO₂, R—N₃, and R—CN all yield 1° amines with LAH, whereas R—NC attaches carbon to N giving a 2° N-methylamine.',
  },

  // Q91: Tertiary Amide Reduction with LiAlH₄ or B₂H₆
  q91: {
    kind: 'transformation',
    id: 'mcq-q91',
    title: '3° Amide + LAH / B₂H₆ → 3° Amine (C=O Becomes CH₂)',
    kicker: 'Carbonyl Oxygen Is Stripped Out Without Breaking C—N',
    items: [
      {
        kind: 'carbonyl',
        left: { text: 'Et', unit: 'backbone' },
        right: { text: 'NMe₂', unit: 'reagent' },
        top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
      },
      { kind: 'arrow', top: 'LAH or B₂H₆', topUnit: 'proton', bottom: 'H₂O', bottomUnit: 'backbone' },
      {
        kind: 'linear',
        segments: [
          { text: 'Et', unit: 'backbone', bondAfter: 'single' },
          { text: 'CH₂', unit: 'proton', bondAfter: 'single', bondUnit: 'reagent' },
          { text: 'NMe₂', unit: 'reagent' },
        ],
        subLabel: 'N,N-Dimethylpropan-1-amine',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'reagent', 'proton'],
    shortCaption: 'Both LAH and B₂H₆ deoxygenate N,N-dimethylpropanamide cleanly into the 3° amine N,N-dimethylpropan-1-amine.',
  },

  // Q92: Secondary Amide Reduction with LiAlH₄ or B₂H₆
  q92: {
    kind: 'transformation',
    id: 'mcq-q92',
    title: '2° Amide + LAH / B₂H₆ → 2° Amine (N-Methylethylamine)',
    kicker: 'Amide Substitution Degree Is Preserved (2° Amide → 2° Amine)',
    items: [
      {
        kind: 'carbonyl',
        left: { text: 'Me', unit: 'backbone' },
        right: { text: 'NHMe', unit: 'reagent' },
        top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
      },
      { kind: 'arrow', top: 'LAH or B₂H₆', topUnit: 'proton', bottom: 'H₂O', bottomUnit: 'backbone' },
      {
        kind: 'linear',
        segments: [
          { text: 'Me', unit: 'backbone', bondAfter: 'single' },
          { text: 'CH₂', unit: 'proton', bondAfter: 'single', bondUnit: 'reagent' },
          { text: 'NHMe', unit: 'reagent' },
        ],
        subLabel: 'N-Methylethylamine (2°)',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'reagent', 'proton'],
    shortCaption: 'Replacing C=O with CH₂ converts N-methylacetamide directly into the 2° amine CH₃—CH₂—NH—CH₃.',
  },

  // Q34–35: D-Glucose vs D-Fructose with NaBH₄ or H₂/Ni (Compare!)
  'q34-35': {
    kind: 'compare',
    id: 'mcq-q34-35',
    title: 'D-Glucose Gives 1 Alditol; D-Fructose Gives 2 C2-Epimers!',
    kicker: 'Aldehyde Reduction Creates No Chiral Center; Ketone Reduction Creates One',
    branches: [
      {
        id: 'q34-br1',
        title: 'Q34: D-Glucose (Aldohexose)',
        reagentTag: 'Terminal C1=O',
        verdict: 'favored',
        verdictLabel: '1 Product Only',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'O=CH', unit: 'reactiveSite', bondAfter: 'single' },
              { text: '(CHOH)₄CH₂OH', unit: 'backbone' },
            ],
          },
          { kind: 'arrow', top: 'NaBH₄', topUnit: 'proton' },
          { kind: 'badge', title: 'D-Sorbitol', subtitle: 'C1 becomes —CH₂OH (achiral)', tone: 'teal' },
        ],
        shortNote: 'Terminal —CHO → —CH₂OH introduces zero new chiral centers.',
      },
      {
        id: 'q34-br2',
        title: 'Q35: D-Fructose (2-Ketohexose)',
        reagentTag: 'Internal C2=O',
        verdict: 'alt',
        verdictLabel: '2 Epimers!',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'HOCH₂', unit: 'backbone', bondAfter: 'single' },
              { text: 'C(=O)', unit: 'reactiveSite', bondAfter: 'single' },
              { text: '(CHOH)₃CH₂OH', unit: 'backbone' },
            ],
          },
          { kind: 'arrow', top: 'NaBH₄', topUnit: 'proton' },
          { kind: 'badge', title: 'Sorbitol + Mannitol', subtitle: 'New chiral C2* (R & S)', tone: 'amber' },
        ],
        shortNote: 'Attack from both faces of C2=O yields a pair of C2 diastereomers.',
      },
    ],
    shortCaption: 'D-Glucose reduces to a single alditol (D-sorbitol), while D-fructose creates a new chiral center at C2 giving D-sorbitol + D-mannitol.',
  },

  // Q94: Imine Reduction with NaBH₄ / EtOH (Mechanism!)
  q94: {
    kind: 'mechanism',
    id: 'mcq-q94',
    title: 'Imine Reduction by NaBH₄ / EtOH: Exact Analog of C=O Reduction',
    kicker: 'Polarized Cᵟ⁺=Nᵟ⁻ Accepts Hydride Cleanly From Mild NaBH₄',
    overallReaction: {
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'MeCH', unit: 'backbone', bondAfter: 'double', bondUnit: 'reagent' },
            { text: 'NH', unit: 'reagent' },
          ],
        },
        { kind: 'arrow', top: 'NaBH₄ / EtOH', topUnit: 'proton' },
        {
          kind: 'linear',
          segments: [
            { text: 'MeCH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
            { text: 'NH₂', unit: 'reagent' },
          ],
          subLabel: 'Ethylamine (1°)',
        },
      ],
    },
    rows: [
      {
        id: 'q94-s1',
        stepNumber: 1,
        title: 'Nucleophilic H⁻ Attack on C=N Followed by EtOH Protonation',
        items: [
          { kind: 'reagent', text: 'H', unit: 'proton', charge: '-', lonePair: 'right', anchor: 'h1' },
          { kind: 'plus' },
          {
            kind: 'linear',
            segments: [
              { text: 'MeCH', unit: 'backbone', charge: 'd+', bondAfter: 'double', bondUnit: 'reagent', anchor: 'imC', bondAnchor: 'imPi' },
              { text: 'NH', unit: 'reagent', charge: 'd-', anchor: 'imN' },
            ],
          },
          { kind: 'arrow', top: 'EtOH', topUnit: 'proton' },
          {
            kind: 'linear',
            segments: [
              { text: 'MeCH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
              { text: 'NH₂', unit: 'reagent' },
            ],
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'h1', dx: 12, dy: 2 }, to: { item: 2, anchor: 'imC', dx: -4, dy: 6 }, bend: 'down' },
          { from: { item: 2, anchor: 'imPi' }, to: { item: 2, anchor: 'imN', dx: 0, dy: -8 }, bend: 'up' },
        ],
        shortCaption: 'Hydride from BH₄⁻ attacks electrophilic imine carbon, and EtOH protonates the resulting amide anion to give ethylamine.',
      },
    ],
    traceLegend: ['backbone', 'reagent', 'proton', 'electrons'],
  },

  // Q95: N-Methylcyclopentanimine + NaBH₄ / EtOH
  q95: {
    kind: 'transformation',
    id: 'mcq-q95',
    title: 'Cyclic N-Substituted Imine + NaBH₄ → 2° Amine',
    kicker: 'C=NMe Saturates Directly to CH—NHMe Without Ring Cleavage',
    items: [
      {
        kind: 'ring',
        size: 5,
        substituents: [{ vertex: 0, label: 'NMe', unit: 'reagent', bond: 'double' }],
      },
      { kind: 'arrow', top: 'NaBH₄', topUnit: 'proton', bottom: 'EtOH', bottomUnit: 'backbone' },
      {
        kind: 'ring',
        size: 5,
        substituents: [{ vertex: 0, label: 'NHMe', unit: 'reagent' }],
        subLabel: 'N-Methylcyclopentanamine',
      },
    ],
    traceLegend: ['backbone', 'reagent', 'proton'],
    shortCaption: 'NaBH₄/EtOH reduces the cyclic C=NMe double bond cleanly to the secondary amine N-methylcyclopentanamine.',
  },

  // Q96: Simultaneous Imine & Ketone Reduction with NaBH₄
  q96: {
    kind: 'transformation',
    id: 'mcq-q96',
    title: 'NaBH₄ Reduces BOTH Imine (C=N) and Ketone (C=O) Simultaneously!',
    kicker: 'Both Functional Groups Are Highly Electrophilic Toward BH₄⁻',
    items: [
      {
        kind: 'ring',
        size: 6,
        substituents: [
          { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
          { vertex: 3, label: 'NMe', unit: 'reagent', bond: 'double' },
        ],
      },
      { kind: 'arrow', top: 'NaBH₄', topUnit: 'proton', bottom: 'EtOH', bottomUnit: 'backbone' },
      {
        kind: 'ring',
        size: 6,
        substituents: [
          { vertex: 0, label: 'OH', unit: 'reactiveSite' },
          { vertex: 3, label: 'NHMe', unit: 'reagent' },
        ],
        subLabel: '4-(Methylamino)cyclohexanol',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'reagent', 'proton'],
    shortCaption: 'NaBH₄/EtOH reduces both the C=O ketone to —OH and the C=NMe imine to —NHMe in a single step.',
  },

  // Q10: Acetaldehyde Across Five Standard Reagents (Interactive Matrix!)
  q10: {
    kind: 'ladder',
    id: 'mcq-q10',
    title: 'Acetaldehyde (CH₃CHO) Across All 5 Standard Reagents',
    kicker: 'Tap Any Reagent: All 4 Hydrides Give Ethanol; Only MeMgBr Extends the Chain!',
    mode: 'matrix',
    reagents: [
      { id: 'r-lah', label: 'LiAlH₄', tone: 'proton' },
      { id: 'r-sbh', label: 'NaBH₄', tone: 'reagent' },
      { id: 'r-dibal', label: 'DIBAL-H', tone: 'incoming' },
      { id: 'r-b2h6', label: 'B₂H₆', tone: 'reagent' },
      { id: 'r-grm', label: 'MeMgBr', tone: 'reactiveSite' },
    ],
    targets: [
      {
        id: 't-ch3cho',
        label: 'Acetaldehyde (CH₃CHO)',
        molecule: {
          kind: 'carbonyl',
          left: { text: 'Me', unit: 'backbone' },
          right: { text: 'H', unit: 'proton' },
          top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
        },
        outcomes: {
          'r-lah': { status: 'reacts', productLabel: 'CH₃CH₂OH (1°)' },
          'r-sbh': { status: 'reacts', productLabel: 'CH₃CH₂OH (1°)' },
          'r-dibal': { status: 'reacts', productLabel: 'CH₃CH₂OH (1°)' },
          'r-b2h6': { status: 'reacts', productLabel: 'CH₃CH₂OH (1°)' },
          'r-grm': { status: 'partial', productLabel: 'Me₂CHOH (2°! +1 C)' },
        },
      },
    ],
    shortCaption: 'All four metallic hydrides (LAH, NaBH₄, DIBAL-H, B₂H₆) reduce CH₃CHO to ethanol (1°), whereas CH₃MgBr adds a methyl to give propan-2-ol (2°).',
  },

  // Q11: Acetone with Grignard vs Metallic Hydrides (Compare!)
  q11: {
    kind: 'compare',
    id: 'mcq-q11',
    title: 'Acetone: Grignard Builds 3° Alcohol; Any Hydride Builds 2° Alcohol',
    kicker: 'Carbon Nucleophile (Meᵟ⁻) vs Hydride Nucleophile (H⁻)',
    branches: [
      {
        id: 'q11-br1',
        title: '(I) CH₃MgBr, then H₂O',
        reagentTag: 'Adds C—C bond',
        verdict: 'favored',
        verdictLabel: 'tert-Butanol (3°)',
        items: [
          {
            kind: 'carbonyl',
            left: { text: 'Me', unit: 'backbone' },
            right: { text: 'Me', unit: 'backbone' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          },
          { kind: 'arrow', top: 'MeMgBr', topUnit: 'incoming' },
          {
            kind: 'tetrahedral',
            top: { text: 'OH', unit: 'reactiveSite' },
            left: { text: 'Me', unit: 'backbone' },
            right: { text: 'Me', unit: 'incoming' },
            bottom: { text: 'Me', unit: 'backbone' },
          },
        ],
        shortNote: 'Adds a 3rd methyl group → 3° alcohol.',
      },
      {
        id: 'q11-br2',
        title: '(II) LAH / NaBH₄ / DIBAL-H / B₂H₆',
        reagentTag: 'Adds C—H bond',
        verdict: 'favored',
        verdictLabel: 'Propan-2-ol (2°)',
        items: [
          {
            kind: 'carbonyl',
            left: { text: 'Me', unit: 'backbone' },
            right: { text: 'Me', unit: 'backbone' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          },
          { kind: 'arrow', top: '[H⁻]', topUnit: 'proton' },
          {
            kind: 'tetrahedral',
            top: { text: 'OH', unit: 'reactiveSite' },
            left: { text: 'Me', unit: 'backbone' },
            right: { text: 'H', unit: 'proton' },
            bottom: { text: 'Me', unit: 'backbone' },
          },
        ],
        shortNote: 'Delivers H⁻ across C=O → 2° alcohol.',
      },
    ],
    shortCaption: 'CH₃MgBr converts acetone into 3° tert-butanol, while every standard hydride (LAH, NaBH₄, DIBAL-H, B₂H₆) reduces it to 2° propan-2-ol.',
  },

  // Q12: Selective Ketone Reduction in γ-Keto Acid (Compare!)
  q12: {
    kind: 'compare',
    id: 'mcq-q12',
    title: 'γ-Keto Acid Selectivity: Touch ONLY the Ketone, Spare —COOH!',
    kicker: 'NaBH₄ & Cold DIBAL-H Spare —COOH; LAH & B₂H₆ Reduce BOTH to 1,4-Diol',
    branches: [
      {
        id: 'q12-br1',
        title: 'NaBH₄ / EtOH or DIBAL-H (−78 °C)',
        reagentTag: 'Chemoselective!',
        verdict: 'favored',
        verdictLabel: 'γ-Hydroxy Acid ✓',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'PhCH(OH)', unit: 'reagent', bondAfter: 'single' },
              { text: '(CH₂)₂', unit: 'backbone', bondAfter: 'single' },
              { text: 'COOH', unit: 'reactiveSite' },
            ],
          },
        ],
        shortNote: 'Ketone → 2° —OH while —COOH stays untouched.',
      },
      {
        id: 'q12-br2',
        title: 'LiAlH₄ or B₂H₆ (Over-Reduction)',
        reagentTag: 'Attacks —COOH too!',
        verdict: 'blocked',
        verdictLabel: '1,4-Diol ✗',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'PhCH(OH)', unit: 'reagent', bondAfter: 'single' },
              { text: '(CH₂)₂', unit: 'backbone', bondAfter: 'single' },
              { text: 'CH₂OH', unit: 'proton' },
            ],
          },
        ],
        shortNote: 'Both LAH and electrophilic B₂H₆ also reduce —COOH → —CH₂OH.',
      },
    ],
    shortCaption: 'Choose NaBH₄/EtOH (or 1 eq DIBAL-H at −78 °C) to reduce only the ketone C=O while keeping the carboxylic acid intact.',
  },

  // Q13: Grignard Addition to (3R)-3-Methylcyclohexanone
  q13: {
    kind: 'transformation',
    id: 'mcq-q13',
    title: 'Chiral Ketone + CH₃MgBr → Pair of Diastereomers!',
    kicker: 'Fixed Dashed 3-Me + New C1 Chiral Center (Top & Bottom Attack)',
    items: [
      {
        kind: 'ring',
        size: 6,
        substituents: [
          { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
          { vertex: 2, label: 'Me', unit: 'backbone', bond: 'dash' },
        ],
      },
      { kind: 'arrow', top: '1. MeMgBr', topUnit: 'incoming', bottom: '2. H₂O', bottomUnit: 'proton' },
      {
        kind: 'ring',
        size: 6,
        substituents: [
          { vertex: 0, label: 'OH/Me', unit: 'incoming' },
          { vertex: 2, label: 'Me', unit: 'backbone', bond: 'dash' },
        ],
        subLabel: 'cis + trans Diastereomers',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'incoming', 'proton'],
    shortCaption: 'Because C3 stays locked (3R), axial and equatorial MeMgBr attack at C1 gives two unequal diastereomers (1R,3R) and (1S,3R).',
  },

  // Q14: Hydride Reduction of 4-Methylcyclohexanone (Compare!)
  q14: {
    kind: 'compare',
    id: 'mcq-q14',
    title: '4-Methylcyclohexanone + NaBH₄ → Two ACHIRAL Diastereomers!',
    kicker: 'Plane of Symmetry Through C1–C4 Makes Both cis and trans Optically Inactive',
    branches: [
      {
        id: 'q14-br1',
        title: 'trans-4-Methylcyclohexanol',
        reagentTag: 'Major (equatorial OH)',
        verdict: 'favored',
        verdictLabel: 'Achiral (σ plane)',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite', bond: 'dash' },
              { vertex: 3, label: 'Me', unit: 'backbone', bond: 'wedge' },
            ],
          },
        ],
        shortNote: 'Mirror plane bisects C1 & C4 → optically inactive.',
      },
      {
        id: 'q14-br2',
        title: 'cis-4-Methylcyclohexanol',
        reagentTag: 'Minor (axial OH)',
        verdict: 'favored',
        verdictLabel: 'Achiral (σ plane)',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite', bond: 'wedge' },
              { vertex: 3, label: 'Me', unit: 'backbone', bond: 'wedge' },
            ],
          },
        ],
        shortNote: 'Also symmetric through C1–C4 → cis/trans diastereomeric pair.',
      },
    ],
    shortCaption: 'NaBH₄ reduces 4-methylcyclohexanone to cis and trans 4-methylcyclohexanol—diastereomers that are both achiral due to a C1–C4 plane of symmetry.',
  },

  // Q15: Acetyl Chloride Across All Five Reagents (Interactive Matrix!)
  q15: {
    kind: 'ladder',
    id: 'mcq-q15',
    title: 'Acetyl Chloride (CH₃COCl) Across All 5 Standard Reagents',
    kicker: 'Tap Any Reagent: Watch B₂H₆ Fail While NaBH₄ Succeeds!',
    mode: 'matrix',
    reagents: [
      { id: 'r-grm', label: 'MeMgBr', tone: 'incoming' },
      { id: 'r-lah', label: 'LAH', tone: 'proton' },
      { id: 'r-sbh', label: 'NaBH₄', tone: 'reagent' },
      { id: 'r-dibal', label: 'DIBAL-H', tone: 'incoming' },
      { id: 'r-b2h6', label: 'B₂H₆', tone: 'reactiveSite' },
    ],
    targets: [
      {
        id: 't-accl',
        label: 'Acetyl Chloride (CH₃COCl)',
        molecule: {
          kind: 'carbonyl',
          left: { text: 'Me', unit: 'backbone' },
          right: { text: 'Cl', unit: 'reactiveSite' },
          top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
        },
        outcomes: {
          'r-grm': { status: 'reacts', productLabel: 't-BuOH (2 eq MeMgBr)' },
          'r-lah': { status: 'reacts', productLabel: 'CH₃CH₂OH (1°)' },
          'r-sbh': { status: 'reacts', productLabel: 'CH₃CH₂OH (1°)' },
          'r-dibal': { status: 'partial', productLabel: 'CH₃CHO (−78 °C)' },
          'r-b2h6': { status: 'inert', productLabel: 'No Reaction!' },
        },
      },
    ],
    shortCaption: 'Acetyl chloride reacts with MeMgBr (→ t-BuOH), LAH/NaBH₄ (→ EtOH), and cold DIBAL-H (→ CH₃CHO), but gives NO reaction with electrophilic B₂H₆.',
  },

  // Q16: Methyl Acetate Across All Five Reagents (Interactive Matrix!)
  q16: {
    kind: 'ladder',
    id: 'mcq-q16',
    title: 'Methyl Acetate (CH₃COOMe) Across All 5 Standard Reagents',
    kicker: 'Tap Any Reagent: NaBH₄ Is Too Mild for Simple Esters!',
    mode: 'matrix',
    reagents: [
      { id: 'r-grm', label: 'MeMgBr', tone: 'incoming' },
      { id: 'r-lah', label: 'LAH', tone: 'proton' },
      { id: 'r-sbh', label: 'NaBH₄', tone: 'reactiveSite' },
      { id: 'r-dibal', label: 'DIBAL-H', tone: 'incoming' },
      { id: 'r-b2h6', label: 'B₂H₆', tone: 'reagent' },
    ],
    targets: [
      {
        id: 't-ester',
        label: 'Methyl Acetate (CH₃COOCH₃)',
        molecule: {
          kind: 'carbonyl',
          left: { text: 'Me', unit: 'backbone' },
          right: { text: 'OMe', unit: 'reactiveSite' },
          top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
        },
        outcomes: {
          'r-grm': { status: 'reacts', productLabel: 't-BuOH + MeOH (2 eq)' },
          'r-lah': { status: 'reacts', productLabel: 'EtOH + MeOH' },
          'r-sbh': { status: 'inert', productLabel: 'No Reaction!' },
          'r-dibal': { status: 'partial', productLabel: 'CH₃CHO + MeOH (−78 °C)' },
          'r-b2h6': { status: 'reacts', productLabel: 'EtOH + MeOH (slow)' },
        },
      },
    ],
    shortCaption: 'NaBH₄ fails on methyl acetate; DIBAL-H (−78 °C) stops cleanly at CH₃CHO + MeOH; LAH/B₂H₆ give EtOH + MeOH; excess MeMgBr gives t-BuOH + MeOH.',
  },

  // Q17: Acetic Anhydride with Grignard, Hydrides & DIBAL-H (Compare!)
  q17: {
    kind: 'compare',
    id: 'mcq-q17',
    title: 'Acetic Anhydride (Ac₂O): Compare Grignard, Hydrides & Cold DIBAL-H',
    kicker: 'Acetate (AcO⁻) Departs First as a Leaving Group in SₙAE',
    branches: [
      {
        id: 'q17-br1',
        title: '(I) Excess CH₃MgBr, H₂O',
        reagentTag: 'AcO⁻ leaves → 2 eq',
        verdict: 'favored',
        verdictLabel: 't-BuOH + AcOH',
        items: [
          { kind: 'badge', title: 't-BuOH', subtitle: 'From attacked acyl', tone: 'teal' },
          { kind: 'plus' },
          { kind: 'badge', title: 'CH₃COOH', subtitle: 'Departed AcO⁻', tone: 'amber' },
        ],
        shortNote: 'Attacked carbonyl → t-BuOH; departed carboxylate protonates to AcOH.',
      },
      {
        id: 'q17-br2',
        title: '(II) LAH or B₂H₆ / H₂O',
        reagentTag: 'Reduces BOTH halves',
        verdict: 'favored',
        verdictLabel: '2 CH₃CH₂OH',
        items: [
          { kind: 'badge', title: '2 × CH₃CH₂OH', subtitle: 'Both acyls → 1° alcohol', tone: 'teal' },
        ],
        shortNote: 'Both halves reduce completely to two equivalents of ethanol.',
      },
      {
        id: 'q17-br3',
        title: '(III) DIBAL-H (−78 °C)',
        reagentTag: '1 H⁻ transfer',
        verdict: 'alt',
        verdictLabel: 'CH₃CHO + AcOH',
        items: [
          { kind: 'badge', title: 'CH₃CHO', subtitle: 'Stops at aldehyde', tone: 'amber' },
          { kind: 'plus' },
          { kind: 'badge', title: 'CH₃COOH', subtitle: 'Leaving group', tone: 'amber' },
        ],
        shortNote: 'Cold 1 eq DIBAL-H halts cleanly at acetaldehyde + acetic acid.',
      },
    ],
    shortCaption: 'Acetic anhydride gives t-BuOH + AcOH with MeMgBr, 2 eq EtOH with LAH/B₂H₆, and CH₃CHO + AcOH with cold DIBAL-H.',
  },

  // Q18: Phosgene (COCl₂) Across Five Standard Reagents (Interactive Matrix!)
  q18: {
    kind: 'ladder',
    id: 'mcq-q18',
    title: 'Phosgene (COCl₂) Across All 5 Standard Reagents',
    kicker: 'Two —Cl Leaving Groups: Excess MeMgBr Consumes 3 Full Equivalents!',
    mode: 'matrix',
    reagents: [
      { id: 'r-grm', label: 'MeMgBr', tone: 'incoming' },
      { id: 'r-lah', label: 'LAH', tone: 'proton' },
      { id: 'r-sbh', label: 'NaBH₄', tone: 'reagent' },
      { id: 'r-dibal', label: 'DIBAL-H', tone: 'incoming' },
      { id: 'r-b2h6', label: 'B₂H₆', tone: 'reactiveSite' },
    ],
    targets: [
      {
        id: 't-cocl2',
        label: 'Phosgene (Cl—CO—Cl)',
        molecule: {
          kind: 'carbonyl',
          left: { text: 'Cl', unit: 'reactiveSite' },
          right: { text: 'Cl', unit: 'reactiveSite' },
          top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
        },
        outcomes: {
          'r-grm': { status: 'reacts', productLabel: 't-BuOH (3 eq!)' },
          'r-lah': { status: 'reacts', productLabel: 'CH₃OH' },
          'r-sbh': { status: 'reacts', productLabel: 'CH₃OH' },
          'r-dibal': { status: 'partial', productLabel: 'H—COCl (1 eq, −78 °C)' },
          'r-b2h6': { status: 'inert', productLabel: 'No Reaction!' },
        },
      },
    ],
    shortCaption: 'Phosgene consumes 3 eq MeMgBr to give t-BuOH, gives CH₃OH with LAH/NaBH₄, stops at HCOCl with 1 eq cold DIBAL-H, and ignores B₂H₆.',
  },

  // Q19: Acetonitrile (CH₃—C≡N) Across All Five Reagents (Interactive Matrix!)
  q19: {
    kind: 'ladder',
    id: 'mcq-q19',
    title: 'Acetonitrile (CH₃—C≡N) Across All 5 Standard Reagents',
    kicker: 'Tap Any Reagent: MeMgBr → Ketone · DIBAL-H → Aldehyde · LAH/B₂H₆ → 1° Amine!',
    mode: 'matrix',
    reagents: [
      { id: 'r-grm', label: 'MeMgBr', tone: 'incoming' },
      { id: 'r-lah', label: 'LAH', tone: 'proton' },
      { id: 'r-b2h6', label: 'B₂H₆', tone: 'reagent' },
      { id: 'r-dibal', label: 'DIBAL-H', tone: 'incoming' },
      { id: 'r-sbh', label: 'NaBH₄', tone: 'reactiveSite' },
    ],
    targets: [
      {
        id: 't-mecn',
        label: 'Acetonitrile (CH₃—C≡N)',
        molecule: {
          kind: 'linear',
          segments: [
            { text: 'Me', unit: 'backbone', bondAfter: 'single' },
            { text: 'C', unit: 'backbone', bondAfter: 'triple', bondUnit: 'reagent' },
            { text: 'N', unit: 'reagent' },
          ],
        },
        outcomes: {
          'r-grm': { status: 'partial', productLabel: 'Me₂C=O (ketone!)' },
          'r-lah': { status: 'reacts', productLabel: 'Et—NH₂ (1° amine)' },
          'r-b2h6': { status: 'reacts', productLabel: 'Et—NH₂ (1° amine)' },
          'r-dibal': { status: 'partial', productLabel: 'CH₃CHO (−78 °C)' },
          'r-sbh': { status: 'inert', productLabel: 'No Reaction!' },
        },
      },
    ],
    shortCaption: 'Acetonitrile gives acetone with MeMgBr, ethylamine with LAH/B₂H₆, acetaldehyde with cold DIBAL-H, and NO reaction with NaBH₄.',
  },

  // Q20: Ring-Opening of Phthalide with Excess CH₃MgBr (Mechanism!)
  q20: {
    kind: 'mechanism',
    id: 'mcq-q20',
    title: 'Lactone (Phthalide) + 2 eq CH₃MgBr → Tethered Diol!',
    kicker: 'Unlike Acyclic Esters, the Departing Alkoxide Stays Tethered to the Ring',
    overallReaction: {
      items: [
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 1, label: 'CO—O', unit: 'reactiveSite' },
            { vertex: 2, label: 'CH₂', unit: 'backbone' },
          ],
          subLabel: 'Phthalide (lactone)',
        },
        { kind: 'arrow', top: '2 eq MeMgBr', topUnit: 'incoming', bottom: 'H₃O⁺', bottomUnit: 'proton' },
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 1, label: 'C(OH)Me₂', unit: 'incoming' },
            { vertex: 2, label: 'CH₂OH', unit: 'reactiveSite' },
          ],
          subLabel: 'Tethered 1°,3°-Diol',
        },
      ],
    },
    rows: [
      {
        id: 'q20-s1',
        stepNumber: 1,
        title: '1st MeMgBr Opens the Lactone Ring into an o-Hydroxy Ketone',
        items: [
          { kind: 'reagent', text: 'Me', unit: 'incoming', charge: 'd-', lonePair: 'right', anchor: 'me1' },
          { kind: 'plus' },
          {
            kind: 'carbonyl',
            left: { text: 'Ar', unit: 'backbone' },
            right: { text: 'OCH₂', unit: 'reactiveSite', bond: 'cleave' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          },
          { kind: 'arrow', top: 'SₙAE open', topUnit: 'incoming' },
          {
            kind: 'carbonyl',
            left: { text: 'Ar(CH₂O⁻)', unit: 'reactiveSite' },
            right: { text: 'Me', unit: 'incoming' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'me1', dx: 12, dy: 2 }, to: { item: 2, anchor: 'carbonylC', dx: -4, dy: 4 }, bend: 'down' },
          { from: { item: 2, anchor: 'piBond' }, to: { item: 2, anchor: 'carbonylO', dx: 4, dy: -6 }, bend: 'up' },
        ],
        shortCaption: 'First MeMgBr cleaves the acyl C—O bond, liberating a tethered ortho —CH₂O⁻ and a reactive aryl methyl ketone.',
      },
      {
        id: 'q20-s2',
        stepNumber: 2,
        title: '2nd MeMgBr Adds to the Ketone → 2-(2-Hydroxypropan-2-yl)benzyl Alcohol',
        items: [
          { kind: 'reagent', text: 'Me', unit: 'incoming', charge: 'd-', lonePair: 'right', anchor: 'me2' },
          { kind: 'plus' },
          {
            kind: 'carbonyl',
            left: { text: 'Ar(CH₂O⁻)', unit: 'reactiveSite' },
            right: { text: 'Me', unit: 'incoming' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          },
          { kind: 'arrow', top: 'H₃O⁺', topUnit: 'proton' },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 1, label: 'C(OH)Me₂', unit: 'incoming' },
              { vertex: 2, label: 'CH₂OH', unit: 'reactiveSite' },
            ],
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'me2', dx: 12, dy: 2 }, to: { item: 2, anchor: 'carbonylC', dx: -4, dy: 4 }, bend: 'down' },
          { from: { item: 2, anchor: 'piBond' }, to: { item: 2, anchor: 'carbonylO', dx: 4, dy: -6 }, bend: 'up' },
        ],
        shortCaption: 'Second MeMgBr converts the ketone to —C(OH)Me₂, while the tethered —CH₂O⁻ protonates to —CH₂OH.',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'incoming', 'proton', 'electrons'],
  },

  // Q21: 4-Acetylbenzonitrile + Excess CH₃MgBr
  q21: {
    kind: 'transformation',
    id: 'mcq-q21',
    title: 'Ketone → 3° Alcohol & Nitrile → Ketone (Excess MeMgBr)',
    kicker: 'Ketone Adds Once to —C(OH)Me₂; Nitrile Stops at Imine Salt → Hydrolyzes to —COMe',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'COMe', unit: 'reactiveSite' },
          { vertex: 3, label: 'CN', unit: 'reagent' },
        ],
      },
      { kind: 'arrow', top: 'Excess MeMgBr', topUnit: 'incoming', bottom: 'H₂O / H⁺', bottomUnit: 'proton' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'C(OH)Me₂', unit: 'incoming' },
          { vertex: 3, label: 'COMe', unit: 'reagent' },
        ],
        subLabel: '1-[4-(2-OH-Pr-2-yl)Ph]ethanone',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'reagent', 'incoming', 'proton'],
    shortCaption: 'Even with excess MeMgBr, the nitrile halts at Ar—C(Me)=N⁻MgBr⁺ and hydrolyzes to —COMe, while the ketone becomes —C(OH)Me₂.',
  },

  // Q22: Chemoselective NaBH₄ Reduction of an Enone-Ester
  q22: {
    kind: 'transformation',
    id: 'mcq-q22',
    title: 'NaBH₄ Hits ONLY the Ketone C=O: Ester & Ring C=C Stay Intact!',
    kicker: 'Mild Nucleophilic NaBH₄ Ignores Both Isolated C=C and Esters',
    items: [
      {
        kind: 'ring',
        size: 6,
        doubleEdges: [1],
        substituents: [
          { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
          { vertex: 4, label: 'COOR', unit: 'backbone' },
        ],
      },
      { kind: 'arrow', top: 'NaBH₄', topUnit: 'proton', bottom: 'EtOH', bottomUnit: 'backbone' },
      {
        kind: 'ring',
        size: 6,
        doubleEdges: [1],
        substituents: [
          { vertex: 0, label: 'OH', unit: 'reagent' },
          { vertex: 4, label: 'COOR', unit: 'backbone' },
        ],
        subLabel: 'Allylic 2° Alcohol (Ester & C=C safe)',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'reagent', 'proton'],
    shortCaption: 'NaBH₄/EtOH performs clean 1,2-reduction of the enone C=O to an allylic 2° alcohol while leaving both the ester and C=C untouched.',
  },

  // Q97: Selective Acid Chloride Reduction Over a Ketone (Ranked Ladder!)
  q97: {
    kind: 'ladder',
    id: 'mcq-q97',
    title: 'Electrophilicity Ladder: Why Mild NaBH₄ Reduces —COCl Before Ketone',
    kicker: 'Strong −I Pull of Cl & Poor 2p–3p Resonance Make —COCl Far More Electrophilic',
    mode: 'ranked',
    directionLabel: 'Most Electrophilic (Reduced First) → Least',
    rungs: [
      {
        id: 'q97-r1',
        molecule: {
          kind: 'carbonyl',
          left: { text: 'R', unit: 'backbone' },
          right: { text: 'Cl', unit: 'reactiveSite' },
          top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
        },
        label: 'Acid Chloride (—COCl)',
        metric: 'Reduced first → —CH₂OH',
        strength: 98,
        tone: 'reactiveSite',
        highlight: true,
      },
      {
        id: 'q97-r2',
        molecule: {
          kind: 'carbonyl',
          left: { text: 'R', unit: 'backbone' },
          right: { text: 'Me', unit: 'backbone' },
          top: { text: 'O', unit: 'reagent', bond: 'double' },
        },
        label: 'Ketone (—COMe)',
        metric: 'Intact with controlled SBH',
        strength: 58,
        tone: 'reagent',
      },
      {
        id: 'q97-r3',
        molecule: {
          kind: 'carbonyl',
          left: { text: 'R', unit: 'backbone' },
          right: { text: 'OR', unit: 'backbone' },
          top: { text: 'O', unit: 'backbone', bond: 'double' },
        },
        label: 'Ester (—COOR)',
        metric: 'Unreactive with NaBH₄',
        strength: 24,
        tone: 'backbone',
      },
    ],
    shortCaption: 'Controlled NaBH₄/MeOH exploits the large electrophilicity gap (—COCl >> ketone) to reduce only —COCl to —CH₂OH.',
  },

  // Q98: DIBAL-H Reduction of 3-Formylbenzonitrile
  q98: {
    kind: 'transformation',
    id: 'mcq-q98',
    title: '1 eq Cold DIBAL-H Converts —CN to —CHO → Isophthalaldehyde!',
    kicker: 'At −78 °C, Nitrile Halts at the Al-Imine Intermediate Until H₂O Workup',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'CHO', unit: 'backbone' },
          { vertex: 2, label: 'CN', unit: 'reagent' },
        ],
      },
      { kind: 'arrow', top: '1 eq DIBAL-H', topUnit: 'proton', bottom: '−78 °C → H₂O', bottomUnit: 'incoming' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'CHO', unit: 'backbone' },
          { vertex: 2, label: 'CHO', unit: 'reagent' },
        ],
        subLabel: 'Benzene-1,3-dicarbaldehyde',
      },
    ],
    traceLegend: ['backbone', 'reagent', 'proton', 'incoming'],
    shortCaption: 'One equivalent of DIBAL-H at −78 °C reduces the nitrile to an imine salt that hydrolyzes to a second —CHO, yielding isophthalaldehyde.',
  },

  // Q99: Chemoselective DIBAL-H Reduction of Bicyclic Lactone-Aldehyde
  q99: {
    kind: 'transformation',
    id: 'mcq-q99',
    title: 'Cold DIBAL-H Converts a γ-Lactone Cleanly Into a Cyclic Lactol!',
    kicker: '1 eq DIBAL-H (−78 °C) Stops at the Hemiacetal Without Ring-Opening',
    items: [
      {
        kind: 'ring',
        size: 5,
        heteroatoms: { 1: { label: 'O', unit: 'reactiveSite' } },
        substituents: [
          { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
          { vertex: 3, label: 'CHO', unit: 'backbone' },
        ],
        subLabel: 'γ-Lactone + ring —CHO',
      },
      { kind: 'arrow', top: '1 eq DIBAL-H', topUnit: 'proton', bottom: '−78 °C → H₂O', bottomUnit: 'incoming' },
      {
        kind: 'ring',
        size: 5,
        heteroatoms: { 1: { label: 'O', unit: 'reactiveSite' } },
        substituents: [
          { vertex: 0, label: 'OH', unit: 'reagent' },
          { vertex: 3, label: 'CHO', unit: 'backbone' },
        ],
        subLabel: 'Cyclic Lactol (—CHO safe)',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'reagent', 'proton'],
    shortCaption: 'At −78 °C, 1 eq DIBAL-H forms a cold-stable tetrahedral aluminate on the lactone that hydrolyzes cleanly to the cyclic lactol.',
  },

  // Q100: Selective Ketone Reduction in a Bicyclic Keto-Alkene-Acid (Compare!)
  q100: {
    kind: 'compare',
    id: 'mcq-q100',
    title: 'Keto–Alkene–Acid Triad: Only NaBH₄ Hits the Ketone Alone!',
    kicker: 'Match Each Hydride to the Groups It Attacks on a Trifunctional Scaffold',
    branches: [
      {
        id: 'q100-br1',
        title: 'NaBH₄ / EtOH (Winner!)',
        reagentTag: 'Nucleophilic & mild',
        verdict: 'favored',
        verdictLabel: 'ONLY Ketone → OH',
        items: [
          { kind: 'badge', title: 'C=O → CH—OH', subtitle: '—COOH & C=C untouched ✓', tone: 'teal' },
        ],
        shortNote: 'Spares both carboxylic acid and ring double bond.',
      },
      {
        id: 'q100-br2',
        title: 'LiAlH₄ (Too Strong)',
        reagentTag: 'Strong donor',
        verdict: 'blocked',
        verdictLabel: 'Hits Ketone + COOH',
        items: [
          { kind: 'badge', title: 'Diol formed', subtitle: '—COOH → —CH₂OH ✗', tone: 'crimson' },
        ],
        shortNote: 'Over-reduces the carboxylic acid alongside the ketone.',
      },
      {
        id: 'q100-br3',
        title: 'B₂H₆ (Electrophilic)',
        reagentTag: 'Loves COOH & C=C',
        verdict: 'blocked',
        verdictLabel: 'Hits COOH & C=C!',
        items: [
          { kind: 'badge', title: 'Hydroboration + COOH', subtitle: 'Destroys alkene & acid ✗', tone: 'crimson' },
        ],
        shortNote: 'Electrophilic BH₃ attacks both —COOH and the alkene C=C.',
      },
    ],
    shortCaption: 'NaBH₄ (SBH) is the only reagent in the set that reduces the ketone cleanly while sparing both —COOH and the ring C=C.',
  },

  // Q50: 5-Step Synthesis from Nitrobenzene via Benzonitrile → Benzophenone
  q50: {
    kind: 'transformation',
    id: 'mcq-q50',
    title: '5-Step Relay: Nitrobenzene → Benzonitrile → Benzophenone!',
    kicker: 'Sn/HCl → Diazotization → Sandmeyer CuCN → PhMgBr / H₃O⁺',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'NO₂', unit: 'reactiveSite' }],
      },
      { kind: 'arrow', top: '1. Sn/HCl · 2. HNO₂', topUnit: 'reagent', bottom: '3. CuCN/KCN', bottomUnit: 'incoming' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'CN', unit: 'reagent' }],
        subLabel: 'Benzonitrile',
      },
      { kind: 'arrow', top: '4. PhMgBr', topUnit: 'incoming', bottom: '5. H₃O⁺', bottomUnit: 'proton' },
      {
        kind: 'carbonyl',
        left: { text: 'Ph', unit: 'backbone' },
        right: { text: 'Ph', unit: 'incoming' },
        top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
        subLabel: 'Benzophenone',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'reagent', 'incoming', 'proton'],
    shortCaption: 'Reduction, diazotization, and Sandmeyer cyanation build Ph—CN; single PhMgBr addition + hydrolysis yields benzophenone (Ph₂C=O).',
  },

  // Q87a: Multi-Step Ring Expansion & Stereospecific Alkene Synthesis (P → Q)
  q87a: {
    kind: 'compare',
    id: 'mcq-q87a',
    title: 'Ring Expansion (P) + Syn-Hydroboration & Anti-E2 Switch (Q)',
    kicker: '1-Methylcyclohexene (P) → Trans-2-Me-cyclohexanol → 3-Methylcyclohexene (Q)',
    branches: [
      {
        id: 'q87a-br1',
        title: 'Stage 1: Cyclopentane → Alkene [P]',
        reagentTag: 'Ring expansion!',
        verdict: 'favored',
        verdictLabel: '1-Methylcyclohexene',
        items: [
          {
            kind: 'ring',
            size: 5,
            substituents: [{ vertex: 0, label: 'CH(OH)Me', unit: 'reactiveSite' }],
          },
          { kind: 'arrow', top: 'H₂SO₄, Δ', topUnit: 'proton' },
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [0],
            substituents: [{ vertex: 0, label: 'Me', unit: 'incoming' }],
            subLabel: 'P',
          },
        ],
        shortNote: '2° carbocation expands 5-ring → 6-ring (3° carbocation) → Saytzeff alkene P.',
      },
      {
        id: 'q87a-br2',
        title: 'Stage 2: [P] → HBO → SOCl₂ → EtONa → [Q]',
        reagentTag: 'Anti-E2 rule!',
        verdict: 'favored',
        verdictLabel: '3-Methylcyclohexene',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [
              { vertex: 0, label: 'Me', unit: 'incoming', bond: 'wedge' },
              { vertex: 1, label: 'Cl', unit: 'reactiveSite', bond: 'dash' },
            ],
          },
          { kind: 'arrow', top: 'EtONa, Δ', topUnit: 'reagent' },
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [1],
            substituents: [{ vertex: 0, label: 'Me', unit: 'incoming' }],
            subLabel: 'Q (Hofmann!)',
          },
        ],
        shortNote: 'trans-Cl & C1-H are syn (blocked); anti-E2 must eliminate C3-H → 3-methylcyclohexene!',
      },
    ],
    shortCaption: 'Ring expansion yields 1-methylcyclohexene (P); syn-HBO + retention (SOCl₂) puts Cl trans to Me, forcing anti-E2 to give 3-methylcyclohexene (Q).',
  },

  // Q87b: Ozonolysis (R) & Allylic Monobromination Count of 3-Methylcyclohexene (Compare!)
  q87b: {
    kind: 'compare',
    id: 'mcq-q87b',
    title: '3-Methylcyclohexene (Q): Reductive Ozonolysis & 12 NBS Products!',
    kicker: 'Count Every Allylic Resonance Hybrid + Stereocenter Carefully',
    branches: [
      {
        id: 'q87b-br1',
        title: 'O₃ / Zn, H₂O → Product [R]',
        reagentTag: 'C1=C2 cleavage',
        verdict: 'favored',
        verdictLabel: '2-Me-hexanedial (±)',
        items: [
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [1],
            substituents: [{ vertex: 0, label: 'Me', unit: 'incoming' }],
          },
          { kind: 'arrow', top: 'O₃ / Zn', topUnit: 'reactiveSite' },
          {
            kind: 'linear',
            segments: [
              { text: 'OHC—*CH(Me)', unit: 'incoming', bondAfter: 'single' },
              { text: '(CH₂)₃—CHO', unit: 'backbone' },
            ],
          },
        ],
        shortNote: 'Opens the ring to racemic (R/S) 2-methylhexanedial.',
      },
      {
        id: 'q87b-br2',
        title: 'NBS / hν Allylic Bromination',
        reagentTag: '2 allylic radicals',
        verdict: 'alt',
        verdictLabel: '12 Total Products!',
        items: [
          { kind: 'badge', title: 'C3 Radical (4)', subtitle: 'C3-Br (2) + C1-Br (2)', tone: 'teal' },
          { kind: 'plus' },
          { kind: 'badge', title: 'C6 Radical (8)', subtitle: 'C6-Br (4) + C2-Br (4)', tone: 'amber' },
        ],
        shortNote: '2 allylic sites × resonance = 4 constitutional isomers → 2+2+4+4 = 12 stereoisomers!',
      },
    ],
    shortCaption: 'Reductive ozonolysis cleaves Q to racemic 2-methylhexanedial (R), while NBS/hν produces 12 total allylic monobromination stereoisomers.',
  },

  // Q93: Four-Step Benzene Sequence: Blanc + AgCN + LiAlH₄
  q93: {
    kind: 'transformation',
    id: 'mcq-q93',
    title: 'AgCN Trap: Isocyanide (PhCH₂NC) + LAH → 2° Amine (N-Methylbenzylamine)!',
    kicker: 'Covalent AgCN Attacks Through Nitrogen — Never Confuse With Ionic KCN!',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'CH₂Cl', unit: 'reactiveSite' }],
        subLabel: 'Blanc (HCHO/HCl)',
      },
      { kind: 'arrow', top: 'AgCN', topUnit: 'reagent', bottom: 'N-attack!', bottomUnit: 'reactiveSite' },
      {
        kind: 'linear',
        segments: [
          { text: 'PhCH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
          { text: 'N≡C', unit: 'reagent' },
        ],
        subLabel: 'Isocyanide',
      },
      { kind: 'arrow', top: 'LAH / H₂O', topUnit: 'proton' },
      {
        kind: 'linear',
        segments: [
          { text: 'PhCH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
          { text: 'NH—Me', unit: 'incoming' },
        ],
        subLabel: '2° Amine',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'reagent', 'incoming', 'proton'],
    shortCaption: 'Blanc chloromethylation gives PhCH₂Cl; covalent AgCN forms the isocyanide PhCH₂—NC, which LAH reduces to the 2° amine PhCH₂NHCH₃.',
  },

  // Q101: Ten-Step Synthesis from Isobutane (Compare 2 clean 5-step halves!)
  q101: {
    kind: 'compare',
    id: 'mcq-q101',
    title: '10-Step Isobutane Relay: Track Carbon Count Through P → Q!',
    kicker: '4C (Isobutane) → 5C Acid [P] → 6C Primary Amine [Q]',
    branches: [
      {
        id: 'q101-br1',
        title: 'Steps 1–5: Isobutane → Acid [P] (+1 C)',
        reagentTag: 'Anti-Markovnikov + CO₂',
        verdict: 'favored',
        verdictLabel: '3-Me-butanoic acid',
        items: [
          { kind: 'linear', segments: [{ text: 'Me₃CH', unit: 'backbone' }] },
          { kind: 'arrow', top: 'KMnO₄ → H₃PO₄', topUnit: 'reactiveSite', bottom: 'HBr/ROOR → Mg/CO₂', bottomUnit: 'incoming' },
          {
            kind: 'linear',
            segments: [
              { text: 'i-Bu', unit: 'backbone', bondAfter: 'single' },
              { text: 'COOH', unit: 'reactiveSite' },
            ],
            subLabel: 'P (5 carbons)',
          },
        ],
        shortNote: '3° oxidation → dehydration → anti-M HBr → i-BuMgBr + CO₂ → i-BuCOOH.',
      },
      {
        id: 'q101-br2',
        title: 'Steps 6–10: Acid [P] → Amine [Q] (+1 C)',
        reagentTag: 'KCN + LAH extension',
        verdict: 'favored',
        verdictLabel: '4-Me-pentan-1-amine',
        items: [
          { kind: 'linear', segments: [{ text: 'i-BuCOOH', unit: 'reactiveSite' }] },
          { kind: 'arrow', top: 'SOCl₂ → SBH → HCl', topUnit: 'proton', bottom: 'KCN → LAH', bottomUnit: 'reagent' },
          {
            kind: 'linear',
            segments: [
              { text: 'i-BuCH₂', unit: 'backbone', bondAfter: 'single' },
              { text: 'CH₂NH₂', unit: 'reagent' },
            ],
            subLabel: 'Q (6 carbons)',
          },
        ],
        shortNote: 'P → RCOCl → RCH₂OH → RCH₂Cl → RCH₂CN → 4-methylpentan-1-amine.',
      },
    ],
    shortCaption: 'Grignard carboxylation adds C5 to give P (3-methylbutanoic acid), and KCN + LAH adds C6 to give Q (4-methylpentan-1-amine).',
  },
};

export function registerUnit3McqVisuals(): void {
  registerMcqVisuals(UNIT3_MCQ_VISUALS);
}
