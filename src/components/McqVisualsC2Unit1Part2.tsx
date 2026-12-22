import React from 'react';
import {
  DashedWedge,
  HexRing,
  McqArrow,
  McqSurfaceBg,
  PentRing,
  SolidWedge,
  SqRing,
  VDoubleBond,
  getMcqInk,
} from './McqSvgPrimitives';

/**
 * Chapter 2 · Unit 1 (Part 2) Prompt & Fallback Solution SVGs:
 *  - Lesson 1.4: Dicarboxylic Acids (Q31–Q45, 15 problems)
 *  - Lesson 1.5: Hydroxy & Amino Acids (Q46–Q60 + p. 45 MCQ, 16 problems)
 * Pre-submit prompts use crisp bond-line skeletal formulas in monochrome ink with zero spoilers.
 */

export function renderVisualC2Unit1Part2(
  key: string,
  colored: boolean
): React.ReactElement | null {
  if (!key.startsWith('c2-u1-')) return null;
  const ink = getMcqInk(colored);
  const c = ink.carbon;

  const wrap = (w: number, h: number, body: React.ReactNode) => (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="block w-full h-auto mx-auto select-none"
      style={{ maxWidth: w }}
    >
      <McqSurfaceBg width={w} height={h} />
      {body}
    </svg>
  );

  // Q31: Oxalic acid HO₂C—CO₂H + Δ -> ? (vertical dimer matching slide p09)
  if (key === 'c2-u1-q31-prompt') {
    return wrap(
      460,
      128,
      <>
        <g transform="translate(124, 62)">
          <line x1={0} y1={-16} x2={0} y2={16} stroke={c} strokeWidth={2.2} />
          <text x={0} y={-22} textAnchor="middle" fontSize={14} fontWeight={600} fill={c} className="chem-text">CO₂H</text>
          <text x={0} y={32} textAnchor="middle" fontSize={14} fontWeight={600} fill={c} className="chem-text">CO₂H</text>
          <text x={0} y={50} textAnchor="middle" fontSize={11} fill={ink.muted} style={{ fontFamily: 'var(--font-ui)' }}>
            n = 0 (oxalic)
          </text>
        </g>
        <McqArrow x1={222} x2={318} y={62} top="Δ" colored={colored} />
        <text x={378} y={68} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">
          ? + CO₂
        </text>
      </>
    );
  }

  // Q32: Malonic acid HO₂C—CH₂—CO₂H + Δ -> ?
  if (key === 'c2-u1-q32-prompt') {
    return wrap(
      460,
      128,
      <>
        <g transform="translate(122, 66)">
          <polyline points="-38,8 0,-12 38,8" fill="none" stroke={c} strokeWidth={2.1} strokeLinejoin="round" />
          <text x={-42} y={22} textAnchor="end" fontSize={12.5} fill={c} className="chem-text">HO₂C</text>
          <text x={42} y={22} textAnchor="start" fontSize={12.5} fill={c} className="chem-text">CO₂H</text>
          <text x={0} y={-22} textAnchor="middle" fontSize={11} fill={ink.muted} style={{ fontFamily: 'var(--font-ui)' }}>
            n = 1 (malonic)
          </text>
        </g>
        <McqArrow x1={222} x2={318} y={62} top="Δ" colored={colored} />
        <text x={380} y={68} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">
          ? + CO₂
        </text>
      </>
    );
  }

  // Q33: Succinic acid HO₂C—(CH₂)₂—CO₂H + Δ -> ?
  if (key === 'c2-u1-q33-prompt') {
    return wrap(
      460,
      128,
      <>
        <g transform="translate(120, 68)">
          <polyline points="-28,-16 -28,16 28,16 28,-16" fill="none" stroke={c} strokeWidth={2.1} strokeLinejoin="round" />
          <text x={-28} y={-24} textAnchor="middle" fontSize={12.5} fill={c} className="chem-text">CO₂H</text>
          <text x={28} y={-24} textAnchor="middle" fontSize={12.5} fill={c} className="chem-text">CO₂H</text>
          <text x={0} y={36} textAnchor="middle" fontSize={11} fill={ink.muted} style={{ fontFamily: 'var(--font-ui)' }}>
            n = 2 (succinic)
          </text>
        </g>
        <McqArrow x1={222} x2={318} y={64} top="Δ" colored={colored} />
        <text x={378} y={70} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">
          ?
        </text>
      </>
    );
  }

  // Q34: Adipic acid HO₂C—(CH₂)₄—CO₂H + Δ -> ?
  if (key === 'c2-u1-q34-prompt') {
    return wrap(
      460,
      134,
      <>
        <g transform="translate(124, 68)">
          <polyline points="-26,-26 -42,-4 -26,20 26,20 42,-4 26,-26" fill="none" stroke={c} strokeWidth={2.1} strokeLinejoin="round" />
          <text x={-26} y={-34} textAnchor="middle" fontSize={12} fill={c} className="chem-text">CO₂H</text>
          <text x={26} y={-34} textAnchor="middle" fontSize={12} fill={c} className="chem-text">CO₂H</text>
          <text x={0} y={40} textAnchor="middle" fontSize={11} fill={ink.muted} style={{ fontFamily: 'var(--font-ui)' }}>
            n = 4 (adipic, 6C)
          </text>
        </g>
        <McqArrow x1={226} x2={322} y={64} top="Δ" bottom="(strong)" colored={colored} />
        <text x={384} y={70} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">
          ?
        </text>
      </>
    );
  }

  // Q35: Phthalic acid (ortho-diacid) + Δ -> ?
  if (key === 'c2-u1-q35-prompt') {
    return wrap(
      460,
      142,
      <>
        <g transform="translate(116, 74)">
          <HexRing cx={0} cy={0} r={26} aromatic color={c} />
          <line x1={22.5} y1={-13} x2={44} y2={-22} stroke={c} strokeWidth={2} />
          <text x={48} y={-18} fontSize={12.5} fill={c} className="chem-text">CO₂H</text>
          <line x1={22.5} y1={13} x2={44} y2={22} stroke={c} strokeWidth={2} />
          <text x={48} y={26} fontSize={12.5} fill={c} className="chem-text">CO₂H</text>
        </g>
        <McqArrow x1={228} x2={324} y={72} top="Δ" colored={colored} />
        <text x={384} y={78} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">
          ?
        </text>
      </>
    );
  }

  // Q36: Cyclobutane-1,1,2-tricarboxylic acid + Δ -> ?
  if (key === 'c2-u1-q36-prompt') {
    return wrap(
      480,
      146,
      <>
        <g transform="translate(122, 76)">
          <SqRing cx={0} cy={0} side={40} color={c} />
          <line x1={20} y1={-20} x2={38} y2={-36} stroke={c} strokeWidth={1.9} />
          <text x={42} y={-32} fontSize={12} fill={c} className="chem-text">CO₂H</text>
          <line x1={20} y1={-20} x2={44} y2={-16} stroke={c} strokeWidth={1.9} />
          <text x={48} y={-12} fontSize={12} fill={c} className="chem-text">CO₂H</text>
          <line x1={20} y1={20} x2={42} y2={30} stroke={c} strokeWidth={1.9} />
          <text x={46} y={35} fontSize={12} fill={c} className="chem-text">CO₂H</text>
        </g>
        <McqArrow x1={236} x2={332} y={74} top="Δ" colored={colored} />
        <text x={398} y={80} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.muted} className="chem-text">
          ? + CO₂
        </text>
      </>
    );
  }

  // Q37: cis-Cyclohexane-1,2-dicarboxylic acid + Δ -> ?
  if (key === 'c2-u1-q37-prompt') {
    return wrap(
      470,
      146,
      <>
        <g transform="translate(118, 76)">
          <HexRing cx={0} cy={0} r={26} color={c} />
          <SolidWedge x1={22.5} y1={-13} x2={46} y2={-24} halfWidth={3.5} color={c} />
          <text x={50} y={-20} fontSize={12.5} fill={c} className="chem-text">CO₂H</text>
          <SolidWedge x1={22.5} y1={13} x2={46} y2={24} halfWidth={3.5} color={c} />
          <text x={50} y={29} fontSize={12.5} fill={c} className="chem-text">CO₂H</text>
          <text x={0} y={44} textAnchor="middle" fontSize={11} fill={ink.muted} style={{ fontFamily: 'var(--font-ui)' }}>
            cis-1,2-diacid
          </text>
        </g>
        <McqArrow x1={234} x2={330} y={74} top="Δ" colored={colored} />
        <text x={392} y={80} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">
          ?
        </text>
      </>
    );
  }

  // Q38: Three isomers of C₄H₄O₄ (X = maleic, Y = fumaric, Z = methylidenemalonic)
  if (key === 'c2-u1-q38-prompt') {
    return wrap(
      520,
      138,
      <>
        <g transform="translate(92, 68)">
          <line x1={-16} y1={6} x2={16} y2={6} stroke={c} strokeWidth={2.1} />
          <line x1={-14} y1={11} x2={14} y2={11} stroke={c} strokeWidth={1.8} />
          <line x1={-16} y1={6} x2={-28} y2={-14} stroke={c} strokeWidth={2} />
          <line x1={16} y1={6} x2={28} y2={-14} stroke={c} strokeWidth={2} />
          <text x={-30} y={-18} textAnchor="middle" fontSize={11.5} fill={c} className="chem-text">CO₂H</text>
          <text x={30} y={-18} textAnchor="middle" fontSize={11.5} fill={c} className="chem-text">CO₂H</text>
          <text x={0} y={36} textAnchor="middle" fontSize={11} fontWeight={700} fill={ink.muted} style={{ fontFamily: 'var(--font-ui)' }}>X (cis)</text>
        </g>
        <g transform="translate(260, 68)">
          <line x1={-16} y1={0} x2={16} y2={0} stroke={c} strokeWidth={2.1} />
          <line x1={-14} y1={5} x2={14} y2={5} stroke={c} strokeWidth={1.8} />
          <line x1={-16} y1={0} x2={-30} y2={-18} stroke={c} strokeWidth={2} />
          <line x1={16} y1={5} x2={30} y2={22} stroke={c} strokeWidth={2} />
          <text x={-32} y={-22} textAnchor="middle" fontSize={11.5} fill={c} className="chem-text">CO₂H</text>
          <text x={32} y={36} textAnchor="middle" fontSize={11.5} fill={c} className="chem-text">CO₂H</text>
          <text x={0} y={48} textAnchor="middle" fontSize={11} fontWeight={700} fill={ink.muted} style={{ fontFamily: 'var(--font-ui)' }}>Y (trans)</text>
        </g>
        <g transform="translate(426, 68)">
          <VDoubleBond x={0} y1={-4} y2={-24} color={c} />
          <text x={0} y={-29} textAnchor="middle" fontSize={12} fill={c} className="chem-text">CH₂</text>
          <line x1={0} y1={-4} x2={-24} y2={16} stroke={c} strokeWidth={2} />
          <line x1={0} y1={-4} x2={24} y2={16} stroke={c} strokeWidth={2} />
          <text x={-34} y={30} textAnchor="middle" fontSize={11.5} fill={c} className="chem-text">CO₂H</text>
          <text x={34} y={30} textAnchor="middle" fontSize={11.5} fill={c} className="chem-text">CO₂H</text>
          <text x={0} y={48} textAnchor="middle" fontSize={11} fontWeight={700} fill={ink.muted} style={{ fontFamily: 'var(--font-ui)' }}>Z (gem)</text>
        </g>
      </>
    );
  }

  // Q39: cis-Cyclobutane-1,3-dicarboxylic acid + Δ -> ?
  if (key === 'c2-u1-q39-prompt') {
    return wrap(
      480,
      142,
      <>
        <g transform="translate(126, 74)">
          <polygon points="0,-24 26,0 0,24 -26,0" fill="none" stroke={c} strokeWidth={2.1} strokeLinejoin="round" />
          <SolidWedge x1={-26} y1={0} x2={-48} y2={-14} halfWidth={3.2} color={c} />
          <text x={-52} y={-12} textAnchor="end" fontSize={12} fill={c} className="chem-text">CO₂H</text>
          <SolidWedge x1={26} y1={0} x2={48} y2={-14} halfWidth={3.2} color={c} />
          <text x={52} y={-12} fontSize={12} fill={c} className="chem-text">CO₂H</text>
          <text x={0} y={42} textAnchor="middle" fontSize={11} fill={ink.muted} style={{ fontFamily: 'var(--font-ui)' }}>
            cis-1,3-diacid
          </text>
        </g>
        <McqArrow x1={246} x2={342} y={70} top="Δ" colored={colored} />
        <text x={404} y={76} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">
          ?
        </text>
      </>
    );
  }

  // Q40: Ethane-1,1,2,2-tetracarboxylic acid (matches vertical C-C bond from slide p10)
  if (key === 'c2-u1-q40-prompt') {
    return wrap(
      480,
      142,
      <>
        <g transform="translate(132, 72)">
          <line x1={0} y1={-20} x2={0} y2={20} stroke={c} strokeWidth={2.2} />
          <line x1={0} y1={-20} x2={-24} y2={-32} stroke={c} strokeWidth={1.9} />
          <line x1={0} y1={-20} x2={24} y2={-32} stroke={c} strokeWidth={1.9} />
          <line x1={0} y1={20} x2={-24} y2={32} stroke={c} strokeWidth={1.9} />
          <line x1={0} y1={20} x2={24} y2={32} stroke={c} strokeWidth={1.9} />
          <text x={-28} y={-30} textAnchor="end" fontSize={12} fill={c} className="chem-text">HO₂C</text>
          <text x={28} y={-30} fontSize={12} fill={c} className="chem-text">CO₂H</text>
          <text x={-28} y={38} textAnchor="end" fontSize={12} fill={c} className="chem-text">HO₂C</text>
          <text x={28} y={38} fontSize={12} fill={c} className="chem-text">CO₂H</text>
        </g>
        <McqArrow x1={246} x2={342} y={72} top="Δ" colored={colored} />
        <text x={402} y={78} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">
          ?
        </text>
      </>
    );
  }

  // Q41: trans-Cyclohexane-1,2-dicarboxylic acid + Δ -> ?
  if (key === 'c2-u1-q41-prompt') {
    return wrap(
      470,
      146,
      <>
        <g transform="translate(118, 76)">
          <HexRing cx={0} cy={0} r={26} color={c} />
          <SolidWedge x1={22.5} y1={-13} x2={46} y2={-24} halfWidth={3.5} color={c} />
          <text x={50} y={-20} fontSize={12.5} fill={c} className="chem-text">CO₂H</text>
          <DashedWedge x1={22.5} y1={13} x2={46} y2={24} halfWidth={3.5} color={c} />
          <text x={50} y={29} fontSize={12.5} fill={c} className="chem-text">CO₂H</text>
          <text x={0} y={44} textAnchor="middle" fontSize={11} fill={ink.muted} style={{ fontFamily: 'var(--font-ui)' }}>
            trans-1,2-diacid
          </text>
        </g>
        <McqArrow x1={234} x2={330} y={74} top="Δ" colored={colored} />
        <text x={392} y={80} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">
          ?
        </text>
      </>
    );
  }

  // Q42: Pimelic acid (zigzag 7C bond-line) + Δ -> ?
  if (key === 'c2-u1-q42-prompt') {
    return wrap(
      480,
      138,
      <>
        <g transform="translate(128, 72)">
          <polyline points="-44,10 -22,-8 0,10 22,-8 44,10" fill="none" stroke={c} strokeWidth={2} strokeLinejoin="round" />
          <text x={-48} y={14} textAnchor="end" fontSize={12} fill={c} className="chem-text">HO₂C</text>
          <text x={48} y={14} fontSize={12} fill={c} className="chem-text">CO₂H</text>
          <text x={0} y={36} textAnchor="middle" fontSize={11} fill={ink.muted} style={{ fontFamily: 'var(--font-ui)' }}>
            n = 5 (pimelic, 7C)
          </text>
        </g>
        <McqArrow x1={246} x2={342} y={66} top="Δ" bottom="(strong)" colored={colored} />
        <text x={404} y={72} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">
          ?
        </text>
      </>
    );
  }

  // Q43: 1,3-Dichloropropane C-shape/zigzag -> KCN -> H₃O⁺ -> Δ
  if (key === 'c2-u1-q43-prompt') {
    return wrap(
      490,
      132,
      <>
        <g transform="translate(96, 68)">
          <polyline points="20,-16 -6,-16 -18,0 -6,16 20,16" fill="none" stroke={c} strokeWidth={2} strokeLinejoin="round" />
          <text x={24} y={-12} fontSize={13} fontWeight={600} fill={c} className="chem-text">Cl</text>
          <text x={24} y={20} fontSize={13} fontWeight={600} fill={c} className="chem-text">Cl</text>
        </g>
        <McqArrow x1={174} x2={364} y={66} top="(1) KCN (exc.)  (2) H₃O⁺" bottom="(3) Δ" colored={colored} fontSize={11.5} />
        <text x={422} y={72} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">
          ?
        </text>
      </>
    );
  }

  // Q44: Cyclohexane -> Cl₂/hν -> EtONa -> KMnO₄/H⁺/Δ -> Δ
  if (key === 'c2-u1-q44-prompt') {
    return wrap(
      500,
      138,
      <>
        <g transform="translate(88, 72)">
          <HexRing cx={0} cy={0} r={26} color={c} />
        </g>
        <McqArrow x1={142} x2={364} y={68} top="(1) Cl₂/hν  (2) EtONa" bottom="(3) KMnO₄/H⁺/Δ  (4) Δ" colored={colored} fontSize={11.5} />
        <text x={426} y={74} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">
          ?
        </text>
      </>
    );
  }

  // Q45: Isophthalic acid (meta-diacid) + Δ -> ?
  if (key === 'c2-u1-q45-prompt') {
    return wrap(
      460,
      146,
      <>
        <g transform="translate(116, 74)">
          <HexRing cx={0} cy={0} r={26} aromatic color={c} />
          <line x1={0} y1={-26} x2={0} y2={-44} stroke={c} strokeWidth={2} />
          <text x={0} y={-48} textAnchor="middle" fontSize={12.5} fill={c} className="chem-text">CO₂H</text>
          <line x1={22.5} y1={13} x2={42} y2={24} stroke={c} strokeWidth={2} />
          <text x={46} y={28} fontSize={12.5} fill={c} className="chem-text">CO₂H</text>
        </g>
        <McqArrow x1={226} x2={322} y={72} top="Δ" colored={colored} />
        <text x={382} y={78} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">
          ?
        </text>
      </>
    );
  }

  // Q46: Racemic lactic acid (bond-line matching slide p11) + Δ -> ?
  if (key === 'c2-u1-q46-prompt') {
    return wrap(
      480,
      140,
      <>
        <g transform="translate(120, 80)">
          <polyline points="-34,6 -6,-10 22,6" fill="none" stroke={c} strokeWidth={2.1} strokeLinejoin="round" />
          <line x1={-6} y1={-10} x2={-6} y2={-32} stroke={c} strokeWidth={2} />
          <text x={-6} y={-36} textAnchor="middle" fontSize={12.5} fill={c} className="chem-text">OH</text>
          <text x={26} y={10} fontSize={12.5} fill={c} className="chem-text">CO₂H</text>
          <text x={0} y={32} textAnchor="middle" fontSize={11} fill={ink.muted} style={{ fontFamily: 'var(--font-ui)' }}>
            racemic (±) lactic acid
          </text>
        </g>
        <McqArrow x1={232} x2={324} y={70} top="Δ" colored={colored} />
        <text x={392} y={76} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={ink.muted} className="chem-text">
          ? (isomers?)
        </text>
      </>
    );
  }

  // Q47: 3-Hydroxybutanoic acid (bond-line matching slide p11) + Δ -> ?
  if (key === 'c2-u1-q47-prompt') {
    return wrap(
      460,
      138,
      <>
        <g transform="translate(116, 78)">
          <polyline points="-46,8 -20,-8 6,8 32,-8" fill="none" stroke={c} strokeWidth={2.1} strokeLinejoin="round" />
          <line x1={-20} y1={-8} x2={-20} y2={-30} stroke={c} strokeWidth={2} />
          <text x={-20} y={-34} textAnchor="middle" fontSize={12.5} fill={c} className="chem-text">OH</text>
          <text x={36} y={-4} fontSize={12.5} fill={c} className="chem-text">CO₂H</text>
          <text x={0} y={32} textAnchor="middle" fontSize={11} fill={ink.muted} style={{ fontFamily: 'var(--font-ui)' }}>
            β-hydroxy acid
          </text>
        </g>
        <McqArrow x1={234} x2={328} y={68} top="Δ" colored={colored} />
        <text x={388} y={74} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">
          ?
        </text>
      </>
    );
  }

  // Q48: 4-Hydroxypentanoic acid (zigzag with explicit Me-bond line!) + Δ -> ?
  if (key === 'c2-u1-q48-prompt') {
    return wrap(
      470,
      138,
      <>
        <g transform="translate(122, 78)">
          <polyline points="-54,8 -28,-8 -2,8 24,-8 50,8" fill="none" stroke={c} strokeWidth={2.1} strokeLinejoin="round" />
          <line x1={-28} y1={-8} x2={-28} y2={-30} stroke={c} strokeWidth={2} />
          <text x={-28} y={-34} textAnchor="middle" fontSize={12.5} fill={c} className="chem-text">OH</text>
          <text x={54} y={12} fontSize={12.5} fill={c} className="chem-text">CO₂H</text>
          <text x={0} y={32} textAnchor="middle" fontSize={11} fill={ink.muted} style={{ fontFamily: 'var(--font-ui)' }}>
            γ-hydroxy acid
          </text>
        </g>
        <McqArrow x1={246} x2={338} y={68} top="Δ" colored={colored} />
        <text x={398} y={74} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">
          ?
        </text>
      </>
    );
  }

  // Q49: 5-Hydroxypentanoic acid (bond-line matching slide p11) + Δ -> ?
  if (key === 'c2-u1-q49-prompt') {
    return wrap(
      470,
      138,
      <>
        <g transform="translate(122, 74)">
          <polyline points="-38,8 -38,-14 -12,-24 14,-14 40,-24" fill="none" stroke={c} strokeWidth={2.1} strokeLinejoin="round" />
          <text x={-38} y={24} textAnchor="middle" fontSize={12.5} fill={c} className="chem-text">OH</text>
          <text x={44} y={-20} fontSize={12.5} fill={c} className="chem-text">CO₂H</text>
          <text x={4} y={40} textAnchor="middle" fontSize={11} fill={ink.muted} style={{ fontFamily: 'var(--font-ui)' }}>
            δ-hydroxy acid
          </text>
        </g>
        <McqArrow x1={238} x2={332} y={68} top="Δ" colored={colored} />
        <text x={392} y={74} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">
          ?
        </text>
      </>
    );
  }

  // Q50: Melilotic acid + Δ -> ?
  if (key === 'c2-u1-q50-prompt') {
    return wrap(
      480,
      148,
      <>
        <g transform="translate(106, 78)">
          <HexRing cx={0} cy={0} r={26} aromatic color={c} />
          <line x1={22.5} y1={-13} x2={44} y2={-22} stroke={c} strokeWidth={2} />
          <text x={48} y={-18} fontSize={12.5} fill={c} className="chem-text">OH</text>
          <polyline points="22.5,13 44,24 66,12 86,22" fill="none" stroke={c} strokeWidth={2} strokeLinejoin="round" />
          <text x={90} y={26} fontSize={12} fill={c} className="chem-text">CO₂H</text>
        </g>
        <McqArrow x1={258} x2={352} y={76} top="Δ" colored={colored} />
        <text x={412} y={82} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">
          ?
        </text>
      </>
    );
  }

  // Q51: Alanine (α-amino acid bond-line matching slide p11) + Δ -> ?
  if (key === 'c2-u1-q51-prompt') {
    return wrap(
      460,
      138,
      <>
        <g transform="translate(116, 78)">
          <polyline points="-34,6 -6,-10 22,6" fill="none" stroke={c} strokeWidth={2.1} strokeLinejoin="round" />
          <line x1={-6} y1={-10} x2={-6} y2={-32} stroke={c} strokeWidth={2} />
          <text x={-6} y={-36} textAnchor="middle" fontSize={12.5} fill={c} className="chem-text">NH₂</text>
          <text x={26} y={10} fontSize={12.5} fill={c} className="chem-text">CO₂H</text>
          <text x={0} y={32} textAnchor="middle" fontSize={11} fill={ink.muted} style={{ fontFamily: 'var(--font-ui)' }}>
            alanine (α-amino acid)
          </text>
        </g>
        <McqArrow x1={230} x2={326} y={68} top="Δ" colored={colored} />
        <text x={386} y={74} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">
          ?
        </text>
      </>
    );
  }

  // Q52: 3-Aminobutanoic acid (β-amino acid bond-line) + Δ -> ?
  if (key === 'c2-u1-q52-prompt') {
    return wrap(
      460,
      138,
      <>
        <g transform="translate(116, 78)">
          <polyline points="-46,8 -20,-8 6,8 32,-8" fill="none" stroke={c} strokeWidth={2.1} strokeLinejoin="round" />
          <line x1={-20} y1={-8} x2={-20} y2={-30} stroke={c} strokeWidth={2} />
          <text x={-20} y={-34} textAnchor="middle" fontSize={12.5} fill={c} className="chem-text">NH₂</text>
          <text x={36} y={-4} fontSize={12.5} fill={c} className="chem-text">CO₂H</text>
          <text x={0} y={32} textAnchor="middle" fontSize={11} fill={ink.muted} style={{ fontFamily: 'var(--font-ui)' }}>
            β-amino acid
          </text>
        </g>
        <McqArrow x1={234} x2={328} y={68} top="Δ" colored={colored} />
        <text x={388} y={74} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">
          ?
        </text>
      </>
    );
  }

  // Q53: 5-Aminohexanoic acid (δ-amino acid zigzag bond-line) + Δ -> ?
  if (key === 'c2-u1-q53-prompt') {
    return wrap(
      480,
      138,
      <>
        <g transform="translate(124, 78)">
          <polyline points="-66,8 -42,-8 -18,8 6,-8 30,8 54,-8" fill="none" stroke={c} strokeWidth={2} strokeLinejoin="round" />
          <line x1={-42} y1={-8} x2={-42} y2={-30} stroke={c} strokeWidth={2} />
          <text x={-42} y={-34} textAnchor="middle" fontSize={12} fill={c} className="chem-text">NH₂</text>
          <text x={58} y={-4} fontSize={12} fill={c} className="chem-text">CO₂H</text>
          <text x={0} y={32} textAnchor="middle" fontSize={11} fill={ink.muted} style={{ fontFamily: 'var(--font-ui)' }}>
            δ-amino acid
          </text>
        </g>
        <McqArrow x1={254} x2={346} y={68} top="Δ" colored={colored} />
        <text x={406} y={74} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">
          ?
        </text>
      </>
    );
  }

  // p.45 MCQ: 1-Methylcyclopent-1-ene -> (i) O₃/H₂O₂ -> (ii) NaBH₄/H₂O -> P
  if (key === 'c2-u1-p45-prompt') {
    return wrap(
      490,
      142,
      <>
        <g transform="translate(92, 76)">
          <PentRing cx={0} cy={0} r={26} color={c} />
          <line x1={3} y1={-19} x2={19} y2={-7} stroke={c} strokeWidth={1.9} />
          <line x1={0} y1={-26} x2={0} y2={-44} stroke={c} strokeWidth={2.1} />
          <text x={0} y={-48} textAnchor="middle" fontSize={12.5} fill={c} className="chem-text">CH₃</text>
        </g>
        <McqArrow x1={154} x2={342} y={70} top="(i) O₃ / H₂O₂" bottom="(ii) NaBH₄ / H₂O" colored={colored} fontSize={11.5} />
        <text x={408} y={76} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">
          P  ?
        </text>
      </>
    );
  }

  // Q54: CH₃—CH(NC)—CH₂—CN (zigzag bond-line matching slide p13) + H₃O⁺ / Δ -> ?
  if (key === 'c2-u1-q54-prompt') {
    return wrap(
      470,
      138,
      <>
        <g transform="translate(114, 78)">
          <polyline points="-46,8 -20,-8 6,8 32,-8" fill="none" stroke={c} strokeWidth={2.1} strokeLinejoin="round" />
          <line x1={-20} y1={-8} x2={-20} y2={-30} stroke={c} strokeWidth={2} />
          <text x={-20} y={-34} textAnchor="middle" fontSize={12.5} fill={c} className="chem-text">NC</text>
          <text x={36} y={-4} fontSize={12.5} fill={c} className="chem-text">CN</text>
        </g>
        <McqArrow x1={226} x2={336} y={70} top="H₃O⁺ / Δ" colored={colored} />
        <text x={400} y={76} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">
          ?
        </text>
      </>
    );
  }

  // Q55: Monoethyl phthalate + (1) LiAlH₄, (2) H⁺ / Δ
  if (key === 'c2-u1-q55-prompt') {
    return wrap(
      480,
      146,
      <>
        <g transform="translate(106, 76)">
          <HexRing cx={0} cy={0} r={26} aromatic color={c} />
          <line x1={22.5} y1={-13} x2={44} y2={-22} stroke={c} strokeWidth={2} />
          <text x={48} y={-18} fontSize={12} fill={c} className="chem-text">CO₂Et</text>
          <line x1={22.5} y1={13} x2={44} y2={22} stroke={c} strokeWidth={2} />
          <text x={48} y={26} fontSize={12} fill={c} className="chem-text">CO₂H</text>
        </g>
        <McqArrow x1={228} x2={352} y={74} top="(1) LiAlH₄" bottom="(2) H⁺ / Δ" colored={colored} fontSize={11.5} />
        <text x={412} y={80} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">
          ?
        </text>
      </>
    );
  }

  // Q56: Monoethyl phthalate + (1) LiBH₄, (2) H⁺ / Δ
  if (key === 'c2-u1-q56-prompt') {
    return wrap(
      480,
      146,
      <>
        <g transform="translate(106, 76)">
          <HexRing cx={0} cy={0} r={26} aromatic color={c} />
          <line x1={22.5} y1={-13} x2={44} y2={-22} stroke={c} strokeWidth={2} />
          <text x={48} y={-18} fontSize={12} fill={c} className="chem-text">CO₂Et</text>
          <line x1={22.5} y1={13} x2={44} y2={22} stroke={c} strokeWidth={2} />
          <text x={48} y={26} fontSize={12} fill={c} className="chem-text">CO₂H</text>
        </g>
        <McqArrow x1={228} x2={352} y={74} top="(1) LiBH₄" bottom="(2) H⁺ / Δ" colored={colored} fontSize={11.5} />
        <text x={412} y={80} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">
          ?
        </text>
      </>
    );
  }

  // Q57: Ethyl 2-carbamoylbenzoate + (1) BH₃ (1 eq.), (2) Δ
  if (key === 'c2-u1-q57-prompt') {
    return wrap(
      490,
      146,
      <>
        <g transform="translate(106, 76)">
          <HexRing cx={0} cy={0} r={26} aromatic color={c} />
          <line x1={22.5} y1={-13} x2={44} y2={-22} stroke={c} strokeWidth={2} />
          <text x={48} y={-18} fontSize={12} fill={c} className="chem-text">CONH₂</text>
          <line x1={22.5} y1={13} x2={44} y2={22} stroke={c} strokeWidth={2} />
          <text x={48} y={26} fontSize={12} fill={c} className="chem-text">CO₂Et</text>
        </g>
        <McqArrow x1={238} x2={364} y={74} top="(1) BH₃ (1 eq.)" bottom="(2) Δ" colored={colored} fontSize={11.5} />
        <text x={426} y={80} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">
          ?
        </text>
      </>
    );
  }

  // Q58: cis- vs trans-o-hydroxycinnamic acid (smooth 120° hexagonal alkene geometry) + Δ
  if (key === 'c2-u1-q58-prompt') {
    return wrap(
      520,
      148,
      <>
        {/* cis isomer (smooth 120° bend pointing back toward ortho-OH) */}
        <g transform="translate(96, 78)">
          <HexRing cx={0} cy={0} r={24} aromatic color={c} />
          <line x1={20.8} y1={-12} x2={39} y2={-22} stroke={c} strokeWidth={1.9} />
          <text x={42} y={-18} fontSize={11.5} fill={c} className="chem-text">OH</text>
          <polyline points="20.8,12 42,22 62,10 62,-10" fill="none" stroke={c} strokeWidth={1.9} strokeLinejoin="round" />
          <line x1={42} y1={17} x2={58} y2={7} stroke={c} strokeWidth={1.7} />
          <text x={66} y={-13} textAnchor="middle" fontSize={11} fill={c} className="chem-text">CO₂H</text>
          <text x={20} y={48} textAnchor="middle" fontSize={11} fontWeight={700} fill={ink.muted} style={{ fontFamily: 'var(--font-ui)' }}>cis (Δ)</text>
        </g>
        {/* trans isomer */}
        <g transform="translate(332, 78)">
          <HexRing cx={0} cy={0} r={24} aromatic color={c} />
          <line x1={20.8} y1={-12} x2={39} y2={-22} stroke={c} strokeWidth={1.9} />
          <text x={42} y={-18} fontSize={11.5} fill={c} className="chem-text">OH</text>
          <polyline points="20.8,12 42,22 62,10 84,22" fill="none" stroke={c} strokeWidth={1.9} strokeLinejoin="round" />
          <line x1={44} y1={26} x2={62} y2={15} stroke={c} strokeWidth={1.7} />
          <text x={88} y={26} fontSize={11} fill={c} className="chem-text">CO₂H</text>
          <text x={28} y={48} textAnchor="middle" fontSize={11} fontWeight={700} fill={ink.muted} style={{ fontFamily: 'var(--font-ui)' }}>trans (Δ)</text>
        </g>
      </>
    );
  }

  // Q59: o-Toluenediazonium chloride 6-step sequence (generous arrow width & clean 2-line steps)
  if (key === 'c2-u1-q59-prompt') {
    return wrap(
      540,
      154,
      <>
        <g transform="translate(76, 78)">
          <HexRing cx={0} cy={0} r={24} aromatic color={c} />
          <line x1={20.8} y1={-12} x2={38} y2={-20} stroke={c} strokeWidth={1.9} />
          <text x={42} y={-16} fontSize={11.5} fill={c} className="chem-text">CH₃</text>
          <line x1={20.8} y1={12} x2={38} y2={20} stroke={c} strokeWidth={1.9} />
          <text x={42} y={24} fontSize={11.5} fill={c} className="chem-text">N₂⁺Cl⁻</text>
        </g>
        <McqArrow
          x1={174}
          x2={454}
          y={76}
          top="(1) CuCN/KCN  (2) H₃O⁺  (3) Br₂/hν"
          bottom="(4) AgCN  (5) H₃O⁺  (6) Δ"
          colored={colored}
          fontSize={11.5}
        />
        <text x={496} y={82} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">
          ?
        </text>
      </>
    );
  }

  // Q60: Optically pure methyl 2-acetoxypropanoate (wedged stereocenter bond-line matching slide p13)
  if (key === 'c2-u1-q60-prompt') {
    return wrap(
      490,
      146,
      <>
        <g transform="translate(120, 82)">
          <polyline points="-44,8 -18,-8 8,8" fill="none" stroke={c} strokeWidth={2.1} strokeLinejoin="round" />
          <SolidWedge x1={-18} y1={-8} x2={-18} y2={-32} halfWidth={3.6} color={c} />
          <text x={-18} y={-36} textAnchor="middle" fontSize={12} fill={c} className="chem-text">OAc *</text>
          <VDoubleBond x={8} y1={8} y2={30} color={c} />
          <text x={8} y={44} textAnchor="middle" fontSize={12} fill={c} className="chem-text">O</text>
          <line x1={8} y1={8} x2={34} y2={-8} stroke={c} strokeWidth={2} />
          <text x={38} y={-4} fontSize={12} fill={c} className="chem-text">OMe</text>
        </g>
        <McqArrow x1={238} x2={346} y={72} top="H₃O⁺ / Δ" colored={colored} />
        <text x={414} y={78} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.muted} className="chem-text">
          ? (stereo?)
        </text>
      </>
    );
  }

  // Fallback compact solution SVGs for every Q31–Q60 + p.45 key
  if (key.endsWith('-sol')) {
    const solMap: Record<string, [string, string, string]> = {
      'c2-u1-q31-sol': ['HOOC—COOH (n=0)', 'Δ (−CO₂)', 'HCOOH + CO₂'],
      'c2-u1-q32-sol': ['HOOC—CH₂—COOH (n=1)', 'Δ (−CO₂)', 'CH₃COOH + CO₂'],
      'c2-u1-q33-sol': ['Succinic acid (n=2)', 'Δ (−H₂O)', 'Succinic anhydride'],
      'c2-u1-q34-sol': ['Adipic acid (n=4)', 'Δ (−CO₂, −H₂O)', 'Cyclopentanone'],
      'c2-u1-q35-sol': ['Phthalic acid (ortho)', 'Δ (−H₂O)', 'Phthalic anhydride'],
      'c2-u1-q36-sol': ['Cyclobutane-1,1,2-triacid', 'Δ (−CO₂, −H₂O)', 'trans-Diacid + cis-Anhydride'],
      'c2-u1-q37-sol': ['cis-Cyclohexane-1,2-diacid', 'Δ (−H₂O)', 'cis-5-Ring Anhydride'],
      'c2-u1-q38-sol': ['X (cis) · Y (trans) · Z (gem)', 'Δ', 'Anhydride · NR · Acrylic acid'],
      'c2-u1-q39-sol': ['cis-Cyclobutane-1,3-diacid', 'Δ (−H₂O)', 'Bridged 6-Ring Anhydride'],
      'c2-u1-q40-sol': ['(HO₂C)₂CH—CH(CO₂H)₂', 'Δ (−2 CO₂, −H₂O)', 'Succinic anhydride'],
      'c2-u1-q41-sol': ['trans-Cyclohexane-1,2-diacid', 'Δ (−H₂O)', 'trans-5-Ring Anhydride'],
      'c2-u1-q42-sol': ['Pimelic acid (n=5)', 'Δ (−CO₂, −H₂O)', 'Cyclohexanone'],
      'c2-u1-q43-sol': ['Cl—(CH₂)₃—Cl', 'KCN → H₃O⁺ → Δ', 'Glutaric anhydride (6-ring)'],
      'c2-u1-q44-sol': ['Cyclohexane → Adipic', 'Strong Δ', 'Cyclopentanone + CO₂ + H₂O'],
      'c2-u1-q45-sol': ['Isophthalic acid (meta)', 'Δ', 'No heating effect'],
      'c2-u1-q46-sol': ['(±)-Lactic acid (2 mol)', 'Δ (−2 H₂O)', 'Lactide (3 stereoisomers)'],
      'c2-u1-q47-sol': ['CH₃—CH(OH)—CH₂—CO₂H', 'Δ (−H₂O)', 'Crotonic acid'],
      'c2-u1-q48-sol': ['4-Hydroxypentanoic (γ)', 'Δ (−H₂O)', 'γ-Valerolactone (5-ring)'],
      'c2-u1-q49-sol': ['5-Hydroxypentanoic (δ)', 'Δ (−H₂O)', 'δ-Valerolactone (6-ring)'],
      'c2-u1-q50-sol': ['Melilotic acid', 'Δ (−H₂O)', 'Dihydrocoumarin (6-ring)'],
      'c2-u1-q51-sol': ['Alanine (2 mol)', 'Δ (−2 H₂O)', '2,5-Diketopiperazine'],
      'c2-u1-q52-sol': ['3-Aminobutanoic (β)', 'Δ (−NH₃)', 'Crotonic acid + NH₃'],
      'c2-u1-q53-sol': ['5-Aminohexanoic (δ)', 'Δ (−H₂O)', 'δ-Lactam (6-ring)'],
      'c2-u1-p45-sol': ['1-Me-cyclopentene', 'O₃/H₂O₂ → NaBH₄', 'δ-Lactone (6-ring)'],
      'c2-u1-q54-sol': ['CH₃CH(NC)CH₂CN', 'H₃O⁺ / Δ', 'Crotonic + HCOOH + 2 NH₃'],
      'c2-u1-q55-sol': ['Monoethyl phthalate', 'LiAlH₄ → H⁺/Δ', 'Phthalan (cyclic ether)'],
      'c2-u1-q56-sol': ['Monoethyl phthalate', 'LiBH₄ → H⁺/Δ', 'Phthalide (5-ring lactone)'],
      'c2-u1-q57-sol': ['o-H₂NCO—C₆H₄—CO₂Et', 'BH₃ → Δ (−EtOH)', 'Isoindolin-1-one (lactam)'],
      'c2-u1-q58-sol': ['cis vs trans o-OH-cinnamic', 'Δ', 'cis → Coumarin · trans → NR'],
      'c2-u1-q59-sol': ['o-MeC₆H₄N₂⁺ → AgCN', 'H₃O⁺ → Δ', 'Isoindolin-1-one + HCOOH'],
      'c2-u1-q60-sol': ['Pure Me*CH(OAc)CO₂Me', 'H₃O⁺ / Δ', '1 optically active lactide'],
    };
    const entry = solMap[key];
    if (entry) {
      const [lhs, cond, rhs] = entry;
      return wrap(
        520,
        110,
        <>
          <text x={118} y={59} textAnchor="middle" fontSize={12} fontWeight={600} fill={ink.carbon} className="chem-text">{lhs}</text>
          <McqArrow x1={212} x2={296} y={55} top={cond} colored={true} topRole="nitrogen" fontSize={11} />
          <text x={406} y={59} textAnchor="middle" fontSize={12} fontWeight={700} fill={ink.nucleophile} className="chem-text">{rhs}</text>
        </>
      );
    }
  }

  return null;
}
