/**
 * Chapter 2 · Unit 2 (Part 2): Acetals, Ketals, Protection, Sugar Rings, Hydration & Thioacetals
 * Need-based 5-archetype visual specs:
 *  - 3 Concept Lessons (`c2-2-4`, `c2-2-5`, `c2-2-6`): 9 beat visuals
 *  - 3 Guided Worked Examples (`we-c2-2-4`, `we-c2-2-5`, `we-c2-2-6`): 6 visuals (locked + unlocked)
 *  - 35 MCQ Solutions (`c2-u2-q84-sol`..`c2-u2-q118-sol`): 35 visuals
 * Total: 50 validated visuals.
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
   CONCEPT LESSONS (2.4, 2.5, 2.6 — 9 BEAT VISUALS)
   ============================================================================ */

const C2_LESSON_2_4: LessonBeatsVisualSpec = {
  id: 'c2-2-4',
  beats: [
    {
      kind: 'mechanism',
      id: 'c2-l24-b1',
      title: 'Acid-Catalyzed Hemiacetal → Oxocarbenium → Acetal',
      kicker: 'Dry HCl / PTSA Drives Water Out',
      rows: [
        {
          id: 'c2-l24-b1-r1',
          stepNumber: 1,
          title: 'ROH Adds Under Acid to Form Hemiacetal',
          items: [
            { kind: 'carbonyl', left: { text: 'R', unit: 'backbone' }, right: { text: 'H', unit: 'proton' }, subLabel: 'Carbonyl' },
            { kind: 'arrow', top: 'R′OH / H⁺', topUnit: 'reagent', width: 88 },
            { kind: 'linear', segments: [{ text: 'R—CH(OH)(OR′)', unit: 'reactiveSite' }], subLabel: 'Hemiacetal' },
          ],
          shortCaption: 'First alcohol equivalent adds across protonated C=O to give an acid- and base-sensitive hemiacetal.',
        },
        {
          id: 'c2-l24-b1-r2',
          stepNumber: 2,
          title: 'Dehydration to Oxocarbenium Ion & Second ROH Trap',
          items: [
            {
              kind: 'skeletal',
              width: 118,
              height: 68,
              bonds: [
                { x1: -28, y1: 12, x2: -2, y2: 0, unit: 'backbone' },
                { x1: -2, y1: 0, x2: 24, y2: 14, unit: 'reagent' },
                { x1: -2, y1: 0, x2: 16, y2: -20, unit: 'reactiveSite', anchor: 'ohBond' },
              ],
              atoms: [
                { x: -32, y: 15, text: 'R', unit: 'backbone', align: 'right' },
                { x: 28, y: 18, text: 'OR′', unit: 'reagent', align: 'left', anchor: 'orAtom', lonePair: 'bottom' },
                { x: 20, y: -22, text: 'OH₂⁺', unit: 'proton', anchor: 'oh2', halo: true },
              ],
              subLabel: 'Leaving H₂O',
            },
            { kind: 'arrow', top: '−H₂O, +R′OH', topUnit: 'reagent', width: 92 },
            { kind: 'linear', segments: [{ text: 'R—CH(OR′)₂', unit: 'incoming' }], subLabel: 'Base-stable acetal' },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'orAtom' }, to: { item: 0, anchor: 'ohBond', dx: -10, dy: 8 }, bend: 'down' },
            { from: { item: 0, anchor: 'ohBond' }, to: { item: 0, anchor: 'oh2' }, bend: 'up' },
          ],
          shortCaption: 'Alkoxy lone pair kicks out H₂O via oxocarbenium intermediate before the second R′OH traps C1.',
        },
      ],
    },
    {
      kind: 'compare',
      id: 'c2-l24-b2',
      title: 'Why Ethylene Glycol Outpaces Monohydric Alcohols',
      kicker: 'Entropic Ring Advantage',
      branches: [
        {
          id: 'c2-l24-b2-a',
          title: 'HO—CH₂—CH₂—OH / H⁺',
          verdict: 'favored',
          verdictLabel: 'Much Faster (91 > 90)',
          items: [
            {
              kind: 'ring',
              size: 5,
              heteroatoms: { 1: { label: 'O', unit: 'incoming' }, 4: { label: 'O', unit: 'incoming' } },
              substituents: [{ vertex: 0, label: 'Me', unit: 'backbone' }],
            },
          ],
          shortNote: 'Primary —OH + intramolecular 5-membered ring closure wins on entropy.',
        },
        {
          id: 'c2-l24-b2-b',
          title: '2 (CH₃)₂CH—OH / H⁺',
          verdict: 'blocked',
          verdictLabel: 'Much Slower',
          items: [{ kind: 'linear', segments: [{ text: 'CH₃—CH(OⁱPr)₂', unit: 'reactiveSite' }] }],
          shortNote: 'Must collide with two separate sterically branched secondary alcohols.',
        },
      ],
      shortCaption: 'Intramolecular 5-membered cyclic acetal closure with primary ethylene glycol outpaces 2 eq secondary iPrOH.',
    },
    {
      kind: 'gallery',
      id: 'c2-l24-b3',
      title: 'Diol Spacing Sets Ring Size & Glycerol Isomer Count',
      groups: [
        {
          id: 'c2-l24-grp',
          heading: 'Ring Closure Modes',
          subtotalLabel: '5-ring vs 6-ring + Glycerol = 6',
          cards: [
            {
              id: 'c2-l24-g1',
              molecule: { kind: 'ring', size: 5, heteroatoms: { 1: { label: 'O', unit: 'incoming' }, 4: { label: 'O', unit: 'incoming' } } },
              name: '1,2-Diols (Dioxolane)',
              countBadge: '5-Ring',
              highlight: true,
            },
            {
              id: 'c2-l24-g2',
              molecule: { kind: 'ring', size: 6, heteroatoms: { 1: { label: 'O', unit: 'reagent' }, 5: { label: 'O', unit: 'reagent' } } },
              name: '1,3-Diols / Spiro[5.5]',
              countBadge: '6-Ring',
            },
            {
              id: 'c2-l24-g3',
              molecule: { kind: 'linear', segments: [{ text: '4 (5-ring) + 2 GI (6-ring)', unit: 'proton' }] },
              name: 'Glycerol + CH₃CHO',
              countBadge: '6 total isomers',
            },
          ],
        },
      ],
      totalSummary: { label: 'Glycerol Total', formula: '4 + 2 =', value: '6' },
      shortCaption: 'Match diol tether length directly to ring size, and always check the 6-ring mirror plane in glycerol.',
    },
  ],
};

const C2_LESSON_2_5: LessonBeatsVisualSpec = {
  id: 'c2-2-5',
  beats: [
    {
      kind: 'transformation',
      id: 'c2-l25-b1',
      title: 'Protecting the More Reactive Carbonyl Against Grignard / WKR / LAH',
      kicker: 'Base- & Hydride-Inert Cyclic Acetal',
      items: [
        {
          kind: 'ring',
          size: 6,
          substituents: [
            { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
            { vertex: 2, label: 'CHO', unit: 'reagent' },
          ],
          subLabel: 'Aldehyde faster',
        },
        { kind: 'arrow', top: '1. (CH₂OH)₂/H⁺', topUnit: 'reagent', width: 92 },
        {
          kind: 'ring',
          size: 6,
          substituents: [
            { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
            { vertex: 2, label: 'Acetal', unit: 'incoming' },
          ],
          subLabel: 'Ketone exposed',
        },
        { kind: 'arrow', top: '2. MeMgBr / 3. H₃O⁺', topUnit: 'reagent', width: 98 },
        {
          kind: 'ring',
          size: 6,
          substituents: [
            { vertex: 0, label: 'OH/Me', unit: 'incoming' },
            { vertex: 2, label: 'CHO', unit: 'reagent' },
          ],
          subLabel: 'Ketone reacted!',
        },
      ],
      shortCaption: 'One equiv ethylene glycol shields —CHO so CH₃MgBr or Wolff–Kishner reacts only at the ketone.',
    },
    {
      kind: 'compare',
      id: 'c2-l25-b2',
      title: 'Ketone–Ester vs Reverse Aldehyde–Ketone Selectivity',
      kicker: 'Disguise —CHO as —COOR First',
      branches: [
        {
          id: 'c2-l25-b2-a',
          title: 'Ketone + Ester (Q106, Q108)',
          verdict: 'favored',
          verdictLabel: 'Direct Ketal Mask',
          items: [{ kind: 'linear', segments: [{ text: '(CH₂OH)₂ masks Ketone → RMgBr/LAH hits COOR', unit: 'incoming' }] }],
          shortNote: 'Ketone is more reactive than ester, so ethylene glycol shields it directly.',
        },
        {
          id: 'c2-l25-b2-b',
          title: 'Ketone + CHO, Modify CHO (Q107)',
          verdict: 'alt',
          verdictLabel: 'Tollens + Esterify First',
          items: [{ kind: 'linear', segments: [{ text: 'Ag(NH₃)₂⁺ → ROH/H⁺ → Mask Ketone', unit: 'reagent' }] }],
          shortNote: 'Oxidize & esterify —CHO first so ethylene glycol can now protect the ketone.',
        },
      ],
      shortCaption: 'Shield the more reactive ketone vs an ester directly, or first convert —CHO into —COOR before protecting.',
    },
    {
      kind: 'mechanism',
      id: 'c2-l25-b3',
      title: 'Intramolecular Sugar Ring Closure (Pyranose vs Furanose)',
      kicker: 'Internal Hemiacetal / Hemiketal',
      rows: [
        {
          id: 'c2-l25-b3-r1',
          stepNumber: 1,
          title: 'C5—OH (Hexoses) or C4—OH (Pentoses) Attacks C=O Under H⁺',
          items: [
            { kind: 'linear', segments: [{ text: 'D-Glucose / D-Galactose + H⁺', unit: 'backbone' }] },
            { kind: 'arrow', top: 'C5—OH → C1', topUnit: 'proton', width: 92 },
            {
              kind: 'ring',
              size: 6,
              heteroatoms: { 1: { label: 'O', unit: 'incoming' } },
              substituents: [{ vertex: 2, label: 'OH*', unit: 'reactiveSite' }, { vertex: 0, label: 'CH₂OH', unit: 'proton' }],
              subLabel: 'Pyranose (6-ring)',
            },
          ],
          shortCaption: 'Glucose & galactose yield 6-membered pyranoses; D-fructose & D-ribose yield 5-membered furanoses.',
        },
      ],
    },
  ],
};

const C2_LESSON_2_6: LessonBeatsVisualSpec = {
  id: 'c2-2-6',
  beats: [
    {
      kind: 'gallery',
      id: 'c2-l26-b1',
      title: 'Three Exceptions With Ultra-High Hydration Equilibrium',
      groups: [
        {
          id: 'c2-l26-grp',
          heading: 'Isolable Gem-Diol Hydrates',
          subtotalLabel: 'Strain relief · −I H-bond cage',
          cards: [
            {
              id: 'c2-l26-g1',
              molecule: {
                kind: 'ring',
                size: 3,
                substituents: [
                  { vertex: 0, label: 'OH', angleOffsetDeg: -30, unit: 'proton' },
                  { vertex: 0, label: 'OH', angleOffsetDeg: 30, unit: 'incoming' },
                ],
              },
              name: 'Cyclopropanone (Q111)',
              countBadge: 'Strain Relief',
              highlight: true,
            },
            {
              id: 'c2-l26-g2',
              molecule: { kind: 'linear', segments: [{ text: 'Cl₃C—CH(OH)₂', unit: 'reagent' }] },
              name: 'Chloral Hydrate (Q112)',
              countBadge: 'H-Bond Cage',
            },
            {
              id: 'c2-l26-g3',
              molecule: {
                kind: 'ring',
                size: 5,
                substituents: [
                  { vertex: 1, label: 'O', bond: 'double', unit: 'backbone' },
                  { vertex: 2, label: 'OH', angleOffsetDeg: -22, unit: 'proton' },
                  { vertex: 2, label: 'OH', angleOffsetDeg: 22, unit: 'incoming' },
                  { vertex: 3, label: 'O', bond: 'double', unit: 'backbone' },
                ],
              },
              name: 'Ninhydrin (Q113)',
              countBadge: 'C2 (Q) Site',
            },
          ],
        },
      ],
      totalSummary: { label: 'K_eq Factor', formula: 'Strain / −I +', value: 'H-Bonds' },
      shortCaption: 'Angle strain, strong −I electron pull, and intramolecular H-bonds stabilize isolable gem-diols.',
    },
    {
      kind: 'mechanism',
      id: 'c2-l26-b2',
      title: 'Corey–Seebach Thioacetal Umpolung (Acyl Anion Equivalent)',
      kicker: 'Carbonyl Polarity Reversal',
      rows: [
        {
          id: 'c2-l26-b2-r1',
          stepNumber: 1,
          title: 'Base Removes Thioacetal C—H → Sₙ2 Alkylation',
          items: [
            { kind: 'linear', segments: [{ text: 'R—CH(—S—CH₂—)₂', unit: 'backbone' }], subLabel: 'Acidic C—H' },
            { kind: 'arrow', top: 'NaNH₂ / BuLi', topUnit: 'reagent', bottom: 'Then CH₃I', bottomUnit: 'incoming', width: 98 },
            { kind: 'linear', segments: [{ text: 'R—C(CH₃)(—S—CH₂—)₂', unit: 'electrons' }], subLabel: 'Alkylated' },
          ],
          shortCaption: 'Deprotonating R—CH(SR)₂ turns an electrophilic aldehyde carbon into a nucleophilic acyl anion.',
        },
        {
          id: 'c2-l26-b2-r2',
          stepNumber: 2,
          title: 'Thiophilic HgCl₂ / H₂O Unmasking Restores Carbonyl',
          items: [
            { kind: 'linear', segments: [{ text: 'R—C(CH₃)(—S—CH₂—)₂', unit: 'electrons' }], subLabel: 'Thioketal' },
            { kind: 'arrow', top: 'HgCl₂ / H₂O', topUnit: 'reagent', width: 92 },
            { kind: 'carbonyl', left: { text: 'R', unit: 'backbone' }, right: { text: 'CH₃', unit: 'incoming' }, subLabel: 'Ketone' },
          ],
          shortCaption: 'Hg²⁺ coordinates sulfur cleanly to unmask the new alkylated ketone.',
        },
      ],
    },
    {
      kind: 'compare',
      id: 'c2-l26-b3',
      title: 'Two Fates of Cyclic Thioketals: H₂/Ni vs HgCl₂/H₂O',
      kicker: 'Do Not Confuse the Unmasking Reagent!',
      branches: [
        {
          id: 'c2-l26-b3-a',
          title: 'H₂ / Raney Ni (Mozingo Q116–118)',
          verdict: 'favored',
          verdictLabel: 'C=O → CH₂ Alkane',
          items: [{ kind: 'linear', segments: [{ text: 'Ph—CO—Me → Ph—CH₂—Me', unit: 'incoming' }] }],
          shortNote: 'Neutral C—S hydrogenolysis deoxygenates ketones while sparing benzene rings.',
        },
        {
          id: 'c2-l26-b3-b',
          title: 'HgCl₂ / H₂O (Umpolung Q114–115)',
          verdict: 'alt',
          verdictLabel: 'Hydrolyzes Back to C=O',
          items: [{ kind: 'linear', segments: [{ text: 'Me₂C(S₂) → CH₃—CO—CH₃', unit: 'reactiveSite' }] }],
          shortNote: 'Thiophilic Hg²⁺ restores the carbonyl after C—C alkylation.',
        },
      ],
      shortCaption: 'Raney Ni/H₂ reduces thioketals all the way to alkanes, whereas HgCl₂/H₂O hydrolyzes them cleanly back to C=O.',
    },
  ],
};

/* ============================================================================
   GUIDED WORKED EXAMPLES (2.4, 2.5, 2.6 — LOCKED + UNLOCKED)
   ============================================================================ */

const C2_WE_2_4_TO_2_6: Record<string, WorkedExampleVisualStageSpec> = {
  'we-c2-2-4': {
    id: 'we-c2-2-4',
    lockedVisual: {
      kind: 'transformation',
      id: 'we-c2-2-4-lock',
      title: 'Glycerol + CH₃CHO / Catalytic H⁺: Counting Stereoisomers',
      items: [
        { kind: 'linear', segments: [{ text: 'HOCH₂—CH(OH)—CH₂OH', unit: 'backbone' }], subLabel: '3 OH handles' },
        { kind: 'arrow', top: 'CH₃—CHO / H⁺', topUnit: 'reagent', width: 96 },
        { kind: 'masked', label: '? Isomers', subLabel: 'Check 5-ring vs 6-ring' },
      ],
      shortCaption: 'Check both ring closures (1,2-OH vs 1,3-OH) and inspect each ring for a mirror plane.',
    },
    unlockedVisual: {
      kind: 'compare',
      id: 'we-c2-2-4-open',
      title: '4 Stereoisomers (5-Ring) + 2 Cis/Trans (6-Ring) = 6 Total',
      branches: [
        {
          id: 'we24-a',
          title: '1,2-Cyclization (5-Ring Dioxolane)',
          verdict: 'favored',
          verdictLabel: '4 Stereoisomers',
          items: [
            {
              kind: 'ring',
              size: 5,
              heteroatoms: { 1: { label: 'O', unit: 'incoming' }, 4: { label: 'O', unit: 'incoming' } },
              substituents: [{ vertex: 0, label: 'Me*', unit: 'proton' }, { vertex: 2, label: 'CH₂OH*', unit: 'incoming' }],
            },
          ],
          shortNote: '2 asymmetric stereocenters, no symmetry plane → 2² = 4.',
        },
        {
          id: 'we24-b',
          title: '1,3-Cyclization (6-Ring Dioxane)',
          verdict: 'alt',
          verdictLabel: '2 Cis/Trans GI',
          items: [
            {
              kind: 'ring',
              size: 6,
              heteroatoms: { 1: { label: 'O', unit: 'reagent' }, 5: { label: 'O', unit: 'reagent' } },
              substituents: [{ vertex: 0, label: 'Me', unit: 'proton' }, { vertex: 3, label: 'OH', unit: 'proton' }],
            },
          ],
          shortNote: 'Symmetric vertical mirror plane through C2 & C5 → only cis and trans.',
        },
      ],
      shortCaption: 'Glycerol forms 4 chiral 5-ring stereoisomers plus 2 achiral cis/trans 6-ring diastereomers = 6 total.',
    },
  },
  'we-c2-2-5': {
    id: 'we-c2-2-5',
    lockedVisual: {
      kind: 'transformation',
      id: 'we-c2-2-5-lock',
      title: 'Chemoselective Synthesis: Modify —CHO While Keeping Ketone C=O',
      items: [
        { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' }, { vertex: 3, label: 'CHO', unit: 'reagent' }] },
        { kind: 'arrow', top: 'Multi-step ?', topUnit: 'reagent', width: 92 },
        { kind: 'masked', label: 'Ketone intact?', subLabel: '4-[C(OH)Me₂]-ketone' },
      ],
      shortCaption: 'Why would adding ethylene glycol directly fail? Reverse reactivity by converting —CHO first!',
    },
    unlockedVisual: {
      kind: 'transformation',
      id: 'we-c2-2-5-open',
      title: 'Tollens → Esterify → Mask Ketone → MeMgBr → H₃O⁺',
      items: [
        { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' }, { vertex: 3, label: 'CHO', unit: 'reagent' }] },
        { kind: 'arrow', top: '1. Tollens · 2. ROH/H⁺', topUnit: 'reagent', width: 98 },
        { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' }, { vertex: 3, label: 'COOR', unit: 'proton' }] },
        { kind: 'arrow', top: '3. Glycol · 4. MeMgBr · 5. H₃O⁺', topUnit: 'incoming', width: 108 },
        { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'incoming' }, { vertex: 3, label: 'C(OH)Me₂', unit: 'incoming' }] },
      ],
      shortCaption: 'Turning —CHO into —COOR lets ethylene glycol shield the now more reactive ketone!',
    },
  },
  'we-c2-2-6': {
    id: 'we-c2-2-6',
    lockedVisual: {
      kind: 'transformation',
      id: 'we-c2-2-6-lock',
      title: 'Double Umpolung Alkylation Starting from HCHO',
      items: [
        { kind: 'linear', segments: [{ text: 'HCHO', unit: 'backbone' }], subLabel: '2 carbonyl H atoms' },
        { kind: 'arrow', top: '1. Dithiol · 2×(BuLi/MeI)', topUnit: 'reagent', bottom: 'Then HgCl₂ / H₂O', width: 112 },
        { kind: 'masked', label: '?', subLabel: 'Ketone or aldehyde?' },
      ],
      shortCaption: 'Count how many times C1—H is swapped for —CH₃ before HgCl₂ restores C=O.',
    },
    unlockedVisual: {
      kind: 'transformation',
      id: 'we-c2-2-6-open',
      title: 'HCHO → Me-Dithiolane → Me₂-Dithiolane → Acetone',
      items: [
        { kind: 'linear', segments: [{ text: 'H₂C(—S—CH₂—)₂', unit: 'backbone' }], subLabel: 'Cycle 1: +Me' },
        { kind: 'arrow', top: 'BuLi, CH₃I', topUnit: 'reagent', width: 82 },
        { kind: 'linear', segments: [{ text: 'Me—CH(—S—CH₂—)₂', unit: 'reagent' }], subLabel: 'Cycle 2: +Me' },
        { kind: 'arrow', top: 'BuLi, CH₃I → HgCl₂', topUnit: 'incoming', width: 96 },
        { kind: 'carbonyl', left: { text: 'CH₃', unit: 'incoming' }, right: { text: 'CH₃', unit: 'incoming' }, subLabel: 'Acetone' },
      ],
      shortCaption: 'Replacing both HCHO hydrogens sequentially builds 2,2-dimethyl-1,3-dithiolane, which hydrolyzes to acetone.',
    },
  },
};

/* ============================================================================
   MCQ SOLUTION VISUALS (Q84–Q118 = 35 VISUALS)
   ============================================================================ */

const C2_U2_PART2_MCQ_VISUALS: Record<string, ChemVisualSpec> = {
  'c2-u2-q84-sol': {
    kind: 'transformation',
    id: 'c2-q84-v',
    title: 'Acetaldehyde + Excess CH₃OH / H⁺ → Dimethyl Acetal',
    items: [
      { kind: 'carbonyl', left: { text: 'CH₃', unit: 'backbone' }, right: { text: 'H', unit: 'proton' } },
      { kind: 'arrow', top: 'CH₃OH / H⁺', topUnit: 'reagent', bottom: '(excess)', width: 86 },
      { kind: 'linear', segments: [{ text: 'CH₃—CH(OCH₃)₂', unit: 'incoming' }], subLabel: '1,1-Dimethoxyethane' },
    ],
    shortCaption: 'Excess CH₃OH + dry H⁺ drives the hemiacetal past water loss to give the base-stable acetal.',
  },
  'c2-u2-q85-sol': {
    kind: 'transformation',
    id: 'c2-q85-v',
    title: 'Acetone + Excess CH₃OH / H⁺ → Dimethyl Ketal',
    items: [
      { kind: 'carbonyl', left: { text: 'CH₃', unit: 'backbone' }, right: { text: 'CH₃', unit: 'backbone' } },
      { kind: 'arrow', top: 'CH₃OH / H⁺', topUnit: 'reagent', bottom: '(excess)', width: 86 },
      { kind: 'linear', segments: [{ text: '(CH₃)₂C(OCH₃)₂', unit: 'incoming' }], subLabel: '2,2-Dimethoxypropane' },
    ],
    shortCaption: 'Ketones form base-stable ketals cleanly when excess alcohol and dry acid shift equilibrium.',
  },
  'c2-u2-q86-sol': {
    kind: 'compare',
    id: 'c2-q86-v',
    title: 'Acetalization Rate: CH₃CHO (84) > (CH₃)₂C=O (85)',
    branches: [
      { id: 'q86a', title: '84 · Acetaldehyde', verdict: 'favored', verdictLabel: 'Faster (84 > 85)', items: [{ kind: 'carbonyl', left: { text: 'CH₃', unit: 'backbone' }, right: { text: 'H', unit: 'proton' } }], shortNote: 'Low hindrance + higher C=O δ⁺ accelerate CH₃OH addition.' },
      { id: 'q86b', title: '85 · Acetone', verdict: 'blocked', verdictLabel: 'Slower', items: [{ kind: 'carbonyl', left: { text: 'CH₃', unit: 'backbone' }, right: { text: 'CH₃', unit: 'backbone' } }], shortNote: 'Two methyls crowd the sp³ ketal and reduce δ⁺.' },
    ],
    shortCaption: 'Acetaldehyde acetalizes faster than acetone due to higher δ⁺ and lower tetrahedral steric clash.',
  },
  'c2-u2-q87-sol': {
    kind: 'transformation',
    id: 'c2-q87-v',
    title: 'Formaldehyde + Excess CH₃OH / H⁺ → Dimethoxymethane',
    items: [
      { kind: 'carbonyl', left: { text: 'H', unit: 'proton' }, right: { text: 'H', unit: 'proton' }, subLabel: 'HCHO' },
      { kind: 'arrow', top: 'CH₃OH / H⁺', topUnit: 'reagent', bottom: '(excess)', width: 88 },
      { kind: 'linear', segments: [{ text: 'CH₂(OCH₃)₂', unit: 'incoming' }], subLabel: 'Dimethoxymethane' },
    ],
    shortCaption: 'HCHO condenses with two CH₃OH equivalents to afford dimethoxymethane.',
  },
  'c2-u2-q88-sol': {
    kind: 'transformation',
    id: 'c2-q88-v',
    title: 'Pivaldehyde + Excess CH₃OH / H⁺ → Dimethyl Acetal',
    items: [
      { kind: 'carbonyl', left: { text: '(CH₃)₃C', unit: 'backbone' }, right: { text: 'H', unit: 'proton' } },
      { kind: 'arrow', top: 'CH₃OH / H⁺', topUnit: 'reagent', width: 88 },
      { kind: 'linear', segments: [{ text: '(CH₃)₃C—CH(OCH₃)₂', unit: 'incoming' }], subLabel: 'Acetal (no shift)' },
    ],
    shortCaption: 'Acetalization replaces only C=O with two —OCH₃ groups while preserving the tert-butyl skeleton.',
  },
  'c2-u2-q89-sol': {
    kind: 'compare',
    id: 'c2-q89-v',
    title: 'Rate Order: HCHO (87) >> (CH₃)₃C—CHO (88)',
    branches: [
      { id: 'q89a', title: '87 · Formaldehyde', verdict: 'favored', verdictLabel: 'Far Faster (87 > 88)', items: [{ kind: 'linear', segments: [{ text: 'H₂C=O (tiny H)', unit: 'incoming' }] }], shortNote: 'Zero +I alkyl bulk gives open approach.' },
      { id: 'q89b', title: '88 · Pivaldehyde', verdict: 'blocked', verdictLabel: 'Sterically Hindered', items: [{ kind: 'linear', segments: [{ text: 'tBu—CHO', unit: 'reactiveSite' }] }], shortNote: 'Bulky +I tert-butyl crowds nucleophilic methanol attack.' },
    ],
    shortCaption: 'Formaldehyde reacts far faster than bulky tert-butyl pivaldehyde.',
  },
  'c2-u2-q90-sol': {
    kind: 'transformation',
    id: 'c2-q90-v',
    title: 'Acetaldehyde + 2 Isopropanol / H⁺ → Diisopropyl Acetal',
    items: [
      { kind: 'carbonyl', left: { text: 'CH₃', unit: 'backbone' }, right: { text: 'H', unit: 'proton' } },
      { kind: 'arrow', top: '2 (CH₃)₂CHOH', topUnit: 'reagent', bottom: 'H⁺', width: 92 },
      { kind: 'linear', segments: [{ text: 'CH₃—CH(OⁱPr)₂', unit: 'incoming' }], subLabel: 'Acyclic acetal' },
    ],
    shortCaption: 'Two equivalents of secondary isopropanol deliver the open-chain diisopropyl acetal.',
  },
  'c2-u2-q91-sol': {
    kind: 'transformation',
    id: 'c2-q91-v',
    title: 'Acetaldehyde + Ethylene Glycol / H⁺ → 2-Methyl-1,3-dioxolane',
    items: [
      { kind: 'carbonyl', left: { text: 'CH₃', unit: 'backbone' }, right: { text: 'H', unit: 'proton' } },
      { kind: 'arrow', top: 'HO(CH₂)₂OH / H⁺', topUnit: 'reagent', width: 98 },
      {
        kind: 'ring',
        size: 5,
        heteroatoms: { 1: { label: 'O', unit: 'incoming' }, 4: { label: 'O', unit: 'incoming' } },
        substituents: [{ vertex: 0, label: 'CH₃', unit: 'backbone' }],
        subLabel: '5-Ring cyclic acetal',
      },
    ],
    shortCaption: 'Intramolecular ring closure with 1,2-ethanediol yields 2-methyl-1,3-dioxolane.',
  },
  'c2-u2-q92-sol': {
    kind: 'compare',
    id: 'c2-q92-v',
    title: 'Rate Order: Ethylene Glycol (91) > Isopropanol (90)',
    branches: [
      { id: 'q92a', title: '91 · HO—CH₂—CH₂—OH', verdict: 'favored', verdictLabel: 'Much Faster (91 > 90)', items: [{ kind: 'linear', segments: [{ text: '1° OH + intramolecular 5-ring', unit: 'incoming' }] }], shortNote: 'Favorable ΔS° intramolecular second attack and unhindered 1° OH.' },
      { id: 'q92b', title: '90 · 2 (CH₃)₂CH—OH', verdict: 'blocked', verdictLabel: 'Slower', items: [{ kind: 'linear', segments: [{ text: 'Branched 2° alcohol', unit: 'reactiveSite' }] }], shortNote: 'Requires termolecular collision + crowded 2° isopropyl groups.' },
    ],
    shortCaption: 'Primary ethylene glycol closes a 5-ring intramolecularly, outpacing two crowded 2° isopropanol molecules.',
  },
  'c2-u2-q93-sol': {
    kind: 'transformation',
    id: 'c2-q93-v',
    title: 'Acetone + Ethane-1,2-dithiol / Dry HCl → 2,2-Me₂-1,3-Dithiolane',
    items: [
      { kind: 'carbonyl', left: { text: 'CH₃', unit: 'backbone' }, right: { text: 'CH₃', unit: 'backbone' } },
      { kind: 'arrow', top: '(CH₂SH)₂ / HCl', topUnit: 'reagent', width: 96 },
      {
        kind: 'ring',
        size: 5,
        heteroatoms: { 1: { label: 'S', unit: 'incoming' }, 4: { label: 'S', unit: 'incoming' } },
        substituents: [
          { vertex: 0, label: 'Me', angleOffsetDeg: -22, unit: 'backbone' },
          { vertex: 0, label: 'Me', angleOffsetDeg: 22, unit: 'backbone' },
        ],
        subLabel: '5-Ring cyclic thioketal',
      },
    ],
    shortCaption: 'Dry HCl condenses acetone with ethane-1,2-dithiol into 2,2-dimethyl-1,3-dithiolane.',
  },
  'c2-u2-q94-sol': {
    kind: 'transformation',
    id: 'c2-q94-v',
    title: 'Cyclohexanone → Spiro Thioketal (P) → Cyclohexane (Q)',
    items: [
      { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' }] },
      { kind: 'arrow', top: '(CH₂SH)₂ / HCl', topUnit: 'reagent', width: 90 },
      { kind: 'linear', segments: [{ text: 'C₆H₁₀(=S₂C₂H₄) (P)', unit: 'reagent' }], subLabel: 'Spiro thioketal' },
      { kind: 'arrow', top: 'H₂ / Raney Ni', topUnit: 'reagent', width: 88 },
      { kind: 'ring', size: 6, subLabel: 'Cyclohexane (Q)' },
    ],
    shortCaption: 'Spiro cyclic thioketal P undergoes neutral Mozingo hydrogenolysis with H₂ / Raney Ni to cyclohexane Q.',
  },
  'c2-u2-q95-sol': {
    kind: 'transformation',
    id: 'c2-q95-v',
    title: 'Catechol + CH₃CHO / Dry HCl → 2-Methylbenzo[d][1,3]dioxole',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 1, label: 'OH', unit: 'proton' }, { vertex: 2, label: 'OH', unit: 'proton' }],
        subLabel: '1,2-Diol',
      },
      { kind: 'arrow', top: 'CH₃CHO / HCl', topUnit: 'reagent', width: 90 },
      {
        kind: 'ring',
        size: 5,
        heteroatoms: { 1: { label: 'O', unit: 'incoming' }, 4: { label: 'O', unit: 'incoming' } },
        substituents: [{ vertex: 0, label: 'CH₃', unit: 'incoming' }, { vertex: 2, label: 'Benzo', unit: 'backbone' }],
        subLabel: 'Fused 5-ring benzodioxole',
      },
    ],
    shortCaption: 'Vicinal ortho —OH groups condense with CH₃CHO to fuse a 5-membered 1,3-dioxole onto benzene.',
  },
  'c2-u2-q96-sol': {
    kind: 'transformation',
    id: 'c2-q96-v',
    title: 'Pentaerythritol + 2 CH₃CHO → Spiro[5.5] Bis-Acetal',
    items: [
      { kind: 'linear', segments: [{ text: 'C(CH₂OH)₄', unit: 'backbone' }], subLabel: 'Two 1,3-diol pairs' },
      { kind: 'arrow', top: '2 CH₃CHO / H⁺', topUnit: 'reagent', width: 92 },
      {
        kind: 'ring',
        size: 6,
        heteroatoms: { 1: { label: 'O', unit: 'incoming' }, 5: { label: 'O', unit: 'incoming' } },
        substituents: [{ vertex: 0, label: 'Me', unit: 'proton' }, { vertex: 3, label: 'Spiro-C(6-ring)', unit: 'incoming' }],
        subLabel: 'Tetraoxaspiro[5.5]undecane',
      },
    ],
    shortCaption: 'Each pair of —CH₂OH arms bridges one CH₃CHO to create two 6-membered rings sharing the central spiro carbon.',
  },
  'c2-u2-q97-sol': {
    kind: 'transformation',
    id: 'c2-q97-v',
    title: 'Neopentyl Glycol + CH₃CHO → 2,5,5-Trimethyl-1,3-dioxane',
    items: [
      { kind: 'linear', segments: [{ text: 'HO—CH₂—CMe₂—CH₂—OH', unit: 'backbone' }], subLabel: '1,3-Diol' },
      { kind: 'arrow', top: 'CH₃CHO / H⁺', topUnit: 'reagent', width: 88 },
      {
        kind: 'ring',
        size: 6,
        heteroatoms: { 1: { label: 'O', unit: 'incoming' }, 5: { label: 'O', unit: 'incoming' } },
        substituents: [
          { vertex: 0, label: 'Me', unit: 'proton' },
          { vertex: 3, label: 'Me', angleOffsetDeg: -22, unit: 'backbone' },
          { vertex: 3, label: 'Me', angleOffsetDeg: 22, unit: 'backbone' },
        ],
        subLabel: '6-Ring 1,3-dioxane',
      },
    ],
    shortCaption: '1,3-Diol spacing locks a 6-membered 1,3-dioxane with gem-dimethyl at C5 and methyl at C2.',
  },
  'c2-u2-q98-sol': {
    kind: 'transformation',
    id: 'c2-q98-v',
    title: 'Phenyl 1,3-Diol + CH₃CHO → 2,5,5-Trimethyl-4-phenyl-1,3-dioxane',
    items: [
      { kind: 'linear', segments: [{ text: 'PhCH(OH)CMe₂CH₂OH', unit: 'backbone' }] },
      { kind: 'arrow', top: 'CH₃CHO / H⁺', topUnit: 'reagent', width: 88 },
      {
        kind: 'ring',
        size: 6,
        heteroatoms: { 1: { label: 'O', unit: 'incoming' }, 5: { label: 'O', unit: 'incoming' } },
        substituents: [
          { vertex: 0, label: 'Me', unit: 'proton' },
          { vertex: 2, label: 'Ph', unit: 'incoming' },
          { vertex: 3, label: 'Me₂', unit: 'backbone' },
        ],
        subLabel: '6-Ring dioxane',
      },
    ],
    shortCaption: 'Ph sits at C4 next to ring oxygen O3 while gem-dimethyl sits at C5.',
  },
  'c2-u2-q99-sol': {
    kind: 'compare',
    id: 'c2-q99-v',
    title: 'Glycerol + CH₃CHO → 4 (5-Ring) + 2 (6-Ring) = 6 Isomers',
    branches: [
      {
        id: 'q99a',
        title: '5-Ring Dioxolane (4 Stereoisomers)',
        verdict: 'favored',
        verdictLabel: '2* Centers (Chiral)',
        items: [{ kind: 'ring', size: 5, heteroatoms: { 1: { label: 'O', unit: 'incoming' }, 4: { label: 'O', unit: 'incoming' } }, substituents: [{ vertex: 0, label: 'Me*', unit: 'proton' }, { vertex: 2, label: 'CH₂OH*', unit: 'incoming' }] }],
        shortNote: 'Unsymmetrical C2 and C4 stereocenters yield 2² = 4 stereoisomers.',
      },
      {
        id: 'q99b',
        title: '6-Ring Dioxane (2 Cis/Trans)',
        verdict: 'alt',
        verdictLabel: 'Mirror Plane (Achiral)',
        items: [{ kind: 'ring', size: 6, heteroatoms: { 1: { label: 'O', unit: 'reagent' }, 5: { label: 'O', unit: 'reagent' } }, substituents: [{ vertex: 0, label: 'Me', unit: 'proton' }, { vertex: 3, label: 'OH', unit: 'proton' }] }],
        shortNote: 'Symmetry plane through C2 & C5 leaves only 2 geometrical isomers (cis/trans).',
      },
    ],
    shortCaption: 'Glycerol gives 4 stereoisomers from the chiral 5-ring plus 2 cis/trans isomers from the symmetric 6-ring.',
  },
  'c2-u2-q100-sol': {
    kind: 'transformation',
    id: 'c2-q100-v',
    title: 'Chemoselective Ketone Grignard via Aldehyde Acetal Protection',
    items: [
      { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' }, { vertex: 2, label: 'CHO', unit: 'reagent' }] },
      { kind: 'arrow', top: '1. Glycol / H⁺', topUnit: 'reagent', width: 82 },
      { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' }, { vertex: 2, label: 'Dioxolane', unit: 'incoming' }] },
      { kind: 'arrow', top: '2. MeMgBr · 3. H₃O⁺', topUnit: 'incoming', width: 98 },
      { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'OH/Me', unit: 'incoming' }, { vertex: 2, label: 'CHO', unit: 'reagent' }] },
    ],
    shortCaption: 'Protects more reactive —CHO first so CH₃MgBr adds strictly at C1=O before H₃O⁺ restores —CHO.',
  },
  'c2-u2-q101-sol': {
    kind: 'mechanism',
    id: 'c2-q101-v',
    title: 'D-Glucose + H⁺ → 6-Membered D-Glucopyranose Hemiacetal',
    rows: [
      {
        id: 'c2-q101-r1',
        stepNumber: 1,
        title: 'C5—OH Attacks C1—CHO Intramolecularly (Anomeric C1*)',
        items: [
          { kind: 'linear', segments: [{ text: 'D-Glucose (C5—OH)', unit: 'proton', anchor: 'c5oh' }] },
          { kind: 'arrow', top: 'H⁺ (C5→C1)', topUnit: 'reagent', width: 88 },
          {
            kind: 'ring',
            size: 6,
            heteroatoms: { 1: { label: 'O', unit: 'incoming' } },
            substituents: [
              { vertex: 0, label: 'CH₂OH', unit: 'proton' },
              { vertex: 2, label: 'OH*', unit: 'reactiveSite' },
              { vertex: 4, label: 'OH (up)', unit: 'backbone' },
            ],
            subLabel: 'Glucopyranose (α/β)',
          },
        ],
        shortCaption: 'C5—OH cyclization creates a strain-free 6-ring with new anomeric stereocenter C1*.',
      },
    ],
  },
  'c2-u2-q102-sol': {
    kind: 'transformation',
    id: 'c2-q102-v',
    title: 'D-Fructose + H⁺ → 5-Membered D-Fructofuranose Hemiketal',
    items: [
      { kind: 'linear', segments: [{ text: 'D-Fructose (2-keto)', unit: 'backbone' }] },
      { kind: 'arrow', top: 'H⁺ (C5—OH → C2)', topUnit: 'reagent', width: 102 },
      {
        kind: 'ring',
        size: 5,
        heteroatoms: { 0: { label: 'O', unit: 'incoming' } },
        substituents: [
          { vertex: 1, label: 'CH₂OH/OH*', unit: 'reactiveSite' },
          { vertex: 4, label: 'CH₂OH', unit: 'proton' },
        ],
        subLabel: 'D-Fructofuranose',
      },
    ],
    shortCaption: 'C5—OH closes onto the C2 ketone to build a 5-membered furanose hemiketal at anomeric C2*.',
  },
  'c2-u2-q103-sol': {
    kind: 'transformation',
    id: 'c2-q103-v',
    title: 'D-Galactose + H⁺ → D-Galactopyranose (C4—OH Up)',
    items: [
      { kind: 'linear', segments: [{ text: 'D-Galactose (C4 epimer)', unit: 'backbone' }] },
      { kind: 'arrow', top: 'H⁺ (C5—OH → C1)', topUnit: 'reagent', width: 102 },
      {
        kind: 'ring',
        size: 6,
        heteroatoms: { 1: { label: 'O', unit: 'incoming' } },
        substituents: [
          { vertex: 0, label: 'CH₂OH (up)', unit: 'proton' },
          { vertex: 2, label: 'OH*', unit: 'reactiveSite' },
          { vertex: 5, label: 'C4-OH (up)', unit: 'incoming' },
        ],
        subLabel: 'D-Galactopyranose',
      },
    ],
    shortCaption: 'Same 6-ring pyranose closure as glucose, except C4—OH points UP (cis to C5—CH₂OH).',
  },
  'c2-u2-q104-sol': {
    kind: 'transformation',
    id: 'c2-q104-v',
    title: 'D-Ribose + H⁺ → 5-Membered D-Ribofuranose Hemiacetal',
    items: [
      { kind: 'linear', segments: [{ text: 'D-Ribose (5C)', unit: 'backbone' }] },
      { kind: 'arrow', top: 'H⁺ (C4—OH → C1)', topUnit: 'reagent', width: 102 },
      {
        kind: 'ring',
        size: 5,
        heteroatoms: { 0: { label: 'O', unit: 'incoming' } },
        substituents: [
          { vertex: 1, label: 'OH*', unit: 'reactiveSite' },
          { vertex: 2, label: 'OH (dn)', unit: 'proton' },
          { vertex: 3, label: 'OH (dn)', unit: 'proton' },
          { vertex: 4, label: 'CH₂OH', unit: 'incoming' },
        ],
        subLabel: 'D-Ribofuranose',
      },
    ],
    shortCaption: 'C4—OH attacks C1=O to lock a 5-membered furanose with C2/C3 —OH down and C5—CH₂OH up.',
  },
  'c2-u2-q105-sol': {
    kind: 'transformation',
    id: 'c2-q105-v',
    title: 'Mask —CHO + Base-Stable Wolff–Kishner Ketone Reduction',
    items: [
      { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' }, { vertex: 2, label: 'CHO', unit: 'reagent' }] },
      { kind: 'arrow', top: '1. Glycol / PTSA', topUnit: 'reagent', width: 84 },
      { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' }, { vertex: 2, label: 'Acetal', unit: 'incoming' }] },
      { kind: 'arrow', top: '2. N₂H₄/NaOH · 3. H₃O⁺', topUnit: 'incoming', width: 102 },
      { kind: 'ring', size: 6, substituents: [{ vertex: 2, label: 'CHO', unit: 'incoming' }], subLabel: 'Ketone reduced only' },
    ],
    shortCaption: 'Cyclic acetals survive strong Wolff–Kishner base (whereas Clemmensen HCl would strip the mask!).',
  },
  'c2-u2-q106-sol': {
    kind: 'transformation',
    id: 'c2-q106-v',
    title: 'Ketone Masked as Ketal → Grignard Converts Ester Only',
    items: [
      { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' }, { vertex: 3, label: 'COOR', unit: 'reagent' }] },
      { kind: 'arrow', top: '1. Glycol / TsOH', topUnit: 'reagent', width: 84 },
      { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'Ketal', unit: 'incoming' }, { vertex: 3, label: 'COOR', unit: 'reagent' }] },
      { kind: 'arrow', top: '2. MeMgBr · 3. H₃O⁺', topUnit: 'incoming', width: 98 },
      { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'incoming' }, { vertex: 3, label: 'C(OH)Me₂', unit: 'incoming' }] },
    ],
    shortCaption: 'Ketone outcompetes —COOR for ethylene glycol, freeing excess CH₃MgBr to transform the ester cleanly.',
  },
  'c2-u2-q107-sol': {
    kind: 'mechanism',
    id: 'c2-q107-v',
    title: '5-Step Sequence: Disguise —CHO → Protect Ketone → Modify —COOR',
    rows: [
      {
        id: 'c2-q107-r1',
        stepNumber: 1,
        title: '(1) Ag(NH₃)₂⁺ & (2) ROH / H⁺ Disguise —CHO as —COOR',
        items: [
          { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' }, { vertex: 3, label: 'CHO', unit: 'reagent' }] },
          { kind: 'arrow', top: 'Tollens · ROH/H⁺', topUnit: 'reagent', width: 96 },
          { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' }, { vertex: 3, label: 'COOR', unit: 'proton' }] },
        ],
        shortCaption: 'Selectively oxidizes —CHO to —COOH and esterifies to —COOR while leaving C1 ketone untouched.',
      },
      {
        id: 'c2-q107-r2',
        stepNumber: 2,
        title: '(3) Ethylene Glycol / H⁺ → (4) MeMgBr → (5) H₃O⁺',
        items: [
          { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'Ketal', unit: 'incoming' }, { vertex: 3, label: 'COOR', unit: 'proton' }] },
          { kind: 'arrow', top: 'MeMgBr → H₃O⁺', topUnit: 'incoming', width: 96 },
          { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'incoming' }, { vertex: 3, label: 'C(OH)Me₂', unit: 'incoming' }] },
        ],
        shortCaption: 'Ketone is now shielded as a cyclic ketal while excess CH₃MgBr converts —COOR to —C(OH)Me₂.',
      },
    ],
  },
  'c2-u2-q108-sol': {
    kind: 'transformation',
    id: 'c2-q108-v',
    title: 'Protect Ketone as Ketal → LiAlH₄ Reduces Ester to —CH₂OH',
    items: [
      { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' }, { vertex: 3, label: 'COOR', unit: 'reagent' }] },
      { kind: 'arrow', top: '1. Glycol / HCl', topUnit: 'reagent', width: 84 },
      { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'Ketal', unit: 'incoming' }, { vertex: 3, label: 'COOR', unit: 'reagent' }] },
      { kind: 'arrow', top: '2. LiAlH₄ · 3. H₃O⁺', topUnit: 'incoming', width: 96 },
      { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'incoming' }, { vertex: 3, label: 'CH₂OH', unit: 'incoming' }] },
    ],
    shortCaption: 'Cyclic ketal resists LiAlH₄, enabling selective ester → 1° alcohol reduction before H₃O⁺ unmasking.',
  },
  'c2-u2-q109-sol': {
    kind: 'transformation',
    id: 'c2-q109-v',
    title: 'Formaldehyde Hydration → Methanediol (>99%)',
    items: [
      { kind: 'carbonyl', left: { text: 'H', unit: 'proton' }, right: { text: 'H', unit: 'proton' }, subLabel: 'No +I groups' },
      { kind: 'arrow', style: 'equilibrium', top: 'H₂O / H⁺', topUnit: 'reagent', width: 88 },
      { kind: 'linear', segments: [{ text: 'CH₂(OH)₂', unit: 'incoming' }], subLabel: 'Keq ≈ 2 × 10³' },
    ],
    shortCaption: 'Minimal steric hindrance and zero +I alkyl donation drive HCHO nearly completely to methanediol.',
  },
  'c2-u2-q110-sol': {
    kind: 'transformation',
    id: 'c2-q110-v',
    title: 'Acetaldehyde Hydration → Ethane-1,1-diol (~58%)',
    items: [
      { kind: 'carbonyl', left: { text: 'CH₃', unit: 'backbone' }, right: { text: 'H', unit: 'proton' } },
      { kind: 'arrow', style: 'equilibrium', top: 'H₂O / H⁺', topUnit: 'reagent', width: 88 },
      { kind: 'linear', segments: [{ text: 'CH₃—CH(OH)₂', unit: 'incoming' }], subLabel: 'Gem-diol (C1)' },
    ],
    shortCaption: 'One +I methyl lowers hydration Keq below HCHO yet far above ketones like acetone.',
  },
  'c2-u2-q111-sol': {
    kind: 'compare',
    id: 'c2-q111-v',
    title: 'Cyclopropanone → Cyclopropane-1,1-diol (Angle-Strain Relief)',
    branches: [
      { id: 'q111a', title: 'sp² Cyclopropanone', verdict: 'blocked', verdictLabel: '120° Ideal in 60° Ring', items: [{ kind: 'ring', size: 3, substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' }] }], shortNote: 'Huge ~60° angle deviation severely destabilizes the carbonyl.' },
      { id: 'q111b', title: 'sp³ Gem-Diol Hydrate', verdict: 'favored', verdictLabel: '109.5° Ideal (Strain Relieved)', items: [{ kind: 'ring', size: 3, substituents: [{ vertex: 0, label: 'OH', angleOffsetDeg: -22, unit: 'proton' }, { vertex: 0, label: 'OH', angleOffsetDeg: 22, unit: 'incoming' }] }], shortNote: 'sp² → sp³ compresses ideal angle closer to 60°, driving Keq strongly forward.' },
    ],
    shortCaption: 'Hydrating cyclopropanone relieves severe 120° angle strain inside the 60° three-membered ring.',
  },
  'c2-u2-q112-sol': {
    kind: 'transformation',
    id: 'c2-q112-v',
    title: 'Chloral + H₂O / H⁺ → Isolable Crystalline Chloral Hydrate',
    items: [
      { kind: 'linear', segments: [{ text: 'Cl₃C—CHO', unit: 'reactiveSite' }], subLabel: '−I dipole clash' },
      { kind: 'arrow', top: 'H₂O / H⁺', topUnit: 'reagent', bottom: '2× O—H···Cl', bottomUnit: 'proton', width: 96 },
      {
        kind: 'skeletal',
        width: 146,
        height: 76,
        bonds: [
          { x1: -26, y1: 0, x2: 12, y2: 0, unit: 'backbone' },
          { x1: -26, y1: 0, x2: -46, y2: -18, unit: 'reagent' },
          { x1: -26, y1: 0, x2: -46, y2: 18, unit: 'reagent' },
          { x1: 12, y1: 0, x2: 34, y2: -18, unit: 'proton' },
          { x1: 12, y1: 0, x2: 34, y2: 18, unit: 'proton' },
          { x1: -36, y1: -22, x2: 28, y2: -22, kind: 'dashed', unit: 'incoming' },
          { x1: -36, y1: 22, x2: 28, y2: 22, kind: 'dashed', unit: 'incoming' },
        ],
        atoms: [
          { x: -50, y: -20, text: 'Cl', unit: 'reagent', align: 'right' },
          { x: -50, y: 20, text: 'Cl', unit: 'reagent', align: 'right' },
          { x: -26, y: 14, text: 'C(Cl)', unit: 'backbone', fontSize: 11 },
          { x: 38, y: -18, text: 'OH', unit: 'proton', align: 'left' },
          { x: 38, y: 20, text: 'OH', unit: 'proton', align: 'left' },
        ],
        subLabel: 'H-bond stabilized hydrate',
      },
    ],
    shortCaption: '−I destabilization of the carbonyl + twin intramolecular O—H···Cl hydrogen bonds trap chloral hydrate.',
  },
  'c2-u2-q113-sol': {
    kind: 'transformation',
    id: 'c2-q113-v',
    title: 'Indane-1,2,3-trione Hydrates at Central Q (C2) → Ninhydrin',
    items: [
      {
        kind: 'ring',
        size: 5,
        substituents: [
          { vertex: 1, label: 'P=O', unit: 'backbone' },
          { vertex: 2, label: 'Q=O', unit: 'reactiveSite' },
          { vertex: 3, label: 'R=O', unit: 'backbone' },
        ],
        subLabel: 'Q flanked by 2× −I C=O',
      },
      { kind: 'arrow', top: 'H₂O / H⁺', topUnit: 'reagent', bottom: '2× H-bonds', width: 92 },
      {
        kind: 'ring',
        size: 5,
        substituents: [
          { vertex: 1, label: 'O', bond: 'double', unit: 'backbone' },
          { vertex: 2, label: 'C(OH)₂', unit: 'incoming' },
          { vertex: 3, label: 'O', bond: 'double', unit: 'backbone' },
        ],
        subLabel: 'Ninhydrin (Q hydrated)',
      },
    ],
    shortCaption: 'Central C2 (Q) lacks aryl resonance, suffers max C=O dipole clash, and gains two O—H···O=C H-bonds.',
  },
  'c2-u2-q114-sol': {
    kind: 'transformation',
    id: 'c2-q114-v',
    title: 'Acetaldehyde Umpolung → Acetone via Cyclic Thioacetal',
    items: [
      { kind: 'carbonyl', left: { text: 'CH₃', unit: 'backbone' }, right: { text: 'H', unit: 'proton' } },
      { kind: 'arrow', top: '1. (CH₂SH)₂/HCl', topUnit: 'reagent', width: 88 },
      { kind: 'linear', segments: [{ text: 'CH₃—C(S₂)—H', unit: 'reagent' }] },
      { kind: 'arrow', top: '2. BuLi 3. MeI 4. HgCl₂', topUnit: 'incoming', width: 106 },
      { kind: 'carbonyl', left: { text: 'CH₃', unit: 'incoming' }, right: { text: 'CH₃', unit: 'incoming' }, subLabel: 'Acetone' },
    ],
    shortCaption: 'Deprotonating C2—H of the cyclic thioacetal creates an acyl anion that methylates to acetone.',
  },
  'c2-u2-q115-sol': {
    kind: 'transformation',
    id: 'c2-q115-v',
    title: 'Formaldehyde Double Umpolung → Acetone',
    items: [
      { kind: 'linear', segments: [{ text: 'H₂C(—S—CH₂—)₂', unit: 'backbone' }], subLabel: 'From HCHO' },
      { kind: 'arrow', top: 'BuLi, CH₃I (×1)', topUnit: 'reagent', width: 86 },
      { kind: 'linear', segments: [{ text: 'MeCH(—S—CH₂—)₂', unit: 'reagent' }], subLabel: '1 H left' },
      { kind: 'arrow', top: 'BuLi, CH₃I · HgCl₂/H₂O', topUnit: 'incoming', width: 104 },
      { kind: 'carbonyl', left: { text: 'CH₃', unit: 'incoming' }, right: { text: 'CH₃', unit: 'incoming' }, subLabel: 'Acetone' },
    ],
    shortCaption: 'Both HCHO hydrogens are swapped sequentially for methyl groups before HgCl₂ / H₂O restores C=O.',
  },
  'c2-u2-q116-sol': {
    kind: 'transformation',
    id: 'c2-q116-v',
    title: 'Cyclohexanone Mozingo Deoxygenation → Cyclohexane',
    items: [
      { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' }] },
      { kind: 'arrow', top: '1. (CH₂SH)₂ / HCl', topUnit: 'reagent', width: 92 },
      { kind: 'linear', segments: [{ text: 'Spiro thioketal', unit: 'reagent' }] },
      { kind: 'arrow', top: '2. H₂ / Raney Ni', topUnit: 'incoming', width: 90 },
      { kind: 'ring', size: 6, subLabel: 'Cyclohexane' },
    ],
    shortCaption: 'H₂ / Raney Ni removes both sulfurs reductively, converting C=O cleanly to —CH₂—.',
  },
  'c2-u2-q117-sol': {
    kind: 'transformation',
    id: 'c2-q117-v',
    title: 'Acetophenone Mozingo Deoxygenation → Ethylbenzene',
    items: [
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'C(=O)CH₃', unit: 'reactiveSite' }] },
      { kind: 'arrow', top: '1. (CH₂SH)₂ / HCl', topUnit: 'reagent', bottom: '2. H₂ / Raney Ni', width: 102 },
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'CH₂CH₃', unit: 'incoming' }], subLabel: 'Ethylbenzene' },
    ],
    shortCaption: 'Neutral C—S hydrogenolysis reduces —CO—CH₃ to —CH₂—CH₃ while preserving the aromatic ring.',
  },
  'c2-u2-q118-sol': {
    kind: 'transformation',
    id: 'c2-q118-v',
    title: 'Benzophenone Mozingo Deoxygenation → Diphenylmethane',
    items: [
      { kind: 'carbonyl', left: { text: 'Ph', unit: 'backbone' }, right: { text: 'Ph', unit: 'backbone' } },
      { kind: 'arrow', top: '1. (CH₂SH)₂ / HCl', topUnit: 'reagent', bottom: '2. H₂ / Raney Ni', width: 102 },
      { kind: 'linear', segments: [{ text: 'Ph—CH₂—Ph', unit: 'incoming' }], subLabel: 'Diphenylmethane' },
    ],
    shortCaption: 'Benzophenone is converted cleanly via its cyclic thioketal to diphenylmethane.',
  },
};

export function registerC2Unit2Part2Mechanisms(): void {
  registerLessonBeatVisuals({
    'c2-2-4': C2_LESSON_2_4,
    'c2-2-5': C2_LESSON_2_5,
    'c2-2-6': C2_LESSON_2_6,
  });
  registerVisualWorkedExamples(C2_WE_2_4_TO_2_6);
  registerMcqVisuals(C2_U2_PART2_MCQ_VISUALS);
}
