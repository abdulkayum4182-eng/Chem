import React from 'react';
import {
  DashedWedge,
  HexRing,
  McqArrow,
  McqSurfaceBg,
  PentRing,
  SolidWedge,
  VDoubleBond,
  getMcqInk,
} from './McqSvgPrimitives';

/**
 * Chapter 2 · Unit 1 Prompt & Fallback SVGs: Heating Effects & Decarboxylation (Q1–Q30).
 * Strict pre-submit discipline: clean monochrome/neutral ink, zero spoilers,
 * accurate pointy-top hexagons & zigzag bond-line structures matching the unit diagrams.
 */

export function renderVisualC2Unit1(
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

  // Q1: 2-Oxocyclohexanecarboxylic acid + Δ -> ? + CO₂
  if (key === 'c2-u1-q1-prompt') {
    return wrap(
      460,
      142,
      <>
        <g transform="translate(115, 80)">
          <HexRing cx={0} cy={0} r={28} color={c} />
          <VDoubleBond x={0} y1={-28} y2={-46} color={c} />
          <text x={0} y={-50} textAnchor="middle" fontSize={14} fill={c} className="chem-text">O</text>
          <line x1={24.25} y1={-14} x2={44} y2={-22} stroke={c} strokeWidth={2} />
          <text x={48} y={-17} fontSize={13} fill={c} className="chem-text">CO₂H</text>
        </g>
        <McqArrow x1={212} x2={316} y={76} top="Δ" bottom="(gentle)" colored={colored} />
        <text x={372} y={82} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">? + CO₂</text>
      </>
    );
  }

  // Q2: 2,2,6,6-Tetracarboxycyclohexanone + Δ -> ? + n CO₂
  if (key === 'c2-u1-q2-prompt') {
    return wrap(
      460,
      146,
      <>
        <g transform="translate(128, 82)">
          <HexRing cx={0} cy={0} r={26} color={c} />
          <VDoubleBond x={0} y1={-26} y2={-44} color={c} />
          <text x={0} y={-48} textAnchor="middle" fontSize={14} fill={c} className="chem-text">O</text>
          <line x1={-22.5} y1={-13} x2={-42} y2={-24} stroke={c} strokeWidth={1.9} />
          <text x={-46} y={-20} textAnchor="end" fontSize={12} fill={c} className="chem-text">HO₂C</text>
          <line x1={-22.5} y1={-13} x2={-42} y2={2} stroke={c} strokeWidth={1.9} />
          <text x={-46} y={8} textAnchor="end" fontSize={12} fill={c} className="chem-text">HO₂C</text>
          <line x1={22.5} y1={-13} x2={42} y2={-24} stroke={c} strokeWidth={1.9} />
          <text x={46} y={-20} fontSize={12} fill={c} className="chem-text">CO₂H</text>
          <line x1={22.5} y1={-13} x2={42} y2={2} stroke={c} strokeWidth={1.9} />
          <text x={46} y={8} fontSize={12} fill={c} className="chem-text">CO₂H</text>
        </g>
        <McqArrow x1={244} x2={336} y={78} top="Δ" colored={colored} />
        <text x={392} y={84} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.muted} className="chem-text">? + n CO₂</text>
      </>
    );
  }

  // Q3: Ethane-1,1,2,2-tetracarboxylic dianhydride + H₃O⁺ / Δ -> ?
  if (key === 'c2-u1-q3-prompt') {
    return wrap(
      460,
      154,
      <>
        <g transform="translate(124, 78)">
          <line x1={0} y1={-18} x2={0} y2={18} stroke={c} strokeWidth={2.2} />
          <polygon points="0,-18 -24,-28 -38,0 -24,28 0,18" fill="none" stroke={c} strokeWidth={2} strokeLinejoin="round" />
          <polygon points="0,-18 24,-28 38,0 24,28 0,18" fill="none" stroke={c} strokeWidth={2} strokeLinejoin="round" />
          {/* 4 carbonyl double-bond O groups */}
          <line x1={-26} y1={-28} x2={-34} y2={-43} stroke={c} strokeWidth={1.8} />
          <line x1={-21} y1={-30} x2={-29} y2={-45} stroke={c} strokeWidth={1.8} />
          <text x={-35} y={-48} textAnchor="middle" fontSize={12} fill={c} className="chem-text">O</text>
          <line x1={21} y1={-30} x2={29} y2={-45} stroke={c} strokeWidth={1.8} />
          <line x1={26} y1={-28} x2={34} y2={-43} stroke={c} strokeWidth={1.8} />
          <text x={35} y={-48} textAnchor="middle" fontSize={12} fill={c} className="chem-text">O</text>
          <line x1={-26} y1={28} x2={-34} y2={43} stroke={c} strokeWidth={1.8} />
          <line x1={-21} y1={30} x2={-29} y2={45} stroke={c} strokeWidth={1.8} />
          <text x={-35} y={56} textAnchor="middle" fontSize={12} fill={c} className="chem-text">O</text>
          <line x1={21} y1={30} x2={29} y2={45} stroke={c} strokeWidth={1.8} />
          <line x1={26} y1={28} x2={34} y2={43} stroke={c} strokeWidth={1.8} />
          <text x={35} y={56} textAnchor="middle" fontSize={12} fill={c} className="chem-text">O</text>
          {/* Ring oxygens */}
          <rect x={-46} y={-10} width={16} height={20} fill="var(--mcq-plate-fill, #FBF8F3)" />
          <rect x={30} y={-10} width={16} height={20} fill="var(--mcq-plate-fill, #FBF8F3)" />
          <text x={-38} y={5} textAnchor="middle" fontSize={13} fontWeight={700} fill={c} className="chem-text">O</text>
          <text x={38} y={5} textAnchor="middle" fontSize={13} fontWeight={700} fill={c} className="chem-text">O</text>
        </g>
        <McqArrow x1={214} x2={326} y={76} top="H₃O⁺" bottom="Δ" colored={colored} />
        <text x={382} y={82} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">Product ?</text>
      </>
    );
  }

  // Q4: Cyclopentylidene=N-CH2-COOH + Δ -> ?
  if (key === 'c2-u1-q4-prompt') {
    return wrap(
      460,
      136,
      <>
        <g transform="translate(86, 68)">
          <PentRing cx={0} cy={0} r={24} rotationDeg={90} color={c} />
          <line x1={24} y1={-3} x2={44} y2={-3} stroke={c} strokeWidth={2} />
          <line x1={24} y1={3} x2={44} y2={3} stroke={c} strokeWidth={2} />
          <text x={54} y={5} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={c} className="chem-text">N</text>
          <polyline points="62,-4 84,-18 106,-4" fill="none" stroke={c} strokeWidth={2} strokeLinejoin="round" />
          <text x={110} y={0} fontSize={12.5} fill={c} className="chem-text">CO₂H</text>
        </g>
        <McqArrow x1={258} x2={352} y={68} top="Δ" colored={colored} />
        <text x={402} y={74} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.muted} className="chem-text">? + CO₂</text>
      </>
    );
  }

  // Q5: Norbornanone tricarboxylic acid (Bredt's rule) — clean non-crossing 7C cage
  if (key === 'c2-u1-q5-prompt') {
    return wrap(
      480,
      154,
      <>
        <g transform="translate(132, 82)">
          {/* C7 apex bridge */}
          <polyline points="-30,4 0,-28 30,4" fill="none" stroke={c} strokeWidth={2.1} strokeLinejoin="round" />
          {/* Rear C1-C6-C5-C4 chain cleanly inside */}
          <polyline points="-30,4 -12,-6 12,-6 30,4" fill="none" stroke={c} strokeWidth={1.6} strokeLinejoin="round" opacity={0.6} />
          {/* Front C1-C2-C3-C4 edge */}
          <polyline points="-30,4 -18,26 18,26 30,4" fill="none" stroke={c} strokeWidth={2.2} strokeLinejoin="round" />
          {/* C1 bridgehead CO2H */}
          <line x1={-30} y1={4} x2={-54} y2={-6} stroke={c} strokeWidth={2} />
          <text x={-57} y={-2} textAnchor="end" fontSize={11.5} fill={c} className="chem-text">CO₂H (C1)</text>
          {/* C2 ketone =O */}
          <line x1={-16} y1={27} x2={-32} y2={42} stroke={c} strokeWidth={1.9} />
          <line x1={-21} y1={23} x2={-37} y2={38} stroke={c} strokeWidth={1.9} />
          <text x={-40} y={48} textAnchor="end" fontSize={12.5} fill={c} className="chem-text">O</text>
          {/* C3 gem-(CO2H)2 */}
          <line x1={18} y1={26} x2={44} y2={16} stroke={c} strokeWidth={1.9} />
          <text x={48} y={20} fontSize={11.5} fill={c} className="chem-text">CO₂H</text>
          <line x1={18} y1={26} x2={38} y2={44} stroke={c} strokeWidth={1.9} />
          <text x={42} y={48} fontSize={11.5} fill={c} className="chem-text">CO₂H (C3)</text>
          <text x={-24} y={2} textAnchor="end" fontSize={10} fill={ink.muted} className="chem-text">C1</text>
          <text x={15} y={42} fontSize={10} fill={ink.muted} className="chem-text">C3</text>
        </g>
        <McqArrow x1={256} x2={346} y={78} top="Δ" colored={colored} />
        <text x={408} y={84} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.muted} className="chem-text">? + n CO₂</text>
      </>
    );
  }

  // Q6: Ethylmethylmalonic acid
  if (key === 'c2-u1-q6-prompt') {
    return wrap(
      460,
      142,
      <>
        <g transform="translate(132, 72)">
          <line x1={0} y1={-22} x2={0} y2={22} stroke={c} strokeWidth={2} />
          <line x1={-28} y1={0} x2={28} y2={0} stroke={c} strokeWidth={2} />
          <text x={0} y={-28} textAnchor="middle" fontSize={13.5} fill={c} className="chem-text">Me</text>
          <text x={0} y={37} textAnchor="middle" fontSize={13.5} fill={c} className="chem-text">Et</text>
          <text x={-32} y={5} textAnchor="end" fontSize={13} fill={c} className="chem-text">HO₂C</text>
          <text x={32} y={5} fontSize={13} fill={c} className="chem-text">CO₂H</text>
        </g>
        <McqArrow x1={232} x2={322} y={72} top="Δ" colored={colored} />
        <text x={384} y={78} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.muted} className="chem-text">Product ?</text>
      </>
    );
  }

  // Q7: 2-Methylbut-3-enoic acid (clean bond-line zigzag)
  if (key === 'c2-u1-q7-prompt') {
    return wrap(
      460,
      138,
      <>
        <g transform="translate(116, 66)">
          <polyline points="-54,10 -26,-10 2,10 30,-10" fill="none" stroke={c} strokeWidth={2.1} strokeLinejoin="round" />
          <line x1={-51} y1={14} x2={-27} y2={-3} stroke={c} strokeWidth={1.8} />
          <line x1={2} y1={10} x2={2} y2={34} stroke={c} strokeWidth={2} />
          <text x={2} y={48} textAnchor="middle" fontSize={12.5} fill={c} className="chem-text">Me</text>
          <text x={34} y={-6} fontSize={13} fill={c} className="chem-text">CO₂H</text>
        </g>
        <McqArrow x1={232} x2={324} y={66} top="Δ" colored={colored} />
        <text x={386} y={72} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.muted} className="chem-text">? + CO₂</text>
      </>
    );
  }

  // Q8: Nitroacetic acid (bond-line angled geometry)
  if (key === 'c2-u1-q8-prompt') {
    return wrap(
      460,
      128,
      <>
        <g transform="translate(120, 72)">
          <polyline points="-28,-10 0,8 28,-10" fill="none" stroke={c} strokeWidth={2.1} strokeLinejoin="round" />
          <text x={-32} y={-8} textAnchor="end" fontSize={13.5} fill={c} className="chem-text">O₂N</text>
          <text x={32} y={-8} fontSize={13.5} fill={c} className="chem-text">CO₂H</text>
        </g>
        <McqArrow x1={228} x2={320} y={64} top="Δ" colored={colored} />
        <text x={384} y={70} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={ink.muted} className="chem-text">Major form ?</text>
      </>
    );
  }

  // Q9: Nitrosoacetic acid (bond-line angled geometry)
  if (key === 'c2-u1-q9-prompt') {
    return wrap(
      460,
      128,
      <>
        <g transform="translate(120, 72)">
          <polyline points="-28,-10 0,8 28,-10" fill="none" stroke={c} strokeWidth={2.1} strokeLinejoin="round" />
          <text x={-32} y={-8} textAnchor="end" fontSize={13.5} fill={c} className="chem-text">O=N</text>
          <text x={32} y={-8} fontSize={13.5} fill={c} className="chem-text">CO₂H</text>
        </g>
        <McqArrow x1={228} x2={320} y={64} top="Δ" colored={colored} />
        <text x={384} y={70} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={ink.muted} className="chem-text">Major form ?</text>
      </>
    );
  }

  // Q10: Malonic acid
  if (key === 'c2-u1-q10-prompt') {
    return wrap(
      460,
      130,
      <>
        <g transform="translate(110, 66)">
          <polyline points="20,-22 0,0 20,22" fill="none" stroke={c} strokeWidth={2.2} strokeLinejoin="round" />
          <text x={26} y={-17} fontSize={14} fill={c} className="chem-text">CO₂H</text>
          <text x={26} y={27} fontSize={14} fill={c} className="chem-text">CO₂H</text>
        </g>
        <McqArrow x1={216} x2={306} y={66} top="Δ" colored={colored} />
        <text x={374} y={72} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={ink.muted} className="chem-text">Enol → Product</text>
      </>
    );
  }

  // Q11: Cyclohex-2-ene-1,4-dicarboxylic acid (C1=v0 P, C2=C3 right edge, C4=v3 Q, C6=¹⁴C)
  if (key === 'c2-u1-q11-prompt') {
    return wrap(
      470,
      158,
      <>
        <g transform="translate(122, 80)">
          <HexRing cx={0} cy={0} r={27} color={c} />
          {/* Exact parallel inner bond for C2=C3 right vertical edge */}
          <line x1={18.5} y1={-10.5} x2={18.5} y2={10.5} stroke={c} strokeWidth={2} />
          <DashedWedge x1={0} y1={-27} x2={0} y2={-46} color={c} />
          <text x={0} y={-50} textAnchor="middle" fontSize={12} fill={c} className="chem-text">CO₂H (P)</text>
          <line x1={0} y1={27} x2={0} y2={48} stroke={c} strokeWidth={2} />
          <text x={0} y={62} textAnchor="middle" fontSize={12} fill={c} className="chem-text">CO₂H (Q)</text>
          <text x={-29} y={-12} textAnchor="end" fontSize={11.5} fontWeight={700} fill={ink.muted} className="chem-text">¹⁴C</text>
        </g>
        <McqArrow x1={238} x2={332} y={78} top="Δ" colored={colored} />
        <text x={392} y={84} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.muted} className="chem-text">? + n CO₂</text>
      </>
    );
  }

  // Q12: 2,2,4,4-Tetracarboxycyclohexanone
  if (key === 'c2-u1-q12-prompt') {
    return wrap(
      460,
      150,
      <>
        <g transform="translate(118, 76)">
          <HexRing cx={0} cy={0} r={26} color={c} />
          <VDoubleBond x={0} y1={-26} y2={-43} color={c} />
          <text x={0} y={-47} textAnchor="middle" fontSize={13.5} fill={c} className="chem-text">O</text>
          <line x1={22.5} y1={-13} x2={42} y2={-22} stroke={c} strokeWidth={1.9} />
          <text x={46} y={-18} fontSize={12} fill={c} className="chem-text">CO₂H</text>
          <line x1={22.5} y1={-13} x2={42} y2={0} stroke={c} strokeWidth={1.9} />
          <text x={46} y={5} fontSize={12} fill={c} className="chem-text">CO₂H</text>
          <line x1={0} y1={26} x2={-18} y2={42} stroke={c} strokeWidth={1.9} />
          <line x1={0} y1={26} x2={18} y2={42} stroke={c} strokeWidth={1.9} />
          <text x={-22} y={50} textAnchor="end" fontSize={11.5} fill={c} className="chem-text">HO₂C</text>
          <text x={22} y={50} fontSize={11.5} fill={c} className="chem-text">CO₂H</text>
        </g>
        <McqArrow x1={238} x2={330} y={74} top="Δ" colored={colored} />
        <text x={388} y={80} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.muted} className="chem-text">? + n CO₂</text>
      </>
    );
  }

  // Q13: Salicylic acid
  if (key === 'c2-u1-q13-prompt') {
    return wrap(
      460,
      142,
      <>
        <g transform="translate(115, 78)">
          <HexRing cx={0} cy={0} r={27} aromatic color={c} />
          <line x1={0} y1={-27} x2={0} y2={-44} stroke={c} strokeWidth={2} />
          <text x={0} y={-48} textAnchor="middle" fontSize={13.5} fill={c} className="chem-text">OH</text>
          <line x1={23.4} y1={-13.5} x2={42} y2={-22} stroke={c} strokeWidth={2} />
          <text x={46} y={-18} fontSize={13} fill={c} className="chem-text">CO₂H</text>
        </g>
        <McqArrow x1={236} x2={328} y={76} top="Δ" colored={colored} />
        <text x={382} y={82} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.muted} className="chem-text">? + CO₂</text>
      </>
    );
  }

  // Q14: Phenylacetic acid (bond-line benzylic arm)
  if (key === 'c2-u1-q14-prompt') {
    return wrap(
      460,
      142,
      <>
        <g transform="translate(106, 78)">
          <HexRing cx={0} cy={0} r={26} aromatic color={c} />
          <polyline points="22.5,-13 44,-24 66,-12" fill="none" stroke={c} strokeWidth={2} strokeLinejoin="round" />
          <text x={70} y={-8} fontSize={13} fill={c} className="chem-text">CO₂H</text>
        </g>
        <McqArrow x1={234} x2={328} y={76} top="Δ" colored={colored} />
        <text x={386} y={82} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.muted} className="chem-text">? + CO₂</text>
      </>
    );
  }

  // Q15: 2,4,6-Triaminobenzene-1,3,5-tricarboxylic acid
  if (key === 'c2-u1-q15-prompt') {
    return wrap(
      480,
      154,
      <>
        <g transform="translate(132, 78)">
          <HexRing cx={0} cy={0} r={27} aromatic color={c} />
          <line x1={0} y1={-27} x2={0} y2={-42} stroke={c} strokeWidth={1.8} />
          <text x={0} y={-46} textAnchor="middle" fontSize={11.5} fill={c} className="chem-text">NH₂</text>
          <line x1={23.4} y1={13.5} x2={38} y2={22} stroke={c} strokeWidth={1.8} />
          <text x={41} y={26} fontSize={11.5} fill={c} className="chem-text">NH₂</text>
          <line x1={-23.4} y1={13.5} x2={-38} y2={22} stroke={c} strokeWidth={1.8} />
          <text x={-41} y={26} textAnchor="end" fontSize={11.5} fill={c} className="chem-text">H₂N</text>
          <line x1={23.4} y1={-13.5} x2={38} y2={-22} stroke={c} strokeWidth={1.8} />
          <text x={41} y={-18} fontSize={11.5} fill={c} className="chem-text">CO₂H</text>
          <line x1={-23.4} y1={-13.5} x2={-38} y2={-22} stroke={c} strokeWidth={1.8} />
          <text x={-41} y={-18} textAnchor="end" fontSize={11.5} fill={c} className="chem-text">HO₂C</text>
          <line x1={0} y1={27} x2={0} y2={42} stroke={c} strokeWidth={1.8} />
          <text x={0} y={54} textAnchor="middle" fontSize={11.5} fill={c} className="chem-text">CO₂H</text>
        </g>
        <McqArrow x1={246} x2={346} y={52} top="Δ (dry)" colored={colored} />
        <text x={408} y={57} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={ink.muted} className="chem-text">Product I ?</text>
        <McqArrow x1={246} x2={346} y={108} top="H₃O⁺ / Δ" colored={colored} />
        <text x={408} y={113} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={ink.muted} className="chem-text">Product II ?</text>
      </>
    );
  }

  // Q16: Picolinic acid (pyridine-2-CO₂H)
  if (key === 'c2-u1-q16-prompt') {
    return wrap(
      460,
      138,
      <>
        <g transform="translate(115, 72)">
          <HexRing cx={0} cy={0} r={27} aromatic color={c} />
          <rect x={-9} y={16} width={18} height={18} fill="var(--mcq-plate-fill, #FBF8F3)" />
          <text x={0} y={30} textAnchor="middle" fontSize={15} fontWeight={700} fill={c} className="chem-text">N</text>
          <line x1={23.4} y1={13.5} x2={42} y2={20} stroke={c} strokeWidth={2} />
          <text x={46} y={24} fontSize={13} fill={c} className="chem-text">CO₂H</text>
        </g>
        <McqArrow x1={234} x2={326} y={70} top="Δ" colored={colored} />
        <text x={382} y={76} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.muted} className="chem-text">? + CO₂</text>
      </>
    );
  }

  // Q17: Double 3-oxoglutaric acid heating (zigzag bond-line)
  if (key === 'c2-u1-q17-prompt') {
    return wrap(
      480,
      136,
      <>
        <g transform="translate(142, 74)">
          <text x={-72} y={6} textAnchor="end" fontSize={14} fontWeight={700} fill={ink.muted} className="chem-text">2 ×</text>
          <polyline points="-44,12 -22,-4 0,12 22,-4 44,12" fill="none" stroke={c} strokeWidth={2} strokeLinejoin="round" />
          <VDoubleBond x={0} y1={12} y2={-16} color={c} />
          <text x={0} y={-21} textAnchor="middle" fontSize={13} fill={c} className="chem-text">O</text>
          <text x={-48} y={16} textAnchor="end" fontSize={12} fill={c} className="chem-text">HO₂C</text>
          <text x={48} y={16} fontSize={12} fill={c} className="chem-text">CO₂H</text>
        </g>
        <McqArrow x1={264} x2={350} y={68} top="Δ" colored={colored} />
        <text x={414} y={74} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={ink.muted} className="chem-text">Products ?</text>
      </>
    );
  }

  // Q18: Triene oxidative cleavage fragments (skeletal 3-oxoglut + malonic + =CH₂)
  if (key === 'c2-u1-q18-prompt') {
    return wrap(
      500,
      146,
      <>
        <g transform="translate(116, 48)">
          <polyline points="-38,8 -18,-6 0,8 18,-6 38,8" fill="none" stroke={c} strokeWidth={1.9} strokeLinejoin="round" />
          <VDoubleBond x={0} y1={8} y2={-16} color={c} />
          <text x={0} y={-20} textAnchor="middle" fontSize={12} fill={c} className="chem-text">O</text>
          <text x={-42} y={12} textAnchor="end" fontSize={11.5} fill={c} className="chem-text">HO₂C</text>
          <text x={42} y={12} fontSize={11.5} fill={c} className="chem-text">CO₂H</text>
        </g>
        <g transform="translate(116, 108)">
          <polyline points="-28,-8 0,6 28,-8" fill="none" stroke={c} strokeWidth={1.9} strokeLinejoin="round" />
          <text x={-32} y={-6} textAnchor="end" fontSize={11.5} fill={c} className="chem-text">+ HO₂C</text>
          <text x={32} y={-6} fontSize={11.5} fill={c} className="chem-text">CO₂H + (=CH₂)</text>
        </g>
        <McqArrow x1={276} x2={364} y={72} top="O₃ / H₂O₂" bottom="Δ" colored={colored} />
        <text x={428} y={78} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={ink.muted} className="chem-text">Total ?</text>
      </>
    );
  }

  // Q19: 1,1'-Bi(cyclopent-3-enylidene)
  if (key === 'c2-u1-q19-prompt') {
    return wrap(
      480,
      126,
      <>
        <g transform="translate(115, 64)">
          <PentRing cx={-34} cy={0} r={22} rotationDeg={90} color={c} />
          <line x1={-49} y1={-11} x2={-49} y2={11} stroke={c} strokeWidth={2} />
          <line x1={-12} y1={-3} x2={12} y2={-3} stroke={c} strokeWidth={2} />
          <line x1={-12} y1={3} x2={12} y2={3} stroke={c} strokeWidth={2} />
          <PentRing cx={34} cy={0} r={22} rotationDeg={-90} color={c} />
          <line x1={49} y1={-11} x2={49} y2={11} stroke={c} strokeWidth={2} />
        </g>
        <McqArrow x1={212} x2={316} y={64} top="O₃ / H₂O₂" bottom="Δ" colored={colored} />
        <text x={388} y={70} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={ink.muted} className="chem-text">Products ?</text>
      </>
    );
  }

  // Q20: 4-Methylenehepta-1,6-diene
  if (key === 'c2-u1-q20-prompt') {
    return wrap(
      480,
      134,
      <>
        <g transform="translate(116, 78)">
          <polyline points="-72,4 -52,-12 -32,4 -12,-12 8,4 28,-12 48,4" fill="none" stroke={c} strokeWidth={2} strokeLinejoin="round" />
          <line x1={-70} y1={8} x2={-53} y2={-5} stroke={c} strokeWidth={1.8} />
          <line x1={46} y1={8} x2={29} y2={-5} stroke={c} strokeWidth={1.8} />
          <VDoubleBond x={-12} y1={-12} y2={-36} color={c} />
        </g>
        <McqArrow x1={206} x2={312} y={70} top="O₃ / H₂O₂" bottom="Δ" colored={colored} />
        <text x={392} y={76} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={ink.muted} className="chem-text">? + n CO₂</text>
      </>
    );
  }

  // Q21: Anthracene -> 3x Na/liq. NH3 -> O3/H2O2, Δ (exact 38.1px spacing)
  if (key === 'c2-u1-q21-prompt') {
    return wrap(
      490,
      128,
      <>
        <g transform="translate(96, 66)">
          <HexRing cx={-38.1} cy={0} r={22} aromatic color={c} />
          <HexRing cx={0} cy={0} r={22} aromatic color={c} />
          <HexRing cx={38.1} cy={0} r={22} aromatic color={c} />
        </g>
        <McqArrow x1={168} x2={266} y={66} top="Na/liq. NH₃" bottom="(3 times)" colored={colored} />
        <text x={286} y={71} textAnchor="middle" fontSize={14} fontWeight={700} fill={c} className="chem-text">P</text>
        <McqArrow x1={306} x2={394} y={66} top="O₃ / H₂O₂" bottom="Δ" colored={colored} />
        <text x={442} y={72} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Q22: EtOOC-CH2-C(=NH)-CH2-CN (zigzag skeletal)
  if (key === 'c2-u1-q22-prompt') {
    return wrap(
      480,
      138,
      <>
        <g transform="translate(132, 76)">
          <polyline points="-44,10 -22,-6 0,10 22,-6 44,10" fill="none" stroke={c} strokeWidth={2} strokeLinejoin="round" />
          <VDoubleBond x={0} y1={10} y2={-18} color={c} />
          <text x={0} y={-22} textAnchor="middle" fontSize={12.5} fill={c} className="chem-text">NH</text>
          <text x={-48} y={14} textAnchor="end" fontSize={12} fill={c} className="chem-text">EtO₂C</text>
          <text x={48} y={14} fontSize={12.5} fill={c} className="chem-text">CN</text>
        </g>
        <McqArrow x1={256} x2={350} y={68} top="H₃O⁺" bottom="Δ" colored={colored} />
        <text x={414} y={74} textAnchor="middle" fontSize={14} fontWeight={700} fill={ink.muted} className="chem-text">Products ?</text>
      </>
    );
  }

  // Q23: Glycidic acid (equilateral triangle with top O)
  if (key === 'c2-u1-q23-prompt') {
    return wrap(
      460,
      138,
      <>
        <g transform="translate(116, 72)">
          <polygon points="0,-20 -22,16 22,16" fill="none" stroke={c} strokeWidth={2.1} strokeLinejoin="round" />
          <rect x={-9} y={-30} width={18} height={18} fill="var(--mcq-plate-fill, #FBF8F3)" />
          <text x={0} y={-15} textAnchor="middle" fontSize={14} fontWeight={700} fill={c} className="chem-text">O</text>
          <line x1={22} y1={16} x2={46} y2={6} stroke={c} strokeWidth={2} />
          <text x={50} y={10} fontSize={13} fill={c} className="chem-text">CO₂H</text>
        </g>
        <McqArrow x1={236} x2={326} y={72} top="Δ" colored={colored} />
        <text x={384} y={78} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.muted} className="chem-text">? + CO₂</text>
      </>
    );
  }

  // Q24: Quinoline + KMnO4 / Δ (exact 23.38px half-spacing)
  if (key === 'c2-u1-q24-prompt') {
    return wrap(
      460,
      138,
      <>
        <g transform="translate(115, 70)">
          <HexRing cx={-23.38} cy={0} r={27} aromatic color={c} />
          <HexRing cx={23.38} cy={0} r={27} aromatic color={c} />
          <rect x={14} y={17} width={18} height={17} fill="var(--mcq-plate-fill, #FBF8F3)" />
          <text x={23.38} y={30} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={c} className="chem-text">N</text>
        </g>
        <McqArrow x1={198} x2={310} y={70} top="KMnO₄" bottom="Δ" colored={colored} />
        <text x={382} y={76} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={ink.muted} className="chem-text">? + CO₂</text>
      </>
    );
  }

  // Q25: Methyl 2-cyanopropanoate (bond-line zigzag)
  if (key === 'c2-u1-q25-prompt') {
    return wrap(
      460,
      136,
      <>
        <g transform="translate(118, 76)">
          <polyline points="-44,8 -18,-10 8,8" fill="none" stroke={c} strokeWidth={2} strokeLinejoin="round" />
          <line x1={-18} y1={-10} x2={-18} y2={-32} stroke={c} strokeWidth={2} />
          <text x={-18} y={-36} textAnchor="middle" fontSize={12.5} fill={c} className="chem-text">CN</text>
          <text x={12} y={12} fontSize={13} fill={c} className="chem-text">CO₂Me</text>
        </g>
        <McqArrow x1={236} x2={328} y={68} top="H₃O⁺" bottom="Δ" colored={colored} />
        <text x={392} y={74} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={ink.muted} className="chem-text">Acid ?</text>
      </>
    );
  }

  // Q26: Methyl 1-cyano-2-oxocyclohexanecarboxylate
  if (key === 'c2-u1-q26-prompt') {
    return wrap(
      460,
      142,
      <>
        <g transform="translate(116, 78)">
          <HexRing cx={0} cy={0} r={27} color={c} />
          <VDoubleBond x={0} y1={-27} y2={-44} color={c} />
          <text x={0} y={-48} textAnchor="middle" fontSize={13.5} fill={c} className="chem-text">O</text>
          <line x1={23.4} y1={-13.5} x2={42} y2={-22} stroke={c} strokeWidth={1.9} />
          <text x={46} y={-18} fontSize={12.5} fill={c} className="chem-text">CN</text>
          <line x1={23.4} y1={-13.5} x2={42} y2={2} stroke={c} strokeWidth={1.9} />
          <text x={46} y={7} fontSize={12.5} fill={c} className="chem-text">CO₂Me</text>
        </g>
        <McqArrow x1={236} x2={328} y={76} top="H₃O⁺" bottom="Δ" colored={colored} />
        <text x={388} y={82} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={ink.muted} className="chem-text">? + n CO₂</text>
      </>
    );
  }

  // Q27: Retro β-keto -> 2-methylcyclohexanone
  if (key === 'c2-u1-q27-prompt') {
    return wrap(
      460,
      142,
      <>
        <text x={112} y={76} textAnchor="middle" fontSize={14} fontWeight={700} fill={ink.muted} className="chem-text">β-Keto monoacid</text>
        <McqArrow x1={194} x2={278} y={72} top="Δ" colored={colored} />
        <g transform="translate(348, 78)">
          <HexRing cx={0} cy={0} r={27} color={c} />
          <VDoubleBond x={0} y1={-27} y2={-44} color={c} />
          <text x={0} y={-48} textAnchor="middle" fontSize={13.5} fill={c} className="chem-text">O</text>
          <line x1={23.4} y1={-13.5} x2={42} y2={-22} stroke={c} strokeWidth={2} />
          <text x={46} y={-18} fontSize={13} fill={c} className="chem-text">Me</text>
        </g>
      </>
    );
  }

  // Q28: Retro β-keto -> 2-deuteriocyclohexanone
  if (key === 'c2-u1-q28-prompt') {
    return wrap(
      460,
      142,
      <>
        <text x={112} y={76} textAnchor="middle" fontSize={14} fontWeight={700} fill={ink.muted} className="chem-text">β-Keto monoacid</text>
        <McqArrow x1={194} x2={278} y={72} top="Δ" colored={colored} />
        <g transform="translate(348, 78)">
          <HexRing cx={0} cy={0} r={27} color={c} />
          <VDoubleBond x={0} y1={-27} y2={-44} color={c} />
          <text x={0} y={-48} textAnchor="middle" fontSize={13.5} fill={c} className="chem-text">O</text>
          <line x1={23.4} y1={-13.5} x2={42} y2={-22} stroke={c} strokeWidth={2} />
          <text x={46} y={-18} fontSize={13.5} fontWeight={700} fill={c} className="chem-text">D</text>
        </g>
      </>
    );
  }

  // Q29: Retro β,γ-unsaturated -> Et(Me)C=CEt2
  if (key === 'c2-u1-q29-prompt') {
    return wrap(
      460,
      132,
      <>
        <text x={112} y={70} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={ink.muted} className="chem-text">β,γ-Unsat. acid</text>
        <McqArrow x1={192} x2={272} y={66} top="Δ" colored={colored} />
        <g transform="translate(358, 66)">
          <line x1={-18} y1={-3} x2={18} y2={-3} stroke={c} strokeWidth={2.1} />
          <line x1={-18} y1={3} x2={18} y2={3} stroke={c} strokeWidth={2.1} />
          <line x1={-18} y1={0} x2={-38} y2={-18} stroke={c} strokeWidth={2} />
          <text x={-44} y={-20} textAnchor="end" fontSize={12.5} fill={c} className="chem-text">Me</text>
          <line x1={-18} y1={0} x2={-38} y2={18} stroke={c} strokeWidth={2} />
          <text x={-44} y={24} textAnchor="end" fontSize={12.5} fill={c} className="chem-text">Et</text>
          <line x1={18} y1={0} x2={38} y2={-18} stroke={c} strokeWidth={2} />
          <text x={44} y={-14} fontSize={12.5} fill={c} className="chem-text">Et</text>
          <line x1={18} y1={0} x2={38} y2={18} stroke={c} strokeWidth={2} />
          <text x={44} y={24} fontSize={12.5} fill={c} className="chem-text">Et</text>
        </g>
      </>
    );
  }

  // Q30: 6-CO2 cascade cyclohexenone (accurate C3=C4 edge + zigzag C4 branch)
  if (key === 'c2-u1-q30-prompt') {
    return wrap(
      480,
      174,
      <>
        <g transform="translate(132, 74)">
          <HexRing cx={0} cy={0} r={26} color={c} />
          <VDoubleBond x={0} y1={-26} y2={-42} color={c} />
          <text x={0} y={-46} textAnchor="middle" fontSize={13} fill={c} className="chem-text">O</text>
          {/* Inner double bond strictly parallel to C3-C4 edge (v2 -> v3) */}
          <line x1={19} y1={9.5} x2={0} y2={20.5} stroke={c} strokeWidth={1.9} />
          {/* C6 gem-(CO2H)2 */}
          <line x1={-22.5} y1={-13} x2={-40} y2={-22} stroke={c} strokeWidth={1.8} />
          <text x={-44} y={-18} textAnchor="end" fontSize={11} fill={c} className="chem-text">HO₂C</text>
          <line x1={-22.5} y1={-13} x2={-40} y2={2} stroke={c} strokeWidth={1.8} />
          <text x={-44} y={7} textAnchor="end" fontSize={11} fill={c} className="chem-text">HO₂C</text>
          {/* C2 gem-(CO2H)2 */}
          <line x1={22.5} y1={-13} x2={40} y2={-22} stroke={c} strokeWidth={1.8} />
          <text x={44} y={-18} fontSize={11} fill={c} className="chem-text">CO₂H</text>
          <line x1={22.5} y1={-13} x2={40} y2={2} stroke={c} strokeWidth={1.8} />
          <text x={44} y={7} fontSize={11} fill={c} className="chem-text">CO₂H</text>
          {/* C4 branch: C4(0,26) -> Cα(0,48) -> Cβ(24,62) -> Me(24,84) */}
          <polyline points="0,26 0,48 24,62 24,82" fill="none" stroke={c} strokeWidth={1.9} strokeLinejoin="round" />
          <line x1={0} y1={48} x2={-24} y2={58} stroke={c} strokeWidth={1.8} />
          <text x={-28} y={62} textAnchor="end" fontSize={11} fill={c} className="chem-text">HO₂C (P)</text>
          <line x1={24} y1={62} x2={46} y2={52} stroke={c} strokeWidth={1.8} />
          <text x={50} y={56} fontSize={11} fill={c} className="chem-text">CO₂H (Q)</text>
          <text x={24} y={95} textAnchor="middle" fontSize={11} fill={c} className="chem-text">Me</text>
        </g>
        <McqArrow x1={264} x2={348} y={74} top="Δ" colored={colored} />
        <text x={408} y={80} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={ink.muted} className="chem-text">? + n CO₂</text>
      </>
    );
  }

  // Fallback compact solution SVGs (rich 5-archetype views render via ChemVisualStage)
  if (key.endsWith('-sol')) {
    const solMap: Readonly<Record<string, [string, string, string]>> = {
      'c2-u1-q1-sol': ['2-Oxo-1-CO₂H', 'Δ (−CO₂)', 'Cyclohexanone + CO₂'],
      'c2-u1-q2-sol': ['2,2,6,6-(CO₂H)₄', 'Δ (−4 CO₂)', 'Cyclohexanone + 4 CO₂'],
      'c2-u1-q3-sol': ['Bis-anhydride', 'H₃O⁺ / Δ', 'Succinic anhydride + 2 CO₂'],
      'c2-u1-q4-sol': ['C₅H₈=N—CH₂CO₂H', 'Δ (−CO₂)', 'Cyclopentyl—N=CH₂'],
      'c2-u1-q5-sol': ['Norbornanone-(CO₂H)₃', 'Δ (Bredt)', 'C1 locked · 2 CO₂ lost'],
      'c2-u1-q6-sol': ['HO₂C—C(Me)(Et)—CO₂H', 'Δ (−CO₂)', 'd,l-2-Methylbutanoic acid'],
      'c2-u1-q7-sol': ['CH₂=CH—CH(Me)—CO₂H', 'Δ (shift)', 'trans-But-2-ene + CO₂'],
      'c2-u1-q8-sol': ['O₂N—CH₂—CO₂H', 'Δ (−CO₂)', 'CH₃—NO₂ (major)'],
      'c2-u1-q9-sol': ['ON—CH₂—CO₂H', 'Δ (−CO₂)', 'CH₂=N—OH (oxime)'],
      'c2-u1-q10-sol': ['CH₂(CO₂H)₂', 'Δ (−CO₂)', 'CH₂=C(OH)₂ → CH₃CO₂H'],
      'c2-u1-q11-sol': ['¹⁴C-Cyclohexene diacid', 'Δ (−2 CO₂)', '¹⁴C-Cyclohexene + 2 CO₂'],
      'c2-u1-q12-sol': ['2,2,4,4-(CO₂H)₄ ring', 'Δ (−3 CO₂)', '4-Oxo-1-CO₂H + 3 CO₂'],
      'c2-u1-q13-sol': ['Salicylic acid', 'Δ (−CO₂)', 'Phenol + CO₂'],
      'c2-u1-q14-sol': ['Ph—CH₂—CO₂H', 'Δ (−CO₂)', 'Toluene + CO₂'],
      'c2-u1-q15-sol': ['Triaminotrimesic acid', 'Δ / H₃O⁺', 'Triaminobenzene / Phloroglucinol'],
      'c2-u1-q16-sol': ['Picolinic (2-CO₂H)', 'Δ (Hammick)', 'Pyridine + CO₂'],
      'c2-u1-q17-sol': ['2 × 3-Oxoglutaric', 'Δ (−4 CO₂)', '2 Acetone + 4 CO₂'],
      'c2-u1-q18-sol': ['Triene cleavage', 'O₃/H₂O₂, Δ', 'Acetone + CH₃CO₂H + 4 CO₂'],
      'c2-u1-q19-sol': ['Bi(cyclopent-3-enylidene)', 'O₃/H₂O₂, Δ', '2 Acetone + 4 CO₂'],
      'c2-u1-q20-sol': ['4-Methylenehepta-1,6-diene', 'O₃/H₂O₂, Δ', 'Acetone + 5 CO₂'],
      'c2-u1-q21-sol': ['Anthracene (3× Birch)', 'O₃/H₂O₂, Δ', '2 Acetylacetone + 4 CO₂'],
      'c2-u1-q22-sol': ['EtO₂C—CH₂C(=NH)CH₂CN', 'H₃O⁺ / Δ', 'Acetone + 2 CO₂ + EtOH + 2 NH₃'],
      'c2-u1-q23-sol': ['Glycidic acid', 'Δ (−CO₂)', 'CH₃—CHO + CO₂'],
      'c2-u1-q24-sol': ['Quinoline', 'KMnO₄ / Δ', 'Nicotinic acid + CO₂'],
      'c2-u1-q25-sol': ['Me—CH(CN)—CO₂Me', 'H₃O⁺ / Δ', 'CH₃CH₂CO₂H + CO₂'],
      'c2-u1-q26-sol': ['2-Oxo-1-(CN)(CO₂Me)', 'H₃O⁺ / Δ', 'Cyclohexanone + 2 CO₂'],
      'c2-u1-q27-sol': ['β-Keto monoacids', 'Δ', '2-Me-cyclohexanone (6)'],
      'c2-u1-q28-sol': ['β-Keto monoacids', 'Δ (COOD)', '2-D-cyclohexanone (8)'],
      'c2-u1-q29-sol': ['β,γ-Unsat. acids', 'Δ (shift)', 'Et(Me)C=CEt₂ (7)'],
      'c2-u1-q30-sol': ['4 β-keto + P + Q', 'Δ (−6 CO₂)', '4-(Prop-1-en-1-yl)ring + 6 CO₂'],
    };
    const entry = solMap[key];
    if (entry) {
      const [lhs, cond, rhs] = entry;
      return wrap(
        520,
        110,
        <>
          <text x={118} y={59} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={ink.carbon} className="chem-text">{lhs}</text>
          <McqArrow x1={212} x2={296} y={55} top={cond} colored={true} topRole="nitrogen" />
          <text x={406} y={59} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ink.nucleophile} className="chem-text">{rhs}</text>
        </>
      );
    }
  }

  return null;
}
