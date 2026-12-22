/**
 * Chapter 2 · Unit 2 (Part 1): Nucleophilic Addition Reactivity, NaHSO₃ & HCN Cyanohydrins
 * Need-based 5-archetype visual specs:
 *  - 3 Concept Lessons (`c2-2-1`, `c2-2-2`, `c2-2-3`): 9 beat visuals
 *  - 3 Guided Worked Examples (`we-c2-2-1`, `we-c2-2-2`, `we-c2-2-3`): 6 visuals (locked + unlocked)
 *  - 22 MCQ Solutions (`c2-u2-r1-sol`..`c2-u2-r7-sol` + `c2-u2-q69-sol`..`c2-u2-q83-sol`): 22 visuals
 * Total: 37 validated visuals.
 */

import {
  registerLessonBeatVisuals,
  registerMcqVisuals,
  registerVisualWorkedExamples,
} from '../mechanismRegistry';
import type {
  ChemVisualSpec,
  LessonBeatsVisualSpec,
  SpeciesNode,
  WorkedExampleVisualStageSpec,
} from '../mechanismTypes';

type SkeletalNode = Extract<SpeciesNode, { kind: 'skeletal' }>;

function cycloheptanoneSkeletal(subLabel?: string, unit: 'reactiveSite' | 'incoming' = 'incoming'): SkeletalNode {
  const r = 24;
  const pts = Array.from({ length: 7 }, (_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 7;
    return { x: Number((r * Math.cos(a)).toFixed(1)), y: Number((r * Math.sin(a) + 6).toFixed(1)) };
  });
  const bonds: { x1: number; y1: number; x2: number; y2: number; kind?: 'single' | 'double'; unit?: 'backbone' | 'reactiveSite' | 'incoming' }[] = pts.map(
    (p, i) => {
      const n = pts[(i + 1) % 7];
      return { x1: p.x, y1: p.y, x2: n.x, y2: n.y, unit: 'backbone' };
    }
  );
  bonds.push({ x1: 0, y1: pts[0].y, x2: 0, y2: pts[0].y - 19, kind: 'double', unit });
  return {
    kind: 'skeletal',
    width: 96,
    height: 82,
    bonds,
    atoms: [{ x: 0, y: pts[0].y - 24, text: 'O', unit }],
    subLabel,
  };
}

/* ============================================================================
   CONCEPT LESSONS (2.1, 2.2, 2.3 — 9 BEAT VISUALS)
   ============================================================================ */

const C2_LESSON_2_1: LessonBeatsVisualSpec = {
  id: 'c2-2-1',
  beats: [
    {
      kind: 'mechanism',
      id: 'c2-l21-b1',
      title: 'Perpendicular π* Attack & sp² → sp³ Transition',
      kicker: 'Step-by-Step Electron Flow',
      rows: [
        {
          id: 'c2-l21-b1-r1',
          stepNumber: 1,
          title: 'Slow RDS: Nucleophile Attacks Planar C=O Carbon',
          items: [
            {
              kind: 'skeletal',
              width: 130,
              height: 80,
              bonds: [
                { x1: -36, y1: 14, x2: -10, y2: 0, unit: 'backbone' },
                { x1: -10, y1: 0, x2: 18, y2: 14, unit: 'backbone' },
                { x1: -10, y1: 0, x2: -10, y2: -24, kind: 'double', unit: 'reactiveSite', anchor: 'coPi' },
              ],
              atoms: [
                { x: -40, y: 18, text: 'R', unit: 'backbone', align: 'right' },
                { x: 22, y: 18, text: 'H', unit: 'proton', align: 'left' },
                { x: -10, y: -28, text: 'O', unit: 'reactiveSite', anchor: 'ketoO', lonePair: 'top' },
                { x: -10, y: 4, text: 'C', unit: 'reactiveSite', anchor: 'cTarget', fontSize: 12.5 },
                { x: -50, y: -24, text: 'Nu⁻', unit: 'electrons', anchor: 'nu', halo: true, fontSize: 13.5 },
              ],
              subLabel: 'sp² Planar (120°)',
            },
            { kind: 'arrow', style: 'equilibrium', top: 'Slow (RDS)', topUnit: 'reagent', bottom: 'Step 1', width: 92 },
            {
              kind: 'skeletal',
              width: 126,
              height: 80,
              bonds: [
                { x1: -32, y1: 16, x2: 0, y2: 2, unit: 'backbone' },
                { x1: 0, y1: 2, x2: 32, y2: 16, unit: 'backbone' },
                { x1: 0, y1: 2, x2: 0, y2: -24, unit: 'incoming' },
                { x1: 0, y1: 2, x2: 24, y2: -12, unit: 'reactiveSite' },
              ],
              atoms: [
                { x: -36, y: 20, text: 'R', unit: 'backbone', align: 'right' },
                { x: 36, y: 20, text: 'H', unit: 'proton', align: 'left' },
                { x: 0, y: -28, text: 'Nu', unit: 'incoming', halo: true },
                { x: 28, y: -14, text: 'O⁻', unit: 'reactiveSite', align: 'left', fontSize: 13.5 },
              ],
              subLabel: 'sp³ Alkoxide (109.5°)',
            },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'nu' }, to: { item: 0, anchor: 'cTarget' }, bend: 'up' },
            { from: { item: 0, anchor: 'coPi' }, to: { item: 0, anchor: 'ketoO' }, bend: 'up' },
          ],
          shortCaption: 'Perpendicular Nu⁻ attack compresses bond angles (120° → 109.5°); less steric bulk & higher δ⁺ speed Step 1.',
        },
        {
          id: 'c2-l21-b1-r2',
          stepNumber: 2,
          title: 'Fast H⁺ Capture Yields Neutral Product',
          items: [
            {
              kind: 'skeletal',
              width: 118,
              height: 76,
              bonds: [
                { x1: -28, y1: 14, x2: 0, y2: 0, unit: 'backbone' },
                { x1: 0, y1: 0, x2: 28, y2: 14, unit: 'backbone' },
                { x1: 0, y1: 0, x2: 0, y2: -24, unit: 'incoming' },
                { x1: 0, y1: 0, x2: 24, y2: -14, unit: 'reactiveSite' },
              ],
              atoms: [
                { x: -32, y: 18, text: 'R', unit: 'backbone', align: 'right' },
                { x: 32, y: 18, text: 'H', unit: 'proton', align: 'left' },
                { x: 0, y: -28, text: 'Nu', unit: 'incoming' },
                { x: 28, y: -16, text: 'O⁻', unit: 'reactiveSite', anchor: 'alkO', align: 'left' },
              ],
              subLabel: 'Alkoxide ion',
            },
            { kind: 'arrow', top: 'H⁺ (Fast)', topUnit: 'proton', width: 88 },
            {
              kind: 'skeletal',
              width: 118,
              height: 76,
              bonds: [
                { x1: -28, y1: 14, x2: 0, y2: 0, unit: 'backbone' },
                { x1: 0, y1: 0, x2: 28, y2: 14, unit: 'backbone' },
                { x1: 0, y1: 0, x2: 0, y2: -24, unit: 'incoming' },
                { x1: 0, y1: 0, x2: 24, y2: -14, unit: 'proton' },
              ],
              atoms: [
                { x: -32, y: 18, text: 'R', unit: 'backbone', align: 'right' },
                { x: 32, y: 18, text: 'H', unit: 'proton', align: 'left' },
                { x: 0, y: -28, text: 'Nu', unit: 'incoming' },
                { x: 28, y: -16, text: 'OH', unit: 'proton', align: 'left' },
              ],
              subLabel: 'Addition product',
            },
          ],
          shortCaption: 'Fast protonation traps the tetrahedral alkoxide without affecting the rate law.',
        },
      ],
    },
    {
      kind: 'compare',
      id: 'c2-l21-b2',
      title: 'Aldehydes vs Ketones & Electronic Effects',
      kicker: 'δ⁺ Charge & Sterics',
      branches: [
        {
          id: 'c2-l21-b2-a',
          title: 'p-NO₂-PhCHO (−R, −I)',
          verdict: 'favored',
          verdictLabel: 'Highest δ⁺ · Fastest',
          items: [
            {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'CHO', unit: 'reactiveSite' },
                { vertex: 3, label: 'NO₂', unit: 'reagent' },
              ],
            },
          ],
          shortNote: '−R withdraws π density from C=O; tiny H stays clear.',
        },
        {
          id: 'c2-l21-b2-b',
          title: 'p-MeO-PhCHO (+R) & ArCOMe',
          verdict: 'blocked',
          verdictLabel: 'Quenched δ⁺ / Crowded',
          items: [
            {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'COMe', unit: 'reactiveSite' },
                { vertex: 3, label: 'OMe', unit: 'proton' },
              ],
            },
          ],
          shortNote: 'Ketone CH₃ + +R OMe crowd C=O and feed electrons back into π*.',
        },
      ],
      shortCaption: 'Lower steric bulk and −R/−I groups raise C=O δ⁺, whereas alkyl +I and +R donors slow nucleophilic addition.',
    },
    {
      kind: 'ladder',
      id: 'c2-l21-b3',
      title: 'Acyl & Carbonyl Derivative Attack Order',
      kicker: '−I Outweighs +R Only in RCOCl',
      mode: 'ranked',
      directionLabel: 'Fastest Nu⁻ attack → Slowest',
      rungs: [
        { id: 'l21-u', molecule: { kind: 'carbonyl', left: { text: 'R', unit: 'backbone' }, right: { text: 'Cl', unit: 'incoming' } }, label: 'RCOCl (U)', metric: '1st · −I > +R', strength: 98, tone: 'incoming', highlight: true },
        { id: 'l21-r', molecule: { kind: 'carbonyl', left: { text: 'R', unit: 'backbone' }, right: { text: 'H', unit: 'proton' } }, label: 'RCHO (R)', metric: '2nd · Small H', strength: 84, tone: 'reagent' },
        { id: 'l21-p', molecule: { kind: 'carbonyl', left: { text: 'R', unit: 'backbone' }, right: { text: 'R', unit: 'backbone' } }, label: 'R₂C=O (P)', metric: '3rd · 2× +I', strength: 68, tone: 'backbone' },
        { id: 'l21-t', molecule: { kind: 'linear', segments: [{ text: '(RCO)₂O', unit: 'proton' }] }, label: 'Anhydride (T)', metric: '4th · Shared O', strength: 52, tone: 'proton' },
        { id: 'l21-q', molecule: { kind: 'carbonyl', left: { text: 'R', unit: 'backbone' }, right: { text: 'OR′', unit: 'reactiveSite' } }, label: 'Ester (Q)', metric: '5th · Strong +R', strength: 36, tone: 'reactiveSite' },
        { id: 'l21-s', molecule: { kind: 'carbonyl', left: { text: 'R', unit: 'backbone' }, right: { text: 'NH₂', unit: 'reactiveSite' } }, label: 'Amide (S)', metric: '6th · Max +R', strength: 20, tone: 'reactiveSite' },
      ],
      shortCaption: 'Rate order: U (RCOCl) > R (RCHO) > P (R₂CO) > T (Anhydride) > Q (Ester) > S (Amide).',
    },
  ],
};

const C2_LESSON_2_2: LessonBeatsVisualSpec = {
  id: 'c2-2-2',
  beats: [
    {
      kind: 'mechanism',
      id: 'c2-l22-b1',
      title: 'Bisulphite Addition: Sulfur Attacks & Internal H⁺ Shift',
      kicker: 'C—S Bond Formation',
      rows: [
        {
          id: 'c2-l22-b1-r1',
          stepNumber: 1,
          title: 'Sulfur Lone Pair Attacks Carbonyl C=O',
          items: [
            {
              kind: 'skeletal',
              width: 110,
              height: 68,
              bonds: [
                { x1: -28, y1: 12, x2: 0, y2: 0, unit: 'backbone' },
                { x1: 0, y1: 0, x2: 26, y2: 12, unit: 'backbone' },
                { x1: 0, y1: 0, x2: 0, y2: -22, kind: 'double', unit: 'reactiveSite', anchor: 'coBond' },
              ],
              atoms: [
                { x: -32, y: 15, text: 'R', unit: 'backbone', align: 'right' },
                { x: 30, y: 15, text: 'H', unit: 'proton', align: 'left' },
                { x: 0, y: -26, text: 'O', unit: 'reactiveSite', anchor: 'oAtom' },
                { x: 0, y: 4, text: 'C', unit: 'reactiveSite', anchor: 'cAtom', fontSize: 12 },
              ],
              subLabel: 'Aldehyde',
            },
            {
              kind: 'linear',
              segments: [{ text: ':SO₃H⁻ Na⁺', unit: 'electrons', anchor: 'sulfur' }],
              subLabel: 'Soft S nucleophile',
            },
            { kind: 'arrow', top: 'Step 1', topUnit: 'reagent', width: 70 },
            {
              kind: 'linear',
              segments: [{ text: 'R—CH(O⁻Na⁺)—SO₃H', unit: 'reactiveSite' }],
              subLabel: 'Alkoxide sulfonate',
            },
          ],
          curvedArrows: [
            { from: { item: 1, anchor: 'sulfur' }, to: { item: 0, anchor: 'cAtom' }, bend: 'up' },
            { from: { item: 0, anchor: 'coBond' }, to: { item: 0, anchor: 'oAtom' }, bend: 'up' },
          ],
          shortCaption: 'Soft sulfur attacks C=O instead of oxygen, forming a stronger C—S bond.',
        },
        {
          id: 'c2-l22-b1-r2',
          stepNumber: 2,
          title: 'Internal Acid–Base H⁺ Transfer → Crystalline Adduct',
          items: [
            { kind: 'linear', segments: [{ text: 'R—CH(O⁻Na⁺)—SO₃H', unit: 'reactiveSite' }] },
            { kind: 'arrow', top: 'Internal AB', topUnit: 'proton', bottom: 'Fast H⁺ shift', width: 96 },
            {
              kind: 'linear',
              segments: [
                { text: 'R—CH(OH)', unit: 'proton' },
                { text: '—SO₃Na', unit: 'incoming' },
              ],
              subLabel: 'White water-soluble crystals',
            },
          ],
          shortCaption: 'Sulfonic proton transfers to O⁻, crystallizing R—CH(OH)—SO₃Na.',
        },
      ],
    },
    {
      kind: 'compare',
      id: 'c2-l22-b2',
      title: 'Bisulphite Steric Cutoff: Who Precipitates?',
      kicker: 'Purification Filter',
      branches: [
        {
          id: 'c2-l22-b2-a',
          title: 'Aldehydes · Me-Ketones · Cyclohexanone',
          verdict: 'favored',
          verdictLabel: 'Forms Crystals',
          items: [{ kind: 'linear', segments: [{ text: 'HCHO · MeCOEt · Cyclohexanone', unit: 'incoming' }] }],
          shortNote: 'Accessible C=O forms solid adduct; filter & treat with H⁺ or OH⁻ to regenerate.',
        },
        {
          id: 'c2-l22-b2-b',
          title: 'Diethyl Ketone & Cyclic Pyranose',
          verdict: 'blocked',
          verdictLabel: 'Stays in Filtrate / NR',
          items: [{ kind: 'linear', segments: [{ text: 'Et₂C=O · Haworth Glucopyranose', unit: 'reactiveSite' }] }],
          shortNote: 'Bulky ethyl chains block bulky HSO₃⁻; cyclic hemiacetal lacks a free C=O.',
        },
      ],
      shortCaption: 'Unhindered aldehydes, methyl ketones, and cyclohexanone crystallize cleanly while pentan-3-one stays unreacted.',
    },
    {
      kind: 'transformation',
      id: 'c2-l22-b3',
      title: 'Regeneration vs Cyanide Exchange of Bisulphite Adducts',
      kicker: 'Reversible Synthetic Handle',
      items: [
        { kind: 'linear', segments: [{ text: 'Me₂C(OH)—SO₃Na', unit: 'reactiveSite' }], subLabel: 'Adduct crystals' },
        { kind: 'arrow', top: 'HCN / NaCN', topUnit: 'reagent', bottom: 'or ⁻OH/H₂O → C=O', bottomUnit: 'proton' },
        { kind: 'linear', segments: [{ text: 'Me₂C(OH)—CN', unit: 'incoming' }], subLabel: 'Cyanohydrin swap' },
      ],
      shortCaption: 'Bisulphite reversibly dissociates—allowing either alkaline regeneration or clean displacement by CN⁻.',
    },
  ],
};

const C2_LESSON_2_3: LessonBeatsVisualSpec = {
  id: 'c2-2-3',
  beats: [
    {
      kind: 'mechanism',
      id: 'c2-l23-b1',
      title: 'Base-Catalyzed Cyanohydrin Mechanism',
      kicker: 'Why Pure HCN Is Slow',
      rows: [
        {
          id: 'c2-l23-b1-r1',
          stepNumber: 1,
          title: 'Trace NaCN / OH⁻ Supplies CN⁻ for Perpendicular C=O Attack',
          items: [
            {
              kind: 'skeletal',
              width: 108,
              height: 68,
              bonds: [
                { x1: -28, y1: 12, x2: 0, y2: 0, unit: 'backbone' },
                { x1: 0, y1: 0, x2: 26, y2: 12, unit: 'backbone' },
                { x1: 0, y1: 0, x2: 0, y2: -22, kind: 'double', unit: 'reactiveSite', anchor: 'coBond' },
              ],
              atoms: [
                { x: -32, y: 15, text: 'R', unit: 'backbone', align: 'right' },
                { x: 30, y: 15, text: 'H', unit: 'proton', align: 'left' },
                { x: 0, y: -26, text: 'O', unit: 'reactiveSite', anchor: 'oAtom' },
                { x: 0, y: 4, text: 'C', unit: 'reactiveSite', anchor: 'cAtom', fontSize: 12 },
              ],
            },
            { kind: 'linear', segments: [{ text: '⁻CN', unit: 'electrons', anchor: 'cn' }], subLabel: 'Cat. base' },
            { kind: 'arrow', top: 'HCN / NaCN', topUnit: 'reagent', width: 92 },
            {
              kind: 'linear',
              segments: [{ text: 'R—CH(OH)—CN', unit: 'incoming' }],
              subLabel: 'Racemic (±) cyanohydrin',
            },
          ],
          curvedArrows: [
            { from: { item: 1, anchor: 'cn' }, to: { item: 0, anchor: 'cAtom' }, bend: 'up' },
            { from: { item: 0, anchor: 'coBond' }, to: { item: 0, anchor: 'oAtom' }, bend: 'up' },
          ],
          shortCaption: 'Trace base generates CN⁻; protonation of alkoxide by HCN regenerates catalytic CN⁻.',
        },
      ],
    },
    {
      kind: 'transformation',
      id: 'c2-l23-b2',
      title: 'Kiliani–Fischer Chain Extension on D-Ribose (5C → 6C)',
      kicker: 'C2 Epimer Pair Formed',
      items: [
        { kind: 'linear', segments: [{ text: 'D-Ribose (5C)', unit: 'backbone' }], subLabel: 'All-right OH' },
        { kind: 'arrow', top: 'HCN / NaCN', topUnit: 'reagent', width: 88 },
        { kind: 'linear', segments: [{ text: '2 Epimer Nitriles (P)', unit: 'reagent' }] },
        { kind: 'arrow', top: 'DIBAL-H / H₂O', topUnit: 'reagent', width: 94 },
        { kind: 'linear', segments: [{ text: 'D-Allose + D-Altrose', unit: 'incoming' }], subLabel: 'Q + R (C2 epimers)' },
      ],
      shortCaption: 'Adding CN⁻ builds a new C2* stereocenter alongside fixed D-chirality, giving two epimers.',
    },
    {
      kind: 'compare',
      id: 'c2-l23-b3',
      title: 'Downstream Cyanohydrin Routes: Lactide vs Ring Expansion',
      kicker: 'Two Powerful Follow-Ups',
      branches: [
        {
          id: 'c2-l23-b3-a',
          title: 'H₃O⁺ → Δ (α-Hydroxy Acid)',
          verdict: 'favored',
          verdictLabel: '6-Membered Lactide',
          items: [
            { kind: 'linear', segments: [{ text: 'EtCHO → EtCH(OH)CO₂H', unit: 'proton' }] },
            { kind: 'arrow', top: 'Δ (−2 H₂O)', topUnit: 'reagent', width: 78 },
            {
              kind: 'ring',
              size: 6,
              heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' }, 3: { label: 'O', unit: 'reactiveSite' } },
              substituents: [
                { vertex: 1, label: 'O', bond: 'double', unit: 'reactiveSite' },
                { vertex: 4, label: 'O', bond: 'double', unit: 'reactiveSite' },
              ],
            },
          ],
          shortNote: '2 moles condense into 3,6-diethyl-1,4-dioxane-2,5-dione (3 stereoisomers).',
        },
        {
          id: 'c2-l23-b3-b',
          title: 'LiAlH₄ → NaNO₂ / HCl',
          verdict: 'favored',
          verdictLabel: 'Tiffeneau–Demjanov',
          items: [
            {
              kind: 'ring',
              size: 6,
              substituents: [
                { vertex: 0, label: 'OH', angleOffsetDeg: -24, unit: 'proton' },
                { vertex: 0, label: 'CH₂N₂⁺', angleOffsetDeg: 24, unit: 'reagent' },
              ],
            },
            { kind: 'arrow', top: '1,2-Shift', topUnit: 'incoming', bottom: '−N₂↑', width: 74 },
            cycloheptanoneSkeletal('7-ring'),
          ],
          shortNote: 'Loss of N₂ triggers ring-bond migration: 6-ring expands to 7-ring cycloheptanone.',
        },
      ],
      shortCaption: 'Hydrolyze cyanohydrins to α-hydroxy acids (lactides on heating) or reduce to β-amino alcohols for ring expansion.',
    },
  ],
};

/* ============================================================================
   GUIDED WORKED EXAMPLES (2.1, 2.2, 2.3 — LOCKED + UNLOCKED)
   ============================================================================ */

const C2_WE_2_1_TO_2_3: Record<string, WorkedExampleVisualStageSpec> = {
  'we-c2-2-1': {
    id: 'we-c2-2-1',
    lockedVisual: {
      kind: 'transformation',
      id: 'we-c2-2-1-lock',
      title: 'Substituted Phthalic Anhydrides: Carbonyls P, Q, R, S',
      items: [
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 1, label: 'P (C=O)', unit: 'reactiveSite' },
            { vertex: 2, label: 'Q (C=O)', unit: 'reactiveSite' },
            { vertex: 4, label: 'NO₂', unit: 'reagent' },
          ],
          subLabel: 'Ring 1 (−EWG)',
        },
        { kind: 'arrow', top: 'Rank δ⁺', topUnit: 'reagent' },
        { kind: 'masked', label: 'P ? Q ? S ? R', subLabel: 'Check para vs meta' },
      ],
      shortCaption: 'Determine whether C5 substituent lies para (resonance ±R/+H) or meta (inductive ±I) to each carbonyl.',
    },
    unlockedVisual: {
      kind: 'ladder',
      id: 'we-c2-2-1-open',
      title: 'Verified Reactivity Ranking: P > Q > S > R',
      mode: 'ranked',
      directionLabel: 'Highest δ⁺ → Lowest δ⁺',
      rungs: [
        { id: 'we21-p', molecule: { kind: 'linear', segments: [{ text: '5-NO₂ para C=O (P)', unit: 'incoming' }] }, label: 'P (para-NO₂)', metric: '1st · −R & −I', strength: 98, tone: 'incoming', highlight: true },
        { id: 'we21-q', molecule: { kind: 'linear', segments: [{ text: '5-NO₂ meta C=O (Q)', unit: 'reagent' }] }, label: 'Q (meta-NO₂)', metric: '2nd · −I only', strength: 76, tone: 'reagent' },
        { id: 'we21-s', molecule: { kind: 'linear', segments: [{ text: '5-Me meta C=O (S)', unit: 'proton' }] }, label: 'S (meta-CH₃)', metric: '3rd · +I only', strength: 46, tone: 'proton' },
        { id: 'we21-r', molecule: { kind: 'linear', segments: [{ text: '5-Me para C=O (R)', unit: 'reactiveSite' }] }, label: 'R (para-CH₃)', metric: '4th · +H & +I', strength: 24, tone: 'reactiveSite' },
      ],
      shortCaption: 'Nitro ring {P, Q} outpaces methyl ring {S, R}; inside each ring, para acts more strongly than meta.',
    },
  },
  'we-c2-2-2': {
    id: 'we-c2-2-2',
    lockedVisual: {
      kind: 'transformation',
      id: 'we-c2-2-2-lock',
      title: 'Mixture Separation: HCHO (Q) + Pentan-3-one (P)',
      items: [
        { kind: 'linear', segments: [{ text: 'HCHO (Q) + Et₂C=O (P)', unit: 'backbone' }] },
        { kind: 'arrow', top: 'aq. NaHSO₃', topUnit: 'reagent', bottom: 'Filter' },
        { kind: 'masked', label: 'Filtrate & R?', subLabel: 'Identify solid crystals R' },
      ],
      shortCaption: 'Apply steric cutoff for bulky HSO₃⁻ nucleophile before filtering.',
    },
    unlockedVisual: {
      kind: 'compare',
      id: 'we-c2-2-2-open',
      title: 'HCHO Crystallizes (R) While Pentan-3-one Stays in Filtrate (P)',
      branches: [
        {
          id: 'we22-a',
          title: 'White Crystals (R)',
          verdict: 'favored',
          verdictLabel: 'HO—CH₂—SO₃Na',
          items: [{ kind: 'linear', segments: [{ text: 'HCHO → HO—CH₂—SO₃Na', unit: 'incoming' }] }],
          shortNote: 'Add H⁺ or OH⁻ later to regenerate purified HCHO.',
        },
        {
          id: 'we22-b',
          title: 'Filtrate Species (P)',
          verdict: 'blocked',
          verdictLabel: 'Pentan-3-one Unreacted',
          items: [{ kind: 'linear', segments: [{ text: 'Et₂C=O (sterically hindered)', unit: 'reactiveSite' }] }],
          shortNote: 'Two ethyl groups block bulky HSO₃⁻.',
        },
      ],
      shortCaption: 'Formaldehyde precipitates as white adduct R while sterically crowded pentan-3-one P stays cleanly in the filtrate.',
    },
  },
  'we-c2-2-3': {
    id: 'we-c2-2-3',
    lockedVisual: {
      kind: 'transformation',
      id: 'we-c2-2-3-lock',
      title: 'Cyclohexanone + (1) HCN/NaCN, (2) LiAlH₄, (3) NaNO₂/HCl',
      items: [
        { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' }] },
        { kind: 'arrow', top: 'HCN → LAH', topUnit: 'reagent', bottom: 'NaNO₂/HCl' },
        { kind: 'masked', label: '?', subLabel: 'What happens to the 6-ring?' },
      ],
      shortCaption: 'Trace the intermediate formed after LiAlH₄ reduces the —CN group.',
    },
    unlockedVisual: {
      kind: 'transformation',
      id: 'we-c2-2-3-open',
      title: 'Tiffeneau–Demjanov Ring Expansion: 6-Ring → 7-Ring Cycloheptanone',
      items: [
        {
          kind: 'ring',
          size: 6,
          substituents: [
            { vertex: 0, label: 'OH', angleOffsetDeg: -24, unit: 'proton' },
            { vertex: 0, label: 'CH₂NH₂', angleOffsetDeg: 24, unit: 'reagent' },
          ],
          subLabel: 'β-Amino alcohol',
        },
        { kind: 'arrow', top: 'NaNO₂ / HCl', topUnit: 'reagent', bottom: '−N₂↑, 1,2-shift', bottomUnit: 'incoming' },
        cycloheptanoneSkeletal('Cycloheptanone (7C)'),
      ],
      shortCaption: 'Diazotization triggers a clean 1,2-methylene shift, expanding cyclohexanone into cycloheptanone.',
    },
  },
};

/* ============================================================================
   MCQ SOLUTION VISUALS (RATE (a)–(g) + Q69–Q83 = 22 VISUALS)
   ============================================================================ */

const C2_U2_MCQ_VISUALS: Record<string, ChemVisualSpec> = {
  'c2-u2-r1-sol': {
    kind: 'compare',
    id: 'c2-r1-v',
    title: 'Aldehyde (P) vs Ketone (Q): P > Q',
    branches: [
      {
        id: 'c2-r1-a',
        title: 'Aldehyde P (R—CHO)',
        verdict: 'favored',
        verdictLabel: 'Faster (Higher δ⁺)',
        items: [
          {
            kind: 'carbonyl',
            left: { text: 'R (+I)', unit: 'backbone' },
            right: { text: 'H (small)', unit: 'proton' },
          },
        ],
        shortNote: 'Single +I alkyl donor leaves higher δ⁺ and lower tetrahedral steric clash.',
      },
      {
        id: 'c2-r1-b',
        title: 'Ketone Q (R₂C=O)',
        verdict: 'blocked',
        verdictLabel: 'Slower',
        items: [
          {
            kind: 'carbonyl',
            left: { text: 'R (+I)', unit: 'backbone' },
            right: { text: 'R (+I)', unit: 'backbone' },
          },
        ],
        shortNote: 'Two +I groups quench δ⁺ and crowd perpendicular Nu⁻ attack.',
      },
    ],
    shortCaption: 'Aldehyde P reacts faster than ketone Q due to less steric bulk and higher carbonyl δ⁺.',
  },
  'c2-u2-r2-sol': {
    kind: 'ladder',
    id: 'c2-r2-v',
    title: 'Six-Carbonyl Reactivity Order: U > R > P > T > Q > S',
    mode: 'ranked',
    directionLabel: 'Highest NAR Rate → Lowest',
    rungs: [
      { id: 'r2-u', molecule: { kind: 'carbonyl', left: { text: 'R', unit: 'backbone' }, right: { text: 'Cl', unit: 'incoming' } }, label: 'U · RCOCl', metric: '−I > +R', strength: 98, tone: 'incoming', highlight: true },
      { id: 'r2-r', molecule: { kind: 'carbonyl', left: { text: 'R', unit: 'backbone' }, right: { text: 'H', unit: 'proton' } }, label: 'R · RCHO', metric: '1× +I, small H', strength: 84, tone: 'reagent' },
      { id: 'r2-p', molecule: { kind: 'carbonyl', left: { text: 'R', unit: 'backbone' }, right: { text: 'R', unit: 'backbone' } }, label: 'P · R₂CO', metric: '2× +I', strength: 68, tone: 'backbone' },
      { id: 'r2-t', molecule: { kind: 'linear', segments: [{ text: '(RCO)₂O', unit: 'proton' }] }, label: 'T · Anhydride', metric: 'Shared +R', strength: 52, tone: 'proton' },
      { id: 'r2-q', molecule: { kind: 'carbonyl', left: { text: 'R', unit: 'backbone' }, right: { text: 'OR′', unit: 'reactiveSite' } }, label: 'Q · Ester', metric: 'Strong O +R', strength: 36, tone: 'reactiveSite' },
      { id: 'r2-s', molecule: { kind: 'carbonyl', left: { text: 'R', unit: 'backbone' }, right: { text: 'NH₂', unit: 'reactiveSite' } }, label: 'S · Amide', metric: 'Max N +R', strength: 20, tone: 'reactiveSite' },
    ],
    shortCaption: 'Order: U (acyl Cl) > R (aldehyde) > P (ketone) > T (anhydride) > Q (ester) > S (amide).',
  },
  'c2-u2-r3-sol': {
    kind: 'compare',
    id: 'c2-r3-v',
    title: 'Para-Substituted Benzaldehydes: R > P > S > Q',
    branches: [
      {
        id: 'c2-r3-a',
        title: 'R (p-NO₂) > P (H)',
        verdict: 'favored',
        verdictLabel: 'Electronic Pull Wins',
        items: [
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'CHO', unit: 'reactiveSite' }, { vertex: 3, label: 'NO₂ (−R)', unit: 'reagent' }] },
        ],
        shortNote: '−R withdrawal from para-NO₂ maximizes formyl carbon δ⁺.',
      },
      {
        id: 'c2-r3-b',
        title: 'S (p-CH₃, +H) > Q (p-OMe, +R)',
        verdict: 'blocked',
        verdictLabel: 'Donors Slow Attack',
        items: [
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'CHO', unit: 'reactiveSite' }, { vertex: 3, label: 'OMe (+R)', unit: 'proton' }] },
        ],
        shortNote: 'OMe +R resonance feeds far more electron density to C=O than CH₃ +H.',
      },
    ],
    shortCaption: 'Electrophilicity decreases from p-NO₂ (−R) > H > p-CH₃ (+H/+I) > p-OMe (+R).',
  },
  'c2-u2-r4-sol': {
    kind: 'ladder',
    id: 'c2-r4-v',
    title: 'Cross-Class Comparison: P > Q > S > R',
    mode: 'ranked',
    directionLabel: 'Fastest NAR Rate → Slowest',
    rungs: [
      { id: 'r4-p', molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'CHO', unit: 'incoming' }] }, label: 'P · PhCHO', metric: 'Aldehyde', strength: 96, tone: 'incoming', highlight: true },
      { id: 'r4-q', molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'CHO', unit: 'reagent' }, { vertex: 3, label: 'Me', unit: 'proton' }] }, label: 'Q · p-Me-PhCHO', metric: '+H/+I weakens δ⁺', strength: 80, tone: 'reagent' },
      { id: 'r4-s', molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'COMe', unit: 'proton' }, { vertex: 3, label: 'NO₂', unit: 'reagent' }] }, label: 'S · p-NO₂-PhCOMe', metric: 'Ketone (−R boosted)', strength: 52, tone: 'proton' },
      { id: 'r4-r', molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'COMe', unit: 'reactiveSite' }] }, label: 'R · PhCOMe', metric: 'Unactivated ketone', strength: 30, tone: 'reactiveSite' },
    ],
    shortCaption: 'Rank class first (aldehydes {P, Q} > ketones {S, R}), then electronic substituents inside each class.',
  },
  'c2-u2-r5-sol': {
    kind: 'compare',
    id: 'c2-r5-v',
    title: 'Phthalic Anhydrides: P > Q > S > R',
    branches: [
      {
        id: 'c2-r5-a',
        title: '5-Nitrophthalic Anhydride (P > Q)',
        verdict: 'favored',
        verdictLabel: 'P (−R,−I) > Q (−I)',
        items: [
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 1, label: 'P=O', unit: 'incoming' }, { vertex: 2, label: 'Q=O', unit: 'reagent' }, { vertex: 4, label: 'NO₂', unit: 'reagent' }] },
        ],
        shortNote: 'NO₂ sits para to P (−R pull) and meta to Q (−I pull only).',
      },
      {
        id: 'c2-r5-b',
        title: '5-Methylphthalic Anhydride (S > R)',
        verdict: 'alt',
        verdictLabel: 'S (+I) > R (+H,+I)',
        items: [
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 1, label: 'R=O', unit: 'reactiveSite' }, { vertex: 2, label: 'S=O', unit: 'proton' }, { vertex: 4, label: 'CH₃', unit: 'proton' }] },
        ],
        shortNote: 'Para-carbonyl R loses δ⁺ via +H hyperconjugation; meta S only feels +I.',
      },
    ],
    shortCaption: 'Nitro ring {P, Q} outpaces methyl ring {S, R}; inside each ring, para acts more strongly than meta.',
  },
  'c2-u2-r6-sol': {
    kind: 'ladder',
    id: 'c2-r6-v',
    title: 'Aliphatic Rate Order: Ethanal > Propanal > Propanone > Butanone',
    mode: 'ranked',
    directionLabel: 'Fastest → Slowest NAR Rate',
    rungs: [
      { id: 'r6-1', molecule: { kind: 'carbonyl', left: { text: 'CH₃', unit: 'backbone' }, right: { text: 'H', unit: 'proton' } }, label: '1. Ethanal', metric: 'Me (+I) + H', strength: 96, tone: 'incoming', highlight: true },
      { id: 'r6-2', molecule: { kind: 'carbonyl', left: { text: 'C₂H₅', unit: 'backbone' }, right: { text: 'H', unit: 'proton' } }, label: '2. Propanal', metric: 'Et (+I) + H', strength: 76, tone: 'reagent' },
      { id: 'r6-3', molecule: { kind: 'carbonyl', left: { text: 'CH₃', unit: 'backbone' }, right: { text: 'CH₃', unit: 'backbone' } }, label: '3. Propanone', metric: '2 Me (+I)', strength: 48, tone: 'proton' },
      { id: 'r6-4', molecule: { kind: 'carbonyl', left: { text: 'C₂H₅', unit: 'backbone' }, right: { text: 'CH₃', unit: 'backbone' } }, label: '4. Butanone', metric: 'Et + Me (+I)', strength: 28, tone: 'reactiveSite' },
    ],
    shortCaption: 'Each CH₂ added increases steric crowding and +I donation, lowering the rate cleanly.',
  },
  'c2-u2-r7-sol': {
    kind: 'ladder',
    id: 'c2-r7-v',
    title: 'Aromatic Series: R > P > Q > S',
    mode: 'ranked',
    directionLabel: 'Fastest → Slowest NAR Rate',
    rungs: [
      { id: 'r7-r', molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'CHO', unit: 'incoming' }, { vertex: 3, label: 'NO₂', unit: 'reagent' }] }, label: 'R · p-NO₂-PhCHO', metric: '−R −I Aldehyde', strength: 98, tone: 'incoming', highlight: true },
      { id: 'r7-p', molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'CHO', unit: 'reagent' }] }, label: 'P · PhCHO', metric: 'Unsubstituted', strength: 76, tone: 'reagent' },
      { id: 'r7-q', molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'CHO', unit: 'proton' }, { vertex: 3, label: 'Me', unit: 'proton' }] }, label: 'Q · p-Me-PhCHO', metric: '+H/+I Aldehyde', strength: 56, tone: 'proton' },
      { id: 'r7-s', molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'COMe', unit: 'reactiveSite' }] }, label: 'S · PhCOMe', metric: 'Ketone (+I + bulk)', strength: 28, tone: 'reactiveSite' },
    ],
    shortCaption: 'Decreasing order: R (p-NO₂-PhCHO) > P (PhCHO) > Q (p-Me-PhCHO) > S (PhCOCH₃).',
  },
  'c2-u2-q69-sol': {
    kind: 'mechanism',
    id: 'c2-q69-v',
    title: 'Acetaldehyde + aq. NaHSO₃ → White Bisulphite Crystals',
    rows: [
      {
        id: 'c2-q69-r1',
        stepNumber: 1,
        title: 'Sulfur Nucleophilic Attack + Internal Proton Shift',
        items: [
          {
            kind: 'skeletal',
            width: 112,
            height: 64,
            bonds: [
              { x1: -26, y1: 12, x2: 0, y2: 0, unit: 'backbone' },
              { x1: 0, y1: 0, x2: 24, y2: 12, unit: 'backbone' },
              { x1: 0, y1: 0, x2: 0, y2: -20, kind: 'double', unit: 'reactiveSite', anchor: 'coBond' },
            ],
            atoms: [
              { x: -30, y: 15, text: 'Me', unit: 'backbone', align: 'right' },
              { x: 28, y: 15, text: 'H', unit: 'proton', align: 'left' },
              { x: 0, y: -24, text: 'O', unit: 'reactiveSite', anchor: 'oAtom' },
              { x: 0, y: 4, text: 'C', unit: 'reactiveSite', anchor: 'cAtom', fontSize: 12 },
            ],
          },
          { kind: 'arrow', top: 'aq. NaHSO₃', topUnit: 'reagent', bottom: 'Internal AB', bottomUnit: 'proton', width: 92 },
          { kind: 'linear', segments: [{ text: 'CH₃—CH(OH)—SO₃Na', unit: 'incoming' }], subLabel: 'C—S white crystal' },
        ],
        shortCaption: 'Soft sulfur attacks C=O followed by fast intramolecular proton transfer to oxygen.',
      },
    ],
  },
  'c2-u2-q70-sol': {
    kind: 'mechanism',
    id: 'c2-q70-v',
    title: 'Butanone Reversible Bisulphite Formation & Regeneration',
    rows: [
      {
        id: 'c2-q70-r1',
        stepNumber: 1,
        title: 'Unhindered Methyl Ketone Adds NaHSO₃',
        items: [
          { kind: 'carbonyl', left: { text: 'CH₃', unit: 'backbone' }, right: { text: 'C₂H₅', unit: 'backbone' }, subLabel: 'Methyl ketone' },
          { kind: 'arrow', top: '(1) aq. NaHSO₃', topUnit: 'reagent', width: 92 },
          { kind: 'linear', segments: [{ text: 'Me(Et)C(OH)—SO₃Na', unit: 'reactiveSite' }], subLabel: 'Crystalline adduct' },
        ],
        shortCaption: 'Accessible C=O forms solid white bisulphite adduct upon shaking.',
      },
      {
        id: 'c2-q70-r2',
        stepNumber: 2,
        title: 'Aqueous Base / Acid Regenerates Pure Butanone',
        items: [
          { kind: 'linear', segments: [{ text: 'Me(Et)C(OH)—SO₃Na', unit: 'reactiveSite' }], subLabel: 'Filtered solid' },
          { kind: 'arrow', top: '(2) ⁻OH / H₂O', topUnit: 'reagent', width: 92 },
          { kind: 'carbonyl', left: { text: 'CH₃', unit: 'incoming' }, right: { text: 'C₂H₅', unit: 'incoming' }, subLabel: 'Butanone recovered' },
        ],
        shortCaption: 'Treating the filtered crystals with aqueous base cleanly reverses addition.',
      },
    ],
  },
  'c2-u2-q71-sol': {
    kind: 'transformation',
    id: 'c2-q71-v',
    title: 'Cyclohexanone + aq. NaHSO₃ → Adduct Salt',
    items: [
      { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' }], subLabel: 'Pinned-back ring' },
      { kind: 'arrow', top: 'aq. NaHSO₃', topUnit: 'reagent', width: 92 },
      {
        kind: 'ring',
        size: 6,
        substituents: [
          { vertex: 0, label: 'OH', angleOffsetDeg: -24, unit: 'proton' },
          { vertex: 0, label: 'SO₃Na', angleOffsetDeg: 24, unit: 'incoming' },
        ],
        subLabel: 'White crystalline adduct',
      },
    ],
    shortCaption: 'Tied-back ring carbons minimize hindrance at C1, allowing cyclohexanone to add HSO₃⁻.',
  },
  'c2-u2-q72-sol': {
    kind: 'compare',
    id: 'c2-q72-v',
    title: 'Mixture Separation: Filtrate = P, Crystals = R',
    branches: [
      {
        id: 'c2-q72-a',
        title: 'Solid Adduct Crystals (R)',
        verdict: 'favored',
        verdictLabel: 'HO—CH₂—SO₃Na',
        items: [{ kind: 'linear', segments: [{ text: 'HCHO (Q) + NaHSO₃ → CH₂(OH)SO₃Na', unit: 'incoming' }] }],
        shortNote: 'Unhindered formaldehyde precipitates quantitatively upon shaking.',
      },
      {
        id: 'c2-q72-b',
        title: 'Liquid Filtrate (P)',
        verdict: 'blocked',
        verdictLabel: 'Pentan-3-one Unchanged',
        items: [{ kind: 'carbonyl', left: { text: 'C₂H₅', unit: 'reactiveSite' }, right: { text: 'C₂H₅', unit: 'reactiveSite' } }],
        shortNote: 'Two ethyl arms block bulky HSO₃⁻, leaving P untouched in the filtrate.',
      },
    ],
    shortCaption: 'HCHO precipitates as crystals R while pentan-3-one P remains unreacted in the filtrate.',
  },
  'c2-u2-q73-sol': {
    kind: 'transformation',
    id: 'c2-q73-v',
    title: 'Open-Chain D-Glucose C1 —CHO + aq. NaHSO₃',
    items: [
      { kind: 'linear', segments: [{ text: 'OHC—(CHOH)₄—CH₂OH', unit: 'backbone' }], subLabel: 'Open D-glucose' },
      { kind: 'arrow', top: 'aq. NaHSO₃', topUnit: 'reagent', width: 92 },
      { kind: 'linear', segments: [{ text: 'HO(NaO₃S)CH', unit: 'incoming' }, { text: '—(CHOH)₄—CH₂OH', unit: 'backbone' }], subLabel: 'C1 bisulphite adduct' },
    ],
    shortCaption: 'Free C1 aldehyde adds HSO₃⁻ cleanly while chiral C2–C5 alcohol stereocenters stay untouched.',
  },
  'c2-u2-q74-sol': {
    kind: 'compare',
    id: 'c2-q74-v',
    title: 'Haworth Cyclic Glucopyranose Fails Direct NaHSO₃ Test',
    branches: [
      {
        id: 'c2-q74-a',
        title: 'Locked Cyclic Pyranose Hemiacetal',
        verdict: 'blocked',
        verdictLabel: 'No Reaction Directly',
        items: [{ kind: 'ring', size: 6, heteroatoms: { 1: { label: 'O', unit: 'reactiveSite' } }, substituents: [{ vertex: 2, label: 'OH', unit: 'proton' }] }],
        shortNote: 'C1 is locked as a tetrahedral hemiacetal with no free C=O for neutral bisulphite.',
      },
      {
        id: 'c2-q74-b',
        title: 'Contrast: Open-Chain Aldehyde (Q73)',
        verdict: 'favored',
        verdictLabel: 'Reacts',
        items: [{ kind: 'linear', segments: [{ text: 'Free —CHO → Adduct', unit: 'incoming' }] }],
        shortNote: 'Requires an unmasked trigonal C=O carbon.',
      },
    ],
    shortCaption: 'Cyclic Haworth glucopyranose locks C1 as an sp³ hemiacetal, giving No Reaction directly with NaHSO₃.',
  },
  'c2-u2-q75-sol': {
    kind: 'transformation',
    id: 'c2-q75-v',
    title: 'Bisulphite-to-Cyanohydrin Displacement on Acetone',
    items: [
      { kind: 'carbonyl', left: { text: 'CH₃', unit: 'backbone' }, right: { text: 'CH₃', unit: 'backbone' } },
      { kind: 'arrow', top: 'aq. NaHSO₃', topUnit: 'reagent', width: 76 },
      { kind: 'linear', segments: [{ text: 'Me₂C(OH)—SO₃Na', unit: 'reactiveSite' }] },
      { kind: 'arrow', top: 'HCN / NaCN', topUnit: 'reagent', width: 82 },
      { kind: 'linear', segments: [{ text: 'Me₂C(OH)—CN', unit: 'incoming' }], subLabel: 'Acetone cyanohydrin' },
    ],
    shortCaption: 'Stronger, smaller CN⁻ swaps out the reversible bisulphite group cleanly.',
  },
  'c2-u2-q76-sol': {
    kind: 'transformation',
    id: 'c2-q76-v',
    title: 'Acetaldehyde + HCN / NaCN → (±)-Acetaldehyde Cyanohydrin',
    items: [
      { kind: 'carbonyl', left: { text: 'CH₃', unit: 'backbone' }, right: { text: 'H', unit: 'proton' }, subLabel: 'sp² planar' },
      { kind: 'arrow', top: 'HCN / NaCN', topUnit: 'reagent', bottom: 'Both faces equally', width: 96 },
      { kind: 'linear', segments: [{ text: 'CH₃—CH(OH)—CN', unit: 'incoming' }], subLabel: 'Racemic (±) chiral C*' },
    ],
    shortCaption: 'Catalytic CN⁻ attacks both faces of flat CH₃CHO equally, yielding a racemic cyanohydrin.',
  },
  'c2-u2-q77-sol': {
    kind: 'transformation',
    id: 'c2-q77-v',
    title: 'Butanone → Cyanohydrin → 2-Hydroxy-2-methylbutanoic Acid',
    items: [
      { kind: 'carbonyl', left: { text: 'CH₃', unit: 'backbone' }, right: { text: 'C₂H₅', unit: 'backbone' } },
      { kind: 'arrow', top: '(1) HCN / NaCN', topUnit: 'reagent', width: 82 },
      { kind: 'linear', segments: [{ text: 'Me(Et)C(OH)—CN', unit: 'reagent' }] },
      { kind: 'arrow', top: '(2) H₃O⁺', topUnit: 'reagent', width: 70 },
      { kind: 'linear', segments: [{ text: 'Me(Et)C(OH)—COOH', unit: 'incoming' }], subLabel: '5-Carbon α-hydroxy acid' },
    ],
    shortCaption: 'H₃O⁺ hydrolyzes the tertiary cyanohydrin nitrile completely to a carboxylic acid.',
  },
  'c2-u2-q78-sol': {
    kind: 'transformation',
    id: 'c2-q78-v',
    title: 'Cyclohexanone → Cycloheptanone via Tiffeneau–Demjanov',
    items: [
      { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' }], subLabel: '6-ring' },
      { kind: 'arrow', top: '1. HCN · 2. LAH', topUnit: 'reagent', width: 82 },
      {
        kind: 'ring',
        size: 6,
        substituents: [
          { vertex: 0, label: 'OH', angleOffsetDeg: -24, unit: 'proton' },
          { vertex: 0, label: 'CH₂NH₂', angleOffsetDeg: 24, unit: 'reagent' },
        ],
      },
      { kind: 'arrow', top: '3. NaNO₂/HCl', topUnit: 'reagent', bottom: '1,2-Shift (−N₂)', width: 82 },
      cycloheptanoneSkeletal('Cycloheptanone (7C)'),
    ],
    shortCaption: 'Diazotizing the β-amino alcohol triggers a 1,2-ring C—C migration to 7-membered cycloheptanone.',
  },
  'c2-u2-q79-sol': {
    kind: 'transformation',
    id: 'c2-q79-v',
    title: 'Acetaldehyde (P) Gives Lactic Acid via Cyanohydrin',
    items: [
      { kind: 'carbonyl', left: { text: 'CH₃', unit: 'incoming' }, right: { text: 'H', unit: 'proton' }, subLabel: 'P = CH₃CHO (2C)' },
      { kind: 'arrow', top: '1. HCN / NaCN', topUnit: 'reagent', width: 82 },
      { kind: 'linear', segments: [{ text: 'CH₃—CH(OH)—CN', unit: 'reagent' }] },
      { kind: 'arrow', top: '2. H₃O⁺', topUnit: 'reagent', width: 68 },
      { kind: 'linear', segments: [{ text: 'CH₃—CH(OH)—COOH', unit: 'incoming' }], subLabel: 'Lactic acid (3C)' },
    ],
    shortCaption: 'Retrosynthesis removes the extra C1 cyanide carbon from 3C lactic acid to reveal 2C acetaldehyde (P).',
  },
  'c2-u2-q80-sol': {
    kind: 'transformation',
    id: 'c2-q80-v',
    title: 'D-Glucose + HCN / NaCN → 2 C2-Epimer Cyanohydrins',
    items: [
      { kind: 'linear', segments: [{ text: 'OHC—(CHOH)₄—CH₂OH', unit: 'backbone' }], subLabel: '4 fixed * centers' },
      { kind: 'arrow', top: 'HCN / NaCN', topUnit: 'reagent', bottom: 'New C2* created', bottomUnit: 'proton', width: 98 },
      { kind: 'linear', segments: [{ text: 'NC—C*H(OH)—(CHOH)₄—CH₂OH', unit: 'incoming' }], subLabel: '2 Diastereomers (C2 epimers)' },
    ],
    shortCaption: 'Because C3–C6 stay D-configured, top/bottom CN⁻ attack at C1 yields two C2-epimeric diastereomers.',
  },
  'c2-u2-q81-sol': {
    kind: 'transformation',
    id: 'c2-q81-v',
    title: 'D-Fructose C2 Ketone + HCN / NaCN → C2* Epimers',
    items: [
      { kind: 'linear', segments: [{ text: 'HOCH₂—C(=O)—(CHOH)₃—CH₂OH', unit: 'reactiveSite' }], subLabel: 'C2 ketone' },
      { kind: 'arrow', top: 'HCN / NaCN', topUnit: 'reagent', width: 88 },
      { kind: 'linear', segments: [{ text: 'HOCH₂—C*(OH)(CN)—(CHOH)₃—CH₂OH', unit: 'incoming' }], subLabel: '2 C2-epimers' },
    ],
    shortCaption: 'CN⁻ converts achiral trigonal C2=O into a new quaternary stereocenter giving 2 C2 diastereomers.',
  },
  'c2-u2-q82-sol': {
    kind: 'transformation',
    id: 'c2-q82-v',
    title: 'D-Ribose Kiliani–Fischer Synthesis → D-Allose + D-Altrose',
    items: [
      { kind: 'linear', segments: [{ text: 'D-Ribose', unit: 'backbone' }], subLabel: '3× right OH (5C)' },
      { kind: 'arrow', top: 'HCN / NaCN', topUnit: 'reagent', width: 78 },
      { kind: 'linear', segments: [{ text: 'Epimer nitriles (P)', unit: 'reagent' }] },
      { kind: 'arrow', top: 'DIBAL-H / H₂O', topUnit: 'reagent', width: 88 },
      { kind: 'linear', segments: [{ text: 'D-Allose (Q) + D-Altrose (R)', unit: 'incoming' }], subLabel: 'C2 epimers (6C)' },
    ],
    shortCaption: 'Partial DIBAL-H reduction converts epimeric ribose cyanohydrins into 6C aldohexoses D-Allose + D-Altrose.',
  },
  'c2-u2-q83-sol': {
    kind: 'transformation',
    id: 'c2-q83-v',
    title: 'Propanal → 2-Hydroxybutanoic Acid → 3,6-Diethyl Lactide',
    items: [
      { kind: 'carbonyl', left: { text: 'C₂H₅', unit: 'backbone' }, right: { text: 'H', unit: 'proton' }, subLabel: 'Propanal' },
      { kind: 'arrow', top: '1. HCN · 2. H₃O⁺', topUnit: 'reagent', width: 86 },
      { kind: 'linear', segments: [{ text: '2 mol EtCH(OH)CO₂H', unit: 'proton' }], subLabel: 'α-Hydroxy acid' },
      { kind: 'arrow', top: '3. Δ (−2 H₂O)', topUnit: 'reagent', width: 82 },
      {
        kind: 'ring',
        size: 6,
        heteroatoms: { 0: { label: 'O', unit: 'incoming' }, 3: { label: 'O', unit: 'incoming' } },
        substituents: [
          { vertex: 1, label: 'O', bond: 'double', unit: 'reactiveSite' },
          { vertex: 2, label: 'Et*', unit: 'incoming' },
          { vertex: 4, label: 'O', bond: 'double', unit: 'reactiveSite' },
          { vertex: 5, label: 'Et*', unit: 'incoming' },
        ],
        subLabel: 'Lactide (3 isomers)',
      },
    ],
    shortCaption: 'Heating two molecules of 2-hydroxybutanoic acid closes a 6-membered dilactone bearing two Et stereocenters.',
  },
};

export function registerC2Unit2Mechanisms(): void {
  registerLessonBeatVisuals({
    'c2-2-1': C2_LESSON_2_1,
    'c2-2-2': C2_LESSON_2_2,
    'c2-2-3': C2_LESSON_2_3,
  });
  registerVisualWorkedExamples(C2_WE_2_1_TO_2_3);
  registerMcqVisuals(C2_U2_MCQ_VISUALS);
}
