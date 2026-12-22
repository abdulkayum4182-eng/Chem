/**
 * Wave 2 — Turn 4: Need-Based 5-Archetype SVG Visuals for Lessons 2.3–3.3
 * and Worked Examples we-2-3 through we-3-3 (6 lessons × 3 beats + 6 WE × 2 stages = 30 visuals).
 *
 * Includes Unit 3's flagship Interactive 5-Reagent Selectivity Matrix (`l33-b1-five-reagent-matrix`),
 * real skeletal cyclohexanone stereochemistry, HSAB 1,2 vs 1,4 enone comparator, and genuine
 * curved-arrow mechanisms for intramolecular cyclization, epoxide Sₙ2, nitrile addition, and NaBH₄.
 */

import {
  registerLessonBeatVisuals,
  registerVisualWorkedExamples,
} from '../mechanismRegistry';
import type {
  LessonBeatsVisualSpec,
  WorkedExampleVisualStageSpec,
} from '../mechanismTypes';

/* ============================================================================
   LESSON 2.3 — σ* SUBSTITUTION SCOPE & INTRAMOLECULAR CYCLIZATION
   ============================================================================ */

const LESSON_2_3_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-2-3-beats',
  beats: [
    // Beat 1: Compare Allyl/Benzyl Sₙ2 coupling vs Vinyl/Aryl/3° E2 trap
    {
      kind: 'compare',
      id: 'l23-b1-sn2-scope',
      title: 'Which C—X Halides Couple with RMgX via Sₙ2?',
      kicker: 'Idea 1 · Activated Allyl/Benzyl vs. sp² & 3° Traps',
      branches: [
        {
          id: 'l23-br-allyl',
          title: 'Allyl & Benzyl Halides',
          reagentTag: 'π-stabilized Sₙ2',
          verdict: 'favored',
          verdictLabel: 'Couples',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'CH₂=CH—CH₂', unit: 'backbone', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
                { text: 'Cl', unit: 'reactiveSite' },
              ],
            },
            { kind: 'arrow', top: 'MeMgCl', topUnit: 'incoming' },
            {
              kind: 'linear',
              segments: [
                { text: 'CH₂=CH—CH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'incoming' },
                { text: 'Me', unit: 'incoming' },
              ],
              subLabel: 'But-1-ene',
            },
          ],
          shortNote: 'Adjacent π-system lowers the Sₙ2 transition-state barrier.',
        },
        {
          id: 'l23-br-vinyl',
          title: 'Vinyl / Aryl & 3° Halides',
          reagentTag: 'sp² blocked · 3° E2',
          verdict: 'blocked',
          verdictLabel: 'No Sₙ2',
          items: [
            {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [{ vertex: 1, label: 'Cl', unit: 'reactiveSite' }],
            },
            { kind: 'arrow', style: 'no-reaction', top: 'MeMgCl', topUnit: 'incoming' },
            {
              kind: 'badge',
              title: 'No Sₙ2 at sp²',
              subtitle: 't-BuCl → E2 alkene!',
              tone: 'crimson',
            },
          ],
          shortNote: 'sp² C—Cl has resonance double-bond character; 3° R—Cl undergoes E2.',
        },
      ],
      shortCaption:
        'Allyl and benzyl halides couple cleanly by Sₙ2; vinyl/aryl halides never undergo Sₙ2, and 3° halides eliminate (E2) to alkenes + CH₄↑.',
    },

    // Beat 2: 2-Step Intramolecular Cyclization of 4-Chlorobutan-1-ol → THF
    {
      kind: 'mechanism',
      id: 'l23-b2-intra-thf',
      title: 'Intramolecular Ring Closure Beats Intermolecular Attack',
      kicker: 'Idea 2 · Tethered Alkoxide → 5-Ring THF',
      overallReaction: {
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'HO', unit: 'proton', bondAfter: 'single', bondUnit: 'backbone' },
              { text: '(CH₂)₄', unit: 'backbone', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
              { text: 'Cl', unit: 'reactiveSite' },
            ],
          },
          { kind: 'arrow', top: 'MeMgBr', topUnit: 'incoming', bottom: '− CH₄↑', bottomUnit: 'proton' },
          {
            kind: 'ring',
            size: 5,
            heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
            subLabel: 'THF (5-ring)',
          },
        ],
      },
      rows: [
        {
          id: 'l23-step1',
          stepNumber: 1,
          title: '1st MeMgBr Deprotonates —OH → Tethered Alkoxide',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'H', unit: 'proton', bondAfter: 'single', bondUnit: 'proton', anchor: 'h', bondAnchor: 'ho' },
                { text: 'O', unit: 'reactiveSite', anchor: 'o', bondAfter: 'single', bondUnit: 'backbone' },
                { text: '(CH₂)₄Cl', unit: 'backbone' },
              ],
            },
            { kind: 'plus' },
            { kind: 'reagent', text: 'Me', unit: 'incoming', charge: 'd-', anchor: 'me' },
            { kind: 'arrow', top: 'acid–base', topUnit: 'proton' },
            {
              kind: 'linear',
              segments: [
                { text: '⁻O', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
                { text: '(CH₂)₄Cl', unit: 'backbone' },
              ],
            },
            { kind: 'plus' },
            { kind: 'reagent', text: 'CH₄', unit: 'proton', gasUp: true },
          ],
          curvedArrows: [
            { from: { item: 2, anchor: 'me' }, to: { item: 0, anchor: 'h' }, bend: 'up' },
            { from: { item: 0, anchor: 'ho' }, to: { item: 0, anchor: 'o' }, bend: 'down' },
          ],
          shortCaption:
            'Fast acid–base reaction converts —OH into a nucleophilic tethered alkoxide (—O⁻) while liberating CH₄ gas.',
        },
        {
          id: 'l23-step2',
          stepNumber: 2,
          title: 'Intramolecular Williamson Sₙ2 Snaps Shut Into 5-Ring THF',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'O', unit: 'reactiveSite', charge: '-', lonePair: 'top', anchor: 'oNu', bondAfter: 'single', bondUnit: 'backbone' },
                { text: '(CH₂)₃CH₂', unit: 'backbone', anchor: 'c4', bondAfter: 'cleave', bondUnit: 'reactiveSite', bondAnchor: 'cCl' },
                { text: 'Cl', unit: 'reactiveSite', anchor: 'cl' },
              ],
            },
            { kind: 'arrow', top: 'intra-Sₙ2', topUnit: 'reagent' },
            {
              kind: 'ring',
              size: 5,
              heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
              subLabel: 'THF',
              subLabelUnit: 'reagent',
            },
            { kind: 'plus' },
            { kind: 'reagent', text: 'Cl', unit: 'reactiveSite', charge: '-' },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'oNu' }, to: { item: 0, anchor: 'c4' }, bend: 'up' },
            { from: { item: 0, anchor: 'cCl' }, to: { item: 0, anchor: 'cl' }, bend: 'down' },
          ],
          shortCaption:
            'Entropically favored 5-membered ring closure snaps shut rapidly, expelling Cl⁻ to furnish THF.',
        },
      ],
      traceLegend: ['backbone', 'reactiveSite', 'incoming', 'proton', 'electrons'],
    },

    // Beat 3: Incompatible unprotected C=O self-quenching transformation
    {
      kind: 'transformation',
      id: 'l23-b3-self-quench',
      title: 'Unprotected C=O Causes Intramolecular Self-Quenching',
      kicker: 'Idea 3 · Protect C=O as Acetal Before Adding Mg',
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'Cl', unit: 'reactiveSite', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
            { text: '(CH₂)₃', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'COMe', unit: 'reactiveSite' },
          ],
          subLabel: 'Unprotected ketone',
        },
        {
          kind: 'arrow',
          top: 'Mg / THF',
          topUnit: 'reagent',
          bottom: 'then H₂O',
          bottomUnit: 'proton',
        },
        {
          kind: 'ring',
          size: 4,
          substituents: [
            { vertex: 0, label: 'OH', unit: 'reactiveSite' },
            { vertex: 1, label: 'Me', unit: 'incoming' },
          ],
          subLabel: 'Self-cyclized!',
          subLabelUnit: 'reactiveSite',
        },
      ],
      traceLegend: ['backbone', 'reactiveSite', 'reagent', 'incoming'],
      shortCaption:
        'Dropping Mg onto a halo-ketone makes C—MgCl attack its OWN carbonyl immediately; protect C=O as a cyclic acetal first.',
    },
  ],
};

const WE_2_3_VISUAL: WorkedExampleVisualStageSpec = {
  id: 'we-2-3',
  lockedVisual: {
    kind: 'transformation',
    id: 'we23-locked',
    title: 'Regioselective Epoxide Opening: 2-Methyloxirane + PhMgBr',
    kicker: 'Which Ring Carbon Is Attacked?',
    items: [
      {
        kind: 'ring',
        size: 3,
        heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
        substituents: [{ vertex: 2, label: 'Me', unit: 'backbone' }],
        subLabel: '2-Methyloxirane',
      },
      {
        kind: 'arrow',
        top: '(1) PhMgBr / Et₂O',
        topUnit: 'incoming',
        bottom: '(2) H₃O⁺',
        bottomUnit: 'proton',
      },
      {
        kind: 'masked',
        label: '1° or 2° Alcohol ?',
        subLabel: 'Decide below',
      },
    ],
    shortCaption:
      'Decide whether strong nucleophile Phᵟ⁻ attacks the less-hindered CH₂ carbon or the substituted CH(Me) carbon.',
  },
  unlockedVisual: {
    kind: 'mechanism',
    id: 'we23-unlocked',
    title: 'Sₙ2 Backside Attack at Less-Hindered CH₂ → 1-Phenylpropan-2-ol',
    kicker: '2-Carbon Homologation Mechanism',
    overallReaction: {
      items: [
        {
          kind: 'ring',
          size: 3,
          heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
          substituents: [{ vertex: 2, label: 'Me', unit: 'backbone' }],
          cleaveEdges: [0],
        },
        { kind: 'arrow', top: 'PhMgBr / H₃O⁺', topUnit: 'incoming' },
        {
          kind: 'linear',
          segments: [
            { text: 'MeCH(OH)', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'CH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'incoming' },
            { text: 'Ph', unit: 'incoming' },
          ],
          subLabel: '2° Alcohol (+2C)',
        },
      ],
    },
    rows: [
      {
        id: 'we23-step1',
        stepNumber: 1,
        title: 'Phᵟ⁻ Attacks Less-Crowded CH₂ & Relieves ~27 kcal/mol Strain',
        items: [
          { kind: 'reagent', text: 'Ph', unit: 'incoming', charge: 'd-', lonePair: 'right', anchor: 'ph' },
          { kind: 'plus' },
          {
            kind: 'ring',
            size: 3,
            heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
            substituents: [{ vertex: 2, label: 'Me', unit: 'backbone' }],
            cleaveEdges: [0],
          },
          { kind: 'arrow', top: 'Sₙ2 open', topUnit: 'incoming' },
          {
            kind: 'linear',
            segments: [
              { text: 'MeCH(O⁻)', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'CH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'incoming' },
              { text: 'Ph', unit: 'incoming' },
            ],
            subLabel: '2° Alkoxide',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'ph', dy: 8 }, to: { item: 2, anchor: 'v1', dy: 4 }, bend: -42 },
          { from: { item: 2, anchor: 'edge0', dx: 4, dy: -2 }, to: { item: 2, anchor: 'v0', dx: 9, dy: -4 }, bend: 24 },
        ],
        shortCaption:
          'Under basic Grignard conditions, sterics control Sₙ2: Phᵟ⁻ hits the primary CH₂ cleanly, pushing O⁻ onto C2.',
      },
      {
        id: 'we23-step2',
        stepNumber: 2,
        title: 'H₃O⁺ Workup Yields 1-Phenylpropan-2-ol',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'PhCH₂CH(Me)', unit: 'backbone', bondAfter: 'single', bondUnit: 'reactiveSite' },
              { text: 'O', unit: 'reactiveSite', charge: '-', lonePair: 'top', anchor: 'oAlk' },
            ],
          },
          { kind: 'plus' },
          {
            kind: 'linear',
            segments: [
              { text: 'H', unit: 'proton', bondAfter: 'single', bondUnit: 'reactiveSite', anchor: 'h', bondAnchor: 'oh' },
              { text: 'OH₂⁺', unit: 'reactiveSite', anchor: 'w' },
            ],
          },
          { kind: 'arrow', top: 'workup', topUnit: 'proton' },
          {
            kind: 'linear',
            segments: [
              { text: 'MeCH(OH)', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'CH₂Ph', unit: 'incoming' },
            ],
            subLabel: '1-Phenylpropan-2-ol',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'oAlk' }, to: { item: 2, anchor: 'h' }, bend: 'up' },
          { from: { item: 2, anchor: 'oh' }, to: { item: 2, anchor: 'w' }, bend: 'down' },
        ],
        shortCaption:
          'Protonation gives 1-phenylpropan-2-ol — adding a 2-carbon —CH₂CH(OH)Me chain in one step.',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'incoming', 'proton', 'electrons'],
  },
};

/* ============================================================================
   LESSON 2.4 — HETEROCUMULENES & INORGANIC ELECTROPHILES
   ============================================================================ */

const LESSON_2_4_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-2-4-beats',
  beats: [
    // Beat 1: Compare CO₂ vs CS₂ with genuine curved arrows
    {
      kind: 'compare',
      id: 'l24-b1-co2-cs2',
      title: 'Carboxylation (CO₂) vs. Thiocarboxylation (CS₂)',
      kicker: 'Idea 1 · Clean +1 Carbon Chain Extension',
      branches: [
        {
          id: 'l24-br-co2',
          title: 'Dry Ice (O=C=O)',
          reagentTag: 'Stops at RCOO⁻',
          verdict: 'favored',
          verdictLabel: 'R—COOH',
          items: [
            { kind: 'reagent', text: 'R', unit: 'incoming', charge: 'd-', anchor: 'r1' },
            { kind: 'plus' },
            {
              kind: 'linear',
              segments: [
                { text: 'O', unit: 'reactiveSite', bondAfter: 'double', bondUnit: 'reactiveSite' },
                { text: 'C', unit: 'backbone', anchor: 'c1', bondAfter: 'double', bondUnit: 'reactiveSite', bondAnchor: 'co1' },
                { text: 'O', unit: 'reactiveSite', anchor: 'o1' },
              ],
            },
            { kind: 'arrow', top: 'H₃O⁺', topUnit: 'proton' },
            {
              kind: 'linear',
              segments: [
                { text: 'R', unit: 'incoming', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'COOH', unit: 'reactiveSite' },
              ],
            },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'r1' }, to: { item: 2, anchor: 'c1' }, bend: 'down' },
            { from: { item: 2, anchor: 'co1' }, to: { item: 2, anchor: 'o1' }, bend: 'up' },
          ],
          shortNote: 'Anionic R—COO⁻ repels 2nd RMgX → clean carboxylic acid.',
        },
        {
          id: 'l24-br-cs2',
          title: 'Carbon Disulfide (S=C=S)',
          reagentTag: 'Stops at RCSS⁻',
          verdict: 'alt',
          verdictLabel: 'R—CSSH',
          items: [
            { kind: 'reagent', text: 'R', unit: 'incoming', charge: 'd-', anchor: 'r2' },
            { kind: 'plus' },
            {
              kind: 'linear',
              segments: [
                { text: 'S', unit: 'reagent', bondAfter: 'double', bondUnit: 'reagent' },
                { text: 'C', unit: 'backbone', anchor: 'c2', bondAfter: 'double', bondUnit: 'reagent', bondAnchor: 'cs2' },
                { text: 'S', unit: 'reagent', anchor: 's2' },
              ],
            },
            { kind: 'arrow', top: 'H₃O⁺', topUnit: 'proton' },
            {
              kind: 'linear',
              segments: [
                { text: 'R', unit: 'incoming', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'CSSH', unit: 'reagent' },
              ],
            },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'r2' }, to: { item: 2, anchor: 'c2' }, bend: 'down' },
            { from: { item: 2, anchor: 'cs2' }, to: { item: 2, anchor: 's2' }, bend: 'up' },
          ],
          shortNote: 'Identical 1-addition stops at dithiocarboxylate → R—CSSH.',
        },
      ],
      shortCaption:
        'Rᵟ⁻ adds ONCE to linear CO₂ or CS₂; the resulting carboxylate/dithiocarboxylate salt halts over-addition until H₃O⁺ workup.',
    },

    // Beat 2: Sulfur Electrophile Oxidation-State Ladder (SO₃ → RSO₃H, SO₂ → RSO₂H, S₈ → RSH)
    {
      kind: 'ladder',
      id: 'l24-b2-sulfur-ladder',
      title: 'Sulfur Electrophile → Acid / Thiol Map',
      kicker: 'Idea 2 · Sulfur Keeps Its Exact Oxygen Count',
      mode: 'ranked',
      directionLabel: 'Highest sulfur oxidation state (S⁺⁶) → Elemental S⁰',
      rungs: [
        {
          id: 'l24-r-so3',
          molecule: {
            kind: 'linear',
            fontSize: 16,
            segments: [
              { text: 'R', unit: 'incoming', bondAfter: 'single', bondUnit: 'reagent' },
              { text: 'SO₃H', unit: 'reagent' },
            ],
          },
          label: 'RMgX + SO₃ (S⁺⁶)',
          metric: 'Sulfonic acid',
          strength: 95,
          tone: 'reactiveSite',
          note: '3 oxygens in → R—SO₃H out',
        },
        {
          id: 'l24-r-so2',
          molecule: {
            kind: 'linear',
            fontSize: 16,
            segments: [
              { text: 'R', unit: 'incoming', bondAfter: 'single', bondUnit: 'reagent' },
              { text: 'SO₂H', unit: 'reagent' },
            ],
          },
          label: 'RMgX + SO₂ (S⁺⁴)',
          metric: 'Sulfinic acid',
          strength: 68,
          tone: 'incoming',
          note: '2 oxygens in → R—SO₂H out',
        },
        {
          id: 'l24-r-s8',
          molecule: {
            kind: 'linear',
            fontSize: 16,
            segments: [
              { text: 'R', unit: 'incoming', bondAfter: 'single', bondUnit: 'reagent' },
              { text: 'SH', unit: 'reagent' },
            ],
          },
          label: 'RMgX + S₈ (S⁰)',
          metric: 'Thiol',
          strength: 44,
          tone: 'reagent',
          highlight: true,
          note: '0 oxygens in → R—SH after H₃O⁺',
        },
      ],
      shortCaption:
        'Attach R directly to sulfur and protonate O⁻/S⁻: SO₃ → RSO₃H, SO₂ → RSO₂H, and elemental S₈ → thiol (R—SH).',
    },

    // Beat 3: Compare O₂ stoichiometry (1:1 hydroperoxide vs 2:1 alcohol)
    {
      kind: 'compare',
      id: 'l24-b3-o2-ratio',
      title: 'Molecular Oxygen (O₂): 1:1 vs. 2:1 Stoichiometry',
      kicker: 'Idea 3 · Check the Mole Ratio Under the Arrow',
      branches: [
        {
          id: 'l24-br-1to1',
          title: '1 : 1 Ratio (RMgX : O₂)',
          reagentTag: 'Stops at peroxide',
          verdict: 'alt',
          verdictLabel: 'R—OOH',
          items: [
            { kind: 'reagent', text: 'MeMgCl', unit: 'incoming' },
            { kind: 'plus' },
            { kind: 'reagent', text: 'O₂', unit: 'reactiveSite' },
            { kind: 'arrow', top: 'H₂O', topUnit: 'proton' },
            {
              kind: 'linear',
              segments: [
                { text: 'Me', unit: 'incoming', bondAfter: 'single', bondUnit: 'reactiveSite' },
                { text: 'O', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'reactiveSite' },
                { text: 'OH', unit: 'reactiveSite' },
              ],
              subLabel: 'Hydroperoxide',
            },
          ],
          shortNote: 'Single insertion leaves the weak O—O bond intact.',
        },
        {
          id: 'l24-br-2to1',
          title: '2 : 1 Ratio (2 RMgX : O₂)',
          reagentTag: 'Cleaves O—O',
          verdict: 'favored',
          verdictLabel: '2 R—OH',
          items: [
            { kind: 'reagent', text: '2 MeMgCl', unit: 'incoming' },
            { kind: 'plus' },
            { kind: 'reagent', text: 'O₂', unit: 'reactiveSite' },
            { kind: 'arrow', top: 'H₂O', topUnit: 'proton' },
            {
              kind: 'linear',
              segments: [
                { text: '2 Me', unit: 'incoming', bondAfter: 'single', bondUnit: 'reactiveSite' },
                { text: 'OH', unit: 'reactiveSite' },
              ],
              subLabel: 'Methanol',
            },
          ],
          shortNote: '2nd MeMgCl cleaves the weak O—O bond → 2 mol alcohol.',
        },
      ],
      shortCaption:
        'With 1 eq RMgX + O₂, you get alkyl hydroperoxide (ROOH); a 2nd eq cleaves O—O to yield 2 moles of alcohol (ROH).',
    },
  ],
};

const WE_2_4_VISUAL: WorkedExampleVisualStageSpec = {
  id: 'we-2-4',
  lockedVisual: {
    kind: 'transformation',
    id: 'we24-locked',
    title: 'Nitrile Addition: Propanenitrile + Excess PhMgBr',
    kicker: 'Ketone or 3° Alcohol?',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'Et', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'C', unit: 'backbone', bondAfter: 'triple', bondUnit: 'reagent' },
          { text: 'N', unit: 'reagent' },
        ],
        subLabel: 'Propanenitrile',
      },
      {
        kind: 'arrow',
        top: '(1) PhMgBr (excess)',
        topUnit: 'incoming',
        bottom: '(2) H₃O⁺',
        bottomUnit: 'proton',
      },
      {
        kind: 'masked',
        label: 'Ketone or 3° OH ?',
        subLabel: 'Decide below',
      },
    ],
    shortCaption:
      'Trace what intermediate forms BEFORE H₃O⁺ is added to decide whether excess PhMgBr adds once or twice.',
  },
  unlockedVisual: {
    kind: 'mechanism',
    id: 'we24-unlocked',
    title: 'Anionic Imine Salt Blocks 2nd Addition → Clean Ketone!',
    kicker: '2-Step Nitrile-to-Ketone Mechanism',
    overallReaction: {
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'Et', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'C', unit: 'backbone', bondAfter: 'triple', bondUnit: 'reagent' },
            { text: 'N', unit: 'reagent' },
          ],
        },
        { kind: 'arrow', top: 'PhMgBr / H₃O⁺', topUnit: 'incoming' },
        {
          kind: 'carbonyl',
          left: { text: 'Et', unit: 'backbone' },
          right: { text: 'Ph', unit: 'incoming' },
          top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          subLabel: 'Propiophenone',
        },
      ],
    },
    rows: [
      {
        id: 'we24-step1',
        stepNumber: 1,
        title: '1st Phᵟ⁻ Adds to C≡N → Negatively Charged Imine Salt',
        items: [
          { kind: 'reagent', text: 'Ph', unit: 'incoming', charge: 'd-', lonePair: 'right', anchor: 'ph' },
          { kind: 'plus' },
          {
            kind: 'linear',
            segments: [
              { text: 'Et', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'C', unit: 'backbone', anchor: 'cNit', bondAfter: 'triple', bondUnit: 'reagent', bondAnchor: 'cnPi' },
              { text: 'N', unit: 'reagent', anchor: 'nNit' },
            ],
          },
          { kind: 'arrow', top: '1 eq only', topUnit: 'incoming' },
          {
            kind: 'carbonyl',
            left: { text: 'Et', unit: 'backbone' },
            right: { text: 'Ph', unit: 'incoming' },
            top: { text: 'N', unit: 'reagent', bond: 'double', charge: '-' },
            subLabel: 'Repels 2nd Ph⁻!',
            subLabelUnit: 'reagent',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'ph' }, to: { item: 2, anchor: 'cNit' }, bend: 'down' },
          { from: { item: 2, anchor: 'cnPi' }, to: { item: 2, anchor: 'nNit' }, bend: 'up' },
        ],
        shortCaption:
          'Unlike esters, C≡N has no leaving group: the anionic =N⁻MgBr⁺ salt electrostatically blocks any 2nd Phᵟ⁻ attack.',
      },
      {
        id: 'we24-step2',
        stepNumber: 2,
        title: 'H₃O⁺ Quenches Excess PhMgBr & Hydrolyzes =N⁻ to C=O',
        items: [
          {
            kind: 'carbonyl',
            left: { text: 'Et', unit: 'backbone' },
            right: { text: 'Ph', unit: 'incoming' },
            top: { text: 'N', unit: 'reagent', bond: 'double', charge: '-' },
          },
          { kind: 'arrow', top: 'H₃O⁺ (hydrolysis)', topUnit: 'proton', bottom: '− NH₄⁺', bottomUnit: 'reagent' },
          {
            kind: 'carbonyl',
            left: { text: 'Et', unit: 'backbone' },
            right: { text: 'Ph', unit: 'incoming' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
            subLabel: 'Ketone isolated!',
            subLabelUnit: 'reactiveSite',
          },
        ],
        shortCaption:
          'Acidic workup destroys leftover PhMgBr FIRST, then hydrolyzes the imine cleanly into propiophenone (Ph—CO—Et).',
      },
    ],
    traceLegend: ['backbone', 'reagent', 'incoming', 'reactiveSite', 'electrons'],
  },
};

/* ============================================================================
   LESSON 2.5 — ELECTROPHILIC N/CN TRAPS & TRANSMETALLATION
   ============================================================================ */

const LESSON_2_5_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-2-5-beats',
  beats: [
    // Beat 1: 2-Step Electrophilic Amination (H₂N—Cl + 2 MeMgCl → MeNH₂ + CH₄↑)
    {
      kind: 'mechanism',
      id: 'l25-b1-amination',
      title: 'Electrophilic Amination: Chloramine (H₂N—Cl) + 2 MeMgCl',
      kicker: 'Idea 1 · Weak N—Cl Turns Nitrogen Electrophilic',
      overallReaction: {
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'H₂N', unit: 'reagent', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
              { text: 'Cl', unit: 'reactiveSite' },
            ],
          },
          { kind: 'arrow', top: '2 eq MeMgCl', topUnit: 'incoming' },
          {
            kind: 'linear',
            segments: [
              { text: 'Me', unit: 'incoming', bondAfter: 'single', bondUnit: 'reagent' },
              { text: 'NH₂', unit: 'reagent' },
            ],
          },
          { kind: 'plus' },
          { kind: 'reagent', text: 'CH₄', unit: 'proton', gasUp: true },
        ],
      },
      rows: [
        {
          id: 'l25-step1',
          stepNumber: 1,
          title: '1st MeMgCl Deprotonates Acidic N—H (1 mol CH₄↑)',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'H', unit: 'proton', anchor: 'h', bondAfter: 'single', bondUnit: 'proton', bondAnchor: 'hn' },
                { text: 'NH', unit: 'reagent', anchor: 'n', bondAfter: 'single', bondUnit: 'reactiveSite' },
                { text: 'Cl', unit: 'reactiveSite' },
              ],
            },
            { kind: 'plus' },
            { kind: 'reagent', text: 'Me', unit: 'incoming', charge: 'd-', anchor: 'me1' },
            { kind: 'arrow', top: '1st eq', topUnit: 'proton' },
            {
              kind: 'linear',
              segments: [
                { text: '⁻HN', unit: 'reagent', bondAfter: 'single', bondUnit: 'reactiveSite' },
                { text: 'Cl', unit: 'reactiveSite' },
              ],
            },
            { kind: 'plus' },
            { kind: 'reagent', text: 'CH₄', unit: 'proton', gasUp: true },
          ],
          curvedArrows: [
            { from: { item: 2, anchor: 'me1' }, to: { item: 0, anchor: 'h' }, bend: 'up' },
            { from: { item: 0, anchor: 'hn' }, to: { item: 0, anchor: 'n' }, bend: 'down' },
          ],
          shortCaption:
            'Because H₂N—Cl carries acidic N—H protons, 1 equivalent of MeMgCl is consumed immediately as CH₄↑.',
        },
        {
          id: 'l25-step2',
          stepNumber: 2,
          title: '2nd MeMgCl Displaces Cl⁻ at Electrophilic N → Me—NH₂',
          items: [
            { kind: 'reagent', text: 'Me', unit: 'incoming', charge: 'd-', lonePair: 'right', anchor: 'me2' },
            { kind: 'plus' },
            {
              kind: 'linear',
              segments: [
                { text: 'H₂N', unit: 'reagent', anchor: 'n2', bondAfter: 'cleave', bondUnit: 'reactiveSite', bondAnchor: 'ncl' },
                { text: 'Cl', unit: 'reactiveSite', anchor: 'cl2' },
              ],
            },
            { kind: 'arrow', top: 'Sₙ2 at N', topUnit: 'incoming' },
            {
              kind: 'linear',
              segments: [
                { text: 'Me', unit: 'incoming', bondAfter: 'single', bondUnit: 'reagent' },
                { text: 'NH₂', unit: 'reagent' },
              ],
              subLabel: '1° Amine',
            },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'me2' }, to: { item: 2, anchor: 'n2' }, bend: 'down' },
            { from: { item: 2, anchor: 'ncl' }, to: { item: 2, anchor: 'cl2' }, bend: 'up' },
          ],
          shortCaption:
            'Electronegative —Cl / —OEt / —OPh leaves cleanly during Sₙ2 at nitrogen, installing —NH₂ onto carbon.',
        },
      ],
      traceLegend: ['reagent', 'reactiveSite', 'incoming', 'proton', 'electrons'],
    },

    // Beat 2: Compare Cyanogen (NC—CN) 1:1 vs 2:1
    {
      kind: 'compare',
      id: 'l25-b2-cyanogen',
      title: 'Cyanogen (N≡C—C≡N): 1 eq vs. 2 eq CH₃MgCl',
      kicker: 'Idea 2 · CN⁻ Leaves Like a Halide First',
      branches: [
        {
          id: 'l25-br-1eq',
          title: '1 : 1 Ratio (Pseudohalide Sₙ2)',
          reagentTag: '− MgCl(CN)',
          verdict: 'favored',
          verdictLabel: 'Me—C≡N',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'NC', unit: 'reagent', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
                { text: 'CN', unit: 'reactiveSite' },
              ],
            },
            { kind: 'arrow', top: '1 eq Me⁻', topUnit: 'incoming' },
            {
              kind: 'linear',
              segments: [
                { text: 'Me', unit: 'incoming', bondAfter: 'single', bondUnit: 'reagent' },
                { text: 'C≡N', unit: 'reagent' },
              ],
              subLabel: 'Acetonitrile',
            },
          ],
          shortNote: '1st eq displaces CN⁻ cleanly to form a nitrile.',
        },
        {
          id: 'l25-br-2eq',
          title: '2 : 1 Ratio + H₃O⁺',
          reagentTag: 'Nitrile → Ketone',
          verdict: 'alt',
          verdictLabel: 'Me₂C=O',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'Me', unit: 'incoming', bondAfter: 'single', bondUnit: 'reagent' },
                { text: 'C≡N', unit: 'reagent' },
              ],
            },
            { kind: 'arrow', top: '2nd Me⁻', topUnit: 'incoming', bottom: 'H₃O⁺', bottomUnit: 'proton' },
            {
              kind: 'carbonyl',
              left: { text: 'Me', unit: 'incoming' },
              right: { text: 'Me', unit: 'incoming' },
              top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
              subLabel: 'Acetone',
            },
          ],
          shortNote: '2nd eq adds across C≡N → imine salt → acetone on workup.',
        },
      ],
      shortCaption:
        '1 eq MeMgCl displaces CN⁻ from cyanogen to give Me—C≡N; a 2nd eq converts that nitrile into acetone after H₃O⁺.',
    },

    // Beat 3: Metal-Halide Transmetallation Valence Ladder
    {
      kind: 'ladder',
      id: 'l25-b3-transmetallation',
      title: 'Transmetallation: Match Valence n of Less Electropositive MClₙ',
      kicker: 'Idea 3 · Driven by Stable MgCl₂ Salt',
      mode: 'ranked',
      directionLabel: 'Higher metal valence (more Me groups transferred) → Lower',
      rungs: [
        {
          id: 'l25-r-sn',
          molecule: {
            kind: 'linear',
            fontSize: 16,
            segments: [
              { text: 'Me₄', unit: 'incoming' },
              { text: 'Sn', unit: 'reagent' },
            ],
          },
          label: 'SnCl₄ / PbCl₄ + 4 MeMgCl',
          metric: 'n = 4 (R₄M)',
          strength: 96,
          tone: 'incoming',
          highlight: true,
          note: 'Tetramethyltin / Tetraethyllead',
        },
        {
          id: 'l25-r-zn',
          molecule: {
            kind: 'linear',
            fontSize: 16,
            segments: [
              { text: 'Me₂', unit: 'incoming' },
              { text: 'Zn', unit: 'reagent' },
            ],
          },
          label: 'ZnCl₂ / CdCl₂ + 2 MeMgCl',
          metric: 'n = 2 (R₂M)',
          strength: 62,
          tone: 'reagent',
          note: 'Builds softer R₂Cd / R₂Zn reagents',
        },
        {
          id: 'l25-r-cu',
          molecule: {
            kind: 'linear',
            fontSize: 16,
            segments: [
              { text: 'Me', unit: 'incoming' },
              { text: 'Cu', unit: 'reagent' },
            ],
          },
          label: 'CuCl + MeMgCl',
          metric: 'n = 1 (RCu)',
          strength: 38,
          tone: 'backbone',
          note: 'With 2 eq → R₂Cu⁻ (Gilman cuprate)',
        },
      ],
      shortCaption:
        'More electropositive Mg transfers alkyl groups onto Sn, Pb, Zn, Cd, or Cu until every Cl is replaced by R (forming stable MgCl₂).',
    },
  ],
};

const WE_2_5_VISUAL: WorkedExampleVisualStageSpec = {
  id: 'we-2-5',
  lockedVisual: {
    kind: 'transformation',
    id: 'we25-locked',
    title: 'HSAB Enone Selectivity: Cyclohex-2-en-1-one',
    kicker: 'Hard 1,2-Attack vs. Soft 1,4-Conjugate Attack',
    items: [
      {
        kind: 'ring',
        size: 6,
        doubleEdges: [1],
        substituents: [{ vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' }],
        subLabel: 'α,β-Enone (C1 vs C3)',
      },
      {
        kind: 'arrow',
        top: 'MeMgBr  vs.  Me₂CuLi',
        topUnit: 'incoming',
        bottom: 'then H₃O⁺',
        bottomUnit: 'proton',
      },
      {
        kind: 'masked',
        label: '1,2 or 1,4 Product ?',
        subLabel: 'Decide below',
      },
    ],
    shortCaption:
      'Compare hard C1 (C=O) vs. soft C3 (β-alkene) and decide which organometallic reagent gives 1,4-conjugate addition.',
  },
  unlockedVisual: {
    kind: 'compare',
    id: 'we25-unlocked',
    title: 'HSAB Split: Hard MeMgBr (1,2) vs. Soft Me₂CuLi (1,4)',
    kicker: 'Direct vs. Conjugate Addition',
    branches: [
      {
        id: 'we25-br-12',
        title: 'Hard MeMgBr → 1,2-Addition',
        reagentTag: 'Hits hard C1=O',
        verdict: 'alt',
        verdictLabel: 'Allylic 3° OH',
        items: [
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [1],
            substituents: [{ vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' }],
          },
          { kind: 'arrow', top: 'MeMgBr', topUnit: 'incoming', bottom: 'H₃O⁺', bottomUnit: 'proton' },
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [1],
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 5, label: 'Me', unit: 'incoming' },
            ],
          },
        ],
        shortNote: 'High ΔEN ionic C—Mg drives electrostatic attack at C1.',
      },
      {
        id: 'we25-br-14',
        title: 'Soft Me₂CuLi → 1,4-Conjugate',
        reagentTag: 'Hits soft β-C3',
        verdict: 'favored',
        verdictLabel: '3-Me-Ketone',
        items: [
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [1],
            substituents: [{ vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' }],
          },
          { kind: 'arrow', top: 'Me₂CuLi', topUnit: 'reagent', bottom: 'H₃O⁺', bottomUnit: 'proton' },
          {
            kind: 'ring',
            size: 6,
            substituents: [
              { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
              { vertex: 2, label: 'Me', unit: 'reagent' },
            ],
          },
        ],
        shortNote: 'Soft Cu—C orbital control attacks C3 → enolate → 3-Me-cyclohexanone.',
      },
    ],
    shortCaption:
      'Hard RLi / RMgX attack C1 directly (1,2 allylic alcohol); soft Gilman cuprate R₂CuLi (or RMgX + cat. CuI) attacks β-C3 (1,4 ketone).',
  },
};

/* ============================================================================
   LESSON 3.1 — LiAlH₄ & B₂H₆ ON NITROGEN GROUPS & AMIDES
   ============================================================================ */

const LESSON_3_1_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-3-1-beats',
  beats: [
    // Beat 1: LiAlH₄ Nitrogen-Group Reduction Ladder
    {
      kind: 'ladder',
      id: 'l31-b1-lah-nitrogen',
      title: 'LiAlH₄ Reduces Every Nitrogen Functional Group to an Amine',
      kicker: 'Idea 1 · Trace Where the Carbon Stays Attached',
      mode: 'ranked',
      directionLabel: 'Aliphatic Nitro / Azide → 1° Amine · Isocyanide → 2° Amine',
      rungs: [
        {
          id: 'l31-r-no2',
          molecule: {
            kind: 'linear',
            fontSize: 16,
            segments: [
              { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
              { text: 'NO₂', unit: 'reactiveSite' },
            ],
          },
          label: 'Aliphatic R—NO₂ + LAH',
          metric: '→ R—NH₂ (1°)',
          strength: 92,
          tone: 'reagent',
          highlight: true,
          note: 'Warning: Ar—NO₂ + LAH gives azobenzene Ar—N=N—Ar!',
        },
        {
          id: 'l31-r-n3',
          molecule: {
            kind: 'linear',
            fontSize: 16,
            segments: [
              { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
              { text: 'N₃', unit: 'reagent' },
            ],
          },
          label: 'Alkyl Azide R—N₃ + LAH',
          metric: '→ R—NH₂ + N₂↑',
          strength: 76,
          tone: 'incoming',
          note: 'Extrudes N₂ gas cleanly to 1° amine',
        },
        {
          id: 'l31-r-nc',
          molecule: {
            kind: 'linear',
            fontSize: 16,
            segments: [
              { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
              { text: 'N≡C', unit: 'incoming' },
            ],
          },
          label: 'Isocyanide R—N≡C + LAH',
          metric: '→ R—NH—Me (2°)',
          strength: 64,
          tone: 'proton',
          note: 'Contrast nitrile R—C≡N → R—CH₂NH₂ (1°)!',
        },
      ],
      shortCaption:
        'Count C—N connectivity: R—NO₂, R—N₃, and R—C≡N give 1° amines with LAH, whereas isocyanide R—N≡C gives a 2° N-methyl amine.',
    },

    // Beat 2: Amide Deoxygenation (C=O → CH₂, NO C—N cleavage!)
    {
      kind: 'transformation',
      id: 'l31-b2-amide-deox',
      title: 'Amide Deoxygenation: C=O Erased to —CH₂— Without Breaking C—N',
      kicker: 'Idea 2 · 1°/2°/3° Amide → Matching 1°/2°/3° Amine',
      items: [
        {
          kind: 'carbonyl',
          left: { text: 'R', unit: 'backbone' },
          right: { text: 'NR′₂', unit: 'reagent' },
          top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          subLabel: 'C—N stays intact',
        },
        {
          kind: 'arrow',
          top: 'LiAlH₄  or  B₂H₆',
          topUnit: 'reagent',
          bottom: 'then H₂O',
          bottomUnit: 'proton',
        },
        {
          kind: 'linear',
          segments: [
            { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'CH₂', unit: 'proton', bondAfter: 'single', bondUnit: 'reagent' },
            { text: 'NR′₂', unit: 'reagent' },
          ],
          subLabel: 'Matching Amine',
          subLabelUnit: 'reagent',
        },
      ],
      traceLegend: ['backbone', 'reactiveSite', 'reagent', 'proton'],
      shortCaption:
        'Unlike esters (which cleave into 2 alcohols), amides keep their C—N bond with LiAlH₄ or B₂H₆: C=O simply becomes —CH₂—.',
    },

    // Beat 3: Compare Electrophilic B₂H₆ Fast Targets vs Spared Acid Chloride
    {
      kind: 'compare',
      id: 'l31-b3-b2h6-polarity',
      title: 'Electrophilic B₂H₆ Loves Electron-Rich Groups & Spares —COCl',
      kicker: 'Idea 3 · Empty p-Orbital Flips Normal Reactivity',
      branches: [
        {
          id: 'l31-br-fast',
          title: 'Electron-Rich (Reduces Fast)',
          reagentTag: 'BH₃·THF',
          verdict: 'favored',
          verdictLabel: 'Reduced',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'COOH', unit: 'reactiveSite' },
              ],
            },
            { kind: 'arrow', top: 'B₂H₆ / THF', topUnit: 'reagent' },
            {
              kind: 'linear',
              segments: [
                { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'CH₂OH', unit: 'reagent' },
              ],
              subLabel: 'Fastest target!',
            },
          ],
          shortNote: 'Order: —COOH > Amide > Alkene > Ketone > Ester.',
        },
        {
          id: 'l31-br-spare',
          title: 'Electron-Poor Acid Chloride',
          reagentTag: 'Inert to B₂H₆!',
          verdict: 'blocked',
          verdictLabel: 'No Rxn',
          items: [
            {
              kind: 'carbonyl',
              left: { text: 'R', unit: 'backbone' },
              right: { text: 'Cl', unit: 'reactiveSite' },
              top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
            },
            { kind: 'arrow', style: 'no-reaction', top: 'B₂H₆ / THF', topUnit: 'reagent' },
            {
              kind: 'carbonyl',
              left: { text: 'R', unit: 'backbone' },
              right: { text: 'Cl', unit: 'reactiveSite' },
              top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
            },
          ],
          shortNote: 'Inductive —Cl starves C=O of electron density → B₂H₆ skips it.',
        },
      ],
      shortCaption:
        'Iconic exam flip: B₂H₆ reduces —COOH and amides rapidly while leaving acid chlorides (—COCl) and —NO₂ completely untouched.',
    },
  ],
};

const WE_3_1_VISUAL: WorkedExampleVisualStageSpec = {
  id: 'we-3-1',
  lockedVisual: {
    kind: 'transformation',
    id: 'we31-locked',
    title: 'Mild Selectivity: Ethyl 4-Oxopentanoate + NaBH₄ / EtOH',
    kicker: 'Ketone vs. Ester Ceiling',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'Me', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'CO', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
          { text: '(CH₂)₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'CO₂Et', unit: 'reagent' },
        ],
        subLabel: 'Ketone + Ester',
      },
      {
        kind: 'arrow',
        top: 'NaBH₄ / EtOH',
        topUnit: 'reagent',
        bottom: 'mild H⁻',
        bottomUnit: 'proton',
      },
      {
        kind: 'masked',
        label: 'Which C=O Reduces ?',
        subLabel: 'Decide below',
      },
    ],
    shortCaption:
      'Compare the ketone and ester against NaBH₄’s 4-group reactivity ceiling before unlocking the hydride-transfer mechanism.',
  },
  unlockedVisual: {
    kind: 'mechanism',
    id: 'we31-unlocked',
    title: 'NaBH₄ Reduces ONLY the Ketone & Spares the Ester',
    kicker: '2-Step Hydride Transfer + Protic Workup',
    overallReaction: {
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'MeCO', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
            { text: '(CH₂)₂CO₂Et', unit: 'backbone' },
          ],
        },
        { kind: 'arrow', top: 'NaBH₄ / EtOH', topUnit: 'reagent' },
        {
          kind: 'linear',
          segments: [
            { text: 'MeCH(OH)', unit: 'reagent', bondAfter: 'single', bondUnit: 'backbone' },
            { text: '(CH₂)₂CO₂Et', unit: 'backbone' },
          ],
          subLabel: 'Ester untouched',
        },
      ],
    },
    rows: [
      {
        id: 'we31-step1',
        stepNumber: 1,
        title: 'B—H⁻ Transfers to Ketone C=O (Carbon Gets H from Boron)',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'H₃B', unit: 'reagent', charge: '-', bondAfter: 'single', bondUnit: 'proton', bondAnchor: 'bh' },
              { text: 'H', unit: 'proton', anchor: 'hHyd' },
            ],
          },
          { kind: 'plus' },
          {
            kind: 'carbonyl',
            left: { text: 'Me', unit: 'backbone' },
            right: { text: '(CH₂)₂CO₂Et', unit: 'backbone' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          },
          { kind: 'arrow', top: 'H⁻ addⁿ', topUnit: 'reagent' },
          {
            kind: 'tetrahedral',
            top: { text: 'O', unit: 'reactiveSite', charge: '-' },
            left: { text: 'Me', unit: 'backbone' },
            right: { text: '(CH₂)₂CO₂Et', unit: 'backbone' },
            bottom: { text: 'H', unit: 'proton' },
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'bh' }, to: { item: 2, anchor: 'carbonylC' }, bend: 'down' },
          { from: { item: 2, anchor: 'piBond' }, to: { item: 2, anchor: 'carbonylO' }, bend: 'up' },
        ],
        shortCaption:
          'Mild BH₄⁻ transfers hydride ONLY to the ketone carbonyl; the resonance-stabilized ester —CO₂Et is ignored.',
      },
      {
        id: 'we31-step2',
        stepNumber: 2,
        title: 'EtOH Solvent Protonates Alkoxide (Oxygen Gets H from Solvent)',
        items: [
          {
            kind: 'tetrahedral',
            top: { text: 'O', unit: 'reactiveSite', charge: '-', lonePair: 'top' },
            left: { text: 'Me', unit: 'backbone' },
            right: { text: 'R′', unit: 'backbone' },
            bottom: { text: 'H', unit: 'proton' },
          },
          { kind: 'plus' },
          {
            kind: 'linear',
            segments: [
              { text: 'H', unit: 'incoming', anchor: 'hSolv', bondAfter: 'single', bondUnit: 'reactiveSite', bondAnchor: 'ohSolv' },
              { text: 'OEt', unit: 'reactiveSite', anchor: 'oet' },
            ],
          },
          { kind: 'arrow', top: 'EtOH', topUnit: 'incoming' },
          {
            kind: 'tetrahedral',
            top: { text: 'OH', unit: 'incoming' },
            left: { text: 'Me', unit: 'backbone' },
            right: { text: 'R′', unit: 'backbone' },
            bottom: { text: 'H', unit: 'proton' },
            subLabel: 'R′ = (CH₂)₂CO₂Et',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'topAtom' }, to: { item: 2, anchor: 'hSolv' }, bend: 'up' },
          { from: { item: 2, anchor: 'ohSolv' }, to: { item: 2, anchor: 'oet' }, bend: 'down' },
        ],
        shortCaption:
          'Remember for isotope tracing (NaBD₄/H₂O vs NaBH₄/D₂O): Hydride ALWAYS lands on Carbon; solvent H⁺ lands on Oxygen.',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'reagent', 'proton', 'electrons'],
  },
};

/* ============================================================================
   LESSON 3.2 — NaBH₄ SELECTIVITY: ALDEHYDES, KETONES, SUGARS & IMINES
   ============================================================================ */

const LESSON_3_2_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-3-2-beats',
  beats: [
    // Beat 1: Compare NaBH₄ 4-group ceiling vs ignored groups
    {
      kind: 'compare',
      id: 'l32-b1-nabh4-ceiling',
      title: 'The Exact 4-Group Ceiling of NaBH₄ / EtOH',
      kicker: 'Idea 1 · Surgical Mild Hydride',
      branches: [
        {
          id: 'l32-br-yes',
          title: 'Reduces Cleanly (4 Groups)',
          reagentTag: 'NaBH₄ / EtOH',
          verdict: 'favored',
          verdictLabel: 'Reacts',
          items: [
            {
              kind: 'badge',
              title: '—COCl · —CHO',
              subtitle: '→ 1° Alcohol',
              tone: 'teal',
            },
            { kind: 'plus' },
            {
              kind: 'badge',
              title: 'R₂C=O · C=N',
              subtitle: '→ 2° OH / Amine',
              tone: 'teal',
            },
          ],
          shortNote: 'Top 4 most electrophilic polar π-bonds reduce cleanly.',
        },
        {
          id: 'l32-br-no',
          title: 'Spares Completely',
          reagentTag: 'Zero reaction',
          verdict: 'blocked',
          verdictLabel: 'Intact',
          items: [
            {
              kind: 'badge',
              title: '—COOR′ · —COOH',
              subtitle: 'Need LiBH₄ / LAH',
              tone: 'crimson',
            },
            { kind: 'plus' },
            {
              kind: 'badge',
              title: '—CONH₂ · —CN · C=C',
              subtitle: 'Untouched',
              tone: 'crimson',
            },
          ],
          shortNote: 'Swap Na⁺ → Li⁺ (LiBH₄) to extend reach to esters too.',
        },
      ],
      shortCaption:
        'NaBH₄ reduces ONLY —COCl, —CHO, ketones, and imines; it spares esters, carboxylic acids, amides, nitriles, and alkenes.',
    },

    // Beat 2: Sugar Reduction Contrast (D-Glucose 1 alditol vs D-Fructose 2 C2-epimers)
    {
      kind: 'compare',
      id: 'l32-b2-sugars',
      title: 'D-Glucose vs. D-Fructose with NaBH₄',
      kicker: 'Idea 2 · Aldose (1 Product) vs. Ketose (2 Epimers!)',
      branches: [
        {
          id: 'l32-br-gluc',
          title: 'D-Glucose (C1 —CHO)',
          reagentTag: 'No new chiral center',
          verdict: 'alt',
          verdictLabel: '1 Product',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'OHC', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
                { text: '(CHOH)₄CH₂OH', unit: 'backbone' },
              ],
            },
            { kind: 'arrow', top: 'NaBH₄', topUnit: 'reagent' },
            {
              kind: 'linear',
              segments: [
                { text: 'HOCH₂', unit: 'reagent', bondAfter: 'single', bondUnit: 'backbone' },
                { text: '(CHOH)₄CH₂OH', unit: 'backbone' },
              ],
              subLabel: 'D-Sorbitol only',
            },
          ],
          shortNote: 'C1 —CH₂OH is achiral → single pure alditol (D-sorbitol).',
        },
        {
          id: 'l32-br-fruc',
          title: 'D-Fructose (C2 C=O)',
          reagentTag: 'New C2* created!',
          verdict: 'favored',
          verdictLabel: '2 Epimers',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'HOCH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'CO', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'R*', unit: 'backbone' },
              ],
            },
            { kind: 'arrow', top: 'NaBH₄', topUnit: 'reagent' },
            {
              kind: 'linear',
              segments: [
                { text: 'HOCH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'CH(OH)', unit: 'incoming', chiralStar: true, bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'R*', unit: 'backbone' },
              ],
              subLabel: 'Sorbitol + Mannitol',
              subLabelUnit: 'proton',
            },
          ],
          shortNote: 'Planar C2 attacked from both faces → pair of C2-epimers.',
        },
      ],
      shortCaption:
        'Reducing C1 —CHO of D-glucose gives 1 alditol (D-sorbitol); reducing C2 C=O of D-fructose creates a new C2* center (D-sorbitol + D-mannitol).',
    },

    // Beat 3: Imine Reduction Transformation
    {
      kind: 'transformation',
      id: 'l32-b3-imine',
      title: 'NaBH₄ Reduces Polar Imines (C=N) Cleanly to 2° Amines',
      kicker: 'Idea 3 · Reductive Amination Step',
      items: [
        {
          kind: 'carbonyl',
          left: { text: 'R', unit: 'backbone' },
          right: { text: 'R', unit: 'backbone' },
          top: { text: 'N—R′', unit: 'reagent', bond: 'double' },
          subLabel: 'Imine (Schiff base)',
        },
        {
          kind: 'arrow',
          top: 'NaBH₄ / EtOH',
          topUnit: 'reagent',
          bottom: 'H⁻ + H⁺',
          bottomUnit: 'proton',
        },
        {
          kind: 'tetrahedral',
          top: { text: 'NHR′', unit: 'reagent' },
          left: { text: 'R', unit: 'backbone' },
          right: { text: 'R', unit: 'backbone' },
          bottom: { text: 'H', unit: 'proton' },
          subLabel: '2° Amine',
          subLabelUnit: 'reagent',
        },
      ],
      traceLegend: ['backbone', 'reagent', 'proton'],
      shortCaption:
        'Because C=N mimics C=O polarity, NaBH₄/EtOH reduces imines right alongside ketones to yield clean secondary amines.',
    },
  ],
};

const WE_3_2_VISUAL: WorkedExampleVisualStageSpec = {
  id: 'we-3-2',
  lockedVisual: {
    kind: 'transformation',
    id: 'we32-locked',
    title: 'The Cinnamaldehyde Exception: Ph—CH=CH—CHO + LiAlH₄',
    kicker: 'Does Conjugated C=C Survive LiAlH₄?',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'Ph', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'CH', unit: 'incoming', bondAfter: 'double', bondUnit: 'incoming' },
          { text: 'CH', unit: 'incoming', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'CHO', unit: 'reactiveSite' },
        ],
        subLabel: 'Cinnamaldehyde',
      },
      {
        kind: 'arrow',
        top: '(1) LiAlH₄ / THF',
        topUnit: 'reagent',
        bottom: '(2) H₃O⁺',
        bottomUnit: 'proton',
      },
      {
        kind: 'masked',
        label: 'Allylic or Saturated ?',
        subLabel: 'Decide below',
      },
    ],
    shortCaption:
      'LiAlH₄ normally ignores isolated alkenes — decide what happens when C=C sits between BOTH a phenyl ring and —CHO.',
  },
  unlockedVisual: {
    kind: 'compare',
    id: 'we32-unlocked',
    title: 'Cinnamaldehyde Split: NaBH₄ (C=C Intact) vs. LiAlH₄ (Both Reduced!)',
    kicker: 'Classic Cinnamyl Exception',
    branches: [
      {
        id: 'we32-br-sbh',
        title: 'NaBH₄ / EtOH (Selective)',
        reagentTag: 'C=C survives',
        verdict: 'alt',
        verdictLabel: 'Cinnamyl OH',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'PhCH=CH', unit: 'incoming', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'CHO', unit: 'reactiveSite' },
            ],
          },
          { kind: 'arrow', top: 'NaBH₄', topUnit: 'reagent' },
          {
            kind: 'linear',
            segments: [
              { text: 'PhCH=CH', unit: 'incoming', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'CH₂OH', unit: 'reagent' },
            ],
            subLabel: 'C=C intact',
          },
        ],
        shortNote: 'Mild NaBH₄ reduces only —CHO to give cinnamyl alcohol.',
      },
      {
        id: 'we32-br-lah',
        title: 'LiAlH₄ / THF (Exception!)',
        reagentTag: 'Both C=O & C=C',
        verdict: 'favored',
        verdictLabel: 'Saturated OH',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'PhCH=CH', unit: 'incoming', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'CHO', unit: 'reactiveSite' },
            ],
          },
          { kind: 'arrow', top: 'LiAlH₄ / H₃O⁺', topUnit: 'reactiveSite' },
          {
            kind: 'linear',
            segments: [
              { text: 'Ph(CH₂)₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'CH₂OH', unit: 'reactiveSite' },
            ],
            subLabel: '3-Ph-propan-1-ol',
            subLabelUnit: 'reactiveSite',
          },
        ],
        shortNote: 'Phenyl + C=O conjugation enables Al-chelate reduction of C=C too!',
      },
    ],
    shortCaption:
      'Isolated alkenes survive LiAlH₄ untouched, EXCEPT cinnamyl systems (Ph—CH=CH—C=O) which reduce completely to Ph—(CH₂)₃—OH.',
  },
};

/* ============================================================================
   LESSON 3.3 — ALL 5 REAGENTS HEAD-TO-HEAD ON ALDEHYDES & KETONES
   ============================================================================ */

const LESSON_3_3_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-3-3-beats',
  beats: [
    // Beat 1: Flagship Interactive 5-Reagent Selectivity Matrix!
    {
      kind: 'ladder',
      id: 'l33-b1-five-reagent-matrix',
      title: 'Master 5-Reagent Chemoselectivity Matrix',
      kicker: 'Idea 1 · Tap Any Reagent to Inspect All 6 Targets',
      mode: 'matrix',
      reagents: [
        { id: 'rmgx', label: 'MeMgBr', subLabel: 'Adds +1C', tone: 'incoming' },
        { id: 'lah', label: 'LiAlH₄', subLabel: 'Strong H⁻', tone: 'reactiveSite' },
        { id: 'nabh4', label: 'NaBH₄', subLabel: 'Mild 4-grp', tone: 'reagent' },
        { id: 'dibal', label: 'DIBAL-H', subLabel: '−78 °C', tone: 'proton' },
        { id: 'b2h6', label: 'B₂H₆', subLabel: 'Electrophilic', tone: 'backbone' },
      ],
      targets: [
        {
          id: 'm33-ald',
          molecule: {
            kind: 'linear',
            fontSize: 15.5,
            segments: [
              { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'CHO', unit: 'reactiveSite' },
            ],
          },
          label: 'Aldehyde',
          outcomes: {
            rmgx: { status: 'reacts', productLabel: '2° Alcohol (+Me)' },
            lah: { status: 'reacts', productLabel: '1° Alcohol (RCH₂OH)' },
            nabh4: { status: 'reacts', productLabel: '1° Alcohol (RCH₂OH)' },
            dibal: { status: 'reacts', productLabel: '1° Alcohol (RCH₂OH)' },
            b2h6: { status: 'reacts', productLabel: '1° Alcohol (RCH₂OH)' },
          },
        },
        {
          id: 'm33-ket',
          molecule: {
            kind: 'linear',
            fontSize: 15.5,
            segments: [
              { text: 'R₂', unit: 'backbone' },
              { text: 'C=O', unit: 'reactiveSite' },
            ],
          },
          label: 'Ketone',
          outcomes: {
            rmgx: { status: 'reacts', productLabel: '3° Alcohol (+Me)' },
            lah: { status: 'reacts', productLabel: '2° Alcohol' },
            nabh4: { status: 'reacts', productLabel: '2° Alcohol' },
            dibal: { status: 'reacts', productLabel: '2° Alcohol' },
            b2h6: { status: 'reacts', productLabel: '2° Alcohol' },
          },
        },
        {
          id: 'm33-cocl',
          molecule: {
            kind: 'linear',
            fontSize: 15.5,
            segments: [
              { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'COCl', unit: 'reactiveSite' },
            ],
          },
          label: 'Acid Chloride',
          outcomes: {
            rmgx: { status: 'reacts', productLabel: '3° OH (2 eq Me)' },
            lah: { status: 'reacts', productLabel: '1° Alcohol' },
            nabh4: { status: 'reacts', productLabel: '1° Alcohol' },
            dibal: { status: 'partial', productLabel: 'Aldehyde (RCHO)!' },
            b2h6: { status: 'inert', productLabel: 'NO REACTION!' },
          },
        },
        {
          id: 'm33-ester',
          molecule: {
            kind: 'linear',
            fontSize: 15.5,
            segments: [
              { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'COOMe', unit: 'reactiveSite' },
            ],
          },
          label: 'Ester',
          outcomes: {
            rmgx: { status: 'reacts', productLabel: '3° OH (2 eq Me)' },
            lah: { status: 'reacts', productLabel: 'RCH₂OH + MeOH' },
            nabh4: { status: 'inert', productLabel: 'NO REACTION!' },
            dibal: { status: 'partial', productLabel: 'Aldehyde (RCHO)!' },
            b2h6: { status: 'partial', productLabel: 'Very slow (spared)' },
          },
        },
        {
          id: 'm33-cooh',
          molecule: {
            kind: 'linear',
            fontSize: 15.5,
            segments: [
              { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'COOH', unit: 'proton' },
            ],
          },
          label: 'Carboxylic Acid',
          outcomes: {
            rmgx: { status: 'partial', productLabel: 'RCOO⁻ + CH₄↑' },
            lah: { status: 'reacts', productLabel: '1° Alcohol' },
            nabh4: { status: 'inert', productLabel: 'NO REACTION!' },
            dibal: { status: 'inert', productLabel: 'Spared (1 eq −78°C)' },
            b2h6: { status: 'reacts', productLabel: '1° OH (FASTEST!)' },
          },
        },
        {
          id: 'm33-cn',
          molecule: {
            kind: 'linear',
            fontSize: 15.5,
            segments: [
              { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'C≡N', unit: 'reagent' },
            ],
          },
          label: 'Nitrile',
          outcomes: {
            rmgx: { status: 'partial', productLabel: 'Ketone (RCOMe)' },
            lah: { status: 'reacts', productLabel: '1° Amine (RCH₂NH₂)' },
            nabh4: { status: 'inert', productLabel: 'NO REACTION!' },
            dibal: { status: 'partial', productLabel: 'Aldehyde (RCHO)!' },
            b2h6: { status: 'reacts', productLabel: '1° Amine (RCH₂NH₂)' },
          },
        },
      ],
      shortCaption:
        'All 4 hydrides agree on simple aldehydes/ketones — tap across the 5 tabs to spot the exact split on —COCl, esters, —COOH, and nitriles!',
    },

    // Beat 2: γ-Keto Acid competition (NaBH₄/DIBAL-H vs LAH/B₂H₆)
    {
      kind: 'compare',
      id: 'l33-b2-keto-acid',
      title: 'Competing γ-Keto Acid: Spare —COOH vs. Reduce Both',
      kicker: 'Idea 2 · Bifunctional Filter',
      branches: [
        {
          id: 'l33-br-spare',
          title: 'NaBH₄ or 1 eq DIBAL-H',
          reagentTag: 'Spares —COOH',
          verdict: 'favored',
          verdictLabel: 'γ-Hydroxy Acid',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'PhCO', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
                { text: '(CH₂)₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'COOH', unit: 'proton' },
              ],
            },
            { kind: 'arrow', top: 'NaBH₄', topUnit: 'reagent' },
            {
              kind: 'linear',
              segments: [
                { text: 'PhCH(OH)', unit: 'reagent', bondAfter: 'single', bondUnit: 'backbone' },
                { text: '(CH₂)₂COOH', unit: 'proton' },
              ],
            },
          ],
          shortNote: 'Only ketone reduces; —COOH stays completely intact.',
        },
        {
          id: 'l33-br-both',
          title: 'LiAlH₄ or Excess B₂H₆',
          reagentTag: 'Hits BOTH groups',
          verdict: 'alt',
          verdictLabel: '1,4-Diol',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'PhCO', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
                { text: '(CH₂)₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'COOH', unit: 'proton' },
              ],
            },
            { kind: 'arrow', top: 'LAH / B₂H₆', topUnit: 'reactiveSite' },
            {
              kind: 'linear',
              segments: [
                { text: 'PhCH(OH)', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
                { text: '(CH₂)₃OH', unit: 'reactiveSite' },
              ],
            },
          ],
          shortNote: 'Both ketone and acid reduce all the way to 1,4-diol.',
        },
      ],
      shortCaption:
        'Use NaBH₄ (or 1 eq cold DIBAL-H) to reduce a ketone in the presence of —COOH; LiAlH₄ and excess B₂H₆ reduce both to a diol.',
    },

    // Beat 3: Substituted Cyclohexanone Stereochemistry (C3 chiral diastereomers vs C4 achiral mirror plane)
    {
      kind: 'compare',
      id: 'l33-b3-ring-stereo',
      title: 'Stereochemistry on Substituted Cyclohexanones',
      kicker: 'Idea 3 · Diastereomers vs. C1–C4 Mirror Plane',
      branches: [
        {
          id: 'l33-br-c3',
          title: '3-Methylcyclohexanone',
          reagentTag: 'Fixed C3* + new C1*',
          verdict: 'favored',
          verdictLabel: 'Chiral Diast.',
          items: [
            {
              kind: 'ring',
              size: 6,
              substituents: [
                { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
                { vertex: 2, label: 'Me', unit: 'backbone', bond: 'dash' },
              ],
            },
            { kind: 'arrow', top: 'MeMgBr', topUnit: 'incoming' },
            {
              kind: 'ring',
              size: 6,
              substituents: [
                { vertex: 0, label: 'OH/Me', unit: 'incoming' },
                { vertex: 2, label: 'Me', unit: 'backbone', bond: 'dash' },
              ],
            },
          ],
          shortNote: 'Top/bottom attack creates chiral cis & trans DIASTEREOMERS.',
        },
        {
          id: 'l33-br-c4',
          title: '4-Methylcyclohexanone',
          reagentTag: 'C1–C4 mirror plane',
          verdict: 'alt',
          verdictLabel: 'Achiral Diast.',
          items: [
            {
              kind: 'ring',
              size: 6,
              substituents: [
                { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
                { vertex: 3, label: 'Me', unit: 'backbone', bond: 'wedge' },
              ],
            },
            { kind: 'arrow', top: 'NaBH₄', topUnit: 'reagent' },
            {
              kind: 'ring',
              size: 6,
              substituents: [
                { vertex: 0, label: 'OH', unit: 'reagent' },
                { vertex: 3, label: 'Me', unit: 'backbone', bond: 'wedge' },
              ],
            },
          ],
          shortNote: 'Mirror plane through C1–C4 makes cis & trans isomers achiral!',
        },
      ],
      shortCaption:
        'Attacking a planar C=O when a fixed stereocenter already exists gives diastereomers (never enantiomers); C4-substituted rings have a mirror plane.',
    },
  ],
};

const WE_3_3_VISUAL: WorkedExampleVisualStageSpec = {
  id: 'we-3-3',
  lockedVisual: {
    kind: 'transformation',
    id: 'we33-locked',
    title: 'Acid vs. Ester Showdown: HOOC—(CH₂)₄—COOMe',
    kicker: 'Reduce ONLY —COOH While Sparing the Ester',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'HOOC', unit: 'proton', bondAfter: 'single', bondUnit: 'backbone' },
          { text: '(CH₂)₄', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'COOMe', unit: 'incoming' },
        ],
        subLabel: 'Acid + Ester',
      },
      {
        kind: 'arrow',
        top: 'B₂H₆  vs.  LiBH₄',
        topUnit: 'reagent',
      },
      {
        kind: 'masked',
        label: 'Which Reagent Wins ?',
        subLabel: 'Decide below',
      },
    ],
    shortCaption:
      'Decide whether electrophilic B₂H₆ or nucleophilic LiBH₄ selectively reduces —COOH over the methyl ester.',
  },
  unlockedVisual: {
    kind: 'compare',
    id: 'we33-unlocked',
    title: 'Opposite Twins: B₂H₆ (Acid First) vs. LiBH₄ (Ester First)',
    kicker: 'Electrophilic vs. Nucleophilic Boron Hydrides',
    branches: [
      {
        id: 'we33-br-b2h6',
        title: 'B₂H₆ / THF (Electrophilic)',
        reagentTag: 'Targets —COOH!',
        verdict: 'favored',
        verdictLabel: 'Acid Reduced',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'HOOC', unit: 'proton', bondAfter: 'single', bondUnit: 'backbone' },
              { text: '(CH₂)₄COOMe', unit: 'incoming' },
            ],
          },
          { kind: 'arrow', top: 'B₂H₆', topUnit: 'reagent' },
          {
            kind: 'linear',
            segments: [
              { text: 'HOCH₂', unit: 'reagent', bondAfter: 'single', bondUnit: 'backbone' },
              { text: '(CH₂)₄COOMe', unit: 'incoming' },
            ],
            subLabel: 'Ester spared!',
            subLabelUnit: 'incoming',
          },
        ],
        shortNote: 'Lewis-acidic BH₃ coordinates electron-rich —COOH first.',
      },
      {
        id: 'we33-br-libh4',
        title: 'LiBH₄ / THF (Nucleophilic)',
        reagentTag: 'Targets Ester!',
        verdict: 'alt',
        verdictLabel: 'Ester Reduced',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'HOOC', unit: 'proton', bondAfter: 'single', bondUnit: 'backbone' },
              { text: '(CH₂)₄COOMe', unit: 'incoming' },
            ],
          },
          { kind: 'arrow', top: 'LiBH₄', topUnit: 'incoming' },
          {
            kind: 'linear',
            segments: [
              { text: 'HOOC(CH₂)₄', unit: 'proton', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'CH₂OH', unit: 'incoming' },
            ],
            subLabel: '—COOH spared!',
            subLabelUnit: 'proton',
          },
        ],
        shortNote: 'Stronger than NaBH₄: hits ester cleanly while sparing —COOH.',
      },
    ],
    shortCaption:
      'Memorize these mirror-image boron reagents: B₂H₆ reduces —COOH over ester (and spares —COCl/—NO₂), while LiBH₄ reduces ester over —COOH.',
  },
};

/* ============================================================================
   REGISTRATION
   ============================================================================ */

export function registerUnit2And3LessonsA(): void {
  registerLessonBeatVisuals({
    '2-3': LESSON_2_3_BEATS,
    '2-4': LESSON_2_4_BEATS,
    '2-5': LESSON_2_5_BEATS,
    '3-1': LESSON_3_1_BEATS,
    '3-2': LESSON_3_2_BEATS,
    '3-3': LESSON_3_3_BEATS,
  });

  registerVisualWorkedExamples({
    'we-2-3': WE_2_3_VISUAL,
    'we-2-4': WE_2_4_VISUAL,
    'we-2-5': WE_2_5_VISUAL,
    'we-3-1': WE_3_1_VISUAL,
    'we-3-2': WE_3_2_VISUAL,
    'we-3-3': WE_3_3_VISUAL,
  });
}
