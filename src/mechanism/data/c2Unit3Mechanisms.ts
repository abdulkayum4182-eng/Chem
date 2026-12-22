/**
 * Chapter 2 · Unit 3: Nitrogen Derivatives & Enamines (Q119–Q143)
 * Need-based 5-archetype visual specs:
 *  - 4 Concept Lessons (`c2-3-1`..`c2-3-4`): 12 beat visuals
 *  - 4 Guided Worked Examples (`we-c2-3-1`..`we-c2-3-4`): 8 visuals (locked + unlocked)
 *  - 25 MCQ Solutions (`c2-u3-q119-sol`..`c2-u3-q143-sol`): 25 visuals
 * Total: 45 validated visuals.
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

function bicycle66Skeletal(
  mode: 'isoquinoline' | 'phthalazine',
  subLabel?: string
): SkeletalNode {
  // Left benzene ring centered at (-19, 0) + right heteroaromatic 6-ring centered at (+19, 0)
  // Radius r=22 -> dx=19.05, dy=11
  const r = 22;
  const dx = 19.05;
  const dy = 11;
  const cx1 = -dx;
  const cx2 = dx;
  return {
    kind: 'skeletal',
    width: 112,
    height: 76,
    bonds: [
      // Left benzene ring
      { x1: cx1, y1: -r, x2: 0, y2: -dy, unit: 'backbone' },
      { x1: 0, y1: -dy, x2: 0, y2: dy, unit: 'backbone' },
      { x1: 0, y1: dy, x2: cx1, y2: r, unit: 'backbone' },
      { x1: cx1, y1: r, x2: cx1 - dx, y2: dy, unit: 'backbone' },
      { x1: cx1 - dx, y1: dy, x2: cx1 - dx, y2: -dy, unit: 'backbone' },
      { x1: cx1 - dx, y1: -dy, x2: cx1, y2: -r, unit: 'backbone' },
      // Right 6-membered N-ring
      { x1: 0, y1: -dy, x2: cx2, y2: -r, unit: 'backbone' },
      { x1: cx2, y1: -r, x2: cx2 + dx, y2: -dy, unit: 'reagent' },
      { x1: cx2 + dx, y1: -dy, x2: cx2 + dx, y2: dy, unit: 'reagent' },
      { x1: cx2 + dx, y1: dy, x2: cx2, y2: r, unit: 'backbone' },
      { x1: cx2, y1: r, x2: 0, y2: dy, unit: 'backbone' },
    ],
    rings: [
      { cx: cx1, cy: 0, r: 12, unit: 'backbone' },
      { cx: cx2, cy: 0, r: 12, unit: 'reagent' },
    ],
    atoms:
      mode === 'isoquinoline'
        ? [{ x: cx2 + dx, y: -dy, text: 'N', unit: 'reagent', halo: true, fontSize: 13 }]
        : [
            { x: cx2 + dx, y: -dy, text: 'N', unit: 'reagent', halo: true, fontSize: 12.5 },
            { x: cx2 + dx, y: dy, text: 'N', unit: 'reagent', halo: true, fontSize: 12.5 },
          ],
    subLabel,
  };
}

function indoleSkeletal(subLabel?: string): SkeletalNode {
  const cx1 = -18;
  const r = 22;
  const dx = 19.05;
  const dy = 11;
  // Fuse benzene on left (bridgehead at (1, -11) and (1, +11)) to 5-ring at (+23,-17), (+32,0), (+23,+17)
  return {
    kind: 'skeletal',
    width: 108,
    height: 76,
    bonds: [
      { x1: cx1, y1: -r, x2: 1, y2: -dy, unit: 'backbone' },
      { x1: 1, y1: -dy, x2: 1, y2: dy, unit: 'backbone' },
      { x1: 1, y1: dy, x2: cx1, y2: r, unit: 'backbone' },
      { x1: cx1, y1: r, x2: cx1 - dx, y2: dy, unit: 'backbone' },
      { x1: cx1 - dx, y1: dy, x2: cx1 - dx, y2: -dy, unit: 'backbone' },
      { x1: cx1 - dx, y1: -dy, x2: cx1, y2: -r, unit: 'backbone' },
      { x1: 1, y1: -dy, x2: 24, y2: -17, unit: 'backbone' },
      { x1: 24, y1: -17, x2: 33, y2: 0, unit: 'backbone' },
      { x1: 33, y1: 0, x2: 24, y2: 17, unit: 'reagent' },
      { x1: 24, y1: 17, x2: 1, y2: dy, unit: 'reagent' },
      { x1: 22, y1: -12, x2: 29, y2: 0, unit: 'backbone' },
    ],
    rings: [{ cx: cx1, cy: 0, r: 12, unit: 'backbone' }],
    atoms: [{ x: 24, y: 17, text: 'NH', unit: 'reagent', halo: true, fontSize: 12 }],
    subLabel,
  };
}

function fiveHeteroSkeletal(
  hetero: 'NH' | 'O' | 'S' | 'NPh' | 'PYRAZOLE',
  methyls: readonly ('2' | '4' | '5')[],
  unit: 'reagent' | 'reactiveSite' | 'incoming' | 'backbone',
  subLabel?: string
): SkeletalNode {
  const bonds: SkeletalNode['bonds'][number][] = [
    { x1: 0, y1: 21, x2: 21, y2: 6, unit },
    { x1: 21, y1: 6, x2: 13, y2: -18, unit: 'backbone' },
    { x1: 13, y1: -18, x2: -13, y2: -18, unit: 'backbone' },
    { x1: -13, y1: -18, x2: -21, y2: 6, unit: 'backbone' },
    { x1: -21, y1: 6, x2: 0, y2: 21, unit },
    // Two internal C=C / C=N pi strokes
    { x1: 16, y1: 3, x2: 10, y2: -13, unit: 'backbone' },
    { x1: -10, y1: -13, x2: -16, y2: 3, unit: 'backbone' },
  ];
  const atoms: NonNullable<SkeletalNode['atoms']>[number][] = [
    {
      x: 0,
      y: 22,
      text: hetero === 'PYRAZOLE' ? 'NH' : hetero === 'NPh' ? 'N' : hetero,
      unit,
      halo: true,
      fontSize: 12.5,
    },
  ];
  if (hetero === 'NPh') {
    bonds.push({ x1: 0, y1: 29, x2: 0, y2: 40, unit });
    atoms.push({ x: 0, y: 44, text: 'Ph', unit: 'backbone', fontSize: 11.5 });
  }
  if (hetero === 'PYRAZOLE') {
    atoms.push({ x: 21, y: 6, text: 'N', unit, halo: true, fontSize: 12.5 });
  }
  if (methyls.includes('2')) {
    bonds.push({ x1: 21, y1: 6, x2: 35, y2: 13, unit: 'backbone' });
  }
  if (methyls.includes('4')) {
    bonds.push({ x1: -13, y1: -18, x2: -24, y2: -29, unit: 'backbone' });
  }
  if (methyls.includes('5')) {
    bonds.push({ x1: -21, y1: 6, x2: -35, y2: 13, unit: 'backbone' });
  }
  return {
    kind: 'skeletal',
    width: 96,
    height: hetero === 'NPh' ? 92 : 76,
    bonds,
    atoms,
    subLabel,
  };
}

/* ============================================================================
   CONCEPT LESSONS (3.1, 3.2, 3.3, 3.4 — 12 BEAT VISUALS)
   ============================================================================ */

const C2_LESSON_3_1: LessonBeatsVisualSpec = {
  id: 'c2-3-1',
  beats: [
    {
      kind: 'mechanism',
      id: 'c2-l31-b1',
      title: 'Acid-Catalyzed Carbinolamine Addition & Dehydration (pH 4.5–6.0)',
      kicker: 'Step-by-Step Electron Flow',
      rows: [
        {
          id: 'c2-l31-b1-r1',
          stepNumber: 1,
          title: 'Step 1: Nucleophilic Attack of NH₂—Z on Mildly Activated C=O',
          items: [
            {
              kind: 'skeletal',
              width: 144,
              height: 78,
              bonds: [
                { x1: -44, y1: 12, x2: -18, y2: 0, unit: 'backbone' },
                { x1: -18, y1: 0, x2: 6, y2: 12, unit: 'backbone' },
                { x1: -18, y1: 0, x2: -18, y2: -24, kind: 'double', unit: 'reactiveSite', anchor: 'coPi' },
              ],
              atoms: [
                { x: -48, y: 16, text: 'R', unit: 'backbone', align: 'right' },
                { x: 10, y: 16, text: 'H', unit: 'proton', align: 'left' },
                { x: -18, y: 4, text: 'C', unit: 'reactiveSite', anchor: 'cC' },
                { x: -18, y: -28, text: 'O', unit: 'reactiveSite', anchor: 'cO', lonePair: 'top' },
                { x: 38, y: -20, text: 'NH₂Z', unit: 'reagent', anchor: 'nLp', halo: true, lonePair: 'left' },
              ],
              subLabel: 'pH 4.5–6.0',
            },
            { kind: 'arrow', style: 'equilibrium', top: 'Add + H⁺ transfer', topUnit: 'reagent', width: 96 },
            {
              kind: 'tetrahedral',
              top: { text: 'OH', unit: 'reactiveSite' },
              left: { text: 'R', unit: 'backbone' },
              right: { text: 'NH—Z', unit: 'reagent' },
              bottom: { text: 'H', unit: 'proton' },
              subLabel: 'Carbinolamine',
            },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'nLp' }, to: { item: 0, anchor: 'cC' }, bend: 'up' },
            { from: { item: 0, anchor: 'coPi' }, to: { item: 0, anchor: 'cO' }, bend: 'up' },
          ],
          shortCaption: 'Free NH₂—Z attacks the carbonyl carbon to generate the tetrahedral carbinolamine (hemiaminal).',
        },
        {
          id: 'c2-l31-b1-r2',
          stepNumber: 2,
          title: 'Step 2: Nitrogen Lone Pair Expels Protonated Water (RDS)',
          items: [
            {
              kind: 'skeletal',
              width: 126,
              height: 82,
              bonds: [
                { x1: -28, y1: 12, x2: -4, y2: 0, unit: 'backbone' },
                { x1: -4, y1: 0, x2: 18, y2: 14, unit: 'proton' },
                { x1: -4, y1: 0, x2: 20, y2: -18, unit: 'reactiveSite', anchor: 'cOhBond' },
                { x1: -4, y1: 0, x2: -4, y2: -24, unit: 'reagent' },
              ],
              atoms: [
                { x: -32, y: 16, text: 'R', unit: 'backbone', align: 'right' },
                { x: 22, y: 18, text: 'H', unit: 'proton', align: 'left' },
                { x: 24, y: -20, text: 'OH₂⁺', unit: 'reactiveSite', anchor: 'oh2', align: 'left' },
                { x: -4, y: -28, text: 'NH—Z', unit: 'reagent', anchor: 'nhz', lonePair: 'left' },
                { x: -4, y: 4, text: 'C', unit: 'backbone', anchor: 'cCenter' },
              ],
              subLabel: 'H⁺ activates —OH',
            },
            { kind: 'arrow', top: '−H₂O, −H⁺', topUnit: 'proton', width: 92 },
            {
              kind: 'carbonyl',
              left: { text: 'R', unit: 'backbone' },
              right: { text: 'H', unit: 'proton' },
              top: { text: 'N—Z', unit: 'reagent', bond: 'double' },
              subLabel: 'C=N—Z Imine/Oxime',
            },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'nhz' }, to: { item: 0, anchor: 'cCenter' }, bend: 'down' },
            { from: { item: 0, anchor: 'cOhBond' }, to: { item: 0, anchor: 'oh2' }, bend: 'up' },
          ],
          shortCaption: 'Protonation turns —OH into leaving H₂O, and nitrogen pushes out water before fast deprotonation gives C=N—Z.',
        },
      ],
      globalNote: 'Too low pH (< 3) ties up NH₂—Z as ⁺NH₃—Z; too high pH (> 7) slows Step 2 dehydration.',
    },
    {
      kind: 'gallery',
      id: 'c2-l31-b2',
      title: 'The Seven NH₂—Z Families & Semicarbazide Regioselectivity',
      kicker: 'Derivative Identification',
      groups: [
        {
          id: 'g-nh2z-common',
          heading: 'Key Ammonia Derivatives (C=N—Z)',
          subtotalLabel: 'Diagnostic & synthetic derivatives',
          cards: [
            {
              id: 'c-oxime',
              molecule: {
                kind: 'linear',
                segments: [
                  { text: 'R₂C=N', unit: 'reagent', bondAfter: 'single' },
                  { text: 'OH', unit: 'reactiveSite' },
                ],
              },
              name: 'Oxime (from NH₂OH)',
              countBadge: 'syn/anti isomers',
            },
            {
              id: 'c-24dnp',
              molecule: {
                kind: 'linear',
                segments: [
                  { text: 'C=N—NH', unit: 'reagent', bondAfter: 'single' },
                  { text: '2,4-(NO₂)₂Ph', unit: 'reactiveSite' },
                ],
              },
              name: '2,4-DNP (Brady’s Test)',
              countBadge: 'Yellow/Orange ppt',
              highlight: true,
            },
            {
              id: 'c-semi',
              molecule: {
                kind: 'linear',
                segments: [
                  { text: 'C=N¹', unit: 'reagent', bondAfter: 'single' },
                  { text: 'NH—CO—N²H₂', unit: 'backbone' },
                ],
              },
              name: 'Semicarbazone (via N¹)',
              countBadge: 'N² amide locked',
              highlight: true,
            },
          ],
        },
      ],
      totalSummary: { label: 'Diagnostic & Synthetic Scope', value: '7 NH₂—Z Classes', formula: 'pH 4.5–6.0' },
      shortCaption: '2,4-DNP confirms C=O with a colored ppt; semicarbazide reacts strictly through hydrazinic N¹ because amide N² is resonance-locked.',
    },
    {
      kind: 'compare',
      id: 'c2-l31-b3',
      title: 'Restricted C=N Rotation: Symmetrical vs Unsymmetrical Oximes',
      kicker: 'Geometrical Isomerism',
      branches: [
        {
          id: 'b-oxime-geoms',
          title: 'Butan-2-one Oxime (Me ≠ Et)',
          verdict: 'favored',
          verdictLabel: '2 Isomers (syn & anti)',
          items: [
            {
              kind: 'carbonyl',
              left: { text: 'Me', unit: 'backbone' },
              right: { text: 'Et', unit: 'reagent' },
              top: { text: 'N—OH', unit: 'reagent', bond: 'double' },
              subLabel: 'R₁ ≠ R₂',
            },
          ],
          shortNote: '—OH sits either syn to ethyl (anti to methyl) or anti to ethyl.',
        },
        {
          id: 'b-acetone-oxime',
          title: 'Acetone Oxime (Me = Me)',
          verdict: 'blocked',
          verdictLabel: '1 Achiral Structure',
          items: [
            {
              kind: 'carbonyl',
              left: { text: 'Me', unit: 'backbone' },
              right: { text: 'Me', unit: 'backbone' },
              top: { text: 'N—OH', unit: 'reagent', bond: 'double' },
              subLabel: 'R₁ = R₂',
            },
          ],
          shortNote: 'Identical groups on C=N prevent syn/anti diastereomerism.',
        },
      ],
      shortCaption: 'An oxime exhibits syn/anti geometrical isomerism whenever the two substituents attached to C=N differ.',
    },
  ],
};

const C2_LESSON_3_2: LessonBeatsVisualSpec = {
  id: 'c2-3-2',
  beats: [
    {
      kind: 'gallery',
      id: 'c2-l32-b1',
      title: 'Paal–Knorr Triad: Turning Hexane-2,5-dione into Pyrrole, Furan & Thiophene',
      kicker: '1,4-Dicarbonyl Heterocycle Synthesis',
      groups: [
        {
          id: 'g-paal-knorr',
          heading: 'Same 1,4-Diketone + Three Heteroatom Donors',
          subtotalLabel: '−2 H₂O → 6π Aromatic Rings',
          cards: [
            {
              id: 'c-pk-pyrrole',
              molecule: fiveHeteroSkeletal('NH', ['2', '5'], 'reagent'),
              name: '(NH₄)₂CO₃, Δ → Pyrrole',
              countBadge: '2,5-Me₂-1H-pyrrole',
              highlight: true,
            },
            {
              id: 'c-pk-furan',
              molecule: fiveHeteroSkeletal('O', ['2', '5'], 'reactiveSite'),
              name: 'H₂SO₄ / P₂O₅ → Furan',
              countBadge: '2,5-Me₂-furan',
              highlight: true,
            },
            {
              id: 'c-pk-thio',
              molecule: fiveHeteroSkeletal('S', ['2', '5'], 'incoming'),
              name: 'H₂S, Δ → Thiophene',
              countBadge: '2,5-Me₂-thiophene',
              highlight: true,
            },
          ],
        },
      ],
      totalSummary: { label: 'Spacer Rule', value: '4C + 1X = 5-Ring', formula: '−2 H₂O' },
      shortCaption: 'Heating hexane-2,5-dione with NH₃ donors, acid dehydrating agents, or H₂S yields 2,5-dimethyl pyrrole, furan, or thiophene.',
    },
    {
      kind: 'compare',
      id: 'c2-l32-b2',
      title: 'Hydrazine (NH₂—NH₂) Adds TWO Ring Nitrogens: 5-Ring vs 6-Ring',
      kicker: 'Carbonyl Spacing Controls Ring Size',
      branches: [
        {
          id: 'b-pyrazole',
          title: '1,3-Diketone (Pentane-2,4-dione)',
          verdict: 'favored',
          verdictLabel: '3C + 2N = 5-Ring Pyrazole',
          items: [fiveHeteroSkeletal('PYRAZOLE', ['2', '5'], 'reagent', '3,5-Me₂-pyrazole')],
          shortNote: 'Acetylacetone + N₂H₄ yields aromatic 3,5-dimethyl-1H-pyrazole.',
        },
        {
          id: 'b-phthalazine',
          title: '1,4-Dialdehyde (o-Phthalaldehyde)',
          verdict: 'alt',
          verdictLabel: '4C + 2N = 6-Ring Phthalazine',
          items: [bicycle66Skeletal('phthalazine', 'Phthalazine')],
          shortNote: 'Benzene-1,2-dicarbaldehyde + N₂H₄ builds fused 6,6-phthalazine.',
        },
      ],
      shortCaption: 'Hydrazine contributes both N atoms: 1,3-dicarbonyls (3C+2N) close 5-membered pyrazoles; 1,4-dicarbonyls (4C+2N) close 6-membered rings.',
    },
    {
      kind: 'ladder',
      id: 'c2-l32-b3',
      title: 'Benzo-Fused & Unsymmetrical Heterocycle Checklist',
      mode: 'ranked',
      directionLabel: 'Chain-Length & Substituent Ring Mapping',
      rungs: [
        {
          id: 'r-indene-isoq',
          molecule: bicycle66Skeletal('isoquinoline'),
          label: '1H-Indene → O₃/Zn → NH₃',
          metric: '5C + 1N = 6-ring',
          strength: 95,
          tone: 'reagent',
          highlight: true,
          note: 'o-(CH₂CHO)benzaldehyde closes to Isoquinoline.',
        },
        {
          id: 'r-indole',
          molecule: indoleSkeletal(),
          label: 'o-H₂N-C₆H₄-CH₂CHO + H⁺',
          metric: '4C + 1N = 5-ring',
          strength: 88,
          tone: 'reactiveSite',
          highlight: true,
          note: 'Intramolecular condensation gives 10π 1H-Indole.',
        },
        {
          id: 'r-24pyr',
          molecule: fiveHeteroSkeletal('NH', ['2', '4'], 'reagent'),
          label: '2-Me-4-oxopentanal + NH₃',
          metric: 'Unsym. 1,4-dicarbonyl',
          strength: 80,
          tone: 'backbone',
          note: 'Gives 2,4-dimethyl-1H-pyrrole directly.',
        },
      ],
      shortCaption: 'Count chain carbons plus inserted heteroatoms—and map pyrrole α/β methyls back to the exact 1,4-dicarbonyl precursor.',
    },
  ],
};

const C2_LESSON_3_3: LessonBeatsVisualSpec = {
  id: 'c2-3-3',
  beats: [
    {
      kind: 'mechanism',
      id: 'c2-l33-b1',
      title: 'Enamine Formation (2° Amine) vs Stork α-Methylation',
      kicker: 'Step-by-Step Electron Flow',
      rows: [
        {
          id: 'c2-l33-b1-r1',
          stepNumber: 1,
          title: 'Iminium Lacks N—H → α-C—H Elimination Yields Enamine',
          items: [
            {
              kind: 'skeletal',
              width: 146,
              height: 82,
              bonds: [
                { x1: -44, y1: 14, x2: -22, y2: 0, unit: 'proton', anchor: 'chBond' },
                { x1: -22, y1: 0, x2: 4, y2: 12, unit: 'backbone' },
                { x1: 4, y1: 12, x2: 28, y2: 0, unit: 'backbone' },
                { x1: 4, y1: 12, x2: 4, y2: -18, kind: 'double', unit: 'reagent', anchor: 'cnPi' },
              ],
              atoms: [
                { x: -48, y: 18, text: 'H', unit: 'proton', anchor: 'alphaH', align: 'right' },
                { x: 32, y: 4, text: 'Et', unit: 'backbone', align: 'left' },
                { x: 6, y: -24, text: 'NMe₂', unit: 'reagent', anchor: 'nPlus', charge: '+', halo: true },
                { x: -50, y: -12, text: ':B', unit: 'electrons', anchor: 'base', halo: true },
              ],
              subLabel: 'Iminium (no N—H)',
            },
            { kind: 'arrow', top: '−BH⁺', topUnit: 'proton', width: 78 },
            {
              kind: 'alkene',
              tl: { text: 'Me', unit: 'backbone' },
              bl: { text: 'NMe₂', unit: 'reagent' },
              tr: { text: 'H', unit: 'proton' },
              br: { text: 'Me', unit: 'backbone' },
              subLabel: 'Conjugated Enamine',
            },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'base' }, to: { item: 0, anchor: 'alphaH' }, bend: 'up' },
            { from: { item: 0, anchor: 'cnPi' }, to: { item: 0, anchor: 'nPlus' }, bend: 'up' },
          ],
          shortCaption: 'Because N⁺Me₂ bears zero hydrogens, mild base strips an α-C—H to generate the neutral enamine C=C—NMe₂.',
        },
        {
          id: 'c2-l33-b1-r2',
          stepNumber: 2,
          title: 'Stork Alkylation: Enamine β-Carbon Attacks CH₃—I (Then H₃O⁺)',
          items: [
            {
              kind: 'skeletal',
              width: 146,
              height: 82,
              bonds: [
                { x1: -50, y1: 0, x2: -28, y2: -14, unit: 'backbone' },
                { x1: -28, y1: -14, x2: -6, y2: 0, unit: 'backbone' },
                { x1: -6, y1: 0, x2: -6, y2: 24, unit: 'backbone' },
                { x1: -6, y1: 24, x2: -28, y2: 38, unit: 'backbone' },
                { x1: -28, y1: 38, x2: -50, y2: 24, unit: 'backbone' },
                { x1: -50, y1: 24, x2: -50, y2: 0, unit: 'backbone' },
                { x1: -28, y1: -10, x2: -11, y2: 1, unit: 'incoming', anchor: 'alkPi' },
                { x1: -28, y1: -14, x2: -28, y2: -32, unit: 'reagent', anchor: 'cnBond' },
              ],
              atoms: [
                { x: -28, y: -36, text: 'NR₂', unit: 'reagent', anchor: 'nLp', lonePair: 'top' },
                { x: -3, y: 2, text: 'C2', unit: 'incoming', anchor: 'c2Beta', halo: true },
                { x: 34, y: -6, text: 'CH₃', unit: 'incoming', anchor: 'meC', halo: true },
                { x: 64, y: -6, text: 'I', unit: 'reactiveSite', anchor: 'iod' },
              ],
              subLabel: 'Enamine P + MeI',
            },
            { kind: 'arrow', top: '(1) Sₙ2  (2) H₃O⁺', topUnit: 'proton', width: 96 },
            {
              kind: 'ring',
              size: 6,
              substituents: [
                { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
                { vertex: 1, label: 'CH₃', unit: 'incoming' },
              ],
              subLabel: '2-Methylcyclohexanone (Q)',
            },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'nLp' }, to: { item: 0, anchor: 'cnBond' }, bend: 'up' },
            { from: { item: 0, anchor: 'alkPi' }, to: { item: 0, anchor: 'meC' }, bend: 'up' },
          ],
          shortCaption: 'Nitrogen pushes π electrons onto C2 to displace I⁻ from MeI; H₃O⁺ then hydrolyzes the iminium ion to mono-α-methyl ketone Q.',
        },
      ],
    },
    {
      kind: 'transformation',
      id: 'c2-l33-b2',
      title: 'Kinetic +I Control: Acetaldehyde + Methylhydrazine (Me—NH—NH₂)',
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'CH₃—CHO', unit: 'backbone' },
            { text: ' + ', unit: 'backbone' },
            { text: 'Me→NH', unit: 'reagent', charge: 'd-' },
            { text: '—NH₂', unit: 'backbone' },
          ],
        },
        { kind: 'arrow', top: 'Nucleophilic attack at Me—NH', bottom: '−H₂O (α-H loss)', topUnit: 'reagent', width: 146 },
        {
          kind: 'linear',
          segments: [
            { text: 'CH₂=CH', unit: 'incoming' },
            { text: '—N(Me)—NH₂', unit: 'reagent' },
          ],
          subLabel: 'Vinylhydrazine',
        },
      ],
      shortCaption: 'Inductive donation (+I) activates Me—NH— kinetically; like a 2° amine, dehydration loses α-H to yield CH₂=CH—N(Me)NH₂.',
    },
    {
      kind: 'compare',
      id: 'c2-l33-b3',
      title: 'Two Routes to α-Amino Acids: Strecker Synthesis vs Reductive Amination',
      branches: [
        {
          id: 'b-strecker',
          title: 'Strecker (Adds 1 Carbon via CN⁻)',
          verdict: 'favored',
          verdictLabel: 'CH₃CHO → Alanine',
          items: [
            { kind: 'linear', segments: [{ text: 'CH₃CHO', unit: 'backbone' }] },
            { kind: 'arrow', top: 'NH₄Cl / KCN → H₃O⁺', topUnit: 'reagent', width: 118 },
            { kind: 'linear', segments: [{ text: 'CH₃CH(NH₂)', unit: 'reagent' }, { text: 'COOH', unit: 'reactiveSite' }] },
          ],
          shortNote: 'Stops at α-aminonitrile before H₃O⁺ hydrolysis to α-amino acid.',
        },
        {
          id: 'b-red-amin',
          title: 'α-Keto Acid (2 eq NH₃, H₂ / Ni)',
          verdict: 'alt',
          verdictLabel: 'Conserves Carbon Chain',
          items: [
            { kind: 'linear', segments: [{ text: 'Me—CO—COOH', unit: 'backbone' }] },
            { kind: 'arrow', top: '2 eq NH₃ → H₂/Ni', topUnit: 'reagent', width: 114 },
            { kind: 'linear', segments: [{ text: 'MeCH(NH₂)COOH', unit: 'reagent' }] },
          ],
          shortNote: '1st eq NH₃ neutralizes —COOH; 2nd eq builds C=NH reduced by H₂/Ni.',
        },
      ],
      shortCaption: 'Strecker extends aldehydes by 1 carbon with cyanide; α-keto acids use 2 eq NH₃ + H₂/Ni to preserve carbon count (Alanine, Glutamic acid).',
    },
  ],
};

const C2_LESSON_3_4: LessonBeatsVisualSpec = {
  id: 'c2-3-4',
  beats: [
    {
      kind: 'compare',
      id: 'c2-l34-b1',
      title: 'Glycolaldehyde Stoichiometry: 1 eq vs 3 eq PhNHNH₂',
      branches: [
        {
          id: 'b-1eq',
          title: '1 Equivalent PhNHNH₂',
          verdict: 'alt',
          verdictLabel: 'Monophenylhydrazone',
          items: [
            { kind: 'linear', segments: [{ text: 'HOCH₂—CHO', unit: 'backbone' }] },
            { kind: 'arrow', top: '1 eq PhNHNH₂', topUnit: 'reagent', width: 98 },
            { kind: 'linear', segments: [{ text: 'HOCH₂—CH=', unit: 'backbone' }, { text: 'NNHPh', unit: 'reagent' }] },
          ],
          shortNote: 'Limiting PhNHNH₂ reacts only at C1; C2 —CH₂OH stays intact.',
        },
        {
          id: 'b-3eq',
          title: '3 Equivalents PhNHNH₂',
          verdict: 'favored',
          verdictLabel: 'C1,C2-Osazone',
          items: [
            { kind: 'linear', segments: [{ text: 'HOCH₂—CHO', unit: 'backbone' }] },
            { kind: 'arrow', top: '3 eq PhNHNH₂', bottom: '−PhNH₂, −NH₃', topUnit: 'reagent', width: 106 },
            { kind: 'linear', segments: [{ text: '(CH=NNHPh)₂', unit: 'reagent' }] },
          ],
          shortNote: 'Eq 2 oxidizes C2 —CH₂OH → —CHO; Eq 3 builds the C2 hydrazone.',
        },
      ],
      shortCaption: 'One equivalent stops at the C1 phenylhydrazone; three equivalents oxidize C2 (releasing PhNH₂ + NH₃) and form the bis-hydrazone osazone.',
    },
    {
      kind: 'transformation',
      id: 'c2-l34-b2',
      title: 'Why Osazone Formation Halts Strictly at C1 and C2',
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'C1(=O) — C2(OH)', unit: 'reactiveSite', bondAfter: 'single' },
            { text: 'C3..C6', unit: 'backbone' },
          ],
          subLabel: 'Aldose / 2-Ketose',
        },
        { kind: 'arrow', top: '3 eq PhNHNH₂', bottom: '6-ring H-bond lock', topUnit: 'reagent', width: 132 },
        {
          kind: 'linear',
          segments: [
            { text: 'CH(=NNHPh)—C(=NNHPh)', unit: 'reagent', bondAfter: 'single' },
            { text: 'C3..C6', unit: 'backbone' },
          ],
          subLabel: 'Chelated Osazone',
        },
      ],
      shortCaption: 'An intramolecular 6-membered H-bonded chelate stabilizes the C1,C2-bis(phenylhydrazone) crystal and shields C3–C6 from oxidation.',
    },
    {
      kind: 'ladder',
      id: 'c2-l34-b3',
      title: 'D-Glucose, D-Fructose & D-Mannose Converge to One Identical Osazone',
      mode: 'ranked',
      directionLabel: 'Identical C3–C6 Stereochemistry → Identical D-Glucosazone',
      rungs: [
        {
          id: 'r-gluc',
          molecule: {
            kind: 'linear',
            segments: [
              { text: 'C1=O', unit: 'reactiveSite', bondAfter: 'single' },
              { text: 'C2(R)–OH', unit: 'reactiveSite', bondAfter: 'single' },
              { text: 'C3..C6', unit: 'backbone' },
            ],
          },
          label: 'D-Glucose (Aldohexose)',
          metric: 'Q141',
          strength: 95,
          tone: 'reagent',
          highlight: true,
        },
        {
          id: 'r-fruc',
          molecule: {
            kind: 'linear',
            segments: [
              { text: 'C1H₂OH', unit: 'reactiveSite', bondAfter: 'single' },
              { text: 'C2=O', unit: 'reactiveSite', bondAfter: 'single' },
              { text: 'C3..C6', unit: 'backbone' },
            ],
          },
          label: 'D-Fructose (2-Ketohexose)',
          metric: 'Q142',
          strength: 95,
          tone: 'reagent',
          highlight: true,
        },
        {
          id: 'r-mann',
          molecule: {
            kind: 'linear',
            segments: [
              { text: 'C1=O', unit: 'reactiveSite', bondAfter: 'single' },
              { text: 'C2(S)–OH', unit: 'incoming', bondAfter: 'single' },
              { text: 'C3..C6', unit: 'backbone' },
            ],
          },
          label: 'D-Mannose (C2-Epimer)',
          metric: 'Q143',
          strength: 95,
          tone: 'incoming',
          highlight: true,
        },
      ],
      shortCaption: 'Because C1 and C2 turn sp² (CH=NNHPh & C=NNHPh), D-Glucose, D-Fructose, and D-Mannose yield the exact same D-glucosazone.',
    },
  ],
};

/* ============================================================================
   GUIDED WORKED EXAMPLES (we-c2-3-1 .. we-c2-3-4 — LOCKED + UNLOCKED)
   ============================================================================ */

const C2_WE_VISUALS: Record<string, WorkedExampleVisualStageSpec> = {
  'we-c2-3-1': {
    id: 'we-c2-3-1',
    lockedVisual: {
      kind: 'transformation',
      id: 'we-c2-3-1-locked',
      title: 'Predict Which Nitrogen of Semicarbazide Attacks Butan-2-one',
      items: [
        {
          kind: 'carbonyl',
          left: { text: 'Me', unit: 'backbone' },
          right: { text: 'Et', unit: 'backbone' },
          top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
        },
        { kind: 'arrow', top: 'H₂N¹—NH—CO—N²H₂', bottom: 'pH = 5.0', topUnit: 'reagent', width: 146 },
        { kind: 'masked', label: 'Which N + Isomers?', subLabel: 'Check resonance' },
      ],
      shortCaption: 'Compare hydrazinic N¹ against amide N² in semicarbazide before predicting the product.',
    },
    unlockedVisual: {
      kind: 'compare',
      id: 'we-c2-3-1-unlocked',
      title: 'Semicarbazide Regioselectivity & Stereochemistry Resolved',
      branches: [
        {
          id: 'we31-fav',
          title: 'Hydrazinic N¹',
          verdict: 'favored',
          verdictLabel: '2 syn/anti isomers',
          items: [
            {
              kind: 'carbonyl',
              left: { text: 'Me', unit: 'backbone' },
              right: { text: 'Et', unit: 'backbone' },
              top: { text: 'N¹—NH—CONH₂', unit: 'reagent', bond: 'double' },
            },
          ],
          shortNote: 'Localized N¹ lone pair forms C=N; Et ≠ Me gives 2 isomers.',
        },
        {
          id: 'we31-blk',
          title: 'Amide N²',
          verdict: 'blocked',
          verdictLabel: 'Resonance deactivated',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: '⁻O—C(NH)=', unit: 'reactiveSite' },
                { text: 'N²H₂⁺', unit: 'backbone' },
              ],
            },
          ],
          shortNote: 'Lone pair delocalized into C=O cannot attack the ketone.',
        },
      ],
      shortCaption: 'N¹ condenses cleanly with butan-2-one at pH 5.0 to yield 2 geometrical syn/anti semicarbazones.',
    },
  },

  'we-c2-3-2': {
    id: 'we-c2-3-2',
    lockedVisual: {
      kind: 'transformation',
      id: 'we-c2-3-2-locked',
      title: 'Map Hexane-2,5-dione Into 5-Membered Heterocycles',
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'MeCO—CH₂CH₂—COMe', unit: 'backbone' },
          ],
        },
        { kind: 'arrow', top: 'PhNH₂  or  H₂S', bottom: '−2 H₂O', topUnit: 'reagent', width: 136 },
        { kind: 'masked', label: 'Where sit the Me groups?', subLabel: 'Map C2 & C5' },
      ],
      shortCaption: 'Trace which ring positions hold the two carbonyl methyl carbons after cyclization.',
    },
    unlockedVisual: {
      kind: 'compare',
      id: 'we-c2-3-2-unlocked',
      title: 'Both Carbonyl Methyls Lock at C2 and C5 Adjacent to N or S',
      branches: [
        {
          id: 'we32-pyr',
          title: 'With Aniline (PhNH₂, Δ)',
          verdict: 'favored',
          verdictLabel: '2,5-Me₂-N-Ph-pyrrole',
          items: [fiveHeteroSkeletal('NPh', ['2', '5'], 'reagent', 'C2 & C5 methyls')],
          shortNote: 'PhNH₂ bridges C2 and C5 directly to build N-phenylpyrrole.',
        },
        {
          id: 'we32-thio',
          title: 'With H₂S, Δ',
          verdict: 'alt',
          verdictLabel: '2,5-Me₂-thiophene',
          items: [fiveHeteroSkeletal('S', ['2', '5'], 'incoming', 'C2 & C5 methyls')],
          shortNote: 'H₂S delivers the 6π aromatic sulfur heterocycle.',
        },
      ],
      shortCaption: 'The carbonyl carbons of any 1,4-dicarbonyl always become C2 and C5 flanking the heteroatom.',
    },
  },

  'we-c2-3-3': {
    id: 'we-c2-3-3',
    lockedVisual: {
      kind: 'transformation',
      id: 'we-c2-3-3-locked',
      title: 'Identify the Nucleophilic Atom in Stork Enamine Alkylation',
      items: [
        {
          kind: 'ring',
          size: 6,
          substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' }],
        },
        { kind: 'arrow', top: 'Pyrrolidine → (1) MeI', bottom: '(2) H₂O / H⁺', topUnit: 'reagent', width: 138 },
        { kind: 'masked', label: 'P & Q ?', subLabel: 'Check alkylation site' },
      ],
      shortCaption: 'Trace where the nitrogen lone pair pushes negative charge in the pyrrolidine enamine.',
    },
    unlockedVisual: {
      kind: 'transformation',
      id: 'we-c2-3-3-unlocked',
      title: 'Stork Enamine Alkylation Delivers Clean 2-Methylcyclohexanone',
      items: [
        {
          kind: 'ring',
          size: 6,
          doubleEdges: [0],
          substituents: [{ vertex: 0, label: 'N(CH₂)₄', unit: 'reagent' }],
          subLabel: 'Enamine P (C2 δ⁻)',
        },
        { kind: 'arrow', top: '(1) CH₃—I', bottom: '(2) H₂O / H⁺', topUnit: 'incoming', bottomUnit: 'proton', width: 112 },
        {
          kind: 'ring',
          size: 6,
          substituents: [
            { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
            { vertex: 1, label: 'CH₃', unit: 'incoming' },
          ],
          subLabel: '2-Me-cyclohexanone (Q)',
        },
      ],
      shortCaption: 'Sₙ2 attack by β-carbon C2 on CH₃—I forms a non-enolizable iminium salt that hydrolyzes cleanly to 2-methylcyclohexanone.',
    },
  },

  'we-c2-3-4': {
    id: 'we-c2-3-4',
    lockedVisual: {
      kind: 'transformation',
      id: 'we-c2-3-4-locked',
      title: 'Predict How D-Mannose + 3 eq PhNHNH₂ Compares to D-Glucose',
      items: [
        {
          kind: 'linear',
          segments: [{ text: 'D-Mannose (C2-OH left)', unit: 'backbone' }],
        },
        { kind: 'arrow', top: 'PhNHNH₂ (3 eq.)', topUnit: 'reagent', width: 126 },
        { kind: 'masked', label: 'Same or Distinct Osazone?', subLabel: 'Check C2 & C3–C5' },
      ],
      shortCaption: 'Evaluate the hybridization change at C2 when three equivalents of PhNHNH₂ react.',
    },
    unlockedVisual: {
      kind: 'transformation',
      id: 'we-c2-3-4-unlocked',
      title: 'C2 Becomes sp² → D-Mannose Gives Identical D-Glucosazone',
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'C1(=O)—C2(OH)—', unit: 'reactiveSite' },
            { text: 'C3..C6', unit: 'backbone' },
          ],
          subLabel: 'D-Glucose / D-Mannose',
        },
        { kind: 'arrow', top: '3 eq PhNHNH₂', bottom: '−PhNH₂, −NH₃', topUnit: 'reagent', width: 118 },
        {
          kind: 'linear',
          segments: [
            { text: 'CH(=NNHPh)—C(=NNHPh)—', unit: 'reagent' },
            { text: 'C3..C6', unit: 'backbone' },
          ],
          subLabel: 'Identical D-Glucosazone',
        },
      ],
      shortCaption: 'C2 turns into planar sp² C=NNHPh while C3–C6 remain conserved, erasing the C2-epimer difference between D-Mannose and D-Glucose.',
    },
  },
};

/* ============================================================================
   MCQ SOLUTION VISUALS (25 PROBLEMS: c2-u3-q119-sol .. c2-u3-q143-sol)
   ============================================================================ */

const C2_U3_MCQ_VISUALS: Record<string, ChemVisualSpec> = {
  'c2-u3-q119-sol': {
    kind: 'gallery',
    id: 'c2-u3-q119-sol',
    title: 'Q119: Acetaldehyde NH₂—Z Derivatives (1–7) at pH 4.5–6.0',
    groups: [
      {
        id: 'g-119',
        heading: 'Headline Exam Highlights from Reagents ①–⑦',
        subtotalLabel: 'CH₃—CHO → CH₃—CH=N—Z',
        cards: [
          {
            id: 'c119-ox',
            molecule: {
              kind: 'linear',
              segments: [{ text: 'CH₃CH=N—', unit: 'reagent' }, { text: 'OH', unit: 'reactiveSite' }],
            },
            name: 'Oxime (③) & Hydrazone (④)',
            countBadge: 'Z = OH / NH₂',
          },
          {
            id: 'c119-dnp',
            molecule: {
              kind: 'linear',
              segments: [{ text: 'CH₃CH=N—NH—', unit: 'reagent' }, { text: '2,4-(NO₂)₂Ph', unit: 'reactiveSite' }],
            },
            name: '2,4-DNP Hydrazone (⑥)',
            countBadge: 'Colored ppt Test',
            highlight: true,
          },
          {
            id: 'c119-semi',
            molecule: {
              kind: 'linear',
              segments: [{ text: 'CH₃CH=N—', unit: 'reagent' }, { text: 'NHCONH₂', unit: 'backbone' }],
            },
            name: 'Semicarbazone (⑦)',
            countBadge: 'Hydrazinic N attacks',
            highlight: true,
          },
        ],
      },
    ],
    totalSummary: { label: 'Semicarbazide & 2,4-DNP', value: 'CH₃CH=N—NHCONH₂', formula: 'pH 4.5–6.0' },
    shortCaption: 'Semicarbazide reacts exclusively at its non-conjugated hydrazinic —NH₂; 2,4-DNP confirms C=O via bright yellow/orange/red precipitation.',
  },

  'c2-u3-q120-sol': {
    kind: 'mechanism',
    id: 'c2-u3-q120-sol',
    title: 'Q120: Oxidative Ozonolysis → Double Decarboxylation → 2 Acetone + 6 CO₂',
    rows: [
      {
        id: 'q120-r1',
        stepNumber: 1,
        title: 'O₃ / H₂O₂ Cleaves All 4 C=C Bonds → 2 β-Keto Gem-Diacids + 2 CO₂',
        items: [
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [1, 4],
            cleaveEdges: [1, 4],
            substituents: [
              { vertex: 2, label: 'C(Me)=CH₂', unit: 'reagent' },
              { vertex: 5, label: 'C(Me)=CH₂', unit: 'reagent' },
            ],
            subLabel: 'Tetraene (12 C)',
          },
          { kind: 'arrow', top: 'O₃ / H₂O₂', topUnit: 'reactiveSite', width: 92 },
          {
            kind: 'linear',
            segments: [
              { text: '2 MeCOCH(COOH)₂', unit: 'reagent' },
              { text: ' + ', unit: 'backbone' },
              { text: '2 CO₂↑', unit: 'reactiveSite' },
            ],
          },
        ],
        shortCaption: 'Ring alkenes give 4 —COOH groups; two terminal =CH₂ arms oxidize into 2 CO₂.',
      },
      {
        id: 'q120-r2',
        stepNumber: 2,
        title: 'Heating (Δ) Decarboxylates Both —COOH Groups Twice → Acetone + NH₂—Z',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: '2 MeCOCH(COOH)₂', unit: 'reagent' },
            ],
          },
          { kind: 'arrow', top: 'Δ (−4 CO₂)', bottom: 'Then (2) 1–7', topHeat: true, topUnit: 'reactiveSite', bottomUnit: 'reagent', width: 108 },
          {
            kind: 'linear',
            segments: [
              { text: '2 Me₂C=O', unit: 'incoming' },
              { text: ' + ', unit: 'backbone' },
              { text: '6 CO₂↑ total', unit: 'reactiveSite' },
            ],
            subLabel: 'Me₂C=N—Z (1–7)',
          },
        ],
        shortCaption: 'Double β-keto decarboxylation releases 4 more CO₂ (6 CO₂ total) and delivers 2 mol acetone into Reagents 1–7.',
      },
    ],
  },

  'c2-u3-q121-sol': {
    kind: 'compare',
    id: 'c2-u3-q121-sol',
    title: 'Q121: Restricted C=N Rotation Creates 2 Oxime Geometrical Isomers',
    branches: [
      {
        id: 'q121-syn',
        title: 'Syn-Ethyl / Anti-Methyl Oxime',
        verdict: 'favored',
        verdictLabel: 'Isomer 1',
        items: [
          {
            kind: 'carbonyl',
            left: { text: 'Me', unit: 'backbone' },
            right: { text: 'Et', unit: 'reagent' },
            top: { text: 'N—OH (→Et)', unit: 'reagent', bond: 'double' },
          },
        ],
        shortNote: '—OH sits on the same side as the ethyl group.',
      },
      {
        id: 'q121-anti',
        title: 'Anti-Ethyl / Syn-Methyl Oxime',
        verdict: 'alt',
        verdictLabel: 'Isomer 2',
        items: [
          {
            kind: 'carbonyl',
            left: { text: 'Me', unit: 'backbone' },
            right: { text: 'Et', unit: 'reagent' },
            top: { text: 'N—OH (→Me)', unit: 'reactiveSite', bond: 'double' },
          },
        ],
        shortNote: '—OH sits on the same side as the methyl group.',
      },
    ],
    shortCaption: 'Because ethyl ≠ methyl and the C=N double bond locks geometry, butan-2-one yields 2 planar geometrical oxime isomers.',
  },

  'c2-u3-q122-sol': {
    kind: 'mechanism',
    id: 'c2-u3-q122-sol',
    title: 'Q122: Cyclobutene Ozonolysis → Hexane-2,5-dione (P) → 2,5-Me₂-1H-pyrrole',
    rows: [
      {
        id: 'q122-r1',
        stepNumber: 1,
        title: 'Reductive Ozonolysis Cleaves 1,2-Dimethylcyclobut-1-ene',
        items: [
          {
            kind: 'ring',
            size: 4,
            doubleEdges: [1],
            cleaveEdges: [1],
            substituents: [
              { vertex: 1, label: 'Me', unit: 'backbone' },
              { vertex: 2, label: 'Me', unit: 'backbone' },
            ],
          },
          { kind: 'arrow', top: 'O₃ / Zn, H₂O', topUnit: 'reactiveSite', width: 96 },
          {
            kind: 'linear',
            segments: [{ text: 'MeCO—(CH₂)₂—COMe', unit: 'reagent' }],
            subLabel: 'P: Hexane-2,5-dione',
          },
        ],
        shortCaption: 'Cleave the double bond of 1,2-dimethylcyclobut-1-ene to obtain linear 1,4-diketone P.',
      },
      {
        id: 'q122-r2',
        stepNumber: 2,
        title: 'Paal–Knorr Cyclization with (NH₄)₂CO₃ (NH₃ Source)',
        items: [
          {
            kind: 'linear',
            segments: [{ text: 'MeCO—(CH₂)₂—COMe', unit: 'reagent' }],
          },
          { kind: 'arrow', top: '(NH₄)₂CO₃, Δ', bottom: '−2 H₂O', topHeat: true, topUnit: 'reagent', width: 108 },
          fiveHeteroSkeletal('NH', ['2', '5'], 'reagent', '2,5-Me₂-1H-pyrrole'),
        ],
        shortCaption: 'Ammonia bridges C2 and C5 (−2 H₂O) to yield aromatic 2,5-dimethyl-1H-pyrrole.',
      },
    ],
  },

  'c2-u3-q123-sol': {
    kind: 'transformation',
    id: 'c2-u3-q123-sol',
    title: 'Q123: Paal–Knorr Furan Closure with Conc. H₂SO₄ / P₂O₅',
    items: [
      {
        kind: 'linear',
        segments: [{ text: 'MeCO—(CH₂)₂—COMe', unit: 'backbone' }],
        subLabel: 'P (from Q122)',
      },
      { kind: 'arrow', top: 'Conc. H₂SO₄ / P₂O₅', bottom: 'Δ (−H₂O)', topUnit: 'reactiveSite', width: 128 },
      fiveHeteroSkeletal('O', ['2', '5'], 'reactiveSite', '2,5-Dimethylfuran'),
    ],
    shortCaption: 'Enol oxygen cyclodehydration of hexane-2,5-dione forms 6π aromatic 2,5-dimethylfuran.',
  },

  'c2-u3-q124-sol': {
    kind: 'transformation',
    id: 'c2-u3-q124-sol',
    title: 'Q124: Paal–Knorr Thiophene Closure with H₂S / Δ',
    items: [
      {
        kind: 'linear',
        segments: [{ text: 'MeCO—(CH₂)₂—COMe', unit: 'backbone' }],
        subLabel: 'P (from Q122)',
      },
      { kind: 'arrow', top: 'H₂S', bottom: 'Δ (−2 H₂O)', topHeat: true, topUnit: 'incoming', width: 112 },
      fiveHeteroSkeletal('S', ['2', '5'], 'incoming', '2,5-Dimethylthiophene'),
    ],
    shortCaption: 'Heating hexane-2,5-dione with H₂S closes the 5-membered aromatic 2,5-dimethylthiophene ring.',
  },

  'c2-u3-q125-sol': {
    kind: 'mechanism',
    id: 'c2-u3-q125-sol',
    title: 'Q125: Indene Ozonolysis → 1,5-Dialdehyde → Isoquinoline',
    rows: [
      {
        id: 'q125-r1',
        stepNumber: 1,
        title: 'O₃ / Zn Opens the Cyclopentene Double Bond',
        items: [
          {
            kind: 'skeletal',
            width: 96,
            height: 70,
            bonds: [
              { x1: -18, y1: -22, x2: 1, y2: -11, unit: 'backbone' },
              { x1: 1, y1: -11, x2: 1, y2: 11, unit: 'backbone' },
              { x1: 1, y1: 11, x2: -18, y2: 22, unit: 'backbone' },
              { x1: -18, y1: 22, x2: -37, y2: 11, unit: 'backbone' },
              { x1: -37, y1: 11, x2: -37, y2: -11, unit: 'backbone' },
              { x1: -37, y1: -11, x2: -18, y2: -22, unit: 'backbone' },
              { x1: 1, y1: -11, x2: 22, y2: -17, unit: 'backbone' },
              { x1: 22, y1: -17, x2: 31, y2: 0, kind: 'double', unit: 'reactiveSite' },
              { x1: 31, y1: 0, x2: 22, y2: 17, unit: 'backbone' },
              { x1: 22, y1: 17, x2: 1, y2: 11, unit: 'backbone' },
            ],
            rings: [{ cx: -18, cy: 0, r: 12, unit: 'backbone' }],
            subLabel: '1H-Indene',
          },
          { kind: 'arrow', top: '(1) O₃ / Zn', topUnit: 'reactiveSite', width: 92 },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 1, label: 'CHO', unit: 'reactiveSite' },
              { vertex: 2, label: 'CH₂CHO', unit: 'reactiveSite' },
            ],
            subLabel: '1,5-Dialdehyde',
          },
        ],
        shortCaption: 'Reductive cleavage generates o-(2-oxoethyl)benzaldehyde (5 carbons spanning both carbonyls).',
      },
      {
        id: 'q125-r2',
        stepNumber: 2,
        title: 'NH₃ Closes the 6-Membered Ring (N at Position 2)',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 1, label: 'CHO', unit: 'reactiveSite' },
              { vertex: 2, label: 'CH₂CHO', unit: 'reactiveSite' },
            ],
          },
          { kind: 'arrow', top: '(2) NH₃', bottom: '−2 H₂O', topUnit: 'reagent', width: 92 },
          bicycle66Skeletal('isoquinoline', 'Isoquinoline'),
        ],
        shortCaption: 'Condensing the 1,5-dialdehyde with NH₃ yields 10π aromatic Isoquinoline.',
      },
    ],
  },

  'c2-u3-q126-sol': {
    kind: 'mechanism',
    id: 'c2-u3-q126-sol',
    title: 'Q126: Diene Ozonolysis → Pentane-2,4-dione → 3,5-Dimethyl-1H-pyrazole',
    rows: [
      {
        id: 'q126-r1',
        stepNumber: 1,
        title: 'O₃ / Zn Cleaves Both Vertical Alkenes Into 2 mol Acetylacetone',
        items: [
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [1, 4],
            cleaveEdges: [1, 4],
            substituents: [
              { vertex: 1, label: 'Me', unit: 'backbone' },
              { vertex: 2, label: 'Me', unit: 'backbone' },
              { vertex: 4, label: 'Me', unit: 'backbone' },
              { vertex: 5, label: 'Me', unit: 'backbone' },
            ],
          },
          { kind: 'arrow', top: '(1) O₃ / Zn', topUnit: 'reactiveSite', width: 96 },
          {
            kind: 'linear',
            segments: [{ text: '2 MeCO—CH₂—COMe', unit: 'reagent' }],
            subLabel: '1,3-Diketone (3 C)',
          },
        ],
        shortCaption: 'Breaking both C=C double bonds releases 2 equivalents of pentane-2,4-dione.',
      },
      {
        id: 'q126-r2',
        stepNumber: 2,
        title: 'Hydrazine (2 N) Closes 3C + 2N = 5-Membered Pyrazole',
        items: [
          {
            kind: 'linear',
            segments: [{ text: 'MeCO—CH₂—COMe', unit: 'reagent' }],
          },
          { kind: 'arrow', top: '(2) NH₂—NH₂', bottom: '−2 H₂O', topUnit: 'reagent', width: 100 },
          fiveHeteroSkeletal('PYRAZOLE', ['2', '5'], 'reagent', '3,5-Me₂-1H-pyrazole'),
        ],
        shortCaption: 'Both nitrogens of NH₂—NH₂ enter the ring to build 3,5-dimethyl-1H-pyrazole.',
      },
    ],
  },

  'c2-u3-q127-sol': {
    kind: 'transformation',
    id: 'c2-u3-q127-sol',
    title: 'Q127: Phthalaldehyde + Hydrazine → Phthalazine (4C + 2N = 6-Ring)',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 1, label: 'CHO', unit: 'reactiveSite' },
          { vertex: 2, label: 'CHO', unit: 'reactiveSite' },
        ],
        subLabel: 'o-Phthalaldehyde',
      },
      { kind: 'arrow', top: 'NH₂—NH₂', bottom: '−2 H₂O', topUnit: 'reagent', width: 108 },
      bicycle66Skeletal('phthalazine', 'Phthalazine'),
    ],
    shortCaption: 'Adjacent —CHO groups provide 4 ring carbons and hydrazine provides 2 nitrogens, closing 10π aromatic Phthalazine.',
  },

  'c2-u3-q128-sol': {
    kind: 'transformation',
    id: 'c2-u3-q128-sol',
    title: 'Q128: Retrosynthesis of 1-Phenyl-1H-pyrrole (PhNH₂ + Succinaldehyde)',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'PhNH₂ (P)', unit: 'reagent' },
          { text: ' + ', unit: 'backbone' },
          { text: 'OHC—(CH₂)₂—CHO (Q)', unit: 'reactiveSite' },
        ],
      },
      { kind: 'arrow', top: 'Paal–Knorr', bottom: '−2 H₂O', topUnit: 'reagent', width: 112 },
      fiveHeteroSkeletal('NPh', [], 'reagent', '1-Phenyl-1H-pyrrole'),
    ],
    shortCaption: 'Unsubstituted pyrrole C2/C5 vertices require butane-1,4-dial (succinaldehyde) Q paired with aniline P.',
  },

  'c2-u3-q129-sol': {
    kind: 'compare',
    id: 'c2-u3-q129-sol',
    title: 'Q129: Choosing the Amine for N-Phenylpyrrole vs Parent 1H-Pyrrole',
    branches: [
      {
        id: 'q129-phnh2',
        title: 'Aniline (PhNH₂) + Succinaldehyde',
        verdict: 'favored',
        verdictLabel: 'Gives N-Ph-pyrrole',
        items: [fiveHeteroSkeletal('NPh', [], 'reagent', 'Target matches')],
        shortNote: 'The N-phenyl bond of aniline stays preserved inside the pyrrole.',
      },
      {
        id: 'q129-nh3',
        title: 'Ammonia (NH₃) + Succinaldehyde',
        verdict: 'blocked',
        verdictLabel: 'Gives N—H pyrrole',
        items: [fiveHeteroSkeletal('NH', [], 'backbone', 'No N-Ph group')],
        shortNote: 'NH₃ produces unsubstituted 1H-pyrrole instead.',
      },
    ],
    shortCaption: 'Synthesizing N-phenylpyrrole requires PhNH₂ (aniline) paired with butane-1,4-dial, not NH₃.',
  },

  'c2-u3-q130-sol': {
    kind: 'transformation',
    id: 'c2-u3-q130-sol',
    title: 'Q130: Disconnecting 2,4-Dimethyl-1H-pyrrole Back to 2-Methyl-4-oxopentanal',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'OHC—CH(Me)—CH₂—COMe', unit: 'reactiveSite' },
        ],
        subLabel: '2-Me-4-oxopentanal',
      },
      { kind: 'arrow', top: 'NH₃', bottom: '−2 H₂O', topUnit: 'reagent', width: 100 },
      fiveHeteroSkeletal('NH', ['2', '4'], 'reagent', '2,4-Me₂-1H-pyrrole'),
    ],
    shortCaption: 'Mapping C5(CHO)—C4(CHMe)—C3(CH₂)—C2(COMe) with NH₃ places methyls cleanly at C2 and C4.',
  },

  'c2-u3-q131-sol': {
    kind: 'transformation',
    id: 'c2-u3-q131-sol',
    title: 'Q131: Butan-2-one + Secondary Amine Me₂NH → Enamine',
    items: [
      {
        kind: 'carbonyl',
        left: { text: 'Me', unit: 'backbone' },
        right: { text: 'Et', unit: 'backbone' },
        top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
      },
      { kind: 'arrow', top: 'Me₂NH', bottom: 'pH 4.5–6.0, −H₂O', topUnit: 'reagent', width: 124 },
      {
        kind: 'alkene',
        tl: { text: 'Me', unit: 'backbone' },
        bl: { text: 'NMe₂', unit: 'reagent' },
        tr: { text: 'H', unit: 'proton' },
        br: { text: 'Me', unit: 'backbone' },
        subLabel: 'Thermodynamic Enamine',
      },
    ],
    shortCaption: 'No N—H exists on the iminium ion CH₃C(=N⁺Me₂)Et, forcing α-C—H loss to form the conjugated enamine.',
  },

  'c2-u3-q132-sol': {
    kind: 'mechanism',
    id: 'c2-u3-q132-sol',
    title: 'Q132: Acetaldehyde + Methylhydrazine → +I Kinetic Attack → Vinylhydrazine',
    rows: [
      {
        id: 'q132-r1',
        stepNumber: 1,
        title: '+I Methyl Activates Internal Nitrogen → Carbinolamine Intermediate',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'CH₃—CHO', unit: 'backbone' },
              { text: ' + ', unit: 'backbone' },
              { text: 'Me→NH—NH₂', unit: 'reagent' },
            ],
          },
          { kind: 'arrow', top: 'Attack by MeNH', topUnit: 'reagent', width: 100 },
          {
            kind: 'linear',
            segments: [
              { text: 'CH₃CH(OH)—', unit: 'backbone' },
              { text: 'N(Me)NH₂', unit: 'reagent' },
            ],
          },
        ],
        shortCaption: '+I electron push makes the internal Me—NH— atom more electron-rich during kinetic addition.',
      },
      {
        id: 'q132-r2',
        stepNumber: 2,
        title: 'Dehydration Eliminates α-C—H Like a 2° Amine',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'CH₃CH(OH)—N(Me)NH₂', unit: 'reagent' },
            ],
          },
          { kind: 'arrow', top: '−H₂O (α-H loss)', topUnit: 'proton', width: 104 },
          {
            kind: 'linear',
            segments: [
              { text: 'CH₂=CH—', unit: 'incoming' },
              { text: 'N(Me)—NH₂', unit: 'reagent' },
            ],
            subLabel: 'Enamine-like hydrazone isomer',
          },
        ],
        shortCaption: 'Loss of water across C1—C2 forms the conjugated vinylhydrazine CH₂=CH—N(Me)—NH₂.',
      },
    ],
  },

  'c2-u3-q133-sol': {
    kind: 'mechanism',
    id: 'c2-u3-q133-sol',
    title: 'Q133: Stork Enamine Alkylation (Cyclohexanone → P → 2-Me-Cyclohexanone)',
    rows: [
      {
        id: 'q133-r1',
        stepNumber: 1,
        title: 'Pyrrolidine Condenses with Cyclohexanone to Enamine P',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' }],
          },
          { kind: 'arrow', top: 'Pyrrolidine', bottom: '−H₂O', topUnit: 'reagent', width: 98 },
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [0],
            substituents: [{ vertex: 0, label: 'N(CH₂)₄', unit: 'reagent' }],
            subLabel: 'Enamine P',
          },
        ],
        shortCaption: '2° cyclic pyrrolidine forms the clean enamine P (1-(cyclohex-1-en-1-yl)pyrrolidine).',
      },
      {
        id: 'q133-r2',
        stepNumber: 2,
        title: 'β-C Attacks CH₃I → Iminium Salt Hydrolyzes to Mono-α-Methyl Ketone Q',
        items: [
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [0],
            substituents: [{ vertex: 0, label: 'N(CH₂)₄', unit: 'reagent' }],
          },
          { kind: 'arrow', top: '(1) CH₃—I', bottom: '(2) H₂O / H⁺', topUnit: 'incoming', bottomUnit: 'proton', width: 108 },
          {
            kind: 'ring',
            size: 6,
            substituents: [
              { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
              { vertex: 1, label: 'Me', unit: 'incoming' },
            ],
            subLabel: '2-Methylcyclohexanone (Q)',
          },
        ],
        shortCaption: 'Mono-alkylation happens cleanly at C2 followed by iminium hydrolysis back to C=O.',
      },
    ],
  },

  'c2-u3-q134-sol': {
    kind: 'mechanism',
    id: 'c2-u3-q134-sol',
    title: 'Q134: Strecker α-Aminonitrile Synthesis from Butan-2-one',
    rows: [
      {
        id: 'q134-r1',
        stepNumber: 1,
        title: 'NH₃ (from NH₄Cl / KCN) Forms Transient Ketimine',
        items: [
          {
            kind: 'carbonyl',
            left: { text: 'Me', unit: 'backbone' },
            right: { text: 'Et', unit: 'backbone' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          },
          { kind: 'arrow', top: 'NH₄Cl / KCN', bottom: '(NH₃ in situ)', topUnit: 'reagent', width: 108 },
          {
            kind: 'carbonyl',
            left: { text: 'Me', unit: 'backbone' },
            right: { text: 'Et', unit: 'backbone' },
            top: { text: 'NH', unit: 'reagent', bond: 'double' },
            subLabel: 'Ketimine intermediate',
          },
        ],
        shortCaption: 'NH₄Cl + KCN equilibrate to generate NH₃ and trap the ketone transiently as C=NH.',
      },
      {
        id: 'q134-r2',
        stepNumber: 2,
        title: 'Cyanide Attack Gives 2-Amino-2-methylbutanenitrile',
        items: [
          {
            kind: 'carbonyl',
            left: { text: 'Me', unit: 'backbone' },
            right: { text: 'Et', unit: 'backbone' },
            top: { text: 'NH', unit: 'reagent', bond: 'double' },
          },
          { kind: 'arrow', top: 'CN⁻ / H⁺', topUnit: 'incoming', width: 92 },
          {
            kind: 'tetrahedral',
            top: { text: 'NH₂', unit: 'reagent' },
            left: { text: 'Me', unit: 'backbone' },
            right: { text: 'Et', unit: 'backbone' },
            bottom: { text: 'CN', unit: 'incoming' },
            subLabel: 'α-Aminonitrile',
          },
        ],
        shortCaption: 'Nucleophilic CN⁻ adds onto protonated C=NH₂⁺ to yield 2-amino-2-methylbutanenitrile.',
      },
    ],
  },

  'c2-u3-q135-sol': {
    kind: 'mechanism',
    id: 'c2-u3-q135-sol',
    title: 'Q135: Pyruvic Acid + 2 eq NH₃ → H₂ / Ni → Alanine',
    rows: [
      {
        id: 'q135-r1',
        stepNumber: 1,
        title: '2 eq NH₃: Eq 1 Neutralizes —COOH; Eq 2 Builds Ketimine',
        items: [
          {
            kind: 'linear',
            segments: [{ text: 'CH₃—CO—COOH', unit: 'backbone' }],
          },
          { kind: 'arrow', top: 'NH₃ (2 eq.)', bottom: '−NH₄⁺ salt + H₂O', topUnit: 'reagent', width: 112 },
          {
            kind: 'linear',
            segments: [{ text: 'CH₃—C(=NH)—COOH', unit: 'reagent' }],
            subLabel: 'α-Imino acid (salt)',
          },
        ],
        shortCaption: '1 eq NH₃ satisfies —COOH acid–base neutralization before the 2nd eq converts C=O → C=NH.',
      },
      {
        id: 'q135-r2',
        stepNumber: 2,
        title: 'Catalytic Hydrogenation (H₂ / Ni) Reduces C=NH → Alanine',
        items: [
          {
            kind: 'linear',
            segments: [{ text: 'CH₃—C(=NH)—COOH', unit: 'reagent' }],
          },
          { kind: 'arrow', top: 'H₂ / Ni', topUnit: 'proton', width: 92 },
          {
            kind: 'tetrahedral',
            top: { text: 'NH₂', unit: 'reagent' },
            left: { text: 'CH₃', unit: 'backbone' },
            right: { text: 'COOH', unit: 'reactiveSite' },
            bottom: { text: 'H', unit: 'proton' },
            subLabel: 'Alanine',
          },
        ],
        shortCaption: 'Selective hydrogenation reduces C=NH cleanly while leaving the carboxylate untouched.',
      },
    ],
  },

  'c2-u3-q136-sol': {
    kind: 'transformation',
    id: 'c2-u3-q136-sol',
    title: 'Q136: Reductive Amination of α-Ketoglutaric Acid → Glutamic Acid',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'HOOC—(CH₂)₂—', unit: 'backbone' },
          { text: 'CO', unit: 'reactiveSite', bondAfter: 'single' },
          { text: 'COOH', unit: 'backbone' },
        ],
        subLabel: 'α-Ketoglutaric acid (5 C)',
      },
      { kind: 'arrow', top: '(1) NH₃ (excess)', bottom: '(2) H₂ / Ni', topUnit: 'reagent', bottomUnit: 'proton', width: 120 },
      {
        kind: 'linear',
        segments: [
          { text: 'HOOC—(CH₂)₂—', unit: 'backbone' },
          { text: 'CH(NH₂)—', unit: 'reagent' },
          { text: 'COOH', unit: 'backbone' },
        ],
        subLabel: 'Glutamic acid (5 C)',
      },
    ],
    shortCaption: 'Both —COOH groups stay untouched as C2 ketone undergoes reductive amination to 5-carbon Glutamic acid.',
  },

  'c2-u3-q137-sol': {
    kind: 'transformation',
    id: 'c2-u3-q137-sol',
    title: 'Q137: Intramolecular Cyclization of o-Aminophenylacetaldehyde → 1H-Indole',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 1, label: 'CH₂CHO', unit: 'reactiveSite' },
          { vertex: 2, label: 'NH₂', unit: 'reagent' },
        ],
      },
      { kind: 'arrow', top: 'H⁺', bottom: '−H₂O (10π aroma)', topUnit: 'proton', width: 112 },
      indoleSkeletal('1H-Indole'),
    ],
    shortCaption: 'Intramolecular condensation of ortho —NH₂ onto —CH₂CHO eliminates water to yield 10π aromatic 1H-Indole.',
  },

  'c2-u3-q138-sol': {
    kind: 'mechanism',
    id: 'c2-u3-q138-sol',
    title: 'Q138: Complete Two-Step Strecker Synthesis of Alanine',
    rows: [
      {
        id: 'q138-r1',
        stepNumber: 1,
        title: 'Strecker Addition Converts Acetaldehyde Into 2-Aminopropanenitrile (P)',
        items: [
          { kind: 'linear', segments: [{ text: 'CH₃—CHO', unit: 'backbone' }] },
          { kind: 'arrow', top: 'NH₄Cl / KCN', topUnit: 'reagent', width: 100 },
          {
            kind: 'linear',
            segments: [{ text: 'CH₃—CH(NH₂)—', unit: 'reagent' }, { text: 'CN', unit: 'incoming' }],
            subLabel: 'P: α-Aminonitrile',
          },
        ],
        shortCaption: 'Imine CH₃—CH=NH intercepts CN⁻ to build the 3rd carbon.',
      },
      {
        id: 'q138-r2',
        stepNumber: 2,
        title: 'Acidic Hydrolysis (H₃O⁺) Converts Nitrile Into Alanine (Q)',
        items: [
          {
            kind: 'linear',
            segments: [{ text: 'CH₃—CH(NH₂)—', unit: 'reagent' }, { text: 'CN', unit: 'incoming' }],
          },
          { kind: 'arrow', top: 'H₃O⁺', bottom: 'Hydrolysis', topUnit: 'proton', width: 96 },
          {
            kind: 'linear',
            segments: [{ text: 'CH₃—CH(NH₂)—', unit: 'reagent' }, { text: 'COOH', unit: 'reactiveSite' }],
            subLabel: 'Q: Alanine',
          },
        ],
        shortCaption: 'Complete hydrolysis converts —C≡N into —COOH, affording Alanine.',
      },
    ],
  },

  'c2-u3-q139-sol': {
    kind: 'transformation',
    id: 'c2-u3-q139-sol',
    title: 'Q139: Glycolaldehyde + 1 eq PhNHNH₂ Stops at Monophenylhydrazone',
    items: [
      { kind: 'linear', segments: [{ text: 'HOCH₂—CHO', unit: 'backbone' }] },
      { kind: 'arrow', top: 'PhNHNH₂ (1 eq.)', bottom: '−H₂O', topUnit: 'reagent', width: 122 },
      {
        kind: 'linear',
        segments: [{ text: 'HOCH₂—CH=', unit: 'backbone' }, { text: 'N—NH—Ph', unit: 'reagent' }],
        subLabel: 'Phenylhydrazone only',
      },
    ],
    shortCaption: 'With 1 equivalent of PhNHNH₂, condensation consumes all reagent at C1 and leaves C2 —CH₂OH unreacted.',
  },

  'c2-u3-q140-sol': {
    kind: 'transformation',
    id: 'c2-u3-q140-sol',
    title: 'Q140: Glycolaldehyde + 3 eq PhNHNH₂ → Glyoxal Osazone',
    items: [
      { kind: 'linear', segments: [{ text: 'HOCH₂—CHO', unit: 'backbone' }] },
      { kind: 'arrow', top: 'PhNHNH₂ (3 eq.)', bottom: '−PhNH₂, −NH₃, −2H₂O', topUnit: 'reagent', width: 140 },
      {
        kind: 'linear',
        segments: [
          { text: 'CH(=NNHPh)—CH(=NNHPh)', unit: 'reagent' },
        ],
        subLabel: 'Glyoxal Osazone',
      },
    ],
    shortCaption: 'Three equivalents form C1 hydrazone, oxidize C2 —CH₂OH to —CHO (yielding PhNH₂ + NH₃), and install the C2 hydrazone.',
  },

  'c2-u3-q141-sol': {
    kind: 'transformation',
    id: 'c2-u3-q141-sol',
    title: 'Q141: D-Glucose + 3 eq PhNHNH₂ → Chelate-Locked D-Glucosazone',
    items: [
      { kind: 'linear', segments: [{ text: 'D-Glucose', unit: 'backbone' }], subLabel: 'C1=O, C2-OH' },
      { kind: 'arrow', top: '3 eq PhNHNH₂', bottom: 'H-bond lock', topUnit: 'reagent', width: 108 },
      {
        kind: 'linear',
        segments: [
          { text: 'C1,C2(=NNHPh)₂', unit: 'reagent' },
        ],
        subLabel: 'C3–C5 intact',
      },
    ],
    shortCaption: 'Intramolecular 6-membered H-bonding halts reaction cleanly after C1 and C2; C3–C5 stereocenters remain untouched.',
  },

  'c2-u3-q142-sol': {
    kind: 'compare',
    id: 'c2-u3-q142-sol',
    title: 'Q142: D-Fructose Gives the Exact Same D-Glucosazone as Q141',
    branches: [
      {
        id: 'q142-fru',
        title: 'D-Fructose (2-Ketohexose)',
        verdict: 'favored',
        verdictLabel: 'Same D-Glucosazone',
        items: [
          { kind: 'linear', segments: [{ text: 'C1H₂OH—C2(=O)—C3..C6', unit: 'reagent' }] },
        ],
        shortNote: 'C2 condenses; Eq 2 oxidizes terminal C1H₂OH → CH=NNHPh.',
      },
      {
        id: 'q142-glu',
        title: 'D-Glucose (Q141)',
        verdict: 'favored',
        verdictLabel: 'Identical C3–C6',
        items: [
          { kind: 'linear', segments: [{ text: 'C1(=O)—C2(OH)—C3..C6', unit: 'reagent' }] },
        ],
        shortNote: 'Shares exact C3(OH left)–C4(OH right)–C5(OH right)–C6.',
      },
    ],
    shortCaption: 'Because C1 and C2 both become hydrazones and C3–C6 match D-Glucose, D-Fructose yields the exact same osazone.',
  },

  'c2-u3-q143-sol': {
    kind: 'ladder',
    id: 'c2-u3-q143-sol',
    title: 'Q143: D-Mannose Converges onto D-Glucosazone (C2 Epimerization Erased)',
    mode: 'ranked',
    directionLabel: 'All Three Reducing Sugars Yield Identical C1,C2-Osazone',
    rungs: [
      {
        id: 'q143-r1',
        molecule: { kind: 'linear', segments: [{ text: 'C1=O, C2-OH(R)', unit: 'reagent' }] },
        label: 'D-Glucose (Q141)',
        metric: 'D-Glucosazone',
        strength: 95,
        tone: 'reagent',
        highlight: true,
      },
      {
        id: 'q143-r2',
        molecule: { kind: 'linear', segments: [{ text: 'C1H₂OH, C2=O', unit: 'reagent' }] },
        label: 'D-Fructose (Q142)',
        metric: 'D-Glucosazone',
        strength: 95,
        tone: 'reagent',
        highlight: true,
      },
      {
        id: 'q143-r3',
        molecule: { kind: 'linear', segments: [{ text: 'C1=O, C2-OH(L)', unit: 'incoming' }] },
        label: 'D-Mannose (Q143)',
        metric: 'D-Glucosazone',
        strength: 95,
        tone: 'incoming',
        highlight: true,
      },
    ],
    shortCaption: 'D-Mannose differs from D-Glucose solely at C2; sp² C2=N—NHPh formation destroys C2 chirality so all three form one osazone.',
  },
};

export function registerC2Unit3Mechanisms(): void {
  registerLessonBeatVisuals({
    'c2-3-1': C2_LESSON_3_1,
    'c2-3-2': C2_LESSON_3_2,
    'c2-3-3': C2_LESSON_3_3,
    'c2-3-4': C2_LESSON_3_4,
  });
  registerVisualWorkedExamples(C2_WE_VISUALS);
  registerMcqVisuals(C2_U3_MCQ_VISUALS);
}
