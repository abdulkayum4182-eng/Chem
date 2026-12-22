/**
 * Chapter 2 · Unit 4 (Part 1): Aldol, Intramolecular/Cross-Aldol & Haloform (Q144–Q212)
 * Need-based 5-archetype visual specs:
 *  - 3 Concept Lessons (`c2-4-1`..`c2-4-3`): 9 beat visuals
 *  - 3 Guided Worked Examples (`we-c2-4-1`..`we-c2-4-3`): 6 visuals (locked + unlocked)
 *  - 69 MCQ Solutions (`c2-u4-q144-sol`..`c2-u4-q212-sol`): 69 visuals
 * Total: 84 validated visuals.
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

/* ============================================================================
   CLEAN SKELETAL GEOMETRY HELPERS FOR CYCLIC & BICYCLIC STRUCTURES
   ============================================================================ */

function bicyclic56Benz(
  mode: '2-indanone' | '1-indanone' | 'indene-cho' | '1-2-dhn',
  subLabel?: string
): SkeletalNode {
  const r = 20;
  const dx = 17.32;
  const dy = 10;
  const cx1 = -16;
  const jx = cx1 + dx; // ~ +1.32

  if (mode === '1-2-dhn') {
    const cx2 = jx + dx;
    return {
      kind: 'skeletal',
      width: 112,
      height: 76,
      bonds: [
        { x1: cx1, y1: -r, x2: jx, y2: -dy, unit: 'backbone' },
        { x1: jx, y1: -dy, x2: jx, y2: dy, unit: 'backbone' },
        { x1: jx, y1: dy, x2: cx1, y2: r, unit: 'backbone' },
        { x1: cx1, y1: r, x2: cx1 - dx, y2: dy, unit: 'backbone' },
        { x1: cx1 - dx, y1: dy, x2: cx1 - dx, y2: -dy, unit: 'backbone' },
        { x1: cx1 - dx, y1: -dy, x2: cx1, y2: -r, unit: 'backbone' },
        { x1: jx, y1: -dy, x2: cx2, y2: -r, unit: 'reactiveSite', kind: 'double' },
        { x1: cx2, y1: -r, x2: cx2 + dx, y2: -dy, unit: 'backbone' },
        { x1: cx2 + dx, y1: -dy, x2: cx2 + dx, y2: dy, unit: 'backbone' },
        { x1: cx2 + dx, y1: dy, x2: cx2, y2: r, unit: 'backbone' },
        { x1: cx2, y1: r, x2: jx, y2: dy, unit: 'backbone' },
      ],
      rings: [{ cx: cx1, cy: 0, r: 10.5, unit: 'backbone' }],
      subLabel,
    };
  }

  const bonds: SkeletalNode['bonds'][number][] = [
    { x1: cx1, y1: -r, x2: jx, y2: -dy, unit: 'backbone' },
    { x1: jx, y1: -dy, x2: jx, y2: dy, unit: 'backbone' },
    { x1: jx, y1: dy, x2: cx1, y2: r, unit: 'backbone' },
    { x1: cx1, y1: r, x2: cx1 - dx, y2: dy, unit: 'backbone' },
    { x1: cx1 - dx, y1: dy, x2: cx1 - dx, y2: -dy, unit: 'backbone' },
    { x1: cx1 - dx, y1: -dy, x2: cx1, y2: -r, unit: 'backbone' },
    // Fused 5-membered ring on right
    { x1: jx, y1: -dy, x2: jx + 20, y2: -17, unit: 'backbone' },
    { x1: jx + 20, y1: -17, x2: jx + 31, y2: 0, unit: 'backbone' },
    { x1: jx + 31, y1: 0, x2: jx + 20, y2: 17, unit: 'backbone' },
    { x1: jx + 20, y1: 17, x2: jx, y2: dy, unit: 'backbone' },
  ];
  const atoms: NonNullable<SkeletalNode['atoms']>[number][] = [];

  if (mode === '2-indanone') {
    bonds.push({ x1: jx + 31, y1: 0, x2: jx + 48, y2: 0, kind: 'double', unit: 'reactiveSite' });
    atoms.push({ x: jx + 54, y: 4, text: 'O', unit: 'reactiveSite', fontSize: 13 });
  } else if (mode === '1-indanone') {
    bonds.push({ x1: jx + 20, y1: -17, x2: jx + 31, y2: -31, kind: 'double', unit: 'reactiveSite' });
    atoms.push({ x: jx + 35, y: -33, text: 'O', unit: 'reactiveSite', fontSize: 13 });
  } else if (mode === 'indene-cho') {
    // Double bond between C2 (jx+31, 0) and C3 (jx+20, +17)
    bonds.push({ x1: jx + 27, y1: 1, x2: jx + 18, y2: 14, unit: 'incoming' });
    bonds.push({ x1: jx + 31, y1: 0, x2: jx + 46, y2: -6, unit: 'incoming' });
    atoms.push({ x: jx + 60, y: -6, text: 'CHO', unit: 'reactiveSite', fontSize: 12.5 });
  }

  return {
    kind: 'skeletal',
    width: 130,
    height: 82,
    bonds,
    rings: [{ cx: cx1, cy: 0, r: 10.5, unit: 'backbone' }],
    atoms,
    subLabel,
  };
}

function bicyclicFusedEnone(
  ringSize: '6-6' | '5-5' | '5-7',
  subLabel?: string
): SkeletalNode {
  if (ringSize === '6-6') {
    // Decalone / octalone 6,6-fused enone
    const r = 19;
    const dx = 16.45;
    const dy = 9.5;
    const cx1 = -16;
    const cx2 = 16.9;
    return {
      kind: 'skeletal',
      width: 118,
      height: 76,
      bonds: [
        { x1: cx1, y1: -r, x2: 0.45, y2: -dy, unit: 'backbone' },
        { x1: 0.45, y1: -dy, x2: 0.45, y2: dy, unit: 'backbone' },
        { x1: 0.45, y1: dy, x2: cx1, y2: r, unit: 'backbone' },
        { x1: cx1, y1: r, x2: cx1 - dx, y2: dy, unit: 'backbone' },
        { x1: cx1 - dx, y1: dy, x2: cx1 - dx, y2: -dy, unit: 'backbone' },
        { x1: cx1 - dx, y1: -dy, x2: cx1, y2: -r, unit: 'backbone' },
        { x1: 0.45, y1: -dy, x2: cx2, y2: -r, unit: 'backbone' },
        { x1: cx2, y1: -r, x2: cx2 + dx, y2: -dy, unit: 'backbone' },
        { x1: cx2 + dx, y1: -dy, x2: cx2 + dx, y2: dy, unit: 'backbone' },
        { x1: cx2 + dx, y1: dy, x2: cx2, y2: r, unit: 'incoming', kind: 'double' },
        { x1: cx2, y1: r, x2: 0.45, y2: dy, unit: 'backbone' },
        // Ketone carbonyl at bottom of left ring (or top right)
        { x1: cx2 + dx, y1: dy, x2: cx2 + dx + 14, y2: dy + 8, kind: 'double', unit: 'reactiveSite' },
      ],
      atoms: [{ x: cx2 + dx + 18, y: dy + 12, text: 'O', unit: 'reactiveSite', fontSize: 13 }],
      subLabel,
    };
  }

  if (ringSize === '5-5') {
    // 5,5-fused pentalenone with exocyclic —COMe
    return {
      kind: 'skeletal',
      width: 122,
      height: 76,
      bonds: [
        // Left 5-ring (shared bridgehead at (0,-12) and (0,+12))
        { x1: 0, y1: -12, x2: -21, y2: -18, unit: 'backbone' },
        { x1: -21, y1: -18, x2: -31, y2: 0, unit: 'backbone' },
        { x1: -31, y1: 0, x2: -21, y2: 18, unit: 'backbone' },
        { x1: -21, y1: 18, x2: 0, y2: 12, unit: 'backbone' },
        { x1: 0, y1: -12, x2: 0, y2: 12, unit: 'backbone' },
        // Right 5-ring (C=C double bond on bridgehead-to-C)
        { x1: 0, y1: -12, x2: 21, y2: -18, unit: 'incoming', kind: 'double' },
        { x1: 21, y1: -18, x2: 31, y2: 0, unit: 'backbone' },
        { x1: 31, y1: 0, x2: 21, y2: 18, unit: 'backbone' },
        { x1: 21, y1: 18, x2: 0, y2: 12, unit: 'backbone' },
        // —COCH3 on C2 (+21, -18)
        { x1: 21, y1: -18, x2: 36, y2: -27, unit: 'reactiveSite' },
      ],
      atoms: [{ x: 48, y: -27, text: 'COMe', unit: 'reactiveSite', fontSize: 12 }],
      subLabel,
    };
  }

  // 5,7-fused hydroazulenone
  return {
    kind: 'skeletal',
    width: 128,
    height: 76,
    bonds: [
      // Left 5-ring
      { x1: -4, y1: -12, x2: -24, y2: -18, unit: 'backbone' },
      { x1: -24, y1: -18, x2: -34, y2: 0, unit: 'backbone' },
      { x1: -34, y1: 0, x2: -24, y2: 18, unit: 'backbone' },
      { x1: -24, y1: 18, x2: -4, y2: 12, unit: 'backbone' },
      { x1: -4, y1: -12, x2: -4, y2: 12, unit: 'incoming', kind: 'double' },
      // Right 7-ring
      { x1: -4, y1: -12, x2: 14, y2: -24, unit: 'backbone' },
      { x1: 14, y1: -24, x2: 32, y2: -15, unit: 'backbone' },
      { x1: 32, y1: -15, x2: 36, y2: 0, unit: 'backbone' },
      { x1: 36, y1: 0, x2: 32, y2: 15, unit: 'backbone' },
      { x1: 32, y1: 15, x2: 14, y2: 24, unit: 'backbone' },
      { x1: 14, y1: 24, x2: -4, y2: 12, unit: 'backbone' },
      // C=O on left ring top
      { x1: -24, y1: -18, x2: -32, y2: -30, kind: 'double', unit: 'reactiveSite' },
    ],
    atoms: [{ x: -35, y: -32, text: 'O', unit: 'reactiveSite', fontSize: 13 }],
    subLabel,
  };
}

function twoConnectedRingsSkeletal(
  kind: 'cyclohexanone' | '2me-cyclopentanone',
  subLabel?: string
): SkeletalNode {
  if (kind === 'cyclohexanone') {
    const r = 18;
    const dx = 15.6;
    const dy = 9;
    const lx = -30;
    const rx = 30;
    return {
      kind: 'skeletal',
      width: 134,
      height: 76,
      bonds: [
        // Left cyclohexanone ring
        { x1: lx, y1: -r, x2: lx + dx, y2: -dy, unit: 'backbone' },
        { x1: lx + dx, y1: -dy, x2: lx + dx, y2: dy, unit: 'backbone' },
        { x1: lx + dx, y1: dy, x2: lx, y2: r, unit: 'backbone' },
        { x1: lx, y1: r, x2: lx - dx, y2: dy, unit: 'backbone' },
        { x1: lx - dx, y1: dy, x2: lx - dx, y2: -dy, unit: 'backbone' },
        { x1: lx - dx, y1: -dy, x2: lx, y2: -r, unit: 'backbone' },
        { x1: lx, y1: -r, x2: lx, y2: -r - 13, kind: 'double', unit: 'reactiveSite' },
        // Exocyclic C2=C1' double bond
        { x1: lx + dx, y1: -dy, x2: rx - dx, y2: -dy, kind: 'double', unit: 'incoming' },
        // Right cyclohexyl ring
        { x1: rx - dx, y1: -dy, x2: rx, y2: -r, unit: 'backbone' },
        { x1: rx, y1: -r, x2: rx + dx, y2: -dy, unit: 'backbone' },
        { x1: rx + dx, y1: -dy, x2: rx + dx, y2: dy, unit: 'backbone' },
        { x1: rx + dx, y1: dy, x2: rx, y2: r, unit: 'backbone' },
        { x1: rx, y1: r, x2: rx - dx, y2: dy, unit: 'backbone' },
        { x1: rx - dx, y1: dy, x2: rx - dx, y2: -dy, unit: 'backbone' },
      ],
      atoms: [{ x: lx, y: -r - 16, text: 'O', unit: 'reactiveSite', fontSize: 12.5 }],
      subLabel,
    };
  }

  // 5-(2-methylcyclopentylidene)-2-methylcyclopentan-1-one
  return {
    kind: 'skeletal',
    width: 138,
    height: 76,
    bonds: [
      // Left 5-ring
      { x1: -32, y1: -18, x2: -14, y2: -6, unit: 'backbone' },
      { x1: -14, y1: -6, x2: -21, y2: 14, unit: 'backbone' },
      { x1: -21, y1: 14, x2: -43, y2: 14, unit: 'backbone' },
      { x1: -43, y1: 14, x2: -50, y2: -6, unit: 'backbone' },
      { x1: -50, y1: -6, x2: -32, y2: -18, unit: 'backbone' },
      // C=O on top (-32,-18) & C2-Me on (-50,-6)
      { x1: -32, y1: -18, x2: -32, y2: -31, kind: 'double', unit: 'reactiveSite' },
      { x1: -50, y1: -6, x2: -62, y2: -12, unit: 'reagent' },
      // Exocyclic C5=C1'
      { x1: -14, y1: -6, x2: 14, y2: -6, kind: 'double', unit: 'incoming' },
      // Right 5-ring
      { x1: 14, y1: -6, x2: 32, y2: -18, unit: 'backbone' },
      { x1: 32, y1: -18, x2: 50, y2: -6, unit: 'backbone' },
      { x1: 50, y1: -6, x2: 43, y2: 14, unit: 'backbone' },
      { x1: 43, y1: 14, x2: 21, y2: 14, unit: 'backbone' },
      { x1: 21, y1: 14, x2: 14, y2: -6, unit: 'backbone' },
      // C2'-Me
      { x1: 32, y1: -18, x2: 32, y2: -31, unit: 'reagent' },
    ],
    atoms: [
      { x: -32, y: -35, text: 'O', unit: 'reactiveSite', fontSize: 12 },
      { x: -66, y: -13, text: 'Me', unit: 'reagent', fontSize: 11 },
      { x: 32, y: -35, text: 'Me', unit: 'reagent', fontSize: 11 },
    ],
    subLabel,
  };
}

/* ============================================================================
   CONCEPT LESSONS (4.1, 4.2, 4.3 — 9 BEAT VISUALS)
   ============================================================================ */

const C2_LESSON_4_1: LessonBeatsVisualSpec = {
  id: 'c2-4-1',
  beats: [
    {
      kind: 'mechanism',
      id: 'c2-l41-b1',
      title: 'Aldol Addition (RDS) & E1cB Dehydration to α,β-Enone',
      kicker: 'Step-by-Step Electron Flow',
      rows: [
        {
          id: 'c2-l41-b1-r1',
          stepNumber: 1,
          title: 'Step 1 (RDS): Enolate Cα Nucleophile Attacks Second Carbonyl C=O',
          items: [
            {
              kind: 'skeletal',
              width: 158,
              height: 82,
              bonds: [
                { x1: -70, y1: 0, x2: -46, y2: -12, unit: 'backbone' },
                { x1: -46, y1: -12, x2: -24, y2: 0, unit: 'incoming' },
                { x1: -46, y1: -12, x2: -46, y2: -30, kind: 'double', unit: 'reactiveSite' },
                // Second acetone
                { x1: 18, y1: 14, x2: 40, y2: 0, unit: 'backbone' },
                { x1: 40, y1: 0, x2: 64, y2: 14, unit: 'backbone' },
                { x1: 40, y1: 0, x2: 40, y2: -24, kind: 'double', unit: 'reactiveSite', anchor: 'coPi' },
              ],
              atoms: [
                { x: -74, y: 4, text: 'Me', unit: 'backbone', align: 'right' },
                { x: -46, y: -34, text: 'O', unit: 'reactiveSite' },
                { x: -16, y: 4, text: 'CH₂', unit: 'incoming', charge: '-', anchor: 'enolateC', halo: true },
                { x: 14, y: 18, text: 'Me', unit: 'backbone', align: 'right' },
                { x: 68, y: 18, text: 'Me', unit: 'backbone', align: 'left' },
                { x: 40, y: 4, text: 'C', unit: 'reactiveSite', anchor: 'cTarget' },
                { x: 40, y: -28, text: 'O', unit: 'reactiveSite', anchor: 'cO' },
              ],
              subLabel: 'Enolate + Ketone (RDS)',
            },
            { kind: 'arrow', top: 'H₂O', topUnit: 'proton', width: 70 },
            {
              kind: 'linear',
              segments: [
                { text: 'Me₂C(OH)—CH₂', unit: 'incoming', bondAfter: 'single' },
                { text: 'COMe', unit: 'reactiveSite' },
              ],
              subLabel: 'Diacetone alcohol (Aldol)',
            },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'enolateC' }, to: { item: 0, anchor: 'cTarget' }, bend: 'up' },
            { from: { item: 0, anchor: 'coPi' }, to: { item: 0, anchor: 'cO' }, bend: 'up' },
          ],
          shortCaption: 'Rate-determining Cα nucleophilic addition forms a β-hydroxy carbonyl.',
        },
        {
          id: 'c2-l41-b1-r2',
          stepNumber: 2,
          title: 'Step 2 (Δ): E1cB Dehydration Expels —OH to Build Conjugated Enone',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'Me₂C(', unit: 'backbone' },
                { text: 'OH', unit: 'reactiveSite', anchor: 'ohLg' },
                { text: ')—', unit: 'backbone' },
                { text: 'CH', unit: 'incoming', charge: '-', anchor: 'e1cbC', bondAfter: 'single', bondAnchor: 'ccSingle' },
                { text: 'COMe', unit: 'reactiveSite' },
              ],
              subLabel: 'E1cB Carbanion',
            },
            { kind: 'arrow', top: 'Δ (−OH⁻)', topHeat: true, topUnit: 'reactiveSite', width: 88 },
            {
              kind: 'linear',
              segments: [
                { text: 'Me₂C=CH', unit: 'incoming', bondAfter: 'single' },
                { text: 'COMe', unit: 'reactiveSite' },
              ],
              subLabel: 'Mesityl oxide',
            },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'e1cbC' }, to: { item: 0, anchor: 'ccSingle' }, bend: 'down' },
          ],
          shortCaption: 'Mild heating removes —OH via an E1cB carbanion to form the conjugated C=C bond.',
        },
      ],
      globalNote: 'Base catalysts (NaOH, Ba(OH)₂, K₂CO₃) all drive reversible aldol addition + heat E1cB.',
    },
    {
      kind: 'compare',
      id: 'c2-l41-b2',
      title: 'Regioselectivity in Unsymmetrical Ketones vs Vinylogous Aldehydes',
      branches: [
        {
          id: 'b-butanone-aldol',
          title: 'Butan-2-one (Kinetic α-CH₃)',
          verdict: 'favored',
          verdictLabel: 'Less hindered donor',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: '⁻CH₂', unit: 'incoming', bondAfter: 'single' },
                { text: 'COEt', unit: 'reactiveSite' },
              ],
              subLabel: '→ EtCOCH=C(Me)Et',
            },
          ],
          shortNote: 'Sterically exposed α-CH₃ attacks C=O faster than internal α-CH₂.',
        },
        {
          id: 'b-crot-vinylogous',
          title: 'Crotonaldehyde (Vinylogous γ-CH₃)',
          verdict: 'alt',
          verdictLabel: 'Polyenal chain',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: '⁻CH₂', unit: 'incoming', bondAfter: 'single' },
                { text: 'CH=CH—CHO', unit: 'reagent' },
              ],
              subLabel: '→ Me—(CH=CH)₃—CHO',
            },
          ],
          shortNote: 'Conjugated π relay acidifies terminal γ-CH₃ for chain extension.',
        },
      ],
      shortCaption: 'Unsymmetrical ketones condense at the less hindered α-carbon; conjugated enals extend from γ-CH₃.',
    },
    {
      kind: 'transformation',
      id: 'c2-l41-b3',
      title: 'Retro-Aldol Blueprint: Slice the Cα—Cβ(OH) Bond Cleanly',
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'R—CO—CH₂', unit: 'incoming', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
            { text: 'C(OH)(Me)R′', unit: 'reactiveSite' },
          ],
          subLabel: 'β-Hydroxy carbonyl',
        },
        { kind: 'arrow', top: 'Retro-Aldol', bottom: 'Cα—Cβ cleave', topUnit: 'reactiveSite', width: 108 },
        {
          kind: 'linear',
          segments: [
            { text: 'RCOCH₃', unit: 'incoming' },
            { text: ' + ', unit: 'backbone' },
            { text: 'MeCOR′', unit: 'reagent' },
          ],
          subLabel: 'Donor + Acceptor',
        },
      ],
      shortCaption: 'Breaking Cα—Cβ restores an α-H to Cα (donor) and oxidizes Cβ(OH) back to C=O (acceptor).',
    },
  ],
};

const C2_LESSON_4_2: LessonBeatsVisualSpec = {
  id: 'c2-4-2',
  beats: [
    {
      kind: 'compare',
      id: 'c2-l42-b1',
      title: 'Intramolecular Aldol: 5- and 6-Membered Rings Always Win',
      substrate: {
        label: 'Candidate Enolates of Octane-2,7-dione',
        items: [
          {
            kind: 'linear',
            segments: [{ text: 'CH₃—CO—(CH₂)₄—CO—CH₃', unit: 'backbone' }],
          },
        ],
      },
      branches: [
        {
          id: 'b-c3-5ring',
          title: 'Internal C3 Enolate → C7=O',
          verdict: 'favored',
          verdictLabel: '5-Ring (Fast & Strain-Free)',
          items: [
            {
              kind: 'ring',
              size: 5,
              doubleEdges: [1],
              substituents: [
                { vertex: 1, label: 'COMe', unit: 'reactiveSite' },
                { vertex: 2, label: 'Me', unit: 'incoming' },
              ],
              subLabel: 'Cyclopentenyl ketone',
            },
          ],
          shortNote: 'C3 to C7 spans 5 atoms—building a crisp cyclopentenone.',
        },
        {
          id: 'b-c1-7ring',
          title: 'Terminal C1 Enolate → C7=O',
          verdict: 'blocked',
          verdictLabel: '7-Ring (Slow / Entropic)',
          items: [{ kind: 'badge', title: '7-Membered Ring', subtitle: 'Skipped vs 5-ring', tone: 'crimson' }],
          shortNote: 'Closure of 7-membered cycloheptenone loses to 5-ring formation.',
        },
      ],
      shortCaption: 'Count atoms from the attacking α-carbon to the acceptor C=O—5- and 6-rings beat 7-rings.',
    },
    {
      kind: 'ladder',
      id: 'c2-l42-b2',
      title: 'Claisen–Schmidt & Cross-Aldol Acceptor Electrophilicity Ladder',
      mode: 'ranked',
      directionLabel: 'Most Electrophilic Carbonyl Acceptor (Always Attacked First)',
      rungs: [
        {
          id: 'r-hcho',
          molecule: { kind: 'carbonyl', left: { text: 'H', unit: 'proton' }, right: { text: 'H', unit: 'proton' }, top: { text: 'O', bond: 'double', unit: 'reactiveSite' } },
          label: 'Formaldehyde (HCHO)',
          metric: 'Highest e⁻ acceptor',
          strength: 98,
          tone: 'reactiveSite',
          highlight: true,
          note: 'Replaces α-H 1:1 (acrolein), 1:2, or 1:3 sequentially.',
        },
        {
          id: 'r-rcho',
          molecule: { kind: 'carbonyl', left: { text: 'Me', unit: 'backbone' }, right: { text: 'H', unit: 'proton' }, top: { text: 'O', bond: 'double', unit: 'reactiveSite' } },
          label: 'Aliphatic Aldehyde (CH₃CHO)',
          metric: 'Beats PhCOCH₃',
          strength: 76,
          tone: 'reagent',
          note: 'In PhCOCH₃ + CH₃CHO, ketone enolate attacks CH₃CHO.',
        },
        {
          id: 'r-archo',
          molecule: { kind: 'carbonyl', left: { text: 'Ph', unit: 'backbone' }, right: { text: 'H', unit: 'proton' }, top: { text: 'O', bond: 'double', unit: 'reactiveSite' } },
          label: 'Aromatic Aldehyde (PhCHO)',
          metric: 'Claisen–Schmidt',
          strength: 54,
          tone: 'incoming',
          note: 'No α-H; reacts cleanly with acetone or propanal.',
        },
      ],
      shortCaption: 'Stronger electrophiles (HCHO > RCHO > ArCHO > R₂CO) govern cross-aldol product direction.',
    },
    {
      kind: 'mechanism',
      id: 'c2-l42-b3',
      title: 'Tandem Ring-Opening → 5-Membered Enone Rearrangement',
      rows: [
        {
          id: 'c2-l42-b3-r1',
          stepNumber: 1,
          title: 'Base Opens Cyclopropanol (or 3-OH-Cycloheptanone) via Retro-Aldol',
          items: [
            {
              kind: 'ring',
              size: 3,
              cleaveEdges: [0],
              substituents: [
                { vertex: 0, label: 'OH', unit: 'reactiveSite' },
                { vertex: 1, label: 'COMe', unit: 'reagent' },
              ],
              subLabel: '2-Ac-cyclopropanol',
            },
            { kind: 'arrow', top: 'NaOH', topUnit: 'reagent', width: 72 },
            {
              kind: 'linear',
              segments: [{ text: 'OHC—(CH₂)₂—COMe', unit: 'reagent' }],
              subLabel: '4-Oxopentanal',
            },
          ],
          shortCaption: 'Alkoxide cleavage opens the strained 3-ring into acyclic 1,4-keto-aldehyde.',
        },
        {
          id: 'c2-l42-b3-r2',
          stepNumber: 2,
          title: 'C5 Enolate Re-Closes onto Aldehyde to Lock the 5-Membered Enone',
          items: [
            {
              kind: 'linear',
              segments: [{ text: 'OHC—(CH₂)₂—CO', unit: 'backbone', bondAfter: 'single' }, { text: 'CH₂⁻', unit: 'incoming' }],
            },
            { kind: 'arrow', top: 'Intra-Aldol, Δ', topHeat: true, topUnit: 'incoming', width: 102 },
            {
              kind: 'ring',
              size: 5,
              doubleEdges: [1],
              substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' }],
              subLabel: 'Cyclopent-2-en-1-one',
            },
          ],
          shortCaption: '4-Oxopentanal snaps shut and dehydrates cleanly to cyclopent-2-en-1-one.',
        },
      ],
    },
  ],
};

const C2_LESSON_4_3: LessonBeatsVisualSpec = {
  id: 'c2-4-3',
  beats: [
    {
      kind: 'compare',
      id: 'c2-l43-b1',
      title: 'Structural Scope: Which Molecules Give Haloform (CHX₃)?',
      branches: [
        {
          id: 'b-halo-pos',
          title: 'Positive Haloform (X₂ / NaOH)',
          verdict: 'favored',
          verdictLabel: 'Forms CHX₃ + RCOONa',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'CH₃', unit: 'incoming', bondAfter: 'single' },
                { text: 'CO', unit: 'reactiveSite', bondAfter: 'single' },
                { text: 'R / H', unit: 'backbone' },
              ],
              subLabel: 'Also MeCH(OH)R, EtOH, MeCHO',
            },
          ],
          shortNote: 'Methyl carbonyls, CX₃COR, and oxidizable CH₃CH(OH)— units react.',
        },
        {
          id: 'b-halo-neg',
          title: 'Negative (No Haloform)',
          verdict: 'blocked',
          verdictLabel: 'Fails Test',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'CH₃CO—', unit: 'backbone' },
                { text: 'OEt / Cl / OH', unit: 'reactiveSite' },
              ],
              subLabel: 'Also EtCHO & Et₂CO',
            },
          ],
          shortNote: 'Carboxylic acids, esters & acyl halides suffer O-hydrolysis/salt lock.',
        },
      ],
      shortCaption: 'Only Ethanal (among aldehydes) and Ethanol (among 1° alcohols) give positive haloform.',
    },
    {
      kind: 'mechanism',
      id: 'c2-l43-b2',
      title: 'Active-Methylene β-Diketones Convert Central —CH₂— into CHI₃',
      rows: [
        {
          id: 'c2-l43-b2-r1',
          stepNumber: 1,
          title: 'Central C* (pKₐ ≈ 9) Di-iodinates & Undergoes First Acyl Cleavage',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'EtCO', unit: 'backbone', bondAfter: 'single' },
                { text: 'CI₂*', unit: 'incoming', bondAfter: 'cleave', bondUnit: 'reactiveSite', anchor: 'ci2' },
                { text: 'COEt', unit: 'reagent', anchor: 'c3' },
              ],
              subLabel: 'Central —CH₂— → —CI₂—',
            },
            { kind: 'arrow', top: 'OH⁻ (RDS)', topUnit: 'reactiveSite', width: 88 },
            {
              kind: 'linear',
              segments: [
                { text: 'EtCOONa', unit: 'reagent' },
                { text: ' + ', unit: 'backbone' },
                { text: 'EtCO—CHI₂*', unit: 'incoming' },
              ],
            },
          ],
          shortCaption: 'OH⁻ hydrolyzes the doubly activated diketone at C3—C4 into EtCOONa + EtCOCHI₂.',
        },
        {
          id: 'c2-l43-b2-r2',
          stepNumber: 2,
          title: '3rd Iodination + Second Acyl Cleavage Expels Central Carbon as CHI₃↓',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'EtCO', unit: 'backbone', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
                { text: 'CI₃*', unit: 'incoming' },
              ],
            },
            { kind: 'arrow', top: 'I₂ / OH⁻', topUnit: 'reactiveSite', width: 84 },
            {
              kind: 'linear',
              segments: [
                { text: 'EtCOONa', unit: 'backbone' },
                { text: ' + ', unit: 'backbone' },
                { text: '*CHI₃↓', unit: 'proton' },
              ],
              subLabel: 'Total: 2 EtCOONa + 1 CHI₃',
            },
          ],
          shortCaption: 'Without central H (as in 3,3-Me₂-pentane-2,4-dione), BOTH outer CH₃CO ends give 2 CHI₃.',
        },
      ],
    },
    {
      kind: 'ladder',
      id: 'c2-l43-b3',
      title: 'Quantitative Haloform Stoichiometry (3 mol X₂ : 4 mol NaOH)',
      mode: 'ranked',
      directionLabel: '1 mol Acetone + n mol Br₂ (Excess NaOH) → n/3 mol CHBr₃',
      rungs: [
        {
          id: 'r-3br2',
          molecule: { kind: 'linear', segments: [{ text: '1 Acetone + 3 Br₂', unit: 'reagent' }] },
          label: 'Full 3 eq Halogen (n = 3)',
          metric: '1 mol CHBr₃',
          strength: 100,
          tone: 'reagent',
          highlight: true,
        },
        {
          id: 'r-2br2',
          molecule: { kind: 'linear', segments: [{ text: '1 Acetone + 2 Br₂', unit: 'incoming' }] },
          label: 'Limiting Br₂ (n = 2)',
          metric: '2/3 mol CHBr₃',
          strength: 67,
          tone: 'incoming',
        },
        {
          id: 'r-1br2',
          molecule: { kind: 'linear', segments: [{ text: '1 Acetone + 1 Br₂', unit: 'reactiveSite' }] },
          label: 'Limiting Br₂ (n = 1)',
          metric: '1/3 mol CHBr₃',
          strength: 34,
          tone: 'reactiveSite',
        },
      ],
      shortCaption: 'Successive α-brominations accelerate exponentially, so each Br₂-touched acetone consumes 3 Br₂ cleanly.',
    },
  ],
};

/* ============================================================================
   GUIDED WORKED EXAMPLES (we-c2-4-1 .. we-c2-4-3 — LOCKED + UNLOCKED)
   ============================================================================ */

const C2_U4_WE_VISUALS: Record<string, WorkedExampleVisualStageSpec> = {
  'we-c2-4-1': {
    id: 'we-c2-4-1',
    lockedVisual: {
      kind: 'transformation',
      id: 'we-c2-4-1-locked',
      title: 'Predict Which α-Carbon of Butan-2-one Attacks in Self-Aldol',
      items: [
        {
          kind: 'carbonyl',
          left: { text: 'CH₃', unit: 'incoming' },
          right: { text: 'CH₂CH₃', unit: 'reagent' },
          top: { text: 'O', bond: 'double', unit: 'reactiveSite' },
        },
        { kind: 'arrow', top: 'Ba(OH)₂, Δ', bottom: 'Aldol + E1cB', topHeat: true, topUnit: 'reagent', width: 120 },
        { kind: 'masked', label: 'Which α-site adds?', subLabel: 'α-CH₃ vs α-CH₂' },
      ],
      shortCaption: 'Compare steric crowding of the C1 (α-CH₃) enolate vs C3 (α-CH₂) enolate during ketone attack.',
    },
    unlockedVisual: {
      kind: 'compare',
      id: 'we-c2-4-1-unlocked',
      title: 'Less Hindered α-CH₃ (C1) Enolate Wins Self-Aldol of Butan-2-one',
      branches: [
        {
          id: 'we41-fav',
          title: 'Kinetic α-CH₃ Attack (C1)',
          verdict: 'favored',
          verdictLabel: 'Major (5-Me-hept-4-en-3-one)',
          items: [
            {
              kind: 'linear',
              segments: [{ text: 'EtCOCH=C(Me)Et', unit: 'reagent' }],
            },
          ],
          shortNote: 'Exposed —CH₂⁻ enolate attacks a second hindered ketone fastest.',
        },
        {
          id: 'we41-minor',
          title: 'Internal α-CH₂ Attack (C3)',
          verdict: 'blocked',
          verdictLabel: 'Sterically disfavored',
          items: [
            {
              kind: 'linear',
              segments: [{ text: 'Me—CH=C(Me)CO—', unit: 'backbone' }],
            },
          ],
          shortNote: 'Crowded 2° carbanion struggles to approach a bulky ketone C=O.',
        },
      ],
      shortCaption: 'Unsymmetrical methyl ketones use the less hindered α-CH₃ enolate to build EtCO—CH=C(Me)Et.',
    },
  },

  'we-c2-4-2': {
    id: 'we-c2-4-2',
    lockedVisual: {
      kind: 'transformation',
      id: 'we-c2-4-2-locked',
      title: 'Octane-2,7-dione: Predict the Winning Ring Size',
      items: [
        {
          kind: 'linear',
          segments: [{ text: 'MeCO—(CH₂)₄—COMe', unit: 'backbone' }],
        },
        { kind: 'arrow', top: 'NaOH, Δ', topHeat: true, topUnit: 'reagent', width: 96 },
        { kind: 'masked', label: '5-Ring or 7-Ring?', subLabel: 'Count atoms C→C=O' },
      ],
      shortCaption: 'Trace the distance from terminal C1 and internal C3 straight around to C7=O.',
    },
    unlockedVisual: {
      kind: 'compare',
      id: 'we-c2-4-2-unlocked',
      title: 'Internal C3 Closes a Favored 5-Membered Ring Over a 7-Membered Ring',
      branches: [
        {
          id: 'we42-win',
          title: 'C3 Enolate → C7=O',
          verdict: 'favored',
          verdictLabel: '5-Membered Ring ✓',
          items: [
            {
              kind: 'ring',
              size: 5,
              doubleEdges: [1],
              substituents: [
                { vertex: 1, label: 'COMe', unit: 'reactiveSite' },
                { vertex: 2, label: 'Me', unit: 'incoming' },
              ],
            },
          ],
          shortNote: '1-(2-Methylcyclopent-1-en-1-yl)ethan-1-one dominates thermodynamically.',
        },
        {
          id: 'we42-lose',
          title: 'C1 Enolate → C7=O',
          verdict: 'blocked',
          verdictLabel: '7-Membered Ring ✕',
          items: [{ kind: 'badge', title: 'Cycloheptenone', subtitle: 'Slow closure', tone: 'crimson' }],
          shortNote: 'Entropically & conformationally unfavorable vs 5-ring closure.',
        },
      ],
      shortCaption: 'Reversible intramolecular aldol funnels octane-2,7-dione cleanly into a 5-membered cyclopentenyl ketone.',
    },
  },

  'we-c2-4-3': {
    id: 'we-c2-4-3',
    lockedVisual: {
      kind: 'transformation',
      id: 'we-c2-4-3-locked',
      title: 'Heptane-3,5-dione + Excess I₂ / NaOH: Where Does CHI₃ Come From?',
      items: [
        {
          kind: 'linear',
          segments: [{ text: 'EtCO—', unit: 'backbone' }, { text: 'CH₂*', unit: 'incoming' }, { text: '—COEt', unit: 'backbone' }],
        },
        { kind: 'arrow', top: 'Excess I₂ / NaOH', topUnit: 'reactiveSite', width: 120 },
        { kind: 'masked', label: 'Positive or Negative?', subLabel: 'Check C4 acidity' },
      ],
      shortCaption: 'Inspect the doubly activated —CH₂— group between the two propionyl carbonyls.',
    },
    unlockedVisual: {
      kind: 'transformation',
      id: 'we-c2-4-3-unlocked',
      title: 'Central C4 Extrudes as 1 mol CHI₃↓ Leaving 2 mol EtCOONa',
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'EtCO', unit: 'backbone', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
            { text: 'CH₂*', unit: 'incoming', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
            { text: 'COEt', unit: 'backbone' },
          ],
          subLabel: 'pKₐ ≈ 9 active methylene',
        },
        { kind: 'arrow', top: 'Excess I₂ / NaOH', topUnit: 'reactiveSite', width: 112 },
        {
          kind: 'linear',
          segments: [
            { text: '2 EtCOONa', unit: 'reagent' },
            { text: ' + ', unit: 'backbone' },
            { text: '*CHI₃↓', unit: 'proton' },
          ],
          subLabel: 'Positive Iodoform Test',
        },
      ],
      shortCaption: 'Di-iodination of C4 triggers first acyl cleavage, then a 3rd iodination extrudes C4 as yellow CHI₃↓.',
    },
  },
};

/* ============================================================================
   MCQ SOLUTION VISUALS (69 PROBLEMS: c2-u4-q144-sol .. c2-u4-q212-sol)
   ============================================================================ */

const C2_U4_MCQ_VISUALS: Record<string, ChemVisualSpec> = {
  'c2-u4-q144-sol': {
    kind: 'transformation',
    id: 'c2-u4-q144-sol',
    title: 'Q144: Acetone Self-Aldol → Diacetone Alcohol → Mesityl Oxide',
    items: [
      { kind: 'linear', segments: [{ text: '2 CH₃COCH₃', unit: 'backbone' }], subLabel: 'α-H donor + acceptor' },
      { kind: 'arrow', top: 'Ba(OH)₂, Δ', bottom: '−H₂O (E1cB)', topHeat: true, topUnit: 'reagent', width: 110 },
      { kind: 'linear', segments: [{ text: 'Me₂C=CH—COMe', unit: 'reagent' }], subLabel: 'Mesityl oxide' },
    ],
    shortCaption: 'Two acetone molecules couple via β-hydroxyketone formation and E1cB dehydration into mesityl oxide.',
  },

  'c2-u4-q145-sol': {
    kind: 'transformation',
    id: 'c2-u4-q145-sol',
    title: 'Q145: Propanal Self-Aldol Condensation',
    items: [
      { kind: 'linear', segments: [{ text: '2 CH₃CH₂—CHO', unit: 'backbone' }] },
      { kind: 'arrow', top: 'NaOH, Δ', bottom: '−H₂O', topHeat: true, topUnit: 'reagent', width: 92 },
      { kind: 'linear', segments: [{ text: 'CH₃CH₂CH=C(Me)—CHO', unit: 'reagent' }], subLabel: '2-Methylpent-2-enal' },
    ],
    shortCaption: 'Propanal enolizes at α-C2 (putting the terminal methyl on C2 as a branch) to give 2-methylpent-2-enal.',
  },

  'c2-u4-q146-sol': {
    kind: 'transformation',
    id: 'c2-u4-q146-sol',
    title: 'Q146: Phenylacetaldehyde Self-Aldol Condensation',
    items: [
      { kind: 'linear', segments: [{ text: '2 PhCH₂—CHO', unit: 'backbone' }] },
      { kind: 'arrow', top: 'NaOH, Δ', bottom: '−H₂O', topHeat: true, topUnit: 'reagent', width: 92 },
      { kind: 'linear', segments: [{ text: 'PhCH₂CH=C(Ph)—CHO', unit: 'reagent' }], subLabel: '2,4-Diphenylbut-2-enal' },
    ],
    shortCaption: 'Benzylic α-CH₂ enolizes onto the aldehyde of a second PhCH₂CHO molecule to give 2,4-diphenylbut-2-enal.',
  },

  'c2-u4-q147-sol': {
    kind: 'transformation',
    id: 'c2-u4-q147-sol',
    title: 'Q147: Acetophenone Self-Aldol → Dypnone',
    items: [
      { kind: 'linear', segments: [{ text: '2 Ph—CO—CH₃', unit: 'backbone' }] },
      { kind: 'arrow', top: 'NaOH, Δ', bottom: '−H₂O', topHeat: true, topUnit: 'reagent', width: 92 },
      { kind: 'linear', segments: [{ text: 'PhCO—CH=C(Me)Ph', unit: 'reagent' }], subLabel: 'Dypnone' },
    ],
    shortCaption: 'Acetophenone dimerizes under base + heat to afford conjugated α,β-unsaturated enone dypnone.',
  },

  'c2-u4-q148-sol': {
    kind: 'compare',
    id: 'c2-u4-q148-sol',
    title: 'Q148: Butan-2-one Regioselective Self-Aldol Condensation',
    branches: [
      {
        id: 'q148-maj',
        title: 'Via Less Hindered α-CH₃ (C1)',
        verdict: 'favored',
        verdictLabel: 'Major Enone',
        items: [{ kind: 'linear', segments: [{ text: 'EtCOCH=C(Me)Et', unit: 'reagent' }] }],
        shortNote: '5-Methylhept-4-en-3-one forms cleanly from terminal methyl attack.',
      },
      {
        id: 'q148-min',
        title: 'Via Internal α-CH₂ (C3)',
        verdict: 'blocked',
        verdictLabel: 'Crowded TS',
        items: [{ kind: 'linear', segments: [{ text: 'MeCH=C(Me)CO...', unit: 'backbone' }] }],
        shortNote: 'Higher steric clash when attacking another ketone carbonyl.',
      },
    ],
    shortCaption: 'Butan-2-one enolizes at exposed α-CH₃ to yield 5-methylhept-4-en-3-one.',
  },

  'c2-u4-q149-sol': {
    kind: 'transformation',
    id: 'c2-u4-q149-sol',
    title: 'Q149: Butanal Self-Aldol Condensation',
    items: [
      { kind: 'linear', segments: [{ text: '2 Pr—CHO', unit: 'backbone' }] },
      { kind: 'arrow', top: 'NaOH, Δ', bottom: '−H₂O', topHeat: true, topUnit: 'reagent', width: 92 },
      { kind: 'linear', segments: [{ text: 'PrCH=C(Et)—CHO', unit: 'reagent' }], subLabel: '2-Ethylhex-2-enal' },
    ],
    shortCaption: 'Enolization at α-C2 leaves the ethyl side arm on C2, giving 2-ethylhex-2-enal after dehydration.',
  },

  'c2-u4-q150-sol': {
    kind: 'transformation',
    id: 'c2-u4-q150-sol',
    title: 'Q150: Cyclohexanone Self-Aldol → Exocyclic Enone',
    items: [
      {
        kind: 'ring',
        size: 6,
        substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' }],
        subLabel: '2 eq Cyclohexanone',
      },
      { kind: 'arrow', top: 'NaOH, Δ', bottom: '−H₂O', topHeat: true, topUnit: 'reagent', width: 88 },
      twoConnectedRingsSkeletal('cyclohexanone', '2-Cyclohexylidenecyclohexanone'),
    ],
    shortCaption: 'α-C2 of one cyclohexanone couples cleanly via C2=C1′ exocyclic double bond to a second ring.',
  },

  'c2-u4-q151-sol': {
    kind: 'transformation',
    id: 'c2-u4-q151-sol',
    title: 'Q151: 2-Indanone Self-Aldol Condensation (C1=C2′ Linkage)',
    items: [
      bicyclic56Benz('2-indanone', '2 eq 2-Indanone'),
      { kind: 'arrow', top: 'NaOH, Δ', bottom: 'C1→C2′ (−H₂O)', topHeat: true, topUnit: 'reagent', width: 108 },
      { kind: 'badge', title: 'C1=C2′ Enone Dimer', subtitle: 'Benzylic α-C1 attacks C2′=O', tone: 'teal' },
    ],
    shortCaption: 'Benzylic α-C1 of 2-indanone attacks C2′=O of a second molecule, forging a conjugated C1=C2′ dimer.',
  },

  'c2-u4-q152-sol': {
    kind: 'transformation',
    id: 'c2-u4-q152-sol',
    title: 'Q152: 1-Indanone Self-Aldol Condensation (C2=C1′ Linkage)',
    items: [
      bicyclic56Benz('1-indanone', '2 eq 1-Indanone'),
      { kind: 'arrow', top: 'NaOH, Δ', bottom: 'C2→C1′ (−H₂O)', topHeat: true, topUnit: 'reagent', width: 108 },
      { kind: 'badge', title: 'C2=C1′ Enone Dimer', subtitle: 'Only C2 bears α-H', tone: 'teal' },
    ],
    shortCaption: '1-Indanone has α-protons exclusively at C2, so condensation forges the conjugated C2=C1′ dimer.',
  },

  'c2-u4-q153-sol': {
    kind: 'compare',
    id: 'c2-u4-q153-sol',
    title: 'Q153: 2-Methylcyclopentanone Condenses Through Unhindered C5',
    branches: [
      {
        id: 'q153-c5',
        title: 'α-C5 (—CH₂—) Enolate',
        verdict: 'favored',
        verdictLabel: 'Dehydrates Cleanly ✓',
        items: [twoConnectedRingsSkeletal('2me-cyclopentanone', 'C5=C1′ Product')],
        shortNote: 'Less hindered C5 also retains a 2nd α-H required for E1cB.',
      },
      {
        id: 'q153-c2',
        title: 'α-C2 (—CHMe—) Enolate',
        verdict: 'blocked',
        verdictLabel: 'No 2nd H + Crowded ✕',
        items: [{ kind: 'badge', title: '3° Carbanion Site', subtitle: 'Cannot dehydrate', tone: 'crimson' }],
        shortNote: 'Tertiary α-C2 lacks a second H needed to form the conjugated C=C.',
      },
    ],
    shortCaption: 'Sterics and E1cB elimination both select unhindered C5 to yield 5-(2-methylcyclopentylidene)-2-methylcyclopentan-1-one.',
  },

  'c2-u4-q154-sol': {
    kind: 'transformation',
    id: 'c2-u4-q154-sol',
    title: 'Q154: Crotonaldehyde Vinylogous Self-Aldol (γ-CH₃ Activation)',
    items: [
      { kind: 'linear', segments: [{ text: '2 CH₃', unit: 'incoming', bondAfter: 'single' }, { text: 'CH=CH—CHO', unit: 'reagent' }] },
      { kind: 'arrow', top: 'NaOH, Δ', bottom: 'Vinylogous γ-H', topHeat: true, topUnit: 'incoming', width: 108 },
      { kind: 'linear', segments: [{ text: 'CH₃—(CH=CH)₃—CHO', unit: 'reagent' }], subLabel: 'Conjugated Polyenal' },
    ],
    shortCaption: 'Resonance relays acidity to γ-CH₃, allowing head-to-tail condensation into the extended trienal.',
  },

  'c2-u4-q155-sol': {
    kind: 'transformation',
    id: 'c2-u4-q155-sol',
    title: 'Q155: Retro-Aldol Cleavage of Diacetone Alcohol',
    items: [
      { kind: 'linear', segments: [{ text: 'MeCOCH₂', unit: 'incoming', bondAfter: 'cleave', bondUnit: 'reactiveSite' }, { text: 'C(OH)Me₂', unit: 'reactiveSite' }] },
      { kind: 'arrow', top: 'NaOH / Retro-Aldol', topUnit: 'reactiveSite', width: 112 },
      { kind: 'linear', segments: [{ text: '2 Me—CO—Me', unit: 'reagent' }], subLabel: '2 eq Acetone' },
    ],
    shortCaption: 'Slicing C2—C3 splits diacetone alcohol cleanly into two identical equivalents of acetone.',
  },

  'c2-u4-q156-sol': {
    kind: 'transformation',
    id: 'c2-u4-q156-sol',
    title: 'Q156: Retro-Aldol of 3-Hydroxy-3-methyl-1-phenylbutan-1-one',
    items: [
      { kind: 'linear', segments: [{ text: 'PhCOCH₂', unit: 'incoming', bondAfter: 'cleave', bondUnit: 'reactiveSite' }, { text: 'C(OH)Me₂', unit: 'reactiveSite' }] },
      { kind: 'arrow', top: 'Retro-Aldol', topUnit: 'reactiveSite', width: 92 },
      { kind: 'linear', segments: [{ text: 'PhCOMe', unit: 'reagent' }, { text: ' + ', unit: 'backbone' }, { text: 'Me₂CO', unit: 'incoming' }] },
    ],
    shortCaption: 'Cleaving C2—C3 recovers acetophenone (donor side) and acetone (β-OH acceptor side).',
  },

  'c2-u4-q157-sol': {
    kind: 'transformation',
    id: 'c2-u4-q157-sol',
    title: 'Q157: Retro-Aldol Ring-Opening of 3-Hydroxy-3-methylcyclohexanone',
    items: [
      {
        kind: 'ring',
        size: 6,
        cleaveEdges: [1],
        substituents: [
          { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
          { vertex: 2, label: 'OH', angleOffsetDeg: -22, unit: 'reactiveSite' },
          { vertex: 2, label: 'Me', angleOffsetDeg: 22, unit: 'incoming' },
        ],
      },
      { kind: 'arrow', top: 'Retro-Aldol', bottom: 'Cleaves C2—C3', topUnit: 'reactiveSite', width: 102 },
      { kind: 'linear', segments: [{ text: 'MeCO—(CH₂)₃—COMe', unit: 'reagent' }], subLabel: 'Heptane-2,6-dione' },
    ],
    shortCaption: 'Slicing C2—C3 unfolds the 6-membered β-hydroxy ketone cleanly into linear heptane-2,6-dione.',
  },

  'c2-u4-q158-sol': {
    kind: 'transformation',
    id: 'c2-u4-q158-sol',
    title: 'Q158: Hydrate & Retro-Aldol Cleavage of Crotonaldehyde',
    items: [
      { kind: 'linear', segments: [{ text: 'Me—CH=CH—CHO', unit: 'backbone' }] },
      { kind: 'arrow', top: '+H₂O → Retro-Aldol', topUnit: 'reactiveSite', width: 118 },
      { kind: 'linear', segments: [{ text: '2 CH₃—CHO', unit: 'reagent' }], subLabel: 'Acetaldehyde' },
    ],
    shortCaption: 'Conjugate hydration converts but-2-enal to 3-hydroxybutanal, which splits into 2 equivalents of CH₃CHO.',
  },

  'c2-u4-q159-sol': {
    kind: 'transformation',
    id: 'c2-u4-q159-sol',
    title: 'Q159: Retro-Aldol Cleavage of 3-Hydroxy-2,4-diphenylbutanal',
    items: [
      { kind: 'linear', segments: [{ text: 'PhCH₂CH(OH)', unit: 'reactiveSite', bondAfter: 'cleave', bondUnit: 'reactiveSite' }, { text: 'CH(Ph)CHO', unit: 'incoming' }] },
      { kind: 'arrow', top: 'Retro-Aldol', topUnit: 'reactiveSite', width: 92 },
      { kind: 'linear', segments: [{ text: '2 PhCH₂—CHO', unit: 'reagent' }], subLabel: '2 eq Phenylacetaldehyde' },
    ],
    shortCaption: 'Cutting C2—C3 returns both fragments to identical phenylacetaldehyde (PhCH₂CHO) monomers.',
  },

  'c2-u4-q160-sol': {
    kind: 'mechanism',
    id: 'c2-u4-q160-sol',
    title: 'Q160: 4-Oxopentanal Intramolecular Closure (P → Cyclopent-2-en-1-one)',
    rows: [
      {
        id: 'q160-r1',
        stepNumber: 1,
        title: 'Dilute NaOH Drives 5-Membered Aldol Addition (Intermediate P)',
        items: [
          { kind: 'linear', segments: [{ text: 'MeCO—(CH₂)₂—CHO', unit: 'backbone' }] },
          { kind: 'arrow', top: 'NaOH', topUnit: 'reagent', width: 68 },
          {
            kind: 'ring',
            size: 5,
            substituents: [
              { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
              { vertex: 2, label: 'OH', unit: 'reactiveSite' },
            ],
            subLabel: 'Aldol P',
          },
        ],
        shortCaption: 'Terminal C1 attacks the more electrophilic —CHO carbon to close 3-hydroxycyclopentan-1-one (P).',
      },
      {
        id: 'q160-r2',
        stepNumber: 2,
        title: 'Acid Dehydration Eliminates Water → Cyclopent-2-en-1-one',
        items: [
          { kind: 'ring', size: 5, substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' }, { vertex: 2, label: 'OH', unit: 'reactiveSite' }] },
          { kind: 'arrow', top: 'H₂SO₄, Δ', topHeat: true, topUnit: 'proton', width: 88 },
          { kind: 'ring', size: 5, doubleEdges: [1], substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' }], subLabel: 'Cyclopent-2-en-1-one' },
        ],
        shortCaption: 'Acidic dehydration forges the conjugated C2=C3 double bond of cyclopent-2-en-1-one.',
      },
    ],
  },

  'c2-u4-q161-sol': {
    kind: 'transformation',
    id: 'c2-u4-q161-sol',
    title: 'Q161: Heptane-2,6-dione 6-Ring Aldol Closure',
    items: [
      { kind: 'linear', segments: [{ text: 'MeCO—(CH₂)₃—COMe', unit: 'backbone' }] },
      { kind: 'arrow', top: 'NaOH, Δ', bottom: 'C1 → C6 (6-ring)', topHeat: true, topUnit: 'reagent', width: 108 },
      {
        kind: 'ring',
        size: 6,
        doubleEdges: [1],
        substituents: [
          { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
          { vertex: 2, label: 'Me', unit: 'incoming' },
        ],
        subLabel: '3-Me-cyclohex-2-en-1-one',
      },
    ],
    shortCaption: 'C1 enolate attacks C6=O across a 6-atom span (beating 4-ring C3 attack) to build 3-methylcyclohex-2-en-1-one.',
  },

  'c2-u4-q162-sol': {
    kind: 'compare',
    id: 'c2-u4-q162-sol',
    title: 'Q162: Octane-2,7-dione Favors 5-Membered Ring Over 7-Membered Ring',
    branches: [
      {
        id: 'q162-c3',
        title: 'Internal C3 → C7=O',
        verdict: 'favored',
        verdictLabel: '5-Ring Enone ✓',
        items: [{ kind: 'ring', size: 5, doubleEdges: [1], substituents: [{ vertex: 1, label: 'COMe', unit: 'reactiveSite' }, { vertex: 2, label: 'Me', unit: 'incoming' }] }],
        shortNote: '1-(2-Methylcyclopent-1-en-1-yl)ethan-1-one is favored kinetically & thermodynamically.',
      },
      {
        id: 'q162-c1',
        title: 'Terminal C1 → C7=O',
        verdict: 'blocked',
        verdictLabel: '7-Ring Skipped ✕',
        items: [{ kind: 'badge', title: '7-Membered Ring', subtitle: 'Too much ring strain/entropy', tone: 'crimson' }],
        shortNote: 'Fails to compete with fast 5-exo-trig closure.',
      },
    ],
    shortCaption: 'Deprotonation at internal C3 gives the stable 5-membered cyclopentenyl methyl ketone.',
  },

  'c2-u4-q163-sol': {
    kind: 'mechanism',
    id: 'c2-u4-q163-sol',
    title: 'Q163: 1-Methylcyclopentene Ozonolysis → 5-Oxohexanal → Cyclohexenone',
    rows: [
      {
        id: 'q163-r1',
        stepNumber: 1,
        title: 'O₃ / Zn, H₂O Unzips the 5-Ring Alkene',
        items: [
          { kind: 'ring', size: 5, doubleEdges: [1], cleaveEdges: [1], substituents: [{ vertex: 1, label: 'Me', unit: 'incoming' }] },
          { kind: 'arrow', top: 'O₃ / Zn, H₂O', topUnit: 'reactiveSite', width: 92 },
          { kind: 'linear', segments: [{ text: 'MeCO—(CH₂)₃—CHO', unit: 'reagent' }], subLabel: '5-Oxohexanal' },
        ],
        shortCaption: 'Reductive cleavage places a ketone at one end (MeCO—) and an aldehyde (—CHO) at the other.',
      },
      {
        id: 'q163-r2',
        stepNumber: 2,
        title: 'Terminal Methyl Enolizes to Close Cyclohex-2-en-1-one',
        items: [
          { kind: 'linear', segments: [{ text: '⁻CH₂CO—(CH₂)₃—CHO', unit: 'incoming' }] },
          { kind: 'arrow', top: 'NaOH, Δ', bottom: '6-ring', topHeat: true, topUnit: 'reagent', width: 90 },
          { kind: 'ring', size: 6, doubleEdges: [1], substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' }], subLabel: 'Cyclohex-2-en-1-one' },
        ],
        shortCaption: '6-Membered closure onto —CHO outperforms 4-membered closure onto —COMe.',
      },
    ],
  },

  'c2-u4-q164-sol': {
    kind: 'mechanism',
    id: 'c2-u4-q164-sol',
    title: 'Q164: 1,2-Dihydronaphthalene Ozonolysis → 1H-Indene-2-carbaldehyde',
    rows: [
      {
        id: 'q164-r1',
        stepNumber: 1,
        title: 'O₃ / Zn Opens the Styrenic C=C into a 6-Atom Keto/Dialdehyde Chain',
        items: [
          bicyclic56Benz('1-2-dhn', '1,2-Dihydronaphthalene'),
          { kind: 'arrow', top: 'O₃ / Zn', topUnit: 'reactiveSite', width: 78 },
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 1, label: 'CHO', unit: 'reactiveSite' }, { vertex: 2, label: '(CH₂)₂CHO', unit: 'incoming' }] },
        ],
        shortCaption: 'Cleaving the C3=C4 alkene yields o-(3-oxopropyl)benzaldehyde.',
      },
      {
        id: 'q164-r2',
        stepNumber: 2,
        title: 'Aliphatic α-CH₂ Attacks Aryl —CHO to Form 5-Membered Indene Carbaldehyde',
        items: [
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 1, label: 'CHO', unit: 'reactiveSite' }, { vertex: 2, label: 'CH₂CH⁻CHO', unit: 'incoming' }] },
          { kind: 'arrow', top: 'OH⁻, Δ', bottom: '5-ring', topHeat: true, topUnit: 'reagent', width: 84 },
          bicyclic56Benz('indene-cho', '1H-Indene-2-CHO'),
        ],
        shortCaption: 'Only the aliphatic side chain possesses α-H, contracting the ring neatly into 1H-indene-2-carbaldehyde.',
      },
    ],
  },

  'c2-u4-q165-sol': {
    kind: 'transformation',
    id: 'c2-u4-q165-sol',
    title: 'Q165: Robinson Annulation Ring Closure to 6,6-Fused Octalone',
    items: [
      {
        kind: 'ring',
        size: 6,
        substituents: [
          { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
          { vertex: 1, label: 'CH₂CH₂COMe', unit: 'incoming' },
        ],
      },
      { kind: 'arrow', top: 'NaOH, Δ', bottom: '−H₂O (6-ring)', topHeat: true, topUnit: 'reagent', width: 108 },
      bicyclicFusedEnone('6-6', 'Octalone (6,6-Fused)'),
    ],
    shortCaption: 'The terminal methyl of the 3-oxobutyl chain attacks cyclohexanone C=O to close the 6,6-fused octalone.',
  },

  'c2-u4-q166-sol': {
    kind: 'transformation',
    id: 'c2-u4-q166-sol',
    title: 'Q166: 5,5-Fused Bicyclic Aldol Closure Bearing Exocyclic —COCH₃',
    items: [
      {
        kind: 'ring',
        size: 5,
        substituents: [
          { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
          { vertex: 1, label: 'CH₂CH₂COMe', unit: 'incoming' },
        ],
      },
      { kind: 'arrow', top: 'NaOH, Δ', bottom: 'Side α-CH₂ → C1=O', topHeat: true, topUnit: 'reagent', width: 120 },
      bicyclicFusedEnone('5-5', '5,5-Enone (exo-COMe)'),
    ],
    shortCaption: 'Side-chain α-CH₂ attacks the cyclopentanone C=O to form a strain-free 5,5-fused enone (Bredt-safe).',
  },

  'c2-u4-q167-sol': {
    kind: 'transformation',
    id: 'c2-u4-q167-sol',
    title: 'Q167: CH₃CHO + HCHO (1 : 1) → Acrolein',
    items: [
      { kind: 'linear', segments: [{ text: 'CH₃CHO + HCHO', unit: 'backbone' }], subLabel: '1 : 1 ratio' },
      { kind: 'arrow', top: 'NaOH, Δ', bottom: '−H₂O', topHeat: true, topUnit: 'reagent', width: 92 },
      { kind: 'linear', segments: [{ text: 'CH₂=CH—CHO', unit: 'reagent' }], subLabel: 'Acrolein' },
    ],
    shortCaption: 'One hydroxymethylation adds —CH₂OH at C2, then heating dehydrates it cleanly into acrolein.',
  },

  'c2-u4-q168-sol': {
    kind: 'transformation',
    id: 'c2-u4-q168-sol',
    title: 'Q168: CH₃CHO + 2 HCHO (1 : 2) → 2-(Hydroxymethyl)acrolein',
    items: [
      { kind: 'linear', segments: [{ text: 'CH₃CHO + 2 HCHO', unit: 'backbone' }], subLabel: '1 : 2 ratio' },
      { kind: 'arrow', top: 'NaOH, Δ', bottom: '1 α-H remains', topHeat: true, topUnit: 'reagent', width: 108 },
      { kind: 'linear', segments: [{ text: 'CH₂=C(CH₂OH)—CHO', unit: 'reagent' }], subLabel: 'α-CH₂OH-Acrolein' },
    ],
    shortCaption: 'Two α-H substitutions leave one α-H on C2, permitting E1cB elimination of one —OH group.',
  },

  'c2-u4-q169-sol': {
    kind: 'transformation',
    id: 'c2-u4-q169-sol',
    title: 'Q169: CH₃CHO + 3 HCHO (1 : 3) → Tris(hydroxymethyl)acetaldehyde',
    items: [
      { kind: 'linear', segments: [{ text: 'CH₃CHO + 3 HCHO', unit: 'backbone' }], subLabel: '1 : 3 ratio' },
      { kind: 'arrow', top: 'NaOH', bottom: '0 α-H left', topUnit: 'reagent', width: 96 },
      { kind: 'linear', segments: [{ text: '(HOCH₂)₃C—CHO', unit: 'reagent' }], subLabel: 'Cannot dehydrate' },
    ],
    shortCaption: 'Replacing all three α-protons leaves zero α-H on C2, stopping cleanly at the triol without dehydration.',
  },

  'c2-u4-q170-sol': {
    kind: 'transformation',
    id: 'c2-u4-q170-sol',
    title: 'Q170: Claisen–Schmidt Double Condensation → Dibenzalacetone',
    items: [
      { kind: 'linear', segments: [{ text: '2 PhCHO + Acetone', unit: 'backbone' }] },
      { kind: 'arrow', top: 'NaOH, Δ', bottom: '−2 H₂O', topHeat: true, topUnit: 'reagent', width: 96 },
      { kind: 'linear', segments: [{ text: 'PhCH=CH—CO—CH=CHPh', unit: 'reagent' }], subLabel: 'Dibenzalacetone' },
    ],
    shortCaption: 'Two equivalents of non-enolizable PhCHO condense cleanly onto both α-methyl arms of acetone.',
  },

  'c2-u4-q171-sol': {
    kind: 'transformation',
    id: 'c2-u4-q171-sol',
    title: 'Q171: PhCHO + Propanal → α-Methylcinnamaldehyde',
    items: [
      { kind: 'linear', segments: [{ text: 'PhCHO + CH₃CH₂CHO', unit: 'backbone' }] },
      { kind: 'arrow', top: 'NaOH, Δ', bottom: '−H₂O', topHeat: true, topUnit: 'reagent', width: 92 },
      { kind: 'linear', segments: [{ text: 'PhCH=C(Me)—CHO', unit: 'reagent' }], subLabel: 'α-Methylcinnamaldehyde' },
    ],
    shortCaption: 'Propanal enolizes at α-C2 (leaving —CH₃ branched) and condenses onto PhCHO.',
  },

  'c2-u4-q172-sol': {
    kind: 'transformation',
    id: 'c2-u4-q172-sol',
    title: 'Q172: Acetophenone + Formaldehyde → Phenyl Vinyl Ketone',
    items: [
      { kind: 'linear', segments: [{ text: 'PhCOCH₃ + HCHO', unit: 'backbone' }] },
      { kind: 'arrow', top: 'NaOH, Δ', bottom: '−H₂O', topHeat: true, topUnit: 'reagent', width: 92 },
      { kind: 'linear', segments: [{ text: 'PhCO—CH=CH₂', unit: 'reagent' }], subLabel: 'Phenyl vinyl ketone' },
    ],
    shortCaption: 'Acetophenone enolate attacks HCHO and dehydrates smoothly into conjugated phenyl vinyl ketone.',
  },

  'c2-u4-q173-sol': {
    kind: 'compare',
    id: 'c2-u4-q173-sol',
    title: 'Q173: Acetophenone + CH₃CHO Priority (RDS Electrophilicity)',
    branches: [
      {
        id: 'q173-win',
        title: 'PhCOCH₂⁻ Attacks CH₃CHO',
        verdict: 'favored',
        verdictLabel: 'Major ✓',
        items: [{ kind: 'linear', segments: [{ text: 'PhCO—CH=CH—Me', unit: 'reagent' }] }],
        shortNote: 'Aldehyde CH₃CHO accepts nucleophilic attack vastly faster than a ketone.',
      },
      {
        id: 'q173-lose',
        title: '⁻CH₂CHO Attacks PhCOCH₃',
        verdict: 'blocked',
        verdictLabel: 'Minor / Slow ✕',
        items: [{ kind: 'linear', segments: [{ text: 'Ph(Me)C=CH—CHO', unit: 'backbone' }] }],
        shortNote: 'Sterically hindered, resonance-deactivated ketone carbonyl is bypassed.',
      },
    ],
    shortCaption: 'When both partners carry α-H, the less hindered aldehyde always serves as the electrophile in the RDS.',
  },

  'c2-u4-q174-sol': {
    kind: 'transformation',
    id: 'c2-u4-q174-sol',
    title: 'Q174: Henry Condensation (CH₃NO₂ + HCHO, 1 : 1)',
    items: [
      { kind: 'linear', segments: [{ text: 'CH₃NO₂ + HCHO', unit: 'backbone' }] },
      { kind: 'arrow', top: 'NaOH, Δ', bottom: '−H₂O', topHeat: true, topUnit: 'reagent', width: 92 },
      { kind: 'linear', segments: [{ text: 'CH₂=CH—NO₂', unit: 'reagent' }], subLabel: 'Nitroethene' },
    ],
    shortCaption: 'Base generates ⁻CH₂NO₂ (pKₐ ≈ 10) to attack HCHO; heating eliminates water to yield nitroethene.',
  },

  'c2-u4-q175-sol': {
    kind: 'transformation',
    id: 'c2-u4-q175-sol',
    title: 'Q175: Triple Henry Reaction (CH₃NO₂ + 3 HCHO)',
    items: [
      { kind: 'linear', segments: [{ text: 'CH₃NO₂ + 3 HCHO', unit: 'backbone' }] },
      { kind: 'arrow', top: 'NaOH', bottom: 'No α-H remains', topUnit: 'reagent', width: 102 },
      { kind: 'linear', segments: [{ text: '(HOCH₂)₃C—NO₂', unit: 'reagent' }], subLabel: 'Tris(hydroxymethyl)nitromethane' },
    ],
    shortCaption: 'Three consecutive additions replace every α-proton on CH₃NO₂, leaving no H for dehydration.',
  },

  'c2-u4-q176-sol': {
    kind: 'transformation',
    id: 'c2-u4-q176-sol',
    title: 'Q176: Nitrile Alpha-Condensation (CH₃CN + HCHO)',
    items: [
      { kind: 'linear', segments: [{ text: 'CH₃CN + HCHO', unit: 'backbone' }] },
      { kind: 'arrow', top: 'NaOH, Δ', bottom: '−H₂O', topHeat: true, topUnit: 'reagent', width: 92 },
      { kind: 'linear', segments: [{ text: 'CH₂=CH—CN', unit: 'reagent' }], subLabel: 'Acrylonitrile' },
    ],
    shortCaption: 'Deprotonated ⁻CH₂—CN attacks formaldehyde and dehydrates upon heating into acrylonitrile.',
  },

  'c2-u4-q177-sol': {
    kind: 'mechanism',
    id: 'c2-u4-q177-sol',
    title: 'Q177: Reconstruct Alkene P via Retro-Aldol + Reverse Ozonolysis',
    rows: [
      {
        id: 'q177-r1',
        stepNumber: 1,
        title: 'Retro-Aldol Cleaves Enone → Acetophenone (Q) + Acetone (R)',
        items: [
          { kind: 'linear', segments: [{ text: 'PhCOCH=C(Me)₂', unit: 'reactiveSite' }] },
          { kind: 'arrow', top: 'Retro-Aldol', topUnit: 'reactiveSite', width: 92 },
          { kind: 'linear', segments: [{ text: 'PhCOMe', unit: 'reagent' }, { text: ' + ', unit: 'backbone' }, { text: 'Me₂CO', unit: 'incoming' }] },
        ],
        shortCaption: 'Hydrating and cutting the C=C bond splits the mixed enone into Q and R.',
      },
      {
        id: 'q177-r2',
        stepNumber: 2,
        title: 'Stitch Carbonyl Carbons Back Together to Recover Alkene P',
        items: [
          { kind: 'linear', segments: [{ text: 'Ph(Me)C=O + O=CMe₂', unit: 'backbone' }] },
          { kind: 'arrow', top: 'Reverse O₃', topUnit: 'reagent', width: 88 },
          { kind: 'alkene', tl: { text: 'Ph', unit: 'reagent' }, bl: { text: 'Me', unit: 'backbone' }, tr: { text: 'Me', unit: 'incoming' }, br: { text: 'Me', unit: 'incoming' }, subLabel: '2-Me-3-Ph-but-2-ene (P)' },
        ],
        shortCaption: 'Joining the carbonyls recovers tetrasubstituted alkene P cleanly.',
      },
    ],
  },

  'c2-u4-q178-sol': {
    kind: 'mechanism',
    id: 'c2-u4-q178-sol',
    title: 'Q178: 2-Acetylcyclopropanol Ring-Opening → Cyclopent-2-en-1-one',
    rows: [
      {
        id: 'q178-r1',
        stepNumber: 1,
        title: 'Deprotonated Cyclopropanolate Relieves Strain → 4-Oxopentanal',
        items: [
          { kind: 'ring', size: 3, cleaveEdges: [0], substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }, { vertex: 1, label: 'COMe', unit: 'reagent' }] },
          { kind: 'arrow', top: 'NaOH', topUnit: 'reagent', width: 68 },
          { kind: 'linear', segments: [{ text: 'MeCO—(CH₂)₂—CHO', unit: 'reagent' }] },
        ],
        shortCaption: 'Strain relief pops C1—C2 open into the linear 1,4-keto-aldehyde.',
      },
      {
        id: 'q178-r2',
        stepNumber: 2,
        title: 'Intramolecular 5-Ring Aldol Closure → Cyclopent-2-en-1-one',
        items: [
          { kind: 'linear', segments: [{ text: 'MeCO—(CH₂)₂—CHO', unit: 'reagent' }] },
          { kind: 'arrow', top: 'NaOH, Δ', topHeat: true, topUnit: 'incoming', width: 84 },
          { kind: 'ring', size: 5, doubleEdges: [1], substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' }], subLabel: 'Cyclopent-2-en-1-one' },
        ],
        shortCaption: 'Terminal C5 enolate closes a 5-membered ring onto —CHO and dehydrates.',
      },
    ],
  },

  'c2-u4-q179-sol': {
    kind: 'transformation',
    id: 'c2-u4-q179-sol',
    title: 'Q179: Isobutyraldehyde + HCHO Stops at β-Hydroxy Aldehyde',
    items: [
      { kind: 'linear', segments: [{ text: 'Me₂CH—CHO + HCHO', unit: 'backbone' }] },
      { kind: 'arrow', top: 'NaOH, Δ', bottom: '0 α-H left in aldol', topUnit: 'reagent', width: 118 },
      { kind: 'linear', segments: [{ text: 'HOCH₂—C(Me)₂—CHO', unit: 'reagent' }], subLabel: 'No E1cB dehydration' },
    ],
    shortCaption: 'Because isobutyraldehyde has only 1 α-H, the cross-aldol product has zero α-H and cannot dehydrate.',
  },

  'c2-u4-q180-sol': {
    kind: 'transformation',
    id: 'c2-u4-q180-sol',
    title: 'Q180: Three-Way Mixture (CH₃CHO + HCHO + PhCHO)',
    items: [
      { kind: 'linear', segments: [{ text: 'CH₃CHO (P) + HCHO (Q)', unit: 'reagent' }], subLabel: 'PhCHO waits' },
      { kind: 'arrow', top: 'NaOH, Δ', topHeat: true, topUnit: 'reagent', width: 92 },
      { kind: 'linear', segments: [{ text: 'CH₂=CH—CHO', unit: 'incoming' }], subLabel: 'Acrolein' },
    ],
    shortCaption: 'Only CH₃CHO has α-H, and its enolate selectively attacks the more electrophilic HCHO over PhCHO.',
  },

  'c2-u4-q181-sol': {
    kind: 'transformation',
    id: 'c2-u4-q181-sol',
    title: 'Q181: Three-Way Mixture (CH₃CHO + HCHO + Acetone)',
    items: [
      { kind: 'linear', segments: [{ text: 'CH₃CHO + HCHO', unit: 'reagent' }], subLabel: 'Acetone less acidic' },
      { kind: 'arrow', top: 'NaOH, Δ', topHeat: true, topUnit: 'reagent', width: 92 },
      { kind: 'linear', segments: [{ text: 'CH₂=CH—CHO', unit: 'incoming' }], subLabel: 'Acrolein' },
    ],
    shortCaption: 'Aldehyde CH₃CHO enolizes faster than acetone and attacks top electrophile HCHO to yield acrolein.',
  },

  'c2-u4-q182-sol': {
    kind: 'mechanism',
    id: 'c2-u4-q182-sol',
    title: 'Q182: 3-Hydroxycycloheptanone → 6-Oxoheptanal → Acetylcyclopentene',
    rows: [
      {
        id: 'q182-r1',
        stepNumber: 1,
        title: 'Retro-Aldol Cleaves C2—C3 to Yield Linear 6-Oxoheptanal (P)',
        items: [
          { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' }, { vertex: 2, label: 'OH', unit: 'reactiveSite' }], subLabel: '7-ring β-OH ketone' },
          { kind: 'arrow', top: 'OH⁻', topUnit: 'reagent', width: 64 },
          { kind: 'linear', segments: [{ text: 'MeCO—(CH₂)₄—CHO', unit: 'reagent' }], subLabel: 'P: 6-Oxoheptanal' },
        ],
        shortCaption: 'Ring opening transforms the 7-membered aldol cleanly into 6-oxoheptanal (P).',
      },
      {
        id: 'q182-r2',
        stepNumber: 2,
        title: 'Internal C5 Enolate Closes Strain-Free 5-Membered Ring onto —CHO',
        items: [
          { kind: 'linear', segments: [{ text: 'MeCO—CH⁻—(CH₂)₃—CHO', unit: 'incoming' }] },
          { kind: 'arrow', top: 'Intra-Aldol, Δ', topHeat: true, topUnit: 'incoming', width: 102 },
          { kind: 'ring', size: 5, doubleEdges: [1], substituents: [{ vertex: 1, label: 'COMe', unit: 'reactiveSite' }], subLabel: '1-Acetylcyclopentene' },
        ],
        shortCaption: 'Re-aldolization builds the favored 5-ring thermodynamic sink, 1-(cyclopent-1-en-1-yl)ethanone.',
      },
    ],
  },

  'c2-u4-q183-sol': {
    kind: 'transformation',
    id: 'c2-u4-q183-sol',
    title: 'Q183: Cyclodecane-1,6-dione Transannular 5,7-Bicyclic Closure',
    items: [
      { kind: 'badge', title: 'Cyclodecane-1,6-dione', subtitle: '10-membered ring', tone: 'neutral' },
      { kind: 'arrow', top: 'NaOH, Δ', bottom: 'α-C2 → C6=O', topHeat: true, topUnit: 'reagent', width: 106 },
      bicyclicFusedEnone('5-7', '5,7-Fused Enone'),
    ],
    shortCaption: 'Transannular attack from C2 onto C6=O stitches the 10-ring across the middle into a conjugated 5,7-bicyclic enone.',
  },

  'c2-u4-q184-sol': {
    kind: 'transformation',
    id: 'c2-u4-q184-sol',
    title: 'Q184: Acetone + Br₂ / NaOH → Bromoform + Sodium Acetate',
    items: [
      { kind: 'linear', segments: [{ text: 'CH₃CO—', unit: 'backbone' }, { text: 'CH₃', unit: 'incoming' }] },
      { kind: 'arrow', top: '3 Br₂ / 4 NaOH', topUnit: 'reactiveSite', width: 106 },
      { kind: 'linear', segments: [{ text: 'CH₃COONa', unit: 'reagent' }, { text: ' + ', unit: 'backbone' }, { text: 'CHBr₃', unit: 'proton' }] },
    ],
    shortCaption: 'Exhaustive bromination forms MeCOCBr₃, which NaOH cleaves to sodium acetate + bromoform.',
  },

  'c2-u4-q185-sol': {
    kind: 'transformation',
    id: 'c2-u4-q185-sol',
    title: 'Q185: Butan-2-one + NaOI → Sodium Propanoate + CHI₃↓',
    items: [
      { kind: 'linear', segments: [{ text: 'EtCO—', unit: 'backbone' }, { text: 'CH₃', unit: 'incoming' }] },
      { kind: 'arrow', top: 'NaOI (I₂/NaOH)', topUnit: 'reactiveSite', width: 108 },
      { kind: 'linear', segments: [{ text: 'EtCOONa', unit: 'reagent' }, { text: ' + ', unit: 'backbone' }, { text: 'CHI₃↓', unit: 'proton' }] },
    ],
    shortCaption: 'The α-methyl exits cleanly as yellow CHI₃↓ while the three-carbon propionyl fragment forms EtCOONa.',
  },

  'c2-u4-q186-sol': {
    kind: 'transformation',
    id: 'c2-u4-q186-sol',
    title: 'Q186: Acetaldehyde + NaOI → Sodium Formate + CHI₃↓',
    items: [
      { kind: 'linear', segments: [{ text: 'H—CO—', unit: 'backbone' }, { text: 'CH₃', unit: 'incoming' }] },
      { kind: 'arrow', top: 'I₂ / NaOH', topUnit: 'reactiveSite', width: 92 },
      { kind: 'linear', segments: [{ text: 'HCOONa', unit: 'reagent' }, { text: ' + ', unit: 'backbone' }, { text: 'CHI₃↓', unit: 'proton' }] },
    ],
    shortCaption: 'Acetaldehyde is the sole aldehyde passing the haloform test, yielding HCOONa + yellow CHI₃↓.',
  },

  'c2-u4-q187-sol': {
    kind: 'transformation',
    id: 'c2-u4-q187-sol',
    title: 'Q187: Propanal Lacks CH₃—CO— → Negative Haloform Test',
    items: [
      { kind: 'linear', segments: [{ text: 'CH₃CH₂—CHO', unit: 'backbone' }] },
      { kind: 'arrow', style: 'no-reaction', top: 'I₂ / NaOH', bottom: 'No haloform', topUnit: 'reactiveSite', width: 104 },
      { kind: 'badge', title: 'No CHI₃ Forms', subtitle: 'May undergo aldol', tone: 'crimson' },
    ],
    shortCaption: 'Propanal has no CH₃—CO— or CH₃—CH(OH)— motif, so it gives zero iodoform precipitate.',
  },

  'c2-u4-q188-sol': {
    kind: 'transformation',
    id: 'c2-u4-q188-sol',
    title: 'Q188: Acetophenone + NaOI → Sodium Benzoate + CHI₃↓',
    items: [
      { kind: 'linear', segments: [{ text: 'PhCO—', unit: 'backbone' }, { text: 'CH₃', unit: 'incoming' }] },
      { kind: 'arrow', top: 'I₂ / NaOH', topUnit: 'reactiveSite', width: 92 },
      { kind: 'linear', segments: [{ text: 'PhCOONa', unit: 'reagent' }, { text: ' + ', unit: 'backbone' }, { text: 'CHI₃↓', unit: 'proton' }] },
    ],
    shortCaption: 'Aromatic methyl ketone PhCOCH₃ cleaves cleanly to PhCOONa + yellow CHI₃↓.',
  },

  'c2-u4-q189-sol': {
    kind: 'compare',
    id: 'c2-u4-q189-sol',
    title: 'Q189: Chloroacetone + NaOCl — Inductive −I Selects —CH₂Cl Over —CH₃',
    branches: [
      {
        id: 'q189-cl',
        title: 'Activated —CH₂Cl Carbon',
        verdict: 'favored',
        verdictLabel: 'Forms CHCl₃ + MeCOONa ✓',
        items: [{ kind: 'linear', segments: [{ text: 'MeCO—CCl₃', unit: 'reactiveSite' }, { text: ' → MeCOONa + CHCl₃', unit: 'reagent' }] }],
        shortNote: '−I withdrawal by Cl makes —CH₂Cl vastly more acidic than —CH₃.',
      },
      {
        id: 'q189-me',
        title: 'Unactivated —CH₃ Carbon',
        verdict: 'blocked',
        verdictLabel: 'Remains as MeCOONa',
        items: [{ kind: 'linear', segments: [{ text: '⁻OOC—CH₃', unit: 'backbone' }] }],
        shortNote: 'Once —CCl₃ cleaves away, the resulting acetate ion is inert.',
      },
    ],
    shortCaption: 'Exhaustive chlorination strikes the acidic —CH₂Cl side first, releasing CHCl₃ and MeCOONa.',
  },

  'c2-u4-q190-sol': {
    kind: 'transformation',
    id: 'c2-u4-q190-sol',
    title: 'Q190: 1,1,1-Trichloroacetone + Bleaching Powder (CaOCl₂)',
    items: [
      { kind: 'linear', segments: [{ text: 'CH₃CO—', unit: 'backbone', bondAfter: 'cleave', bondUnit: 'reactiveSite' }, { text: 'CCl₃', unit: 'reactiveSite' }] },
      { kind: 'arrow', top: 'Ca(OH)₂ / H₂O', bottom: 'from CaOCl₂', topUnit: 'reagent', width: 112 },
      { kind: 'linear', segments: [{ text: '(CH₃COO)₂Ca + 2 CHCl₃', unit: 'proton' }] },
    ],
    shortCaption: 'OH⁻ from bleaching powder attacks the carbonyl directly to expel ⁻CCl₃, giving CHCl₃ + calcium acetate.',
  },

  'c2-u4-q191-sol': {
    kind: 'transformation',
    id: 'c2-u4-q191-sol',
    title: 'Q191: Pentane-2,4-dione + NaOI → 1 CHI₃ + 2 CH₃COONa',
    items: [
      { kind: 'linear', segments: [{ text: 'MeCO', unit: 'backbone', bondAfter: 'cleave', bondUnit: 'reactiveSite' }, { text: 'CH₂*', unit: 'incoming', bondAfter: 'cleave', bondUnit: 'reactiveSite' }, { text: 'COMe', unit: 'backbone' }] },
      { kind: 'arrow', top: 'Excess I₂ / NaOH', topUnit: 'reactiveSite', width: 110 },
      { kind: 'linear', segments: [{ text: '2 MeCOONa + ', unit: 'reagent' }, { text: '1 *CHI₃↓', unit: 'proton' }] },
    ],
    shortCaption: 'Doubly activated central —CH₂— converts to 1 mol CHI₃↓ while both outer acetyl groups form 2 mol CH₃COONa.',
  },

  'c2-u4-q192-sol': {
    kind: 'transformation',
    id: 'c2-u4-q192-sol',
    title: 'Q192: Heptane-3,5-dione (No MeCO) → 1 CHI₃ + 2 EtCOONa',
    items: [
      { kind: 'linear', segments: [{ text: 'EtCO', unit: 'backbone', bondAfter: 'cleave', bondUnit: 'reactiveSite' }, { text: 'CH₂*', unit: 'incoming', bondAfter: 'cleave', bondUnit: 'reactiveSite' }, { text: 'COEt', unit: 'backbone' }] },
      { kind: 'arrow', top: 'Excess I₂ / NaOH', topUnit: 'reactiveSite', width: 110 },
      { kind: 'linear', segments: [{ text: '2 EtCOONa + ', unit: 'reagent' }, { text: '1 *CHI₃↓', unit: 'proton' }] },
    ],
    shortCaption: 'Despite lacking terminal methyls, C4 between both C=O groups extrudes cleanly as 1 mol *CHI₃↓.',
  },

  'c2-u4-q193-sol': {
    kind: 'transformation',
    id: 'c2-u4-q193-sol',
    title: 'Q193: Cyclohexane-1,3-dione Cleavage → Disodium Glutarate + CHI₃',
    items: [
      {
        kind: 'ring',
        size: 6,
        cleaveEdges: [0, 5],
        substituents: [
          { vertex: 1, label: 'O', bond: 'double', unit: 'reactiveSite' },
          { vertex: 5, label: 'O', bond: 'double', unit: 'reactiveSite' },
        ],
        subLabel: 'Active C2 at top',
      },
      { kind: 'arrow', top: 'I₂ / NaOH', topUnit: 'reactiveSite', width: 88 },
      { kind: 'linear', segments: [{ text: 'NaOOC(CH₂)₃COONa + ', unit: 'reagent' }, { text: 'CHI₃↓', unit: 'proton' }], subLabel: 'Disodium glutarate' },
    ],
    shortCaption: 'C2 extrudes as yellow CHI₃↓ while cleaving C1—C2 and C2—C3 to leave the 5-carbon disodium glutarate salt.',
  },

  'c2-u4-q194-sol': {
    kind: 'transformation',
    id: 'c2-u4-q194-sol',
    title: 'Q194: Dimedone (5,5-Me₂-Cyclohexane-1,3-dione) + I₂ / NaOH',
    items: [
      {
        kind: 'ring',
        size: 6,
        cleaveEdges: [0, 5],
        substituents: [
          { vertex: 1, label: 'O', bond: 'double', unit: 'reactiveSite' },
          { vertex: 5, label: 'O', bond: 'double', unit: 'reactiveSite' },
          { vertex: 3, label: 'Me', angleOffsetDeg: -22, unit: 'backbone' },
          { vertex: 3, label: 'Me', angleOffsetDeg: 22, unit: 'backbone' },
        ],
        subLabel: 'Dimedone',
      },
      { kind: 'arrow', top: 'I₂ / NaOH', topUnit: 'reactiveSite', width: 88 },
      { kind: 'linear', segments: [{ text: 'NaOOCCH₂CMe₂CH₂COONa + CHI₃↓', unit: 'reagent' }] },
    ],
    shortCaption: 'Active C2 leaves as CHI₃↓ while the 5,5-dimethyl tether stays intact in the opened dicarboxylate salt.',
  },

  'c2-u4-q195-sol': {
    kind: 'transformation',
    id: 'c2-u4-q195-sol',
    title: 'Q195: 3,3-Dimethylpentane-2,4-dione → 2 mol CHI₃↓',
    items: [
      { kind: 'linear', segments: [{ text: 'CH₃', unit: 'incoming', bondAfter: 'cleave', bondUnit: 'reactiveSite' }, { text: 'COCMe₂CO', unit: 'backbone', bondAfter: 'cleave', bondUnit: 'reactiveSite' }, { text: 'CH₃', unit: 'incoming' }] },
      { kind: 'arrow', top: 'Excess I₂ / NaOH', topUnit: 'reactiveSite', width: 112 },
      { kind: 'linear', segments: [{ text: 'NaOOCCMe₂COONa + ', unit: 'reagent' }, { text: '2 CHI₃↓', unit: 'proton' }] },
    ],
    shortCaption: 'With C3 blocked by two methyls, both terminal acetyl arms react independently to give 2 mol CHI₃↓.',
  },

  'c2-u4-q196-sol': {
    kind: 'transformation',
    id: 'c2-u4-q196-sol',
    title: 'Q196: β-Keto Ester (Ph—CO—CH₂—COOEt) Fails Haloform',
    items: [
      { kind: 'linear', segments: [{ text: 'PhCO—CH₂—', unit: 'backbone' }, { text: 'COOEt', unit: 'reactiveSite' }] },
      { kind: 'arrow', style: 'no-reaction', top: 'NaOCl / H₂O', bottom: 'Stops at —COO⁻', topUnit: 'reactiveSite', width: 110 },
      { kind: 'linear', segments: [{ text: 'PhCOONa + CH₂? (No CHCl₃)', unit: 'backbone' }] },
    ],
    shortCaption: 'Saponification turns the ester into unreactive —COO⁻, preventing —CI₂ from undergoing a 2nd acyl cleavage.',
  },

  'c2-u4-q197-sol': {
    kind: 'transformation',
    id: 'c2-u4-q197-sol',
    title: 'Q197: Ethyl Acetate Undergoes Ester Hydrolysis Instead of Haloform',
    items: [
      { kind: 'linear', segments: [{ text: 'CH₃CO—', unit: 'backbone' }, { text: 'OEt', unit: 'reactiveSite' }] },
      { kind: 'arrow', style: 'no-reaction', top: 'NaOCl / H₂O', bottom: '−OEt donates +M', topUnit: 'reactiveSite', width: 114 },
      { kind: 'linear', segments: [{ text: 'CH₃COO⁻Na⁺ (No CHCl₃)', unit: 'backbone' }] },
    ],
    shortCaption: '+M donation from —OEt kills α-C—H acidity, and aqueous NaOH hydrolyzes it to unreactive acetate.',
  },

  'c2-u4-q198-sol': {
    kind: 'transformation',
    id: 'c2-u4-q198-sol',
    title: 'Q198: Acetyl Chloride Hydrolyzes Instantly in Aqueous NaOCl',
    items: [
      { kind: 'linear', segments: [{ text: 'CH₃CO—', unit: 'backbone' }, { text: 'Cl', unit: 'reactiveSite' }] },
      { kind: 'arrow', style: 'no-reaction', top: 'Aq. NaOCl', bottom: 'Fast SₙAE → AcO⁻', topUnit: 'reactiveSite', width: 110 },
      { kind: 'linear', segments: [{ text: 'CH₃COO⁻Na⁺ (No CHCl₃)', unit: 'backbone' }] },
    ],
    shortCaption: 'Hydroxide displaces Cl⁻ instantly to produce sodium acetate rather than halogenating the methyl group.',
  },

  'c2-u4-q199-sol': {
    kind: 'transformation',
    id: 'c2-u4-q199-sol',
    title: 'Q199: Acetic Acid Neutralizes in Base → Zero Haloform Reaction',
    items: [
      { kind: 'linear', segments: [{ text: 'CH₃CO—', unit: 'backbone' }, { text: 'OH', unit: 'reactiveSite' }] },
      { kind: 'arrow', style: 'no-reaction', top: 'NaOCl / NaOH', bottom: 'Acid–base lock', topUnit: 'reactiveSite', width: 108 },
      { kind: 'linear', segments: [{ text: 'CH₃COO⁻Na⁺ (No CHCl₃)', unit: 'backbone' }] },
    ],
    shortCaption: 'Base converts CH₃COOH immediately to acetate ion, whose resonance-stabilized carboxylate blocks α-enolization.',
  },

  'c2-u4-q200-sol': {
    kind: 'transformation',
    id: 'c2-u4-q200-sol',
    title: 'Q200: Triacetylmethane ((CH₃CO)₃CH) → 3 MeCOONa + 1 CHCl₃',
    items: [
      { kind: 'linear', segments: [{ text: '(CH₃CO)₃—', unit: 'backbone' }, { text: 'CH*', unit: 'incoming' }] },
      { kind: 'arrow', top: 'NaOCl (OH⁻/Cl₂)', topUnit: 'reactiveSite', width: 106 },
      { kind: 'linear', segments: [{ text: '3 CH₃COONa + ', unit: 'reagent' }, { text: '1 *CHCl₃', unit: 'proton' }] },
    ],
    shortCaption: 'Ultra-acidic central methine C* chlorinates and undergoes three acyl cleavages to exit as 1 mol *CHCl₃.',
  },

  'c2-u4-q201-sol': {
    kind: 'transformation',
    id: 'c2-u4-q201-sol',
    title: 'Q201: Electrolysis of Ethanolic aq. NaCl Generates In-Situ NaOCl',
    items: [
      { kind: 'linear', segments: [{ text: 'CH₃CH₂OH + NaCl(aq)', unit: 'backbone' }] },
      { kind: 'arrow', top: 'Electrolysis', bottom: 'Cl₂ + NaOH → NaOCl', topUnit: 'reagent', width: 120 },
      { kind: 'linear', segments: [{ text: 'HCOONa + CHCl₃', unit: 'proton' }] },
    ],
    shortCaption: 'Anode Cl₂ reacts with cathode NaOH to form NaOCl in situ, oxidizing ethanol into CHCl₃ + HCOONa.',
  },

  'c2-u4-q202-sol': {
    kind: 'transformation',
    id: 'c2-u4-q202-sol',
    title: 'Q202: Pentan-3-one (Et—CO—Et) Gives No Haloform',
    items: [
      { kind: 'linear', segments: [{ text: 'CH₃CH₂—CO—CH₂CH₃', unit: 'backbone' }] },
      { kind: 'arrow', style: 'no-reaction', top: 'NaOCl', bottom: 'Zero MeCO groups', topUnit: 'reactiveSite', width: 110 },
      { kind: 'badge', title: 'Negative Test', subtitle: 'No CHCl₃ formed', tone: 'crimson' },
    ],
    shortCaption: 'Neither ethyl group is a methyl ketone, so pentan-3-one cannot undergo C—C haloform cleavage.',
  },

  'c2-u4-q203-sol': {
    kind: 'transformation',
    id: 'c2-u4-q203-sol',
    title: 'Q203: Pyruvic Acid + NaOCl → Disodium Oxalate + CHCl₃',
    items: [
      { kind: 'linear', segments: [{ text: 'CH₃', unit: 'incoming', bondAfter: 'cleave', bondUnit: 'reactiveSite' }, { text: 'CO—COOH', unit: 'reagent' }] },
      { kind: 'arrow', top: 'NaOCl / NaOH', topUnit: 'reactiveSite', width: 102 },
      { kind: 'linear', segments: [{ text: 'NaOOC—COONa + ', unit: 'reagent' }, { text: 'CHCl₃', unit: 'proton' }] },
    ],
    shortCaption: 'Pyruvic acid carries an intact CH₃—CO— ketone unit, cleaving cleanly to disodium oxalate + CHCl₃.',
  },

  'c2-u4-q204-sol': {
    kind: 'transformation',
    id: 'c2-u4-q204-sol',
    title: 'Q204: Isopropanol + NaOI → Sodium Acetate + CHI₃↓',
    items: [
      { kind: 'linear', segments: [{ text: 'Me—CH(OH)—Me', unit: 'backbone' }] },
      { kind: 'arrow', top: 'I₂ / NaOH', bottom: '→ Acetone → cleave', topUnit: 'reagent', width: 112 },
      { kind: 'linear', segments: [{ text: 'CH₃COONa + CHI₃↓', unit: 'proton' }] },
    ],
    shortCaption: 'NaOI oxidizes propan-2-ol to acetone and completes the iodoform cleavage to CH₃COONa + CHI₃↓.',
  },

  'c2-u4-q205-sol': {
    kind: 'transformation',
    id: 'c2-u4-q205-sol',
    title: 'Q205: Ethanol + NaOI (Only Positive 1° Alcohol)',
    items: [
      { kind: 'linear', segments: [{ text: 'CH₃—CH₂OH', unit: 'backbone' }] },
      { kind: 'arrow', top: 'I₂ / NaOH', bottom: '→ CH₃CHO → cleave', topUnit: 'reagent', width: 112 },
      { kind: 'linear', segments: [{ text: 'HCOONa + CHI₃↓', unit: 'proton' }] },
    ],
    shortCaption: 'Ethanol oxidizes to ethanal and is the only primary alcohol that passes the iodoform test.',
  },

  'c2-u4-q206-sol': {
    kind: 'transformation',
    id: 'c2-u4-q206-sol',
    title: 'Q206: Butan-2-ol + NaOI → Sodium Propanoate + CHI₃↓',
    items: [
      { kind: 'linear', segments: [{ text: 'Et—CH(OH)—Me', unit: 'backbone' }] },
      { kind: 'arrow', top: 'I₂ / NaOH', bottom: '→ Butan-2-one', topUnit: 'reagent', width: 108 },
      { kind: 'linear', segments: [{ text: 'EtCOONa + CHI₃↓', unit: 'proton' }] },
    ],
    shortCaption: 'Oxidation produces butan-2-one, whose CH₃—CO— arm exits as yellow CHI₃↓ alongside EtCOONa.',
  },

  'c2-u4-q207-sol': {
    kind: 'transformation',
    id: 'c2-u4-q207-sol',
    title: 'Q207: 1-Phenylethanol + NaOI → Sodium Benzoate + CHI₃↓',
    items: [
      { kind: 'linear', segments: [{ text: 'Ph—CH(OH)—Me', unit: 'backbone' }] },
      { kind: 'arrow', top: 'I₂ / NaOH', bottom: '→ PhCOMe', topUnit: 'reagent', width: 96 },
      { kind: 'linear', segments: [{ text: 'PhCOONa + CHI₃↓', unit: 'proton' }] },
    ],
    shortCaption: '1-Phenylethanol oxidizes to acetophenone and yields sodium benzoate + yellow iodoform precipitate.',
  },

  'c2-u4-q208-sol': {
    kind: 'transformation',
    id: 'c2-u4-q208-sol',
    title: 'Q208: Pentane-2,4-diol + NaOI → 2 CH₃COONa + 1 CHI₃↓',
    items: [
      { kind: 'linear', segments: [{ text: 'MeCH(OH)CH₂*CH(OH)Me', unit: 'backbone' }] },
      { kind: 'arrow', top: 'Excess NaOI', bottom: '→ Pentane-2,4-dione', topUnit: 'reactiveSite', width: 116 },
      { kind: 'linear', segments: [{ text: '2 CH₃COONa + 1 *CHI₃↓', unit: 'proton' }] },
    ],
    shortCaption: 'Both 2° alcohols oxidize into pentane-2,4-dione, turning central C3* cleanly into 1 mol *CHI₃↓.',
  },

  'c2-u4-q209-sol': {
    kind: 'transformation',
    id: 'c2-u4-q209-sol',
    title: 'Q209: 3,3-Dimethylbutan-2-ol (Pinacolyl Alcohol) + NaOI',
    items: [
      { kind: 'linear', segments: [{ text: 't-Bu—CH(OH)—Me', unit: 'backbone' }] },
      { kind: 'arrow', top: 'I₂ / NaOH', bottom: '→ Pinacolone', topUnit: 'reagent', width: 102 },
      { kind: 'linear', segments: [{ text: 't-BuCOONa + CHI₃↓', unit: 'proton' }] },
    ],
    shortCaption: 'Pinacolyl alcohol oxidizes to methyl tert-butyl ketone and cleaves cleanly to sodium pivalate + CHI₃↓.',
  },

  'c2-u4-q210-sol': {
    kind: 'ladder',
    id: 'c2-u4-q210-sol',
    title: 'Q210: 11-Step CaC₂ → Benzene Yield Tracking (2.912 g Benzene)',
    mode: 'ranked',
    directionLabel: 'Only Yield Steps on Benzene Chain Multiply (70% × 80%)',
    rungs: [
      {
        id: 'r-210-1',
        molecule: { kind: 'linear', segments: [{ text: '0.2 mol CaC₂ → 0.2 mol C₂H₂ → 0.2/3 mol C₆H₆', unit: 'reagent' }] },
        label: 'Steps 1–2: Trimerization',
        metric: '0.0667 mol',
        strength: 100,
        tone: 'reagent',
        highlight: true,
      },
      {
        id: 'r-210-2',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'CH₂Me', unit: 'incoming' }] },
        label: 'Steps 3–5 (× 0.70 → × 0.80 yields)',
        metric: '0.0373 mol',
        strength: 56,
        tone: 'incoming',
        note: 'Ethylbenzene side-chain bromination & EtOH/KOH elimination gives styrene.',
      },
      {
        id: 'r-210-3',
        molecule: { kind: 'ring', size: 6, aromatic: true },
        label: 'Steps 6–11: Rebuilds 1 : 1 back to Benzene (P)',
        metric: '2.912 g',
        strength: 56,
        tone: 'reactiveSite',
        highlight: true,
        note: '(0.2/3) × 0.70 × 0.80 × 78 g/mol = 2.912 g exactly.',
      },
    ],
    shortCaption: 'Tracking conserved aromatic moles gives (0.2/3) × 0.7 × 0.8 × 78 = 2.912 g benzene (P).',
  },

  'c2-u4-q211-sol': {
    kind: 'ladder',
    id: 'c2-u4-q211-sol',
    title: 'Q211: Acetone + n mol Br₂ / Excess NaOH Stoichiometry',
    mode: 'ranked',
    directionLabel: 'Each Bromine Accelerates the Next α-Substitution → n / 3 mol CHBr₃',
    rungs: [
      { id: 'r-211-1', molecule: { kind: 'linear', segments: [{ text: '1 : 3 (3 mol Br₂)', unit: 'reagent' }] }, label: 'Case (a)', metric: '1 mol CHBr₃', strength: 100, tone: 'reagent', highlight: true },
      { id: 'r-211-2', molecule: { kind: 'linear', segments: [{ text: '1 : 2 (2 mol Br₂)', unit: 'incoming' }] }, label: 'Case (b)', metric: '2/3 mol CHBr₃', strength: 67, tone: 'incoming' },
      { id: 'r-211-3', molecule: { kind: 'linear', segments: [{ text: '1 : 1 (1 mol Br₂)', unit: 'reactiveSite' }] }, label: 'Case (c)', metric: '1/3 mol CHBr₃', strength: 33, tone: 'reactiveSite' },
    ],
    shortCaption: 'Because α-bromoketones brominate vastly faster than acetone, Br₂ funnels quantitatively into 1, 2/3, and 1/3 mol CHBr₃.',
  },

  'c2-u4-q212-sol': {
    kind: 'transformation',
    id: 'c2-u4-q212-sol',
    title: 'Q212: Lactic Acid + NaOI → Disodium Oxalate + CHI₃↓',
    items: [
      { kind: 'linear', segments: [{ text: 'Me—CH(OH)—COOH', unit: 'backbone' }] },
      { kind: 'arrow', top: 'I₂ / NaOH', bottom: '→ Pyruvate → cleave', topUnit: 'reagent', width: 118 },
      { kind: 'linear', segments: [{ text: 'NaOOC—COONa + CHI₃↓', unit: 'proton' }] },
    ],
    shortCaption: 'NaOI oxidizes the CH₃CH(OH)— motif of lactic acid to pyruvate and completes iodoform cleavage into oxalate + CHI₃↓.',
  },
};

export function registerC2Unit4Mechanisms(): void {
  registerLessonBeatVisuals({
    'c2-4-1': C2_LESSON_4_1,
    'c2-4-2': C2_LESSON_4_2,
    'c2-4-3': C2_LESSON_4_3,
  });
  registerVisualWorkedExamples(C2_U4_WE_VISUALS);
  registerMcqVisuals(C2_U4_MCQ_VISUALS);
}
