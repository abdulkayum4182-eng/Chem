/**
 * Pilot Unit 1.1 Need-Based 5-Archetype Visual Specs (Design Gate 1):
 *  - Concept Lesson 1.1 (`1-1`): 3 per-beat visuals using `transformation` → `compare` → `ladder`
 *  - Guided Worked Example 1.1 (`we-1-1`): unspoiled `lockedVisual` (`transformation`) + `unlockedVisual` (`mechanism`)
 *  - 5 Pilot MCQ Solutions (`q36-sol`, `q80-sol`, `q82-sol`, `q39-sol`, `q40-sol`) spanning all 5 archetypes
 *    (`mechanism`, `compare`, `transformation`, and real skeletal `gallery` with chiral (*) stars).
 *
 * Every curved arrow connects drawn atoms/bonds/lone pairs ONLY (zero floating arrow-text launches).
 * Every color encodes a true semantic chemical role (`backbone`, `reactiveSite`, `reagent`, `incoming`, `proton`).
 */

import {
  registerLessonBeatVisuals,
  registerMcqVisuals,
  registerVisualWorkedExamples,
} from '../mechanismRegistry';
import type {
  ChemVisualSpec,
  LessonBeatsVisualSpec,
  WorkedExampleVisualStageSpec,
} from '../mechanismTypes';

/* ============================================================================
   CONCEPT LESSON 1.1: GRIGNARD FOUNDATIONS (3 PER-BEAT NEED-BASED ARCHETYPES)
   ============================================================================ */

const LESSON_1_1_BEATS: LessonBeatsVisualSpec = {
  id: '1-1',
  beats: [
    // Beat 1: Umpolung (Polarity Reversal) — Transformation + Dipole Vectors (Zero fake curved arrows!)
    {
      kind: 'transformation',
      id: 'l11-b1-umpolung',
      title: 'Polarity Flip (Umpolung) by Magnesium Insertion',
      kicker: 'Polarity Flip · Umpolung',
      items: [
        {
          kind: 'linear',
          segments: [
            {
              text: 'R',
              unit: 'backbone',
              charge: 'd+',
              bondAfter: 'single',
              bondUnit: 'reactiveSite',
              anchor: 'rC',
            },
            {
              text: 'X',
              unit: 'reactiveSite',
              charge: 'd-',
              anchor: 'xAtom',
            },
          ],
          subLabel: 'Electrophilic C',
        },
        {
          kind: 'arrow',
          top: 'Mg / dry Et₂O',
          topUnit: 'reagent',
          bottom: 'insertion',
          bottomUnit: 'reagent',
        },
        {
          kind: 'linear',
          segments: [
            {
              text: 'R',
              unit: 'incoming',
              charge: 'd-',
              bondAfter: 'single',
              bondUnit: 'reagent',
              anchor: 'rFlip',
            },
            {
              text: 'MgX',
              unit: 'reagent',
              charge: 'd+',
              anchor: 'mgEnd',
            },
          ],
          subLabel: 'Nucleophilic Cᵟ⁻',
          subLabelUnit: 'incoming',
        },
      ],
      dipoles: [
        {
          item: 0,
          fromAnchor: 'rC',
          toAnchor: 'xAtom',
          label: 'C δ⁺ → X δ⁻',
          tone: 'reactiveSite',
        },
        {
          item: 2,
          fromAnchor: 'mgEnd',
          toAnchor: 'rFlip',
          label: 'C δ⁻ ← Mg δ⁺',
          tone: 'incoming',
        },
      ],
      traceLegend: [
        { id: 'backbone', label: 'Electrophilic R', formulaTag: 'Rᵟ⁺' },
        { id: 'reactiveSite', label: 'Halide X', formulaTag: '—X' },
        { id: 'reagent', label: 'Mg / Et₂O', formulaTag: 'Mg⁰' },
        { id: 'incoming', label: 'Carbanion R', formulaTag: 'Rᵟ⁻' },
      ],
      shortCaption:
        'Mg inserts between C and X in dry ether, flipping carbon from δ⁺ (electrophile) to δ⁻ (strong base & nucleophile).',
      detailNote:
        'Because carbon is far more electronegative than magnesium (2.55 vs 1.31), electron density shifts onto carbon. Dry Et₂O or THF donates lone pairs to stabilize Mg²⁺ without supplying acidic protons.',
      trapNote:
        'Never use water or alcohols during Grignard formation—any O—H proton destroys RMgX instantly.',
    },

    // Beat 2: Isotopic Quenching — Dual Compare with Real Atom-to-Atom Curved Arrows
    {
      kind: 'compare',
      id: 'l11-b2-quench-compare',
      title: 'Isotopic Acid–Base Quench: H₂O vs D₂O / EtOD',
      kicker: 'Acid–Base Quench · 1-for-1 Swap',
      branches: [
        {
          id: 'l11-b2-protic',
          title: 'Protic Quench (H₂O / EtOH)',
          reagentTag: 'Acidic O—H bond',
          verdict: 'favored',
          verdictLabel: 'Gives R—H',
          items: [
            {
              kind: 'linear',
              segments: [
                {
                  text: 'R',
                  unit: 'incoming',
                  charge: 'd-',
                  bondAfter: 'single',
                  bondUnit: 'reagent',
                  bondAnchor: 'cMg',
                },
                { text: 'MgBr', unit: 'reagent' },
              ],
            },
            { kind: 'plus' },
            {
              kind: 'linear',
              segments: [
                {
                  text: 'H',
                  unit: 'proton',
                  bondAfter: 'single',
                  bondUnit: 'reactiveSite',
                  anchor: 'hAtom',
                  bondAnchor: 'hOBond',
                },
                { text: 'OH', unit: 'reactiveSite', anchor: 'oh' },
              ],
            },
            { kind: 'arrow', top: 'fast', topUnit: 'proton' },
            {
              kind: 'linear',
              segments: [
                { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'proton' },
                { text: 'H', unit: 'proton' },
              ],
              subLabel: 'Alkane R—H',
            },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'cMg' }, to: { item: 2, anchor: 'hAtom' }, bend: 'up' },
            { from: { item: 2, anchor: 'hOBond' }, to: { item: 2, anchor: 'oh' }, bend: 'down' },
          ],
          shortNote: 'C—Mg bond grabs H⁺ from O—H, replacing —MgBr with —H.',
        },
        {
          id: 'l11-b2-deuteric',
          title: 'Deuteric Quench (D₂O / EtOD)',
          reagentTag: 'Acidic O—D bond only',
          verdict: 'alt',
          verdictLabel: 'Gives R—D',
          items: [
            {
              kind: 'linear',
              segments: [
                {
                  text: 'R',
                  unit: 'incoming',
                  charge: 'd-',
                  bondAfter: 'single',
                  bondUnit: 'reagent',
                  bondAnchor: 'cMg',
                },
                { text: 'MgBr', unit: 'reagent' },
              ],
            },
            { kind: 'plus' },
            {
              kind: 'linear',
              segments: [
                {
                  text: 'D',
                  unit: 'proton',
                  bondAfter: 'single',
                  bondUnit: 'reactiveSite',
                  anchor: 'dAtom',
                  bondAnchor: 'dOBond',
                },
                { text: 'OEt', unit: 'reactiveSite', anchor: 'oet' },
              ],
            },
            { kind: 'arrow', top: 'fast', topUnit: 'proton' },
            {
              kind: 'linear',
              segments: [
                { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'proton' },
                { text: 'D', unit: 'proton' },
              ],
              subLabel: 'Exact D at X site',
              subLabelUnit: 'proton',
            },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'cMg' }, to: { item: 2, anchor: 'dAtom' }, bend: 'up' },
            { from: { item: 2, anchor: 'dOBond' }, to: { item: 2, anchor: 'oet' }, bend: 'down' },
          ],
          shortNote: 'Only O—D transfers; C—H bonds on —Et never react.',
        },
      ],
      traceLegend: [
        { id: 'incoming', label: 'Carbanion Rᵟ⁻', formulaTag: 'R—MgBr' },
        { id: 'proton', label: 'Transferred H / D', formulaTag: 'H⁺ / D⁺' },
        { id: 'reactiveSite', label: 'Alkoxide / OH⁻', formulaTag: '—OEt' },
      ],
      shortCaption:
        'The basic C—Mg bond grabs only the heteroatom proton (O—H or O—D), installing H or D exactly where X sat.',
      detailNote:
        'Acid–base transfer is diffusion-controlled and involves no carbocation intermediate, so zero skeletal rearrangement occurs.',
    },

    // Beat 3: Halide Insertion Selectivity — Ranked Structural BDE Ladder + Applied Example Strip
    {
      kind: 'ladder',
      id: 'l11-b3-halide-bde-ladder',
      title: 'Halide Insertion Rate: C—I > C—Br > C—Cl >> C—F',
      kicker: 'Bond Strength Controls Selectivity',
      mode: 'ranked',
      directionLabel: 'Fastest Mg Insertion (Weakest C—X Bond First)',
      rungs: [
        {
          id: 'rung-ri',
          molecule: {
            kind: 'linear',
            segments: [
              { text: 'R', unit: 'backbone', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
              { text: 'I', unit: 'reactiveSite' },
            ],
          },
          label: 'Alkyl / Aryl Iodide',
          metric: '~234 kJ/mol',
          strength: 100,
          tone: 'reactiveSite',
          note: 'Weakest bond — inserts Mg rapidly even at low temperature.',
        },
        {
          id: 'rung-rbr',
          molecule: {
            kind: 'linear',
            segments: [
              { text: 'R', unit: 'backbone', bondAfter: 'cleave', bondUnit: 'incoming' },
              { text: 'Br', unit: 'incoming' },
            ],
          },
          label: 'Alkyl / Aryl Bromide',
          metric: '~285 kJ/mol',
          strength: 80,
          highlight: true,
          tone: 'incoming',
          note: 'Standard lab choice; reacts cleanly ahead of C—Cl with 1 eq Mg.',
        },
        {
          id: 'rung-rcl',
          molecule: {
            kind: 'linear',
            segments: [
              { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
              { text: 'Cl', unit: 'reagent' },
            ],
          },
          label: 'Alkyl / Aryl Chloride',
          metric: '~339 kJ/mol',
          strength: 46,
          tone: 'reagent',
          note: 'Stronger bond — stays intact during 1 eq Mg insertion at C—Br.',
        },
        {
          id: 'rung-rf',
          molecule: {
            kind: 'linear',
            segments: [
              { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'F', unit: 'backbone' },
            ],
          },
          label: 'Alkyl / Aryl Fluoride',
          metric: '~456 kJ/mol',
          strength: 12,
          tone: 'backbone',
          note: 'Too strong — practically inert toward Mg metal.',
        },
      ],
      exampleStrip: {
        label: 'Applied: Selective Mono-Deuteration of 1-Bromo-4-chlorobenzene',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 1, label: 'Br', unit: 'reactiveSite', bond: 'cleave' },
              { vertex: 4, label: 'Cl', unit: 'backbone' },
            ],
            subLabel: 'C—Br reacts first',
          },
          {
            kind: 'arrow',
            top: '(1) 1 eq Mg/Et₂O',
            topUnit: 'reagent',
            bottom: '(2) D₂O quench',
            bottomUnit: 'proton',
          },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 1, label: 'D', unit: 'proton' },
              { vertex: 4, label: 'Cl', unit: 'backbone' },
            ],
            subLabel: '—Cl stays intact',
            subLabelUnit: 'proton',
          },
        ],
      },
      shortCaption:
        'Mg insertion follows C—X bond weakness (I > Br > Cl >> F), so 1 eq Mg targets C—Br while leaving C—Cl untouched.',
      detailNote:
        'Students often guess C—F or C—Cl is faster because of electronegativity, but breaking the C—X bond is rate-controlling—weaker bonds insert Mg faster.',
    },
  ],
};

/* ============================================================================
   GUIDED WORKED EXAMPLE 1.1: LOCKED (UNSPOILED) + UNLOCKED (2-STEP MECHANISM)
   ============================================================================ */

const WORKED_EXAMPLE_1_1_STAGE: WorkedExampleVisualStageSpec = {
  id: 'we-1-1',
  lockedVisual: {
    kind: 'transformation',
    id: 'we-1-1-locked',
    title: 'Selective Mg Insertion on 1-Bromo-4-chlorobutane (Predict First)',
    kicker: 'Predict the Reactive Bond',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'Br', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'reactiveSite' },
          { text: '(CH₂)₄', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'Cl', unit: 'reagent' },
        ],
        subLabel: 'Two C—X bonds',
      },
      {
        kind: 'arrow',
        top: '(1) 1 eq Mg / dry THF',
        topUnit: 'reagent',
        bottom: '(2) D₂O workup',
        bottomUnit: 'proton',
      },
      {
        kind: 'masked',
        label: 'Product ?',
        subLabel: 'Decide below',
      },
    ],
    shortCaption:
      'Compare C—Br vs C—Cl bond strength and verify whether dry THF is aprotic before unlocking the pathway.',
    detailNote:
      'Dry THF coordinates Mg²⁺ via its oxygen lone pairs without donating acidic protons.',
  },

  unlockedVisual: {
    kind: 'mechanism',
    id: 'we-1-1-unlocked',
    title: 'Selective Mono-Grignard Formation at C—Br & D₂O Quench',
    overallReaction: {
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'Br', unit: 'reactiveSite', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
            { text: '(CH₂)₄', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'Cl', unit: 'backbone' },
          ],
        },
        {
          kind: 'arrow',
          top: '(1) 1 eq Mg/THF',
          topUnit: 'reagent',
          bottom: '(2) D₂O',
          bottomUnit: 'proton',
        },
        {
          kind: 'linear',
          segments: [
            { text: 'D', unit: 'proton', bondAfter: 'single', bondUnit: 'proton' },
            { text: '(CH₂)₄', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'Cl', unit: 'backbone' },
          ],
          subLabel: '1-Cl-4-D-butane',
          subLabelUnit: 'proton',
        },
      ],
    },
    traceLegend: [
      { id: 'reactiveSite', label: 'Weaker C—Br', formulaTag: '—Br' },
      { id: 'reagent', label: '1 eq Mg', formulaTag: 'Mg⁰' },
      { id: 'proton', label: 'Deuterium D₂O', formulaTag: 'D⁺' },
      { id: 'backbone', label: 'Chain + Cl', formulaTag: '(CH₂)₄Cl' },
    ],
    rows: [
      {
        id: 'we11-step1-insert',
        stepNumber: 1,
        title: '1 eq Mg Inserts Selectively into Weaker C—Br',
        items: [
          {
            kind: 'linear',
            segments: [
              {
                text: 'Br',
                unit: 'reactiveSite',
                bondAfter: 'cleave',
                bondUnit: 'reactiveSite',
                anchor: 'brAtom',
                bondAnchor: 'cbr',
              },
              {
                text: '(CH₂)₄',
                unit: 'backbone',
                bondAfter: 'single',
                bondUnit: 'backbone',
                anchor: 'c1',
              },
              { text: 'Cl', unit: 'backbone' },
            ],
          },
          { kind: 'plus' },
          {
            kind: 'reagent',
            text: 'Mg',
            unit: 'reagent',
            lonePair: 'top',
            anchor: 'mg',
            subLabel: '1 eq / THF',
          },
          { kind: 'arrow', top: 'insertion', topUnit: 'reagent' },
          {
            kind: 'linear',
            segments: [
              { text: 'BrMg', unit: 'reagent', bondAfter: 'single', bondUnit: 'reagent' },
              {
                text: '(CH₂)₄',
                unit: 'incoming',
                charge: 'd-',
                bondAfter: 'single',
                bondUnit: 'backbone',
              },
              { text: 'Cl', unit: 'backbone' },
            ],
            subLabel: 'C—Cl intact',
          },
        ],
        curvedArrows: [
          { from: { item: 2, anchor: 'lonePair' }, to: { item: 0, anchor: 'c1' }, bend: 'up' },
          { from: { item: 0, anchor: 'cbr' }, to: { item: 0, anchor: 'brAtom' }, bend: 'down' },
        ],
        shortCaption:
          'C—Br (~285 kJ/mol) breaks far faster than C—Cl (~339 kJ/mol), forming a selective C1 carbanion.',
        detailNote:
          'With only 1 equivalent of Mg supplied in dry THF, no second insertion occurs at C4—Cl.',
      },
      {
        id: 'we11-step2-quench',
        stepNumber: 2,
        title: 'D₂O Quench Locks Deuterium at C1',
        items: [
          {
            kind: 'linear',
            segments: [
              {
                text: 'BrMg',
                unit: 'reagent',
                bondAfter: 'single',
                bondUnit: 'reagent',
                bondAnchor: 'cMg',
              },
              {
                text: '(CH₂)₄',
                unit: 'incoming',
                charge: 'd-',
                bondAfter: 'single',
                bondUnit: 'backbone',
              },
              { text: 'Cl', unit: 'backbone' },
            ],
          },
          { kind: 'plus' },
          {
            kind: 'linear',
            segments: [
              {
                text: 'D',
                unit: 'proton',
                bondAfter: 'single',
                bondUnit: 'reactiveSite',
                anchor: 'dAtom',
                bondAnchor: 'dOBond',
              },
              { text: 'OD', unit: 'reactiveSite', anchor: 'od' },
            ],
          },
          { kind: 'arrow', top: 'acid–base', topUnit: 'proton' },
          {
            kind: 'linear',
            segments: [
              { text: 'D', unit: 'proton', bondAfter: 'single', bondUnit: 'proton' },
              { text: '(CH₂)₄', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'Cl', unit: 'backbone' },
            ],
            subLabel: '1-Cl-4-D-butane',
            subLabelUnit: 'proton',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'cMg' }, to: { item: 2, anchor: 'dAtom' }, bend: 'up' },
          { from: { item: 2, anchor: 'dOBond' }, to: { item: 2, anchor: 'od' }, bend: 'down' },
        ],
        shortCaption:
          'The C1—Mg bond abstracts D⁺ from D₂O, placing deuterium cleanly at C1 while keeping —Cl at C4.',
      },
    ],
  },
};

/* ============================================================================
   5 PILOT MCQ VISUAL SOLUTIONS (SPANNING ALL 5 NEED-BASED ARCHETYPES)
   ============================================================================ */

const PILOT_MCQ_VISUALS: Record<string, ChemVisualSpec> = {
  // Q36–Q38: Genuine 2-step curved-arrow acid-base quench (`mechanism`)
  'q36-sol': {
    kind: 'mechanism',
    id: 'q36-sol',
    title: 'Isotopic Quenching of Grignard Reagents (EtOH, EtOD, D₂O)',
    traceLegend: [
      { id: 'incoming', label: 'Carbanion Rᵟ⁻', formulaTag: 'R—MgBr' },
      { id: 'proton', label: 'Acidic H / D', formulaTag: 'O—H / O—D' },
      { id: 'reactiveSite', label: 'Leaving OEt⁻/OD⁻', formulaTag: '—OEt' },
    ],
    rows: [
      {
        id: 'q36-row1',
        stepNumber: 1,
        title: '(i) CH₃MgBr + EtOH  &  (ii) PhCH₂MgBr + EtOD',
        items: [
          {
            kind: 'linear',
            segments: [
              {
                text: 'PhCH₂',
                unit: 'incoming',
                charge: 'd-',
                bondAfter: 'single',
                bondUnit: 'reagent',
                bondAnchor: 'cMg',
              },
              { text: 'MgBr', unit: 'reagent' },
            ],
          },
          { kind: 'plus' },
          {
            kind: 'linear',
            segments: [
              {
                text: 'D',
                unit: 'proton',
                bondAfter: 'single',
                bondUnit: 'reactiveSite',
                anchor: 'dAtom',
                bondAnchor: 'odBond',
              },
              { text: 'OEt', unit: 'reactiveSite', anchor: 'oet' },
            ],
            subLabel: 'Only O—D is acidic',
          },
          { kind: 'arrow', top: 'acid–base', topUnit: 'proton' },
          {
            kind: 'linear',
            segments: [
              { text: 'PhCH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'proton' },
              { text: 'D', unit: 'proton' },
            ],
            subLabel: '(i) CH₄ · (ii) PhCH₂D',
            subLabelUnit: 'proton',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'cMg' }, to: { item: 2, anchor: 'dAtom' }, bend: 'up' },
          { from: { item: 2, anchor: 'odBond' }, to: { item: 2, anchor: 'oet' }, bend: 'down' },
        ],
        shortCaption:
          'Rᵟ⁻ grabs only the oxygen-bound H/D: EtOH gives CH₄, while EtOD gives PhCH₂D.',
        detailNote:
          'Non-acidic C—H bonds on the ethyl group of EtOD never react with Grignard reagents.',
      },
      {
        id: 'q36-row2',
        stepNumber: 2,
        title: '(iii) Cyclopentylmagnesium Bromide + D₂O',
        items: [
          {
            kind: 'ring',
            size: 5,
            substituents: [{ vertex: 1, label: 'MgBr', unit: 'reagent', anchor: 'mgSub' }],
            subLabel: 'c-C₅H₉MgBr',
          },
          { kind: 'plus' },
          {
            kind: 'linear',
            segments: [
              {
                text: 'D',
                unit: 'proton',
                bondAfter: 'single',
                bondUnit: 'reactiveSite',
                anchor: 'dAtom',
                bondAnchor: 'dOBond',
              },
              { text: 'OD', unit: 'reactiveSite', anchor: 'od' },
            ],
          },
          { kind: 'arrow', top: 'D₂O quench', topUnit: 'proton' },
          {
            kind: 'ring',
            size: 5,
            substituents: [{ vertex: 1, label: 'D', unit: 'proton' }],
            subLabel: 'Deuterocyclopentane',
            subLabelUnit: 'proton',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'bond1' }, to: { item: 2, anchor: 'dAtom' }, bend: 'up' },
          { from: { item: 2, anchor: 'dOBond' }, to: { item: 2, anchor: 'od' }, bend: 'down' },
        ],
        shortCaption:
          'Cyclopentyl C—Mg bond abstracts D⁺ from D₂O at the exact carbon, giving deuterocyclopentane.',
      },
    ],
  },

  // Q80–Q81: Split-pathway comparison from shared PhMgCl (`compare`)
  'q80-sol': {
    kind: 'compare',
    id: 'q80-sol',
    title: 'Hydrodechlorination (Q80) vs Mono-Deuteration (Q81) of Ph—Cl',
    kicker: 'Shared Grignard Intermediate · Split Workup',
    substrate: {
      label: 'Step 1 (Both Q80 & Q81): Anhydrous Mg Insertion into Ph—Cl',
      items: [
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [{ vertex: 1, label: 'Cl', unit: 'reactiveSite', bond: 'cleave' }],
        },
        { kind: 'arrow', top: '(1) Mg / dry Et₂O', topUnit: 'reagent' },
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [{ vertex: 1, label: 'MgCl', unit: 'reagent' }],
          subLabel: 'Phᵟ⁻—MgCl',
          subLabelUnit: 'incoming',
        },
      ],
    },
    branches: [
      {
        id: 'q80-h2o',
        title: 'Q80 · H₂O Workup',
        reagentTag: 'Protic quench',
        verdict: 'favored',
        verdictLabel: 'Benzene (Ph—H)',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 1, label: 'MgCl', unit: 'reagent' }],
          },
          { kind: 'plus' },
          {
            kind: 'linear',
            segments: [
              {
                text: 'H',
                unit: 'proton',
                bondAfter: 'single',
                bondUnit: 'reactiveSite',
                anchor: 'hAtom',
                bondAnchor: 'hOBond',
              },
              { text: 'OH', unit: 'reactiveSite', anchor: 'oh' },
            ],
          },
          { kind: 'arrow', top: 'H₂O', topUnit: 'proton' },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 1, label: 'H', unit: 'proton' }],
            subLabel: 'C₆H₆',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'bond1' }, to: { item: 2, anchor: 'hAtom' }, bend: 'up' },
          { from: { item: 2, anchor: 'hOBond' }, to: { item: 2, anchor: 'oh' }, bend: 'down' },
        ],
        shortNote: 'Phᵟ⁻ abstracts H⁺ from H₂O to yield benzene cleanly.',
      },
      {
        id: 'q81-d2o',
        title: 'Q81 · D₂O Workup',
        reagentTag: 'Deuteric quench',
        verdict: 'alt',
        verdictLabel: 'Ph—D',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 1, label: 'MgCl', unit: 'reagent' }],
          },
          { kind: 'plus' },
          {
            kind: 'linear',
            segments: [
              {
                text: 'D',
                unit: 'proton',
                bondAfter: 'single',
                bondUnit: 'reactiveSite',
                anchor: 'dAtom',
                bondAnchor: 'dOBond',
              },
              { text: 'OD', unit: 'reactiveSite', anchor: 'od' },
            ],
          },
          { kind: 'arrow', top: 'D₂O', topUnit: 'proton' },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 1, label: 'D', unit: 'proton' }],
            subLabel: 'C₆H₅D',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'bond1' }, to: { item: 2, anchor: 'dAtom' }, bend: 'up' },
          { from: { item: 2, anchor: 'dOBond' }, to: { item: 2, anchor: 'od' }, bend: 'down' },
        ],
        shortNote: 'Phᵟ⁻ abstracts D⁺ from D₂O to install one D at C1.',
      },
    ],
    shortCaption:
      'Form Ph—MgCl in anhydrous ether first, then choose H₂O for benzene (Q80) or D₂O for monodeuterobenzene (Q81).',
    trapNote:
      'Never mix Mg and H₂O/D₂O in one pot—water passivates Mg and blocks Grignard formation.',
  },

  // Q82: Two-stage selective transformation (`transformation` — zero fake floating-text arrows!)
  'q82-sol': {
    kind: 'transformation',
    id: 'q82-sol',
    title: 'Two-Stage Selective Replacement on 1-Bromo-4-chlorobenzene',
    kicker: 'Chemoselective Synthesis Sequence',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 1, label: 'Br', unit: 'reactiveSite', bond: 'cleave' },
          { vertex: 4, label: 'Cl', unit: 'reagent' },
        ],
        subLabel: 'C—Br reacts 1st',
      },
      {
        kind: 'arrow',
        top: '(1) 1 eq Mg/Et₂O',
        topUnit: 'reagent',
        bottom: '(2) D₂O',
        bottomUnit: 'proton',
      },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 1, label: 'D', unit: 'proton' },
          { vertex: 4, label: 'Cl', unit: 'reagent', bond: 'cleave' },
        ],
        subLabel: '4-Cl-C₆H₄D',
      },
      {
        kind: 'arrow',
        top: '(3) Mg / Et₂O',
        topUnit: 'reagent',
        bottom: '(4) H₂O',
        bottomUnit: 'backbone',
      },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 1, label: 'D', unit: 'proton' },
          { vertex: 4, label: 'H', unit: 'backbone' },
        ],
        subLabel: 'Pure C₆H₅D',
        subLabelUnit: 'proton',
      },
    ],
    traceLegend: [
      { id: 'reactiveSite', label: 'Weaker C—Br', formulaTag: 'Stage 1' },
      { id: 'proton', label: 'Deuterium D', formulaTag: 'D₂O' },
      { id: 'reagent', label: 'Stronger C—Cl', formulaTag: 'Stage 2' },
    ],
    shortCaption:
      'Stage 1 swaps the weaker C—Br for —D; Stage 2 inserts fresh Mg into the remaining C—Cl and quenches with H₂O.',
    detailNote:
      'Using excess Mg in Stage 1 would convert both C—Br and C—Cl into a bis-Grignard and yield undesired C₆H₄D₂.',
  },

  // Q39: Real Skeletal Isomer & Stereocenter Gallery (`gallery` — C₅H₁₀O + CH₃MgBr = 13)
  'q39-sol': {
    kind: 'gallery',
    id: 'q39-sol',
    title: 'All 7 C₅H₁₀O Carbonyls + CH₃MgBr → 13 Alcohol Stereoisomers',
    kicker: 'Isomer & Stereocenter Enumeration',
    groups: [
      {
        id: 'q39-ald',
        heading: '4 Aldehydes + CH₃MgBr → Chiral 2° Alcohols',
        subtotalLabel: '2 + 2 + 4 + 2 = 10',
        cards: [
          {
            id: 'q39-a1',
            name: 'Hexan-2-ol',
            countBadge: '2 enantiomers',
            chiralStars: 1,
            note: 'from pentanal',
            molecule: {
              kind: 'linear',
              segments: [
                { text: 'Bu', unit: 'backbone', bondAfter: 'single' },
                { text: 'CH(OH)', unit: 'reactiveSite', chiralStar: true, bondAfter: 'single' },
                { text: 'Me', unit: 'incoming' },
              ],
            },
          },
          {
            id: 'q39-a2',
            name: '4-Methylpentan-2-ol',
            countBadge: '2 enantiomers',
            chiralStars: 1,
            note: 'from 3-Me-butanal',
            molecule: {
              kind: 'linear',
              segments: [
                { text: 'iBu', unit: 'backbone', bondAfter: 'single' },
                { text: 'CH(OH)', unit: 'reactiveSite', chiralStar: true, bondAfter: 'single' },
                { text: 'Me', unit: 'incoming' },
              ],
            },
          },
          {
            id: 'q39-a3',
            name: '3-Methylpentan-2-ol',
            countBadge: '4 diastereomers',
            chiralStars: 2,
            highlight: true,
            note: '2-Me-butanal already has 1*',
            molecule: {
              kind: 'linear',
              segments: [
                { text: 'Et', unit: 'backbone', bondAfter: 'single' },
                { text: 'CH(Me)', unit: 'backbone', chiralStar: true, bondAfter: 'single' },
                { text: 'CH(OH)Me', unit: 'reactiveSite', chiralStar: true },
              ],
            },
          },
          {
            id: 'q39-a4',
            name: '3,3-Dimethylbutan-2-ol',
            countBadge: '2 enantiomers',
            chiralStars: 1,
            note: 'from pivalaldehyde',
            molecule: {
              kind: 'linear',
              segments: [
                { text: 'tBu', unit: 'backbone', bondAfter: 'single' },
                { text: 'CH(OH)', unit: 'reactiveSite', chiralStar: true, bondAfter: 'single' },
                { text: 'Me', unit: 'incoming' },
              ],
            },
          },
        ],
      },
      {
        id: 'q39-ket',
        heading: '3 Ketones + CH₃MgBr → Achiral 3° Alcohols',
        subtotalLabel: '1 + 1 + 1 = 3',
        cards: [
          {
            id: 'q39-k1',
            name: '2-Methylpentan-2-ol',
            countBadge: '1 achiral',
            note: 'two identical Me',
            molecule: {
              kind: 'tetrahedral',
              top: { text: 'OH', unit: 'reactiveSite' },
              left: { text: 'Pr', unit: 'backbone' },
              right: { text: 'Me', unit: 'incoming' },
              bottom: { text: 'Me', unit: 'backbone' },
            },
          },
          {
            id: 'q39-k2',
            name: '3-Methylpentan-3-ol',
            countBadge: '1 achiral',
            note: 'two identical Et',
            molecule: {
              kind: 'tetrahedral',
              top: { text: 'OH', unit: 'reactiveSite' },
              left: { text: 'Et', unit: 'backbone' },
              right: { text: 'Me', unit: 'incoming' },
              bottom: { text: 'Et', unit: 'backbone' },
            },
          },
          {
            id: 'q39-k3',
            name: '2,3-Dimethylbutan-2-ol',
            countBadge: '1 achiral',
            note: 'two identical Me',
            molecule: {
              kind: 'tetrahedral',
              top: { text: 'OH', unit: 'reactiveSite' },
              left: { text: 'iPr', unit: 'backbone' },
              right: { text: 'Me', unit: 'incoming' },
              bottom: { text: 'Me', unit: 'backbone' },
            },
          },
        ],
      },
    ],
    totalSummary: {
      label: 'Total Alcohol Products (C₅H₁₀O + CH₃MgBr)',
      value: '10 + 3 = 13',
      formula: '4 Aldehydes (10) + 3 Ketones (3)',
    },
    shortCaption:
      'Every C₅ aldehyde gains a chiral center (2-methylbutanal has 2* → 4 diastereomers), while all 3 ketones stay achiral.',
    trapNote:
      'Do not forget 2-methylbutanal already has a chiral center at C2, giving 2² = 4 stereoisomers instead of 2.',
  },

  // Q40: Real Skeletal Isomer & Stereocenter Gallery (`gallery` — C₆H₁₂O + CH₃MgBr = 31)
  'q40-sol': {
    kind: 'gallery',
    id: 'q40-sol',
    title: 'All 14 C₆H₁₂O Carbonyls + CH₃MgBr → 31 Alcohol Stereoisomers',
    kicker: 'Stereocenter Classification Grid',
    groups: [
      {
        id: 'q40-ald',
        heading: '8 Aldehydes + CH₃MgBr → 22 Stereoisomeric 2° Alcohols',
        subtotalLabel: '(5×2) + (3×4) = 22',
        cards: [
          {
            id: 'q40-a-achiral',
            name: '5 Achiral-Chain Aldehydes',
            countBadge: '5 × 2 = 10',
            chiralStars: 1,
            note: 'Hexanal, 4-Me, 3,3-diMe, 2,2-diMe, 3-Et',
            molecule: {
              kind: 'linear',
              segments: [
                { text: 'C₅H₁₁', unit: 'backbone', bondAfter: 'single' },
                { text: 'CH(OH)', unit: 'reactiveSite', chiralStar: true, bondAfter: 'single' },
                { text: 'Me', unit: 'incoming' },
              ],
            },
          },
          {
            id: 'q40-a-2mp',
            name: '2-Methylpentanal Product',
            countBadge: '4 diastereomers',
            chiralStars: 2,
            highlight: true,
            note: 'C2 & C3 both chiral',
            molecule: {
              kind: 'linear',
              segments: [
                { text: 'Pr', unit: 'backbone', bondAfter: 'single' },
                { text: 'CH(Me)', unit: 'backbone', chiralStar: true, bondAfter: 'single' },
                { text: 'CH(OH)Me', unit: 'reactiveSite', chiralStar: true },
              ],
            },
          },
          {
            id: 'q40-a-3mp',
            name: '3-Methylpentanal Product',
            countBadge: '4 diastereomers',
            chiralStars: 2,
            highlight: true,
            note: 'C2 & C4 both chiral',
            molecule: {
              kind: 'linear',
              segments: [
                { text: 'sBu', unit: 'backbone', chiralStar: true, bondAfter: 'single' },
                { text: 'CH₂', unit: 'backbone', bondAfter: 'single' },
                { text: 'CH(OH)Me', unit: 'reactiveSite', chiralStar: true },
              ],
            },
          },
          {
            id: 'q40-a-23dmb',
            name: '2,3-Dimethylbutanal Product',
            countBadge: '4 diastereomers',
            chiralStars: 2,
            highlight: true,
            note: 'C2 & C3 both chiral',
            molecule: {
              kind: 'linear',
              segments: [
                { text: 'iPr', unit: 'backbone', bondAfter: 'single' },
                { text: 'CH(Me)', unit: 'backbone', chiralStar: true, bondAfter: 'single' },
                { text: 'CH(OH)Me', unit: 'reactiveSite', chiralStar: true },
              ],
            },
          },
        ],
      },
      {
        id: 'q40-ket',
        heading: '6 Ketones + CH₃MgBr → 3 Chiral (6) + 3 Achiral (3) = 9',
        subtotalLabel: '(3×2) + (3×1) = 9',
        cards: [
          {
            id: 'q40-k-hex3',
            name: '3-Methylhexan-3-ol',
            countBadge: '2 enantiomers',
            chiralStars: 1,
            highlight: true,
            note: 'from hexan-3-one',
            molecule: {
              kind: 'tetrahedral',
              chiralStar: true,
              top: { text: 'OH', unit: 'reactiveSite' },
              left: { text: 'Pr', unit: 'backbone' },
              right: { text: 'Me', unit: 'incoming' },
              bottom: { text: 'Et', unit: 'backbone' },
            },
          },
          {
            id: 'q40-k-3mp2',
            name: '2,3-Dimethylpentan-2-ol',
            countBadge: '2 enantiomers',
            chiralStars: 1,
            highlight: true,
            note: 'C3 chiral already',
            molecule: {
              kind: 'linear',
              segments: [
                { text: 'Et', unit: 'backbone', bondAfter: 'single' },
                { text: 'CH(Me)', unit: 'backbone', chiralStar: true, bondAfter: 'single' },
                { text: 'C(OH)Me₂', unit: 'reactiveSite' },
              ],
            },
          },
          {
            id: 'q40-k-2mp3',
            name: '2,3-Dimethylpentan-3-ol',
            countBadge: '2 enantiomers',
            chiralStars: 1,
            highlight: true,
            note: 'from 2-Me-pentan-3-one',
            molecule: {
              kind: 'tetrahedral',
              chiralStar: true,
              top: { text: 'OH', unit: 'reactiveSite' },
              left: { text: 'iPr', unit: 'backbone' },
              right: { text: 'Me', unit: 'incoming' },
              bottom: { text: 'Et', unit: 'backbone' },
            },
          },
          {
            id: 'q40-k-achiral',
            name: '3 Achiral Ketone Products',
            countBadge: '3 × 1 = 3',
            note: 'Hexan-2-one, 4-Me-2-one, pinacolone',
            molecule: {
              kind: 'tetrahedral',
              top: { text: 'OH', unit: 'reactiveSite' },
              left: { text: 'R', unit: 'backbone' },
              right: { text: 'Me', unit: 'incoming' },
              bottom: { text: 'Me', unit: 'backbone' },
            },
          },
        ],
      },
    ],
    totalSummary: {
      label: 'Total Alcohol Products (C₆H₁₂O + CH₃MgBr)',
      value: '22 + 9 = 31',
      formula: '8 Aldehydes (22) + 6 Ketones (9)',
    },
    shortCaption:
      '8 aldehydes give 22 2° alcohols; 3 unsymmetrical C₆ ketones yield chiral 3° alcohols (6) plus 3 achiral ones → 31 total.',
    trapNote:
      'Watch hexan-3-one, 3-methylpentan-2-one, and 2-methylpentan-3-one—their 3° alcohol products each have 1 chiral center!',
  },
};

export function registerUnit1PilotMechanisms(): void {
  registerLessonBeatVisuals({ '1-1': LESSON_1_1_BEATS });
  registerVisualWorkedExamples({ 'we-1-1': WORKED_EXAMPLE_1_1_STAGE });
  registerMcqVisuals(PILOT_MCQ_VISUALS);
}
