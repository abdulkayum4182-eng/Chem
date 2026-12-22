/**
 * Wave 2 — Units 5, 6 & 7 Concept Lessons & Guided Worked Examples (45 Visuals)
 *
 * Covers:
 *  - Unit 5: Lessons 5-1, 5-2, 5-3 + WE 5-1, 5-2, 5-3 (Oxidation, Popoff, 10 Oxidizers Matrix, Tollens/Fehling)
 *  - Unit 6: Lessons 6-1, 6-2, 6-3 + WE 6-1, 6-2, 6-3 (Carbenes, α-Elimination, Carbylamine, Syn-Cyclopropanation)
 *  - Unit 7: Lessons 7-1, 7-2, 7-3 + WE 7-1, 7-2, 7-3 (Reimer–Tiemann, Ring Expansions, Kolbe–Schmitt & Aspirin)
 *
 * Every visual uses its exact need-based archetype (`transformation`, `mechanism`,
 * `compare`, `ladder` ranked/matrix, or `gallery`), chemically-honest curved arrows,
 * concise captions (<= 210 chars), and zero Worked Example spoilers.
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
   LESSON 5.1 — KETONE OXIDATION & POPOFF'S RULE CLEAVAGE
   ============================================================================ */

const LESSON_5_1_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-5-1-beats',
  beats: [
    // Beat 1: Popoff's Rule Enolization & C—C Cleavage
    {
      kind: 'transformation',
      id: 'l51-b1-popoff-rule',
      title: 'Popoff’s Rule: C=O Stays With the Smaller Alkyl Group',
      kicker: 'Idea 1 · Thermodynamic Enol Controls Which C—C Bond Snaps',
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'Me', unit: 'reagent', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'CO', unit: 'reactiveSite', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
            { text: 'CH₂Et', unit: 'backbone' },
          ],
          subLabel: 'More-substituted enol breaks C2—C3',
        },
        {
          kind: 'arrow',
          top: 'KMnO₄ / H⁺, Δ',
          topUnit: 'reagent',
          bottom: 'Popoff cleavage',
          bottomUnit: 'reactiveSite',
        },
        {
          kind: 'linear',
          segments: [
            { text: 'Me', unit: 'reagent', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'COOH', unit: 'reactiveSite' },
          ],
          subLabel: '2C (C=O + smaller)',
          subLabelUnit: 'reagent',
        },
        { kind: 'plus' },
        {
          kind: 'linear',
          segments: [
            { text: 'Et', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'COOH', unit: 'reactiveSite' },
          ],
          subLabel: '3C acid',
        },
      ],
      traceLegend: ['backbone', 'reactiveSite', 'reagent'],
      shortCaption:
        'Ketones resist mild oxidizers; hot KMnO₄/K₂Cr₂O₇ oxidizes the more-substituted enol so C=O stays with the smaller alkyl group.',
    },

    // Beat 2: Isolated 1-Carbon CO2 Rule vs Unsymmetrical Butan-2-one
    {
      kind: 'compare',
      id: 'l51-b2-carbon-balance',
      title: 'Carbon Balance & the Isolated 1-Carbon CO₂ Rule',
      kicker: 'Idea 2 · Formic Acid Never Survives Hot Oxidizers',
      branches: [
        {
          id: 'l51-br-acetone',
          title: 'Acetone (3C → 2C + 1C)',
          reagentTag: 'Hot KMnO₄ / H⁺',
          verdict: 'blocked',
          verdictLabel: '1C → CO₂↑',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'Me', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'CO', unit: 'reactiveSite', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
                { text: 'Me', unit: 'proton' },
              ],
            },
            { kind: 'arrow', top: '[O], Δ', topUnit: 'reagent' },
            {
              kind: 'linear',
              segments: [{ text: 'MeCOOH', unit: 'backbone' }],
            },
            { kind: 'plus' },
            { kind: 'reagent', text: 'CO₂', unit: 'proton', gasUp: true },
          ],
          shortNote: 'Isolated 1C fragment oxidizes past HCOOH to CO₂ + H₂O.',
        },
        {
          id: 'l51-br-butanone',
          title: 'Butan-2-one (4C → 2C + 2C)',
          reagentTag: 'Popoff cleavage',
          verdict: 'favored',
          verdictLabel: '2 × MeCOOH',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'MeCO', unit: 'reagent', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
                { text: 'CH₂Me', unit: 'backbone' },
              ],
            },
            { kind: 'arrow', top: '[O], Δ', topUnit: 'reagent' },
            {
              kind: 'linear',
              segments: [{ text: '2 MeCOOH', unit: 'reagent' }],
              subLabel: '2C + 2C = 4C!',
            },
          ],
          shortNote: 'C=O stays with Me, splitting cleanly into two 2C acetic acids.',
        },
      ],
      shortCaption:
        'Always verify total carbon count, and convert any isolated 1-carbon end straight into CO₂ + H₂O rather than HCOOH.',
    },

    // Beat 3: Cyclic Ketone Ring Unzipping to Diacid
    {
      kind: 'transformation',
      id: 'l51-b3-cyclic-ketone-unzip',
      title: 'Cyclic Ketones Unzip Into Same-Carbon Dicarboxylic Acids',
      kicker: 'Idea 3 · Zero Carbons Lost When a Ring Opens',
      items: [
        {
          kind: 'ring',
          size: 5,
          substituents: [{ vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' }],
          subLabel: 'Cyclopentanone (5C)',
        },
        {
          kind: 'arrow',
          top: 'Hot K₂Cr₂O₇ / H⁺',
          topUnit: 'reagent',
          bottom: 'ring cleavage',
          bottomUnit: 'reactiveSite',
        },
        {
          kind: 'linear',
          segments: [
            { text: 'HOOC', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
            { text: '(CH₂)₃', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'COOH', unit: 'reactiveSite' },
          ],
          subLabel: 'Glutaric acid (5C total!)',
          subLabelUnit: 'reagent',
        },
      ],
      traceLegend: ['backbone', 'reactiveSite', 'reagent'],
      shortCaption:
        'Cleaving one α-bond inside a cyclic ketone opens the ring into a diacid (or a keto-acid if the α-carbon carries an alkyl branch).',
    },
  ],
};

const WE_5_1_VISUALS: WorkedExampleVisualStageSpec = {
  id: 'we-5-1-visual',
  lockedVisual: {
    kind: 'transformation',
    id: 'we51-locked',
    title: 'Pentan-2-one + Hot Acidified KMnO₄: Which C—C Bond Breaks?',
    kicker: 'Compare Left (1C) vs Right (3C) Flanking Groups',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'Me', unit: 'reagent', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'CO', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'CH₂CH₂Me', unit: 'backbone' },
        ],
        subLabel: '1C vs 3C flanking C=O',
      },
      { kind: 'arrow', top: 'KMnO₄ / H⁺, Δ', topUnit: 'reagent' },
      { kind: 'masked', label: 'Major Acids ?', subLabel: 'Apply Popoff’s Rule' },
    ],
    shortCaption:
      'Decide whether C1—C2 or C2—C3 snaps preferentially under vigorous hot KMnO₄ oxidation.',
  },
  unlockedVisual: {
    kind: 'transformation',
    id: 'we51-unlocked',
    title: 'C2—C3 Snaps → Acetic Acid (2C) + Propanoic Acid (3C)',
    kicker: 'Carbon Balance Verified: 2C + 3C = 5C',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'MeCO', unit: 'reagent', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
          { text: 'CH₂Et', unit: 'backbone' },
        ],
      },
      { kind: 'arrow', top: 'KMnO₄ / H⁺, Δ', topUnit: 'reagent' },
      {
        kind: 'linear',
        segments: [{ text: 'MeCOOH', unit: 'reagent' }],
        subLabel: 'Acetic (2C)',
      },
      { kind: 'plus' },
      {
        kind: 'linear',
        segments: [{ text: 'EtCOOH', unit: 'backbone' }],
        subLabel: 'Propanoic (3C)',
      },
    ],
    shortCaption:
      'The internal C2=C3 enol dominates, snapping C2—C3 so C=O stays with smaller —CH₃ to give 2C acetic + 3C propanoic acid.',
  },
};

/* ============================================================================
   LESSON 5.2 — ALCOHOL OXIDIZING AGENTS (1–10), Cr(VI) BASICITY & HOT COPPER
   ============================================================================ */

const LESSON_5_2_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-5-2-beats',
  beats: [
    // Beat 1: Aqueous Strong (1–3) vs Mild Anhydrous (4–9)
    {
      kind: 'compare',
      id: 'l52-b1-water-switch',
      title: 'Water Decides Whether 1° Alcohols Stop at —CHO or March to —COOH',
      kicker: 'Idea 1 · Strong Aqueous (1–3) vs Mild Anhydrous (4–9)',
      branches: [
        {
          id: 'l52-br-aq',
          title: 'Aqueous (KMnO₄ / Jones / Cr₂O₇²⁻)',
          reagentTag: 'Water hydrates R—CHO',
          verdict: 'blocked',
          verdictLabel: 'R—COOH',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'RCH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'reactiveSite' },
                { text: 'OH', unit: 'reactiveSite' },
              ],
            },
            { kind: 'arrow', top: 'Jones / H₂O', topUnit: 'reactiveSite' },
            {
              kind: 'linear',
              segments: [
                { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'reactiveSite' },
                { text: 'COOH', unit: 'reactiveSite' },
              ],
            },
          ],
          shortNote: 'Gem-diol RCH(OH)₂ oxidizes a 2nd time; MeOH → CO₂!',
        },
        {
          id: 'l52-br-anhyd',
          title: 'Anhydrous (PCC / PDC / Collins)',
          reagentTag: 'Dry CH₂Cl₂ — No H₂O!',
          verdict: 'favored',
          verdictLabel: 'Stops at —CHO',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'RCH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'reactiveSite' },
                { text: 'OH', unit: 'reactiveSite' },
              ],
            },
            { kind: 'arrow', top: 'PCC / CH₂Cl₂', topUnit: 'reagent' },
            {
              kind: 'linear',
              segments: [
                { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
                { text: 'CHO', unit: 'reagent' },
              ],
            },
          ],
          shortNote: 'No water = no gem-diol; 3° —OH is completely untouched!',
        },
      ],
      shortCaption:
        'Water hydrates aldehydes so Cr(VI) oxidizes them again to —COOH; Cr(VI) basicity order is Collins > PDC > PCC > Jones.',
    },

    // Beat 2: Hot Copper at 300 °C (573 K)
    {
      kind: 'transformation',
      id: 'l52-b2-hot-copper-3deg',
      title: 'Hot Copper (573 K): 1°/2° Lose H₂, While 3° Alcohols Dehydrate!',
      kicker: 'Idea 2 · Zero α-Hydrogens Forces −H₂O Alkene Formation',
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'Me₃C', unit: 'backbone', bondAfter: 'single', bondUnit: 'reactiveSite' },
            { text: 'OH', unit: 'reactiveSite' },
          ],
          subLabel: '3° Alcohol (0 α-H)',
        },
        {
          kind: 'arrow',
          top: 'Cu / 573 K',
          topUnit: 'proton',
          bottom: '−H₂O (not −H₂!)',
          bottomUnit: 'reactiveSite',
        },
        {
          kind: 'linear',
          segments: [
            { text: 'Me₂C', unit: 'backbone', bondAfter: 'double', bondUnit: 'reagent' },
            { text: 'CH₂', unit: 'reagent' },
          ],
          subLabel: 'Isobutylene (alkene!)',
          subLabelUnit: 'reagent',
        },
        { kind: 'plus' },
        { kind: 'reagent', text: 'H₂O', unit: 'reactiveSite' },
      ],
      traceLegend: ['backbone', 'reactiveSite', 'reagent', 'proton'],
      shortCaption:
        'Hot Cu (300 °C) cleanly separates all 3 alcohol classes: 1° → RCHO (−H₂), 2° → Ketone (−H₂), and 3° → Alkene (−H₂O).',
    },

    // Beat 3: Interactive 5-Oxidizer Selectivity Matrix!
    {
      kind: 'ladder',
      id: 'l52-b3-oxidizer-matrix',
      title: 'Interactive Oxidizing Agent Matrix Across All Alcohol Classes',
      kicker: 'Idea 3 · Tap Any Oxidizer to Compare 1°, 2°, 3°, Allylic & Phenol',
      mode: 'matrix',
      reagents: [
        { id: 'jones', label: 'Jones / KMnO₄', subLabel: 'Strong aq.' },
        { id: 'pcc', label: 'PCC / PDC', subLabel: 'Anhydrous' },
        { id: 'mno2', label: 'MnO₂', subLabel: 'π-Activated' },
        { id: 'cu', label: 'Hot Cu', subLabel: '573 K (300 °C)' },
      ],
      targets: [
        {
          id: 'ox-1deg',
          label: '1° Saturated Alcohol',
          molecule: {
            kind: 'linear',
            segments: [
              { text: 'RCH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'reactiveSite' },
              { text: 'OH', unit: 'reactiveSite' },
            ],
          },
          outcomes: {
            jones: { status: 'reacts', productLabel: 'R—COOH (over-oxidizes)' },
            pcc: { status: 'reacts', productLabel: 'R—CHO (stops cleanly!)' },
            mno2: { status: 'inert', productLabel: 'No reaction (spared)' },
            cu: { status: 'reacts', productLabel: 'R—CHO (−H₂)' },
          },
        },
        {
          id: 'ox-2deg',
          label: '2° Saturated Alcohol',
          molecule: {
            kind: 'linear',
            segments: [
              { text: 'R₂CH', unit: 'backbone', bondAfter: 'single', bondUnit: 'reactiveSite' },
              { text: 'OH', unit: 'reactiveSite' },
            ],
          },
          outcomes: {
            jones: { status: 'reacts', productLabel: 'R₂C=O (cleaves if Δ)' },
            pcc: { status: 'reacts', productLabel: 'R₂C=O (ketone)' },
            mno2: { status: 'inert', productLabel: 'No reaction (spared)' },
            cu: { status: 'reacts', productLabel: 'R₂C=O (−H₂)' },
          },
        },
        {
          id: 'ox-3deg',
          label: '3° Alcohol (No α-H)',
          molecule: {
            kind: 'linear',
            segments: [
              { text: 'R₃C', unit: 'backbone', bondAfter: 'single', bondUnit: 'reactiveSite' },
              { text: 'OH', unit: 'reactiveSite' },
            ],
          },
          outcomes: {
            jones: { status: 'inert', productLabel: 'No mild oxidation' },
            pcc: { status: 'inert', productLabel: 'No reaction' },
            mno2: { status: 'inert', productLabel: 'No reaction' },
            cu: { status: 'partial', productLabel: 'Alkene (−H₂O dehydration!)' },
          },
        },
        {
          id: 'ox-allyl',
          label: 'Allylic / Benzylic —OH',
          molecule: {
            kind: 'linear',
            segments: [
              { text: 'PhCH₂', unit: 'incoming', bondAfter: 'single', bondUnit: 'reactiveSite' },
              { text: 'OH', unit: 'reactiveSite' },
            ],
          },
          outcomes: {
            jones: { status: 'reacts', productLabel: 'Ph—COOH' },
            pcc: { status: 'reacts', productLabel: 'Ph—CHO' },
            mno2: { status: 'reacts', productLabel: 'Ph—CHO (Selective!)' },
            cu: { status: 'reacts', productLabel: 'Ph—CHO (−H₂)' },
          },
        },
        {
          id: 'ox-phenol',
          label: 'Phenolic —OH',
          molecule: {
            kind: 'linear',
            segments: [
              { text: 'Ar', unit: 'backbone', bondAfter: 'single', bondUnit: 'reactiveSite' },
              { text: 'OH', unit: 'reactiveSite' },
            ],
          },
          outcomes: {
            jones: { status: 'partial', productLabel: 'Quinone on strong Δ' },
            pcc: { status: 'inert', productLabel: 'No ketone formed!' },
            mno2: { status: 'inert', productLabel: 'Spared' },
            cu: { status: 'inert', productLabel: 'No −H₂ / −H₂O' },
          },
        },
      ],
      shortCaption:
        'Classify every —OH (1°, 2°, 3°, allylic/benzylic, or phenolic) first, then check water presence and Hot Cu dehydration.',
    },
  ],
};

const WE_5_2_VISUALS: WorkedExampleVisualStageSpec = {
  id: 'we-5-2-visual',
  lockedVisual: {
    kind: 'transformation',
    id: 'we52-locked',
    title: 'tert-Butanol (3° Alcohol) Over Hot Copper at 300 °C (573 K)',
    kicker: 'Count α-Hydrogens on the C—OH Carbon First',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'Me₃C', unit: 'backbone', bondAfter: 'single', bondUnit: 'reactiveSite' },
          { text: 'OH', unit: 'reactiveSite' },
        ],
        subLabel: '0 α-H atoms!',
      },
      { kind: 'arrow', top: 'Cu / 300 °C', topUnit: 'proton' },
      { kind: 'masked', label: 'Product ?', subLabel: '−H₂ or −H₂O?' },
    ],
    shortCaption:
      'Predict what happens when a 3° alcohol with zero α-hydrogens meets hot copper at 300 °C.',
  },
  unlockedVisual: {
    kind: 'compare',
    id: 'we52-unlocked',
    title: 'Anhydrous PCC vs Aqueous Jones vs Hot Cu (300 °C)',
    kicker: '3° Alcohol Dehydrates to Isobutylene Over Hot Cu',
    branches: [
      {
        id: 'we52-br-pcc',
        title: '1° PrOH: PCC vs Jones',
        reagentTag: 'Dry vs Aqueous Cr(VI)',
        verdict: 'favored',
        verdictLabel: 'RCHO vs RCOOH',
        items: [
          {
            kind: 'badge',
            title: 'PCC → EtCHO',
            subtitle: 'Jones → EtCOOH',
            tone: 'teal',
          },
        ],
        shortNote: '2° i-PrOH gives acetone with all three reagents.',
      },
      {
        id: 'we52-br-cu',
        title: '3° t-BuOH + Hot Cu (573 K)',
        reagentTag: 'Zero α-H → −H₂O',
        verdict: 'alt',
        verdictLabel: 'Me₂C=CH₂!',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Me₂C', unit: 'backbone', bondAfter: 'double', bondUnit: 'reagent' },
              { text: 'CH₂', unit: 'reagent' },
            ],
          },
        ],
        shortNote: 'PCC & Jones leave 3° t-BuOH untouched; Hot Cu dehydrates it.',
      },
    ],
    shortCaption:
      'With zero α-hydrogens, tert-butanol cannot dehydrogenate (−H₂) over hot Cu and instead dehydrates (−H₂O) to 2-methylpropene.',
  },
};

/* ============================================================================
   LESSON 5.3 — TOLLENS', FEHLING'S, BENEDICT'S & SCHIFF'S TESTS
   ============================================================================ */

const LESSON_5_3_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-5-3-beats',
  beats: [
    // Beat 1: Tollens vs Fehling on Aliphatic vs Aromatic Aldehydes
    {
      kind: 'compare',
      id: 'l53-b1-tollens-vs-fehling',
      title: 'Why Benzaldehyde Passes Tollens’ but Fails Fehling’s',
      kicker: 'Idea 1 · Ag⁺ Has Higher Reduction Potential Than Cu²⁺',
      branches: [
        {
          id: 'l53-br-tollens',
          title: 'Tollens’ [Ag(NH₃)₂]⁺ / OH⁻',
          reagentTag: 'Aliphatic + Aromatic',
          verdict: 'favored',
          verdictLabel: 'Ag⁰ Mirror!',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'R/Ph', unit: 'backbone', bondAfter: 'single', bondUnit: 'reactiveSite' },
                { text: 'CHO', unit: 'reactiveSite' },
              ],
            },
            { kind: 'arrow', top: 'Ag⁺ / OH⁻', topUnit: 'reagent' },
            {
              kind: 'linear',
              segments: [{ text: 'COO⁻ + Ag↓', unit: 'reagent' }],
            },
          ],
          shortNote: 'BOTH aliphatic R—CHO and Ph—CHO give a silver mirror.',
        },
        {
          id: 'l53-br-fehling',
          title: 'Fehling’s / Benedict’s (Cu²⁺)',
          reagentTag: 'Aliphatic ONLY!',
          verdict: 'blocked',
          verdictLabel: 'PhCHO Fails!',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'Ph', unit: 'incoming', bondAfter: 'single', bondUnit: 'reactiveSite' },
                { text: 'CHO', unit: 'reactiveSite' },
              ],
            },
            { kind: 'arrow', style: 'no-reaction', top: 'Cu²⁺ / OH⁻', topUnit: 'reactiveSite' },
            {
              kind: 'badge',
              title: 'Stays Blue',
              subtitle: 'R—CHO → red Cu₂O↓',
              tone: 'crimson',
            },
          ],
          shortNote: 'Ring resonance stabilizes Ph—CHO against weaker Cu²⁺.',
        },
      ],
      shortCaption:
        'Tollens’ oxidizes both aliphatic and aromatic aldehydes to Ag⁰ mirror; Fehling’s and Benedict’s react ONLY with aliphatic aldehydes.',
    },

    // Beat 2: Interactive Diagnostic Test Matrix!
    {
      kind: 'ladder',
      id: 'l53-b2-diagnostic-matrix',
      title: 'Hidden Positives: Formic Acid, α-Hydroxyketones & Hemiacetals',
      kicker: 'Idea 2 · Tap Each Diagnostic Reagent to Test All 5 Substrates',
      mode: 'matrix',
      reagents: [
        { id: 'tollens', label: 'Tollens’', subLabel: 'Ag⁰ mirror' },
        { id: 'fehling', label: 'Fehling’s', subLabel: 'Red Cu₂O↓' },
        { id: 'schiff', label: 'Schiff’s', subLabel: 'Pink color' },
      ],
      targets: [
        {
          id: 'diag-rcho',
          label: 'Aliphatic R—CHO & H—COOH',
          molecule: {
            kind: 'linear',
            segments: [
              { text: 'H', unit: 'proton', bondAfter: 'single', bondUnit: 'reactiveSite' },
              { text: 'COOH', unit: 'reactiveSite' },
            ],
          },
          outcomes: {
            tollens: { status: 'reacts', productLabel: 'Ag⁰ mirror! (HCOOH → CO₂)' },
            fehling: { status: 'reacts', productLabel: 'Brick-red Cu₂O↓' },
            schiff: { status: 'reacts', productLabel: 'Magenta (R—CHO)' },
          },
        },
        {
          id: 'diag-phcho',
          label: 'Benzaldehyde (Ph—CHO)',
          molecule: {
            kind: 'linear',
            segments: [
              { text: 'Ph', unit: 'backbone', bondAfter: 'single', bondUnit: 'reactiveSite' },
              { text: 'CHO', unit: 'reactiveSite' },
            ],
          },
          outcomes: {
            tollens: { status: 'reacts', productLabel: 'Ag⁰ silver mirror!' },
            fehling: { status: 'inert', productLabel: 'NEGATIVE (stays blue)' },
            schiff: { status: 'reacts', productLabel: 'Restores pink color' },
          },
        },
        {
          id: 'diag-hemi',
          label: 'α-Hydroxyketones & Glucose',
          molecule: {
            kind: 'linear',
            segments: [
              { text: 'RCO', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'CH₂OH', unit: 'reagent' },
            ],
          },
          outcomes: {
            tollens: { status: 'reacts', productLabel: 'Positive (enediol / open)' },
            fehling: { status: 'reacts', productLabel: 'Red Cu₂O↓ (reducing sugar)' },
            schiff: { status: 'inert', productLabel: 'Negative (cyclic form)' },
          },
        },
        {
          id: 'diag-ketone',
          label: 'Simple Ketones & Sucrose',
          molecule: {
            kind: 'linear',
            segments: [{ text: 'R₂C=O', unit: 'backbone' }],
          },
          outcomes: {
            tollens: { status: 'inert', productLabel: 'NEGATIVE' },
            fehling: { status: 'inert', productLabel: 'NEGATIVE' },
            schiff: { status: 'inert', productLabel: 'NEGATIVE' },
          },
        },
      ],
      shortCaption:
        'HCOOH carries a hidden H—C=O unit, α-hydroxyketones tautomerize via enediols, and hemiacetals (glucose) open in base — locked acetals (sucrose) fail.',
    },

    // Beat 3: Terminal Alkyne White Precipitate Trap
    {
      kind: 'transformation',
      id: 'l53-b3-alkyne-trap',
      title: 'Trap: Terminal Alkynes Give White Salt (Not a Silver Mirror!)',
      kicker: 'Idea 3 · Acid–Base Salt Formation vs Redox Oxidation',
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'C≡C', unit: 'incoming', bondAfter: 'single', bondUnit: 'proton' },
            { text: 'H', unit: 'proton' },
          ],
          subLabel: 'Acidic sp ≡C—H',
        },
        {
          kind: 'arrow',
          top: '[Ag(NH₃)₂]⁺ / OH⁻',
          topUnit: 'reagent',
          bottom: 'Acid–base (no redox!)',
          bottomUnit: 'reactiveSite',
        },
        {
          kind: 'linear',
          segments: [
            { text: 'R—C≡C', unit: 'incoming', charge: '-', bondAfter: 'single', bondUnit: 'reagent' },
            { text: 'Ag↓', unit: 'reagent' },
          ],
          subLabel: 'White ppt (NOT Ag⁰ mirror!)',
          subLabelUnit: 'reactiveSite',
        },
      ],
      traceLegend: ['backbone', 'incoming', 'proton', 'reagent', 'reactiveSite'],
      shortCaption:
        'Terminal alkynes precipitate white silver acetylide salt (no Ag⁰ reduction) and give zero reaction with Fehling’s solution.',
    },
  ],
};

const WE_5_3_VISUALS: WorkedExampleVisualStageSpec = {
  id: 'we-5-3-visual',
  lockedVisual: {
    kind: 'transformation',
    id: 'we53-locked',
    title: 'Separating Propanal, Benzaldehyde & Acetone in Two Drops',
    kicker: 'Apply Tollens’ First, Then Fehling’s',
    items: [
      { kind: 'badge', title: 'EtCHO · PhCHO · Me₂CO', subtitle: '3 unlabeled vials', tone: 'neutral' },
      { kind: 'arrow', top: 'Tollens’ & Fehling’s', topUnit: 'reagent' },
      { kind: 'masked', label: 'Which Passes Both ?', subLabel: 'Check Ag⁺ vs Cu²⁺' },
    ],
    shortCaption:
      'Use Tollens’ reagent and Fehling’s solution sequentially to identify propanal, benzaldehyde, and acetone.',
  },
  unlockedVisual: {
    kind: 'ladder',
    id: 'we53-unlocked',
    title: 'Clean 3-Way Separation Using Tollens’ + Fehling’s',
    kicker: 'Each Vial Gives a Unique (+/+, +/−, −/−) Signature',
    mode: 'ranked',
    directionLabel: 'Positive in Both  →  Tollens’ Only  →  Negative in Both',
    rungs: [
      {
        id: 'we53-r1',
        molecule: { kind: 'linear', segments: [{ text: 'Et—CHO', unit: 'reagent' }] },
        label: 'Propanal (Aliphatic Aldehyde)',
        metric: 'Tollens (+) · Fehling (+)',
        strength: 100,
        tone: 'reagent',
        highlight: true,
        note: 'Ag⁰ silver mirror AND brick-red Cu₂O↓',
      },
      {
        id: 'we53-r2',
        molecule: { kind: 'linear', segments: [{ text: 'Ph—CHO', unit: 'incoming' }] },
        label: 'Benzaldehyde (Aromatic Aldehyde)',
        metric: 'Tollens (+) · Fehling (−)',
        strength: 62,
        tone: 'incoming',
        note: 'Ag⁰ mirror only; fails Fehling’s!',
      },
      {
        id: 'we53-r3',
        molecule: { kind: 'linear', segments: [{ text: 'Me₂C=O', unit: 'reactiveSite' }] },
        label: 'Propanone (Ketone)',
        metric: 'Tollens (−) · Fehling (−)',
        strength: 18,
        tone: 'reactiveSite',
        note: 'No C—H bond to oxidize',
      },
    ],
    shortCaption:
      'Propanal passes both tests, benzaldehyde gives only a silver mirror with Tollens’, and acetone fails both.',
  },
};

/* ============================================================================
   LESSON 6.1 — CARBENE GEOMETRY, BACK-BONDING & α-ELIMINATION
   ============================================================================ */

const LESSON_6_1_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-6-1-beats',
  beats: [
    // Beat 1: Singlet vs Triplet Carbene Geometry
    {
      kind: 'compare',
      id: 'l61-b1-singlet-vs-triplet',
      title: 'Singlet (:CCl₂) vs. Triplet (:CH₂) Carbene Electronics',
      kicker: 'Idea 1 · Spin Pairing Controls Shape & Stereospecificity',
      branches: [
        {
          id: 'l61-br-singlet',
          title: 'Singlet Carbene (:CCl₂)',
          reagentTag: 'sp² · Bent (~105°)',
          verdict: 'favored',
          verdictLabel: 'Stereospecific Syn',
          items: [
            {
              kind: 'reagent',
              text: 'CCl₂',
              unit: 'reagent',
              lonePair: 'top',
              subLabel: '↑↓ paired + empty p',
            },
          ],
          shortNote: 'Diamagnetic electrophile; 1-step concerted syn addition.',
        },
        {
          id: 'l61-br-triplet',
          title: 'Triplet Carbene (:CH₂)',
          reagentTag: 'sp-like · Near linear',
          verdict: 'alt',
          verdictLabel: 'Stepwise Diradical',
          items: [
            {
              kind: 'reagent',
              text: '·CH₂·',
              unit: 'proton',
              subLabel: '↑ , ↑ parallel spins',
            },
          ],
          shortNote: 'Paramagnetic diradical; stepwise non-stereospecific.',
        },
      ],
      shortCaption:
        'Singlet carbenes pair both electrons in an sp² lobe leaving an empty p orbital (strong electrophile); triplets act as diradicals.',
    },

    // Beat 2: Dihalocarbene Back-Bonding Stability Ladder
    {
      kind: 'ladder',
      id: 'l61-b2-carbene-stability-ladder',
      title: 'Dihalocarbene Stability: 2pπ–2pπ Back-Bonding Wins!',
      kicker: 'Idea 2 · Lone-Pair Overlap Beats Inductive Pull (−I)',
      mode: 'ranked',
      directionLabel: 'Most Stable (Strongest pπ–pπ Overlap)  →  Least Stable',
      rungs: [
        {
          id: 'l61-r-cf2',
          molecule: { kind: 'reagent', text: 'CF₂', unit: 'reagent', lonePair: 'top' },
          label: ':CF₂  (2p–2p exact size match)',
          metric: 'Strongest +M',
          strength: 100,
          tone: 'reagent',
          highlight: true,
          note: 'Most stable singlet dihalocarbene',
        },
        {
          id: 'l61-r-ccl2',
          molecule: { kind: 'reagent', text: 'CCl₂', unit: 'incoming', lonePair: 'top' },
          label: ':CCl₂  (3p–2p overlap)',
          metric: 'Good +M',
          strength: 75,
          tone: 'incoming',
          note: 'Workhorse carbene from CHCl₃ + KOH',
        },
        {
          id: 'l61-r-cbr2',
          molecule: { kind: 'reagent', text: 'CBr₂', unit: 'proton', lonePair: 'top' },
          label: ':CBr₂  (4p–2p overlap)',
          metric: 'Weaker',
          strength: 48,
          tone: 'proton',
          note: 'Generated from CHBr₃ + base',
        },
        {
          id: 'l61-r-ci2',
          molecule: { kind: 'reagent', text: 'CI₂', unit: 'reactiveSite', lonePair: 'top' },
          label: ':CI₂  (5p–2p poor overlap)',
          metric: 'Weakest',
          strength: 25,
          tone: 'reactiveSite',
          note: 'Least stable dihalocarbene',
        },
      ],
      shortCaption:
        'Stability follows :CF₂ > :CCl₂ > :CBr₂ > :CI₂ because compact fluorine 2p lone pairs fill carbon’s empty 2p orbital best.',
    },

    // Beat 3: Genuine 2-Step Curved-Arrow α-Elimination Mechanism!
    {
      kind: 'mechanism',
      id: 'l61-b3-alpha-elim-mech',
      title: 'Generating :CCl₂ by Base-Induced α-Elimination (Same Carbon!)',
      kicker: 'Idea 3 · Deprotonation First, Then Slow Rate-Determining Halide Loss',
      overallReaction: {
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'H', unit: 'proton', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'CCl₃', unit: 'backbone' },
            ],
          },
          { kind: 'arrow', top: 'KOH (α-elim)', topUnit: 'incoming' },
          { kind: 'reagent', text: 'CCl₂', unit: 'reagent', lonePair: 'top' },
          { kind: 'plus' },
          { kind: 'reagent', text: 'Cl', unit: 'reactiveSite', charge: '-' },
        ],
      },
      rows: [
        {
          id: 'l61-s1',
          stepNumber: 1,
          title: 'Fast Reversible Deprotonation Gives Trichloromethyl Carbanion',
          items: [
            { kind: 'reagent', text: 'HO', unit: 'incoming', charge: '-', lonePair: 'right', anchor: 'oh' },
            { kind: 'plus' },
            {
              kind: 'linear',
              segments: [
                { text: 'H', unit: 'proton', anchor: 'h', bondAfter: 'single', bondUnit: 'backbone', bondAnchor: 'ch' },
                { text: 'CCl₃', unit: 'backbone', anchor: 'c' },
              ],
            },
            { kind: 'arrow', style: 'equilibrium', top: 'fast', topUnit: 'incoming' },
            { kind: 'reagent', text: 'CCl₃', unit: 'backbone', charge: '-', lonePair: 'left' },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'oh', dy: -10 }, to: { item: 2, anchor: 'h', dy: -11 }, bend: 'up' },
            { from: { item: 2, anchor: 'ch', dy: 7 }, to: { item: 2, anchor: 'c', dy: 11 }, bend: 'down' },
          ],
          shortCaption:
            'Three −I chlorines make CHCl₃ acidic enough for OH⁻ to pull H⁺ rapidly and generate :CCl₃⁻.',
        },
        {
          id: 'l61-s2',
          stepNumber: 2,
          title: 'Rate-Determining Loss of Best Leaving Halide From Same Carbon',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'Cl₂C', unit: 'reagent', charge: '-', anchor: 'carb', bondAfter: 'cleave', bondUnit: 'reactiveSite', bondAnchor: 'ccl' },
                { text: 'Cl', unit: 'reactiveSite', anchor: 'lg' },
              ],
            },
            { kind: 'arrow', top: 'RDS (−Cl⁻)', topUnit: 'reactiveSite' },
            { kind: 'reagent', text: 'CCl₂', unit: 'reagent', lonePair: 'top', subLabel: 'Singlet 6e⁻' },
            { kind: 'plus' },
            { kind: 'reagent', text: 'Cl', unit: 'reactiveSite', charge: '-' },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'ccl', dy: -7 }, to: { item: 0, anchor: 'lg', dy: -11 }, bend: 'up' },
          ],
          shortCaption:
            'In mixed haloforms (CHFClBr), the best leaving group (I⁻ > Br⁻ > Cl⁻ >> F⁻) departs first to leave :CFCl.',
        },
      ],
      traceLegend: ['backbone', 'reagent', 'incoming', 'reactiveSite', 'proton', 'electrons'],
    },
  ],
};

const WE_6_1_VISUALS: WorkedExampleVisualStageSpec = {
  id: 'we-6-1-visual',
  lockedVisual: {
    kind: 'transformation',
    id: 'we61-locked',
    title: 'Mixed Haloform CHFClBr + KOH: Which Halide Exits First?',
    kicker: 'Compare C—F, C—Cl, and C—Br Leaving-Group Ability',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'H', unit: 'proton', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'C(F)(Cl)(Br)', unit: 'backbone' },
        ],
      },
      { kind: 'arrow', top: 'KOH, Δ', topUnit: 'incoming', bottom: 'α-elimination' },
      { kind: 'masked', label: 'Major :CX₂ ?', subLabel: 'Best LG leaves!' },
    ],
    shortCaption:
      'Determine which halide leaves from ⁻CFClBr during α-elimination and identify the resulting carbene.',
  },
  unlockedVisual: {
    kind: 'transformation',
    id: 'we61-unlocked',
    title: 'Br⁻ Exits First → Singlet :CFCl (sp² Bent)',
    kicker: 'Leaving Order: I⁻ > Br⁻ > Cl⁻ >> F⁻',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'FClC', unit: 'reagent', charge: '-', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
          { text: 'Br', unit: 'reactiveSite' },
        ],
        subLabel: 'Weakest C—Br bond',
      },
      { kind: 'arrow', top: '−Br⁻', topUnit: 'reactiveSite' },
      {
        kind: 'reagent',
        text: 'CFCl',
        unit: 'reagent',
        lonePair: 'top',
        subLabel: 'Singlet sp² bent!',
      },
      { kind: 'plus' },
      { kind: 'reagent', text: 'Br', unit: 'reactiveSite', charge: '-' },
    ],
    shortCaption:
      'Weakest C—Br breaks first so Br⁻ departs cleanly, leaving neutral singlet sp²-hybridized :CFCl.',
  },
};

/* ============================================================================
   LESSON 6.2 — CARBYLAMINE TEST (1° AMINES ONLY)
   ============================================================================ */

const LESSON_6_2_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-6-2-beats',
  beats: [
    // Beat 1: Carbylamine Stoichiometry & 2 N—H Requirement
    {
      kind: 'transformation',
      id: 'l62-b1-carbylamine-rxn',
      title: 'ONLY 1° Amines Have Two N—H Bonds to Forge R—N⁺≡C⁻',
      kicker: 'Idea 1 · Both Aliphatic (RNH₂) & Aromatic (PhNH₂) Pass',
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'R/Ph', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
            { text: 'NH₂', unit: 'reagent' },
          ],
          subLabel: '2 N—H bonds needed',
        },
        {
          kind: 'arrow',
          top: 'CHCl₃ + 3 KOH, Δ',
          topUnit: 'incoming',
          bottom: 'via :CCl₂',
          bottomUnit: 'proton',
        },
        {
          kind: 'linear',
          segments: [
            { text: 'R/Ph', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
            { text: 'N⁺≡C⁻', unit: 'reagent' },
          ],
          subLabel: 'Foul isocyanide + 3 KCl',
          subLabelUnit: 'reagent',
        },
      ],
      traceLegend: ['backbone', 'reagent', 'incoming', 'proton'],
      shortCaption:
        'Amine lone pair attacks :CCl₂, then KOH eliminates 2 HCl using BOTH N—H hydrogens (1 : 1 : 3 stoichiometry).',
    },

    // Beat 2: Passes vs Fails Compare (with t-BuNH2 alert!)
    {
      kind: 'compare',
      id: 'l62-b2-pass-vs-fail',
      title: 'Who Passes vs. Who Fails the Carbylamine Screen?',
      kicker: 'Idea 2 · Check the NITROGEN Degree, Not the Carbon Degree!',
      branches: [
        {
          id: 'l62-br-pass',
          title: 'PASSES (Free 1° —NH₂)',
          reagentTag: 'R—NH₂ & Ar—NH₂',
          verdict: 'favored',
          verdictLabel: 'Foul R—NC!',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 't-Bu', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
                { text: 'NH₂', unit: 'reagent' },
              ],
              subLabel: '3° C, yet 1° AMINE!',
            },
            { kind: 'plus' },
            {
              kind: 'linear',
              segments: [
                { text: 'Ph', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
                { text: 'NH₂', unit: 'reagent' },
              ],
            },
          ],
          shortNote: 't-BuNH₂, EtNH₂, PhNH₂ & PhCH₂NH₂ all pass!',
        },
        {
          id: 'l62-br-fail',
          title: 'FAILS (2°/3° Amines & Amides)',
          reagentTag: 'Fewer than 2 N—H',
          verdict: 'blocked',
          verdictLabel: 'No Isocyanide',
          items: [
            {
              kind: 'badge',
              title: 'R₂NH · R₃N · RCONH₂',
              subtitle: 'PhNHMe · Pyridine fail',
              tone: 'crimson',
            },
          ],
          shortNote: 'Amide N lone pair is locked into C=O resonance.',
        },
      ],
      shortCaption:
        'Classic trap: tert-butylamine has a 3° carbon but a 1° —NH₂ group, so it passes; 2°/3° amines and amides fail.',
    },

    // Beat 3: Follow-up Isocyanide Reduction vs Hydrolysis
    {
      kind: 'compare',
      id: 'l62-b3-isocyanide-followup',
      title: 'What Happens Next? Reducing vs. Hydrolyzing R—N⁺≡C⁻',
      kicker: 'Idea 3 · Nitrile → 1° Amine, Isocyanide → N-Methyl 2° Amine',
      branches: [
        {
          id: 'l62-br-red',
          title: 'LiAlH₄ or H₂ / Ni Reduction',
          reagentTag: 'Carbene C → N—CH₃',
          verdict: 'favored',
          verdictLabel: '2° Amine!',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'Ph', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
                { text: 'N⁺≡C⁻', unit: 'reagent' },
              ],
            },
            { kind: 'arrow', top: 'LiAlH₄', topUnit: 'incoming' },
            {
              kind: 'linear',
              segments: [
                { text: 'PhNH', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
                { text: 'Me', unit: 'reagent' },
              ],
            },
          ],
          shortNote: 'Isocyanide reduction ALWAYS gives an N-methyl 2° amine.',
        },
        {
          id: 'l62-br-hyd',
          title: 'Acidic Hydrolysis (H₃O⁺)',
          reagentTag: 'Cleaves N≡C',
          verdict: 'alt',
          verdictLabel: 'PhNH₂ + HCOOH',
          items: [
            {
              kind: 'linear',
              segments: [{ text: 'PhN⁺≡C⁻', unit: 'reagent' }],
            },
            { kind: 'arrow', top: 'H₃O⁺', topUnit: 'proton' },
            {
              kind: 'linear',
              segments: [{ text: 'PhNH₂', unit: 'backbone' }],
            },
            { kind: 'plus' },
            { kind: 'reagent', text: 'HCOOH', unit: 'reactiveSite' },
          ],
          shortNote: 'Acid returns the 1° amine + 1-carbon formic acid.',
        },
      ],
      shortCaption:
        'Contrast R—C≡N + LiAlH₄ (1° amine RCH₂NH₂) with R—N⁺≡C⁻ + LiAlH₄ (N-methyl 2° amine RNHMe).',
    },
  ],
};

const WE_6_2_VISUALS: WorkedExampleVisualStageSpec = {
  id: 'we-6-2-visual',
  lockedVisual: {
    kind: 'transformation',
    id: 'we62-locked',
    title: 'Screening Four Amines With CHCl₃ + Alcoholic KOH',
    kicker: 'Count N—H Bonds on Every Nitrogen',
    items: [
      { kind: 'badge', title: 'PrNH₂ · MeNHEt · Me₃N · PhNH₂', subtitle: '4 candidate amines', tone: 'neutral' },
      { kind: 'arrow', top: 'CHCl₃ / alc. KOH, Δ', topUnit: 'incoming' },
      { kind: 'masked', label: 'Which Give R—NC ?', subLabel: 'Must have 2 N—H' },
    ],
    shortCaption:
      'Identify which of the four amines carry a free 1° —NH₂ group to pass the carbylamine test.',
  },
  unlockedVisual: {
    kind: 'ladder',
    id: 'we62-unlocked',
    title: 'Only PrNH₂ & Aniline (PhNH₂) Give Foul Isocyanides',
    kicker: '2° MeNHEt and 3° Me₃N Lack Two N—H Protons',
    mode: 'ranked',
    directionLabel: 'Positive (1° Amine)  →  Negative (2° & 3° Amines)',
    rungs: [
      {
        id: 'we62-r1',
        molecule: { kind: 'linear', segments: [{ text: 'Pr—NH₂', unit: 'reagent' }] },
        label: 'Propylamine (1° aliphatic)',
        metric: 'PASS (+)',
        strength: 100,
        tone: 'reagent',
        highlight: true,
        note: 'Forms foul Pr—N⁺≡C⁻',
      },
      {
        id: 'we62-r2',
        molecule: { kind: 'linear', segments: [{ text: 'Ph—NH₂', unit: 'reagent' }] },
        label: 'Aniline (1° aromatic)',
        metric: 'PASS (+)',
        strength: 100,
        tone: 'reagent',
        highlight: true,
        note: 'Forms foul Ph—N⁺≡C⁻',
      },
      {
        id: 'we62-r3',
        molecule: { kind: 'linear', segments: [{ text: 'MeNHEt / Me₃N', unit: 'reactiveSite' }] },
        label: '2° & 3° Amines',
        metric: 'FAIL (−)',
        strength: 15,
        tone: 'reactiveSite',
        note: 'Cannot eliminate 2 HCl equivalents',
      },
    ],
    shortCaption:
      'Both 1° aliphatic (PrNH₂) and 1° aromatic (PhNH₂) amines pass; 2° and 3° amines fail completely.',
  },
};

/* ============================================================================
   LESSON 6.3 — STEREOSPECIFIC SYN-CYCLOPROPANATION OF ALKENES
   ============================================================================ */

const LESSON_6_3_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-6-3-beats',
  beats: [
    // Beat 1: Cis (Meso) vs Trans (Racemic ±) Compare
    {
      kind: 'compare',
      id: 'l63-b1-skell-stereospecific',
      title: 'Concerted 1-Step Syn-Addition Locks Alkene Geometry',
      kicker: 'Idea 1 · Cis → Cis Meso (1)  |  Trans → Trans ± Pair (2)',
      branches: [
        {
          id: 'l63-br-cis',
          title: 'cis-2-Butene + :CCl₂',
          reagentTag: 'Plane of symmetry!',
          verdict: 'favored',
          verdictLabel: '1 Meso Product',
          items: [
            {
              kind: 'ring',
              size: 3,
              substituents: [
                { vertex: 0, label: 'Cl₂', unit: 'reagent' },
                { vertex: 1, label: 'Me', unit: 'incoming', bond: 'wedge' },
                { vertex: 2, label: 'Me', unit: 'incoming', bond: 'wedge' },
              ],
              subLabel: 'cis-2,3-diMe (MESO)',
              subLabelUnit: 'reagent',
            },
          ],
          shortNote: 'Both Me stay syn (wedge/wedge) → achiral meso.',
        },
        {
          id: 'l63-br-trans',
          title: 'trans-2-Butene + :CCl₂',
          reagentTag: 'No mirror plane!',
          verdict: 'alt',
          verdictLabel: '± Enantiomers (2)',
          items: [
            {
              kind: 'ring',
              size: 3,
              substituents: [
                { vertex: 0, label: 'Cl₂', unit: 'reagent' },
                { vertex: 1, label: 'Me', unit: 'incoming', bond: 'wedge' },
                { vertex: 2, label: 'Me', unit: 'proton', bond: 'dash' },
              ],
              subLabel: 'trans (± racemic pair)',
              subLabelUnit: 'proton',
            },
          ],
          shortNote: 'Opposite faces lock chiral d/l enantiomeric pair.',
        },
      ],
      shortCaption:
        'Singlet :CCl₂ forms both C—C bonds simultaneously (zero bond rotation): cis alkene gives 1 meso ring; trans gives a (±) pair.',
    },

    // Beat 2: Electrophilic Regioselectivity on Dienes
    {
      kind: 'transformation',
      id: 'l63-b2-diene-regioselectivity',
      title: 'Electrophilic :CCl₂ Hits the MORE-Substituted, Electron-Rich C=C',
      kicker: 'Idea 2 · Sextet Carbon Seeks Higher π-Electron Density',
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'CH₂=CH', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'CH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'CH=CMe₂', unit: 'incoming' },
          ],
          subLabel: 'Trisubstituted C=C (+I rich)',
        },
        {
          kind: 'arrow',
          top: '1 eq CHCl₃ / KOH',
          topUnit: 'reagent',
          bottom: 'electrophilic :CCl₂',
          bottomUnit: 'reagent',
        },
        {
          kind: 'ring',
          size: 3,
          substituents: [
            { vertex: 0, label: 'Cl₂', unit: 'reagent' },
            { vertex: 1, label: 'Me₂', unit: 'incoming' },
            { vertex: 2, label: 'Allyl', unit: 'backbone' },
          ],
          subLabel: 'Terminal C=C untouched!',
          subLabelUnit: 'reagent',
        },
      ],
      traceLegend: ['backbone', 'incoming', 'reagent'],
      shortCaption:
        'More alkyl groups push +I electron density into C=C, so 1 eq :CCl₂ cyclopropanates the trisubstituted alkene selectively.',
    },

    // Beat 3: Bicyclic [4.1.0] Ring Formation on Cyclohexene
    {
      kind: 'transformation',
      id: 'l63-b3-cyclohexene-bicyclic',
      title: 'Cyclohexene + :CCl₂ → Cis-Fused Bicyclo[4.1.0]heptane',
      kicker: 'Idea 3 · Both New C—C Bonds Stitch onto the Same Ring Face',
      items: [
        {
          kind: 'ring',
          size: 6,
          doubleEdges: [0],
          subLabel: 'Cyclohexene',
        },
        {
          kind: 'arrow',
          top: 'CHCl₃ / KOH',
          topUnit: 'reagent',
          bottom: 'syn :CCl₂',
          bottomUnit: 'incoming',
        },
        {
          kind: 'ring',
          size: 6,
          substituents: [
            { vertex: 0, label: 'CCl₂', unit: 'reagent', bond: 'wedge' },
            { vertex: 1, label: 'H', unit: 'proton', bond: 'dash' },
          ],
          subLabel: 'Cis-[4.1.0] (achiral meso)',
          subLabelUnit: 'reagent',
        },
      ],
      traceLegend: ['backbone', 'reagent', 'proton'],
      shortCaption:
        'Syn addition across cyclohexene builds cis-7,7-dichlorobicyclo[4.1.0]heptane, whose internal mirror plane makes it meso.',
    },
  ],
};

const WE_6_3_VISUALS: WorkedExampleVisualStageSpec = {
  id: 'we-6-3-visual',
  lockedVisual: {
    kind: 'transformation',
    id: 'we63-locked',
    title: 'cis-2-Butene vs. trans-2-Butene + CHCl₃ / aq. KOH',
    kicker: 'Predict Stereoisomer Count & Optical Activity',
    items: [
      { kind: 'badge', title: 'cis- vs trans-2-Butene', subtitle: 'Separate flasks', tone: 'neutral' },
      { kind: 'arrow', top: 'CHCl₃ / aq. KOH', topUnit: 'reagent', bottom: 'singlet :CCl₂' },
      { kind: 'masked', label: 'Meso vs (±) Pair ?', subLabel: 'Check mirror plane!' },
    ],
    shortCaption:
      'Apply concerted syn-addition to predict which alkene gives a single meso product and which gives a racemic (±) pair.',
  },
  unlockedVisual: {
    kind: 'gallery',
    id: 'we63-unlocked',
    title: 'Cis Gives 1 Meso Ring; Trans Gives Chiral (±) Enantiomers',
    kicker: 'Zero Bond Rotation During Singlet :CCl₂ Cyclopropanation',
    groups: [
      {
        id: 'we63-g1',
        heading: 'Stereochemical Products',
        subtotalLabel: 'cis = 1 (meso) · trans = 2 (±)',
        cards: [
          {
            id: 'we63-c1',
            name: 'cis-Cyclopropane',
            countBadge: '1 product (MESO)',
            chiralStars: 0,
            molecule: {
              kind: 'ring',
              size: 3,
              substituents: [
                { vertex: 0, label: 'Cl₂', unit: 'reagent' },
                { vertex: 1, label: 'Me', unit: 'incoming', bond: 'wedge' },
                { vertex: 2, label: 'Me', unit: 'incoming', bond: 'wedge' },
              ],
            },
            note: 'Internal mirror plane → optically inactive',
          },
          {
            id: 'we63-c2',
            name: '(±)-trans-Cyclopropane',
            countBadge: '2 enantiomers (d, l)',
            chiralStars: 2,
            molecule: {
              kind: 'ring',
              size: 3,
              substituents: [
                { vertex: 0, label: 'Cl₂', unit: 'reagent' },
                { vertex: 1, label: 'Me', unit: 'incoming', bond: 'wedge' },
                { vertex: 2, label: 'Me', unit: 'proton', bond: 'dash' },
              ],
            },
            note: 'C₂ symmetric chiral pair → racemic mix',
          },
        ],
      },
    ],
    totalSummary: { label: 'Skell’s Rule (Singlet :CCl₂)', value: '100% Stereospecific Syn' },
    shortCaption:
      'cis-2-Butene yields 1 achiral meso dichlorocyclopropane; trans-2-butene yields a 50:50 racemic pair of trans enantiomers.',
  },
};

/* ============================================================================
   LESSON 7.1 — REIMER–TIEMANN FORMYLATION, CCl4 & BLOCKED DIENONES
   ============================================================================ */

const LESSON_7_1_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-7-1-beats',
  beats: [
    // Beat 1: Reimer-Tiemann Ortho-Salicylaldehyde Transformation
    {
      kind: 'transformation',
      id: 'l71-b1-rt-salicylaldehyde',
      title: 'Phenoxide + Neutral :CCl₂ Gives Ortho-Salicylaldehyde Major',
      kicker: 'Idea 1 · Na⁺ Chelation + Intramolecular H-Bonding Favor Ortho',
      items: [
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }],
          subLabel: 'Phenol → PhO⁻Na⁺',
        },
        {
          kind: 'arrow',
          top: 'CHCl₃ / NaOH, 340 K',
          topUnit: 'reagent',
          bottom: 'via :CCl₂ → H₃O⁺',
          bottomUnit: 'proton',
        },
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OH', unit: 'reactiveSite' },
            { vertex: 1, label: 'CHO', unit: 'reagent' },
          ],
          subLabel: 'Salicylaldehyde (Major)',
          subLabelUnit: 'reagent',
        },
      ],
      traceLegend: ['backbone', 'reactiveSite', 'reagent', 'proton'],
      shortCaption:
        'Aqueous NaOH forms phenoxide AND neutral singlet :CCl₂; ortho attack followed by —CHCl₂ hydrolysis gives salicylaldehyde.',
    },

    // Beat 2: CHCl3 (—CHO) vs CCl4 (—COOH) Compare
    {
      kind: 'compare',
      id: 'l71-b2-chcl3-vs-ccl4',
      title: 'Swap CHCl₃ for CCl₄: Salicylaldehyde → Salicylic Acid',
      kicker: 'Idea 2 · Count the Chlorines Hydrolyzed on the Ring',
      branches: [
        {
          id: 'l71-br-chcl3',
          title: 'CHCl₃ / NaOH → H₃O⁺',
          reagentTag: '—CHCl₂ (2 Cl)',
          verdict: 'favored',
          verdictLabel: '—CHO Aldehyde',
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
          shortNote: '2 C—Cl bonds hydrolyze → Salicylaldehyde.',
        },
        {
          id: 'l71-br-ccl4',
          title: 'CCl₄ / NaOH → H₃O⁺',
          reagentTag: '—CCl₃ (3 Cl)',
          verdict: 'alt',
          verdictLabel: '—COOH Acid',
          items: [
            {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'OH', unit: 'reactiveSite' },
                { vertex: 1, label: 'COOH', unit: 'incoming' },
              ],
            },
          ],
          shortNote: '3 C—Cl bonds hydrolyze → Salicylic acid.',
        },
      ],
      shortCaption:
        'Chloroform installs —CHCl₂ (→ —CHO); carbon tetrachloride installs —CCl₃, which hydrolyzes straight to —COOH.',
    },

    // Beat 3: Blocked-Phenol Dienone (p-Cresol) vs β-Naphthol
    {
      kind: 'compare',
      id: 'l71-b3-blocked-dienone',
      title: 'Blocked p-Cresol Traps a Cyclohexadienone (Intact —CHCl₂!)',
      kicker: 'Idea 3 · No H at Quaternary C4 = Cannot Re-Aromatize',
      branches: [
        {
          id: 'l71-br-cresol',
          title: 'p-Cresol Para Attack',
          reagentTag: 'Quaternary C4 trap',
          verdict: 'blocked',
          verdictLabel: 'Dienone Trap!',
          items: [
            {
              kind: 'ring',
              size: 6,
              doubleEdges: [1, 4],
              substituents: [
                { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
                { vertex: 3, label: 'Me/CHCl₂', unit: 'proton' },
              ],
            },
          ],
          shortNote: 'No H on C4 → stops at dienone with unhydrolyzed —CHCl₂!',
        },
        {
          id: 'l71-br-naphthol',
          title: 'β-Naphthol + CHCl₃ / NaOH',
          reagentTag: 'C1 ONLY (not C3)',
          verdict: 'favored',
          verdictLabel: '1-Formyl Only',
          items: [
            {
              kind: 'badge',
              title: '2-OH-1-Naphthaldehyde',
              subtitle: '2nd ring keeps 6π sextet',
              tone: 'teal',
            },
          ],
          shortNote: 'Attack at C1 preserves the fused benzene aromatic ring.',
        },
      ],
      shortCaption:
        'When :CCl₂ attacks a methyl-blocked carbon, no proton can leave to restore aromaticity, trapping an intact —CHCl₂ dienone.',
    },
  ],
};

const WE_7_1_VISUALS: WorkedExampleVisualStageSpec = {
  id: 'we-7-1-visual',
  lockedVisual: {
    kind: 'transformation',
    id: 'we71-locked',
    title: 'p-Cresol + CHCl₃ / aq. NaOH: Normal Ortho vs. Blocked C4',
    kicker: 'Check Whether C4 Carries a Proton to Rearomatize',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OH', unit: 'reactiveSite' },
          { vertex: 3, label: 'Me', unit: 'proton' },
        ],
      },
      { kind: 'arrow', top: 'CHCl₃ / NaOH', topUnit: 'reagent' },
      { kind: 'masked', label: '2 Products ?', subLabel: 'Ortho + Blocked C4' },
    ],
    shortCaption:
      'Predict both products when para-blocked p-cresol reacts with singlet :CCl₂ under basic Reimer–Tiemann conditions.',
  },
  unlockedVisual: {
    kind: 'compare',
    id: 'we71-unlocked',
    title: 'Ortho Gives Normal —CHO; C4 Stops at Unhydrolyzed Dienone',
    kicker: 'No Phenoxide Rearomatization → No —CHCl₂ Hydrolysis',
    branches: [
      {
        id: 'we71-br1',
        title: 'Ortho Attack (Has H)',
        reagentTag: 'Rearomatizes',
        verdict: 'favored',
        verdictLabel: 'o-Aldehyde',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 1, label: 'CHO', unit: 'reagent' },
              { vertex: 3, label: 'Me', unit: 'proton' },
            ],
          },
        ],
        shortNote: 'Normal —CHCl₂ hydrolysis gives 2-hydroxy-5-methylbenzaldehyde.',
      },
      {
        id: 'we71-br2',
        title: 'Para C4 Attack (No H!)',
        reagentTag: 'Quaternary C4',
        verdict: 'blocked',
        verdictLabel: 'Dienone —CHCl₂',
        items: [
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [1, 4],
            substituents: [
              { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
              { vertex: 3, label: 'Me/CHCl₂', unit: 'proton' },
            ],
          },
        ],
        shortNote: 'Without rearomatization, —CHCl₂ never hydrolyzes to —CHO!',
      },
    ],
    shortCaption:
      'Quaternary C4 lacks a proton, trapping a cross-conjugated cyclohexadienone whose —CHCl₂ group remains completely intact.',
  },
};

/* ============================================================================
   LESSON 7.2 — ABNORMAL REIMER–TIEMANN RING EXPANSION (5 → 6)
   ============================================================================ */

const LESSON_7_2_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-7-2-beats',
  beats: [
    // Beat 1: Pyrrole → 3-Chloropyridine (Real 5-Ring → 6-Ring Expansion!)
    {
      kind: 'transformation',
      id: 'l72-b1-pyrrole-expansion',
      title: 'Abnormal Reimer–Tiemann: Pyrrole Expands to 3-Chloropyridine',
      kicker: 'Idea 1 · :CCl₂ Inserts Strictly Between C2 and C3',
      items: [
        {
          kind: 'ring',
          size: 5,
          heteroatoms: { 0: { label: 'NH', unit: 'reagent' } },
          doubleEdges: [1, 3],
          subLabel: 'Pyrrole (5-ring)',
        },
        {
          kind: 'arrow',
          top: 'CHCl₃ / NaOH',
          topUnit: 'incoming',
          bottom: '−HCl unzip',
          bottomUnit: 'reactiveSite',
        },
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          heteroatoms: { 0: { label: 'N', unit: 'reagent' } },
          substituents: [{ vertex: 2, label: 'Cl', unit: 'reactiveSite' }],
          subLabel: '3-Chloropyridine (6-ring!)',
          subLabelUnit: 'reagent',
        },
      ],
      traceLegend: ['backbone', 'reagent', 'incoming', 'reactiveSite'],
      shortCaption:
        'Cyclopropanation of pyrrole C2=C3 followed by bicyclic ring unzipping (−HCl) locks chlorine strictly at C3 (meta to N).',
    },

    // Beat 2: Indole → 3-Chloroquinoline
    {
      kind: 'transformation',
      id: 'l72-b2-indole-quinoline',
      title: 'Indole Undergoes the Exact Same C2=C3 Ring Expansion',
      kicker: 'Idea 2 · Benzene Sextet Stays Untouched Throughout',
      items: [
        {
          kind: 'badge',
          title: 'Indole (6,5-fused)',
          subtitle: 'Attack hits pyrrole C2=C3',
          tone: 'neutral',
        },
        {
          kind: 'arrow',
          top: 'CHCl₃ / NaOH, Δ',
          topUnit: 'incoming',
          bottom: 'abnormal RT (−HCl)',
          bottomUnit: 'reagent',
        },
        {
          kind: 'badge',
          title: '3-Chloroquinoline',
          subtitle: '6,6-fused · Cl strictly at C3!',
          tone: 'teal',
        },
      ],
      traceLegend: ['incoming', 'reagent'],
      shortCaption:
        'Singlet :CCl₂ adds selectively across indole’s pyrrole C2=C3 double bond, expanding the 5-ring into 3-chloroquinoline.',
    },

    // Beat 3: All 3 Classic 5 → 6 Aromatic Ring Expansions Ladder
    {
      kind: 'ladder',
      id: 'l72-b3-three-expansions',
      title: 'All Three Classic 5 → 6 Aromatic Ring Expansions',
      kicker: 'Idea 3 · Aromaticity Drives Strained Cyclopropane Opening',
      mode: 'ranked',
      directionLabel: '5-Membered Ring + :CCl₂  →  6-Membered Chloro-Aromatic (−HCl)',
      rungs: [
        {
          id: 'l72-r1',
          molecule: {
            kind: 'ring',
            size: 6,
            aromatic: true,
            heteroatoms: { 0: { label: 'N', unit: 'reagent' } },
            substituents: [{ vertex: 2, label: 'Cl', unit: 'reactiveSite' }],
          },
          label: 'Pyrrole → 3-Chloropyridine',
          metric: '5 → 6 (Cl at C3)',
          strength: 100,
          tone: 'reagent',
          highlight: true,
          note: 'Plus normal pyrrole-2-carbaldehyde',
        },
        {
          id: 'l72-r2',
          molecule: { kind: 'badge', title: '3-Cl-Quinoline', tone: 'teal' },
          label: 'Indole → 3-Chloroquinoline',
          metric: '6,5 → 6,6 (Cl at C3)',
          strength: 85,
          tone: 'incoming',
          note: 'Plus minor indole-3-carbaldehyde',
        },
        {
          id: 'l72-r3',
          molecule: {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 0, label: 'Cl', unit: 'reactiveSite' }],
          },
          label: 'Cyclopentadiene → Chlorobenzene',
          metric: '5 → 6 (All-C)',
          strength: 92,
          tone: 'proton',
          highlight: true,
          note: 'Deprotonated Cp⁻ + :CCl₂ → Ph—Cl!',
        },
      ],
      shortCaption:
        'Every abnormal Reimer–Tiemann expansion trades a strained bicyclic cyclopropane + HCl for a 6-membered aromatic ring.',
    },
  ],
};

const WE_7_2_VISUALS: WorkedExampleVisualStageSpec = {
  id: 'we-7-2-visual',
  lockedVisual: {
    kind: 'transformation',
    id: 'we72-locked',
    title: 'Pyrrole + CHCl₃ / Base: Where Does the Surviving Cl Land?',
    kicker: 'Trace Carbene Insertion Between C2 and C3',
    items: [
      {
        kind: 'ring',
        size: 5,
        heteroatoms: { 0: { label: 'NH', unit: 'reagent' } },
        doubleEdges: [1, 3],
      },
      { kind: 'arrow', top: 'CHCl₃ / KOtBu', topUnit: 'incoming' },
      { kind: 'masked', label: '2-, 3-, or 4-Cl ?', subLabel: 'Map C2—*C(Cl)—C3' },
    ],
    shortCaption:
      'Follow the carbene carbon atom during bicyclic unzipping to locate chlorine on the expanded pyridine ring.',
  },
  unlockedVisual: {
    kind: 'transformation',
    id: 'we72-unlocked',
    title: 'Carbene Inserts Between C2 & C3 → Strictly 3-Chloropyridine!',
    kicker: 'N(1) — C2 — *C3(Cl) — C4 — C5 — C6',
    items: [
      {
        kind: 'ring',
        size: 5,
        heteroatoms: { 0: { label: 'NH', unit: 'reagent' } },
        doubleEdges: [1, 3],
        subLabel: 'C2=C3 adds :CCl₂',
      },
      { kind: 'arrow', top: 'unzip −HCl', topUnit: 'reactiveSite' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        heteroatoms: { 0: { label: 'N', unit: 'reagent' } },
        substituents: [{ vertex: 2, label: 'Cl', unit: 'reactiveSite' }],
        subLabel: '3-Chloropyridine (meta!)',
        subLabelUnit: 'reagent',
      },
    ],
    shortCaption:
      'Because :CCl₂ bridges C2 and C3, unzipping the internal C2—C3 bond places the carbene C—Cl unit strictly at position 3.',
  },
};

/* ============================================================================
   LESSON 7.3 — KOLBE–SCHMITT, COUNTERION SWITCH & ASPIRIN SYNTHESIS
   ============================================================================ */

const LESSON_7_3_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-7-3-beats',
  beats: [
    // Beat 1: Na+ (Ortho) vs K+ / 200 °C (Para) Counterion Switch
    {
      kind: 'compare',
      id: 'l73-b1-kolbe-counterion',
      title: 'Kolbe–Schmitt Counterion Switch: Small Na⁺ → Ortho; Large K⁺ → Para',
      kicker: 'Idea 1 · Neutral CO₂ Is the Electrophile',
      branches: [
        {
          id: 'l73-br-na',
          title: 'PhO⁻Na⁺ + CO₂ (125 °C)',
          reagentTag: 'Tight Na⁺ chelate',
          verdict: 'favored',
          verdictLabel: 'Ortho (Salicylic)',
          items: [
            {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'OH', unit: 'reactiveSite' },
                { vertex: 1, label: 'COOH', unit: 'reagent' },
              ],
            },
          ],
          shortNote: '4–7 atm + H₃O⁺ → 2-hydroxybenzoic acid (major).',
        },
        {
          id: 'l73-br-k',
          title: 'PhO⁻K⁺ + CO₂ (~200 °C)',
          reagentTag: 'Bulky K⁺ + high Δ',
          verdict: 'alt',
          verdictLabel: 'Para Major!',
          items: [
            {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'OH', unit: 'reactiveSite' },
                { vertex: 3, label: 'COOH', unit: 'proton' },
              ],
            },
          ],
          shortNote: 'Thermodynamic control favors steric para-hydroxybenzoic acid.',
        },
      ],
      shortCaption:
        'Small Na⁺ locks CO₂ into a 6-membered ortho chelate (salicylic acid); bulky K⁺ at ~200 °C flips selectivity to para.',
    },

    // Beat 2: Salicylic Acid → Aspirin, Wintergreen & Salol Ladder
    {
      kind: 'ladder',
      id: 'l73-b2-salicylic-esters',
      title: 'Targeting —OH vs. —COOH on Salicylic Acid',
      kicker: 'Idea 2 · Three Famous Pharmaceutical Esters',
      mode: 'ranked',
      directionLabel: 'Acetylate —OH (Aspirin)  vs.  Esterify —COOH (Wintergreen / Salol)',
      rungs: [
        {
          id: 'l73-r-aspirin',
          molecule: {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OAc', unit: 'incoming' },
              { vertex: 1, label: 'COOH', unit: 'reagent' },
            ],
          },
          label: '+ Ac₂O / H⁺ → Aspirin',
          metric: 'Hits —OH!',
          strength: 100,
          tone: 'reagent',
          highlight: true,
          note: '2-Acetoxybenzoic acid (—COOH stays free!)',
        },
        {
          id: 'l73-r-winter',
          molecule: {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 1, label: 'COOMe', unit: 'proton' },
            ],
          },
          label: '+ MeOH / H₂SO₄ → Oil of Wintergreen',
          metric: 'Hits —COOH',
          strength: 75,
          tone: 'proton',
          note: 'Methyl salicylate (phenolic —OH stays free!)',
        },
        {
          id: 'l73-r-salol',
          molecule: {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 1, label: 'COOPh', unit: 'incoming' },
            ],
          },
          label: '+ PhOH / POCl₃ → Salol',
          metric: 'Hits —COOH',
          strength: 55,
          tone: 'incoming',
          note: 'Phenyl salicylate (antiseptic)',
        },
      ],
      shortCaption:
        'Ac₂O/H⁺ masks phenolic —OH to give Aspirin; MeOH/H⁺ or PhOH/POCl₃ esterifies —COOH while leaving —OH free.',
    },

    // Beat 3: Interactive Lab Separation Matrix (NaHCO3 & FeCl3)
    {
      kind: 'ladder',
      id: 'l73-b3-lab-test-matrix',
      title: 'Separating Phenol, Salicylic Acid & Aspirin in Two Drops',
      kicker: 'Idea 3 · Tap Each Reagent to Check CO₂↑ vs Violet Complex',
      mode: 'matrix',
      reagents: [
        { id: 'nahco3', label: 'aq. NaHCO₃', subLabel: 'Tests —COOH' },
        { id: 'fecl3', label: 'Neutral FeCl₃', subLabel: 'Tests free ArOH' },
      ],
      targets: [
        {
          id: 'sal-phenol',
          label: 'Phenol (pKa ≈ 10)',
          molecule: {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }],
          },
          outcomes: {
            nahco3: { status: 'inert', productLabel: 'NO CO₂↑ (too weak)' },
            fecl3: { status: 'reacts', productLabel: 'Violet complex (+)' },
          },
        },
        {
          id: 'sal-acid',
          label: 'Salicylic Acid (both groups)',
          molecule: {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 1, label: 'COOH', unit: 'reagent' },
            ],
          },
          outcomes: {
            nahco3: { status: 'reacts', productLabel: 'Brisk CO₂↑ (+)' },
            fecl3: { status: 'reacts', productLabel: 'Violet complex (+)' },
          },
        },
        {
          id: 'sal-aspirin',
          label: 'Pure Aspirin (masked —OAc)',
          molecule: {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OAc', unit: 'incoming' },
              { vertex: 1, label: 'COOH', unit: 'reagent' },
            ],
          },
          outcomes: {
            nahco3: { status: 'reacts', productLabel: 'Brisk CO₂↑ (+)' },
            fecl3: { status: 'inert', productLabel: 'NEGATIVE (no free —OH!)' },
          },
        },
      ],
      shortCaption:
        'Signature (NaHCO₃ / FeCl₃): Phenol (−/+), Salicylic acid (+/+), Pure Aspirin (+/−) — FeCl₃ catches unacetylated impurity!',
    },
  ],
};

const WE_7_3_VISUALS: WorkedExampleVisualStageSpec = {
  id: 'we-7-3-visual',
  lockedVisual: {
    kind: 'transformation',
    id: 'we73-locked',
    title: 'Salicylic Acid → Aspirin: Which Reagent & Which Purity Check?',
    kicker: 'Acetylate Phenolic —OH Without Touching —COOH',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OH', unit: 'reactiveSite' },
          { vertex: 1, label: 'COOH', unit: 'reagent' },
        ],
      },
      { kind: 'arrow', top: 'Reagent ?', topUnit: 'incoming' },
      { kind: 'masked', label: 'Aspirin ?', subLabel: 'Check NaHCO₃ & FeCl₃' },
    ],
    shortCaption:
      'Pick the reagent that converts salicylic acid into Aspirin and verify its NaHCO₃ and FeCl₃ test outcomes.',
  },
  unlockedVisual: {
    kind: 'transformation',
    id: 'we73-unlocked',
    title: 'Ac₂O / H⁺ Gives Aspirin (+NaHCO₃, −FeCl₃)',
    kicker: 'Free —COOH Evolves CO₂↑; Masked —OAc Stays Yellow in FeCl₃',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OH', unit: 'reactiveSite' },
          { vertex: 1, label: 'COOH', unit: 'reagent' },
        ],
      },
      { kind: 'arrow', top: 'Ac₂O / H⁺', topUnit: 'incoming', bottom: '−AcOH' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OAc', unit: 'incoming' },
          { vertex: 1, label: 'COOH', unit: 'reagent' },
        ],
        subLabel: '+NaHCO₃ · −FeCl₃!',
        subLabelUnit: 'reagent',
      },
    ],
    shortCaption:
      'Ac₂O / H⁺ acetylates ONLY phenolic —OH to give Aspirin, which passes aq. NaHCO₃ (CO₂↑) and stays negative with neutral FeCl₃.',
  },
};

/* ============================================================================
   REGISTRATION
   ============================================================================ */

export function registerUnit5To7Lessons(): void {
  registerLessonBeatVisuals({
    '5-1': LESSON_5_1_BEATS,
    '5-2': LESSON_5_2_BEATS,
    '5-3': LESSON_5_3_BEATS,
    '6-1': LESSON_6_1_BEATS,
    '6-2': LESSON_6_2_BEATS,
    '6-3': LESSON_6_3_BEATS,
    '7-1': LESSON_7_1_BEATS,
    '7-2': LESSON_7_2_BEATS,
    '7-3': LESSON_7_3_BEATS,
  });

  registerVisualWorkedExamples({
    'we-5-1': WE_5_1_VISUALS,
    'we-5-2': WE_5_2_VISUALS,
    'we-5-3': WE_5_3_VISUALS,
    'we-6-1': WE_6_1_VISUALS,
    'we-6-2': WE_6_2_VISUALS,
    'we-6-3': WE_6_3_VISUALS,
    'we-7-1': WE_7_1_VISUALS,
    'we-7-2': WE_7_2_VISUALS,
    'we-7-3': WE_7_3_VISUALS,
  });
}
