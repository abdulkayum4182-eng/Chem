import React from 'react';
import {
  DashedWedge,
  HDoubleBond,
  HexRing,
  McqArrow,
  McqSurfaceBg,
  SolidWedge,
  VDoubleBond,
  getMcqInk,
} from './McqSvgPrimitives';

const Naphthalene: React.FC<{
  cx: number;
  cy: number;
  r?: number;
  color: string;
}> = ({ cx, cy, r = 21, color }) => {
  const dx = r * 0.866;
  return (
    <g>
      <HexRing cx={cx - dx} cy={cy} r={r} aromatic color={color} />
      <HexRing cx={cx + dx} cy={cy} r={r} aromatic color={color} />
    </g>
  );
};

/**
 * Monochrome-until-reveal skeletal bond-line & mechanism SVG renderer
 * for Unit 9 Chapter-End Extra Practice Part 3 (PYQ-66 to PYQ-100).
 */
export function renderVisualPyqPart3(
  key: string,
  colored: boolean
): React.ReactElement | null {
  const ink = getMcqInk(colored);
  const solInk = getMcqInk(true);

  /* ==================== PYQ-66: Acidic solubility & FeCl3 ==================== */
  if (
    key === 'pyq66-opt-a' ||
    key === 'pyq66-opt-b' ||
    key === 'pyq66-opt-c' ||
    key === 'pyq66-opt-d'
  ) {
    const isAr = key === 'pyq66-opt-b' || key === 'pyq66-opt-c';
    const isCh2Oh = key === 'pyq66-opt-c' || key === 'pyq66-opt-d';
    const oColor = isAr && !isCh2Oh ? ink.oxygen : ink.carbon;
    return (
      <svg viewBox="0 0 260 116" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={116} />
        <g transform="translate(130, 68)">
          <HexRing cx={0} cy={0} r={24} aromatic={isAr} color={ink.carbon} />
          <line x1={0} y1={-24} x2={0} y2={-41} stroke={oColor} strokeWidth={2.1} />
          <text
            x={0}
            y={-45}
            textAnchor="middle"
            fill={oColor}
            fontSize={13.5}
            fontWeight={800}
            className="chem-text"
          >
            {isCh2Oh ? 'CH₂OH' : 'OH'}
          </text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq66-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <g transform="translate(88, 62)">
          <HexRing cx={0} cy={0} r={22} aromatic color={solInk.carbon} />
          <line x1={0} y1={-22} x2={0} y2={-38} stroke={solInk.oxygen} strokeWidth={2.2} />
          <text x={0} y={-41} textAnchor="middle" fill={solInk.oxygen} fontSize={13.5} fontWeight={800} className="chem-text">OH</text>
        </g>
        <McqArrow x1={134} x2={224} y={62} top="NaOH (aq)" bottom="pKₐ ≈ 10" colored topRole="nucleophile" bottomRole="muted" />
        <g transform="translate(274, 62)">
          <HexRing cx={0} cy={0} r={22} aromatic color={solInk.nitrogen} />
          <line x1={0} y1={-22} x2={0} y2={-38} stroke={solInk.oxygen} strokeWidth={2.2} />
          <text x={4} y={-41} textAnchor="middle" fill={solInk.oxygen} fontSize={13} fontWeight={800} className="chem-text">O⁻Na⁺</text>
        </g>
        <text x={485} y={48} textAnchor="middle" fill={solInk.carbon} fontSize={12.5} fontWeight={800} className="chem-text">
          Insoluble in NaHCO₃ (H₂CO₃ pKₐ ≈ 6.4)
        </text>
        <text x={485} y={78} textAnchor="middle" fill={solInk.electrons} fontSize={12.5} fontWeight={800} className="chem-text">
          Neutral FeCl₃ → Violet phenoxide complex
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-67: Isopropyl phenyl ether + HI -> Zn/Δ ==================== */
  if (key === 'pyq67-prompt') {
    return (
      <svg viewBox="0 0 580 132" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={132} />
        <g transform="translate(76, 68)">
          <HexRing cx={0} cy={0} r={23} aromatic color={ink.carbon} />
          <line x1={19.9} y1={-11.5} x2={40} y2={-23} stroke={ink.oxygen} strokeWidth={2.1} />
          <text x={49} y={-19} textAnchor="middle" fill={ink.oxygen} fontSize={14} fontWeight={800} className="chem-text">O</text>
          <line x1={58} y1={-22} x2={78} y2={-11} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={78} y1={-11} x2={98} y2={-22} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={78} y1={-11} x2={78} y2={12} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={12} y={42} textAnchor="middle" fill={ink.muted} fontSize={12} fontWeight={700}>Compound I</text>
        </g>
        <McqArrow x1={196} x2={306} y={64} top="Conc. HI" bottom="Δ" colored={colored} />
        <text x={332} y={69} textAnchor="middle" fill={ink.carbon} fontSize={16} fontWeight={800}>A</text>
        <McqArrow x1={358} x2={468} y={64} top="Zn, Δ" colored={colored} />
        <text x={496} y={69} textAnchor="middle" fill={ink.carbon} fontSize={16} fontWeight={800}>B</text>
      </svg>
    );
  }
  if (key === 'pyq67-opt-a') {
    return (
      <svg viewBox="0 0 260 116" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={116} />
        <g stroke={ink.carbon} strokeWidth={2.1} strokeLinecap="round">
          <line x1={38} y1={72} x2={64} y2={56} />
          <line x1={64} y1={56} x2={90} y2={72} />
          <line x1={64} y1={56} x2={64} y2={38} stroke={ink.oxygen} />
          <line x1={154} y1={72} x2={180} y2={56} />
          <line x1={180} y1={56} x2={206} y2={72} />
        </g>
        <text x={64} y={33} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800} className="chem-text">OH</text>
        <text x={64} y={96} textAnchor="middle" fill={ink.muted} fontSize={11.5} fontWeight={700}>A</text>
        <text x={180} y={96} textAnchor="middle" fill={ink.muted} fontSize={11.5} fontWeight={700}>B</text>
      </svg>
    );
  }
  if (key === 'pyq67-opt-b' || key === 'pyq67-opt-c' || key === 'pyq67-opt-d') {
    const isB = key === 'pyq67-opt-b';
    const isC = key === 'pyq67-opt-c';
    return (
      <svg viewBox="0 0 260 116" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={116} />
        <g transform="translate(68, 62)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          <line x1={0} y1={-20} x2={0} y2={-34} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-37} textAnchor="middle" fill={ink.oxygen} fontSize={12} fontWeight={800} className="chem-text">OH</text>
          {isC && (
            <g stroke={ink.carbon} strokeWidth={1.9}>
              <line x1={17.3} y1={-10} x2={30} y2={-17} />
              <line x1={30} y1={-17} x2={30} y2={-30} />
              <line x1={30} y1={-17} x2={41} y2={-11} />
            </g>
          )}
          <text x={0} y={38} textAnchor="middle" fill={ink.muted} fontSize={11} fontWeight={700}>A</text>
        </g>
        <g transform="translate(184, 62)">
          <HexRing cx={0} cy={0} r={20} aromatic={!isB} color={ink.carbon} />
          {isB && (
            <>
              <VDoubleBond x={-13} y1={-7} y2={7} color={ink.carbon} gap={3.6} />
              <VDoubleBond x={13} y1={-7} y2={7} color={ink.carbon} gap={3.6} />
              <VDoubleBond x={0} y1={-33} y2={-20} color={ink.oxygen} gap={3.6} />
              <text x={0} y={-36} textAnchor="middle" fill={ink.oxygen} fontSize={12} fontWeight={800}>O</text>
              <VDoubleBond x={0} y1={20} y2={33} color={ink.oxygen} gap={3.6} />
              <text x={0} y={44} textAnchor="middle" fill={ink.oxygen} fontSize={12} fontWeight={800}>O</text>
            </>
          )}
          {isC && (
            <g stroke={ink.carbon} strokeWidth={1.9}>
              <line x1={17.3} y1={-10} x2={30} y2={-17} />
              <line x1={30} y1={-17} x2={30} y2={-30} />
              <line x1={30} y1={-17} x2={41} y2={-11} />
            </g>
          )}
          <text x={0} y={isB ? 54 : 38} textAnchor="middle" fill={ink.muted} fontSize={11} fontWeight={700}>B</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq67-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <g transform="translate(68, 62)">
          <HexRing cx={0} cy={0} r={21} aromatic color={solInk.carbon} />
          <line x1={18.2} y1={-10.5} x2={36} y2={-21} stroke={solInk.oxygen} strokeWidth={2.1} />
          <text x={45} y={-17} textAnchor="middle" fill={solInk.oxygen} fontSize={13} fontWeight={800}>O</text>
          <line x1={53} y1={-20} x2={72} y2={-9} stroke={solInk.hydrogen} strokeWidth={2.1} />
          <text x={80} y={-6} textAnchor="start" fill={solInk.hydrogen} fontSize={12} fontWeight={700} className="chem-text">i-Pr</text>
        </g>
        <McqArrow x1={176} x2={274} y={62} top="Conc. HI / Δ" bottom="sp³ cleavage" colored topRole="nucleophile" />
        <g transform="translate(324, 62)">
          <HexRing cx={0} cy={0} r={21} aromatic color={solInk.carbon} />
          <line x1={0} y1={-21} x2={0} y2={-36} stroke={solInk.oxygen} strokeWidth={2.1} />
          <text x={0} y={-39} textAnchor="middle" fill={solInk.oxygen} fontSize={13} fontWeight={800} className="chem-text">OH</text>
          <text x={0} y={40} textAnchor="middle" fill={solInk.nitrogen} fontSize={11.5} fontWeight={800}>Phenol (A)</text>
        </g>
        <McqArrow x1={368} x2={466} y={62} top="Zn / Δ" bottom="− ZnO" colored topRole="nucleophile" />
        <g transform="translate(520, 62)">
          <HexRing cx={0} cy={0} r={21} aromatic color={solInk.nitrogen} />
          <text x={0} y={40} textAnchor="middle" fill={solInk.nitrogen} fontSize={11.5} fontWeight={800}>Benzene (B)</text>
        </g>
      </svg>
    );
  }

  /* ==================== PYQ-68: Oxymercuration vs Hydroboration ==================== */
  if (key === 'pyq68-prompt') {
    return (
      <svg viewBox="0 0 600 118" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={118} />
        <text x={52} y={63} textAnchor="middle" fill={ink.carbon} fontSize={16} fontWeight={800}>B</text>
        <g>
          <line x1={170} y1={59} x2={74} y2={59} stroke={ink.arrow} strokeWidth={2} />
          <path d="M 82 54 L 72 59 L 82 64" fill="none" stroke={ink.arrow} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          <text x={122} y={47} textAnchor="middle" fill={ink.nucleophile} fontSize={12} fontWeight={700} className="chem-text">(BH₃)₂</text>
          <text x={122} y={76} textAnchor="middle" fill={ink.muted} fontSize={11.5} fontWeight={700} className="chem-text">H₂O₂ / OH⁻</text>
        </g>
        <text x={282} y={63} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800} className="chem-text">
          (CH₃)₃C—CH=CH₂
        </text>
        <McqArrow x1={386} x2={514} y={59} top="Hg(OAc)₂, H₂O" bottom="NaBH₄" colored={colored} fontSize={12} />
        <text x={542} y={63} textAnchor="middle" fill={ink.carbon} fontSize={16} fontWeight={800}>A</text>
      </svg>
    );
  }
  if (key === 'pyq68-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={320} y={36} textAnchor="middle" fill={solInk.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          Substrate: (CH₃)₃C—CH=CH₂ (3,3-Dimethylbut-1-ene)
        </text>
        <text x={166} y={72} textAnchor="middle" fill={solInk.nitrogen} fontSize={12.5} fontWeight={800} className="chem-text">
          A (OM–DM): (CH₃)₃C—CH(OH)—CH₃
        </text>
        <text x={166} y={96} textAnchor="middle" fill={solInk.muted} fontSize={11.5} fontWeight={700}>
          Markovnikov (no rearrangement)
        </text>
        <text x={474} y={72} textAnchor="middle" fill={solInk.nucleophile} fontSize={12.5} fontWeight={800} className="chem-text">
          B (HBO): (CH₃)₃C—CH₂—CH₂—OH
        </text>
        <text x={474} y={96} textAnchor="middle" fill={solInk.muted} fontSize={11.5} fontWeight={700}>
          Anti-Markovnikov syn addition
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-69: Cumene -> Phenol -> A & B ==================== */
  if (key === 'pyq69-prompt') {
    return (
      <svg viewBox="0 0 600 156" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={156} />
        <g transform="translate(66, 56)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
        </g>
        <McqArrow x1={104} x2={266} y={56} top2="(1) i-PrCl, AlCl₃" top="(2) O₂" bottom="(3) H⁺, H₂O" colored={colored} fontSize={11.5} />
        <text x={286} y={61} textAnchor="middle" fill={ink.carbon} fontSize={15} fontWeight={800}>P</text>
        <McqArrow x1={308} x2={468} y={56} top="Na₂Cr₂O₇ / H₂SO₄" colored={colored} fontSize={12} />
        <text x={492} y={61} textAnchor="middle" fill={ink.carbon} fontSize={15} fontWeight={800}>A</text>
        <g>
          <line x1={286} y1={74} x2={286} y2={122} stroke={ink.arrow} strokeWidth={2} />
          <path d="M 281 114 L 286 124 L 291 114" fill="none" stroke={ink.arrow} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          <text x={300} y={102} fill={ink.nucleophile} fontSize={12} fontWeight={700} className="chem-text">Br₂ in CS₂</text>
          <text x={286} y={142} textAnchor="middle" fill={ink.carbon} fontSize={15} fontWeight={800}>B</text>
        </g>
      </svg>
    );
  }
  if (
    key === 'pyq69-opt-a' ||
    key === 'pyq69-opt-b' ||
    key === 'pyq69-opt-c' ||
    key === 'pyq69-opt-d'
  ) {
    const aQuinone = key === 'pyq69-opt-b' || key === 'pyq69-opt-c';
    const bTri = key === 'pyq69-opt-c' || key === 'pyq69-opt-d';
    return (
      <svg viewBox="0 0 260 120" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={120} />
        <g transform="translate(68, 60)">
          <HexRing cx={0} cy={0} r={20} aromatic={false} color={ink.carbon} />
          {aQuinone ? (
            <>
              <VDoubleBond x={-12} y1={-7} y2={7} color={ink.carbon} gap={3.6} />
              <VDoubleBond x={12} y1={-7} y2={7} color={ink.carbon} gap={3.6} />
              <VDoubleBond x={0} y1={-32} y2={-20} color={ink.oxygen} gap={3.6} />
              <text x={0} y={-35} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>O</text>
              <VDoubleBond x={0} y1={20} y2={32} color={ink.oxygen} gap={3.6} />
              <text x={0} y={43} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>O</text>
            </>
          ) : (
            <>
              <line x1={0} y1={-20} x2={0} y2={-34} stroke={ink.oxygen} strokeWidth={2} />
              <text x={0} y={-37} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OH</text>
            </>
          )}
          <text x={0} y={54} textAnchor="middle" fill={ink.muted} fontSize={11} fontWeight={700}>A</text>
        </g>
        <text x={126} y={64} textAnchor="middle" fill={ink.muted} fontSize={11} fontWeight={700}>and</text>
        <g transform="translate(188, 60)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          <line x1={0} y1={-20} x2={0} y2={-34} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-37} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OH</text>
          <line x1={0} y1={20} x2={0} y2={33} stroke={ink.hydrogen} strokeWidth={2} />
          <text x={0} y={44} textAnchor="middle" fill={ink.hydrogen} fontSize={11} fontWeight={800}>Br</text>
          {bTri && (
            <>
              <line x1={17.3} y1={-10} x2={29} y2={-17} stroke={ink.hydrogen} strokeWidth={2} />
              <text x={33} y={-14} fill={ink.hydrogen} fontSize={11} fontWeight={800}>Br</text>
              <line x1={-17.3} y1={-10} x2={-29} y2={-17} stroke={ink.hydrogen} strokeWidth={2} />
              <text x={-33} y={-14} textAnchor="end" fill={ink.hydrogen} fontSize={11} fontWeight={800}>Br</text>
            </>
          )}
          <text x={0} y={54} textAnchor="middle" fill={ink.muted} fontSize={11} fontWeight={700}>B</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq69-sol') {
    return (
      <svg viewBox="0 0 640 132" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={132} />
        <g transform="translate(72, 64)">
          <HexRing cx={0} cy={0} r={21} aromatic color={solInk.carbon} />
          <line x1={0} y1={-21} x2={0} y2={-35} stroke={solInk.oxygen} strokeWidth={2} />
          <text x={0} y={-38} textAnchor="middle" fill={solInk.oxygen} fontSize={12.5} fontWeight={800}>OH</text>
          <text x={0} y={40} textAnchor="middle" fill={solInk.muted} fontSize={11.5} fontWeight={800}>P (Phenol)</text>
        </g>
        <McqArrow x1={116} x2={224} y={64} top="Na₂Cr₂O₇/H⁺" colored topRole="nucleophile" />
        <g transform="translate(274, 64)">
          <HexRing cx={0} cy={0} r={21} aromatic={false} color={solInk.nitrogen} />
          <VDoubleBond x={-13} y1={-7} y2={7} color={solInk.nitrogen} gap={3.6} />
          <VDoubleBond x={13} y1={-7} y2={7} color={solInk.nitrogen} gap={3.6} />
          <VDoubleBond x={0} y1={-34} y2={-21} color={solInk.oxygen} gap={3.6} />
          <text x={0} y={-37} textAnchor="middle" fill={solInk.oxygen} fontSize={12} fontWeight={800}>O</text>
          <VDoubleBond x={0} y1={21} y2={34} color={solInk.oxygen} gap={3.6} />
          <text x={0} y={46} textAnchor="middle" fill={solInk.oxygen} fontSize={12} fontWeight={800}>O</text>
          <text x={0} y={60} textAnchor="middle" fill={solInk.nitrogen} fontSize={11} fontWeight={800}>A</text>
        </g>
        <McqArrow x1={352} x2={456} y={64} top="Br₂ / CS₂" bottom="(from P)" colored topRole="nucleophile" />
        <g transform="translate(524, 64)">
          <HexRing cx={0} cy={0} r={21} aromatic color={solInk.nitrogen} />
          <line x1={0} y1={-21} x2={0} y2={-35} stroke={solInk.oxygen} strokeWidth={2} />
          <text x={0} y={-38} textAnchor="middle" fill={solInk.oxygen} fontSize={12.5} fontWeight={800}>OH</text>
          <line x1={0} y1={21} x2={0} y2={34} stroke={solInk.hydrogen} strokeWidth={2} />
          <text x={0} y={46} textAnchor="middle" fill={solInk.hydrogen} fontSize={12} fontWeight={800}>Br</text>
          <text x={0} y={60} textAnchor="middle" fill={solInk.nitrogen} fontSize={11} fontWeight={800}>B (para major)</text>
        </g>
      </svg>
    );
  }

  /* ==================== PYQ-70: 4-Hydroxybenzyl alcohol + HCl -> NaI ==================== */
  if (key === 'pyq70-prompt') {
    return (
      <svg viewBox="0 0 540 138" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={138} />
        <g transform="translate(96, 68)">
          <HexRing cx={0} cy={0} r={23} aromatic color={ink.carbon} />
          <line x1={0} y1={-23} x2={0} y2={-38} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={0} y={-41} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800} className="chem-text">CH₂OH</text>
          <line x1={0} y1={23} x2={0} y2={38} stroke={ink.oxygen} strokeWidth={2.1} />
          <text x={0} y={50} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800} className="chem-text">OH</text>
        </g>
        <McqArrow x1={154} x2={256} y={68} top="HCl, Δ" colored={colored} />
        <text x={282} y={73} textAnchor="middle" fill={ink.carbon} fontSize={16} fontWeight={800}>A</text>
        <McqArrow x1={308} x2={410} y={68} top="NaI" colored={colored} />
        <text x={436} y={73} textAnchor="middle" fill={ink.carbon} fontSize={16} fontWeight={800}>B</text>
      </svg>
    );
  }
  if (
    key === 'pyq70-opt-a' ||
    key === 'pyq70-opt-b' ||
    key === 'pyq70-opt-c' ||
    key === 'pyq70-opt-d'
  ) {
    const topGrp = key === 'pyq70-opt-a' || key === 'pyq70-opt-b' ? 'CH₂I' : 'CH₂Cl';
    const botGrp = key === 'pyq70-opt-a' || key === 'pyq70-opt-c' ? 'OH' : 'I';
    return (
      <svg viewBox="0 0 260 120" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={120} />
        <g transform="translate(130, 60)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
          <line x1={0} y1={-22} x2={0} y2={-36} stroke={ink.nucleophile} strokeWidth={2.1} />
          <text x={0} y={-40} textAnchor="middle" fill={ink.nucleophile} fontSize={13} fontWeight={800} className="chem-text">{topGrp}</text>
          <line x1={0} y1={22} x2={0} y2={36} stroke={ink.oxygen} strokeWidth={2.1} />
          <text x={0} y={48} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800} className="chem-text">{botGrp}</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq70-sol') {
    return (
      <svg viewBox="0 0 640 132" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={132} />
        <g transform="translate(86, 66)">
          <HexRing cx={0} cy={0} r={22} aromatic color={solInk.carbon} />
          <line x1={0} y1={-22} x2={0} y2={-36} stroke={solInk.oxygen} strokeWidth={2.1} />
          <text x={0} y={-40} textAnchor="middle" fill={solInk.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">CH₂OH</text>
          <line x1={0} y1={22} x2={0} y2={36} stroke={solInk.oxygen} strokeWidth={2.1} />
          <text x={0} y={48} textAnchor="middle" fill={solInk.oxygen} fontSize={12.5} fontWeight={800}>OH (sp² inert)</text>
        </g>
        <McqArrow x1={146} x2={248} y={66} top="HCl / Δ" bottom="Benzylic Sₙ1" colored topRole="hydrogen" />
        <g transform="translate(296, 66)">
          <HexRing cx={0} cy={0} r={22} aromatic color={solInk.carbon} />
          <line x1={0} y1={-22} x2={0} y2={-36} stroke={solInk.hydrogen} strokeWidth={2.1} />
          <text x={0} y={-40} textAnchor="middle" fill={solInk.hydrogen} fontSize={12.5} fontWeight={800} className="chem-text">CH₂Cl</text>
          <line x1={0} y1={22} x2={0} y2={36} stroke={solInk.oxygen} strokeWidth={2.1} />
          <text x={0} y={48} textAnchor="middle" fill={solInk.oxygen} fontSize={12.5} fontWeight={800}>OH (A)</text>
        </g>
        <McqArrow x1={346} x2={448} y={66} top="NaI" bottom="Sₙ2 exchange" colored topRole="nucleophile" />
        <g transform="translate(506, 66)">
          <HexRing cx={0} cy={0} r={22} aromatic color={solInk.nitrogen} />
          <line x1={0} y1={-22} x2={0} y2={-36} stroke={solInk.nucleophile} strokeWidth={2.1} />
          <text x={0} y={-40} textAnchor="middle" fill={solInk.nucleophile} fontSize={12.5} fontWeight={800} className="chem-text">CH₂I</text>
          <line x1={0} y1={22} x2={0} y2={36} stroke={solInk.oxygen} strokeWidth={2.1} />
          <text x={0} y={48} textAnchor="middle" fill={solInk.oxygen} fontSize={12.5} fontWeight={800}>OH (B)</text>
        </g>
      </svg>
    );
  }

  /* ==================== PYQ-71 & PYQ-72: Sols ==================== */
  if (key === 'pyq71-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <g transform="translate(92, 60)">
          <HexRing cx={0} cy={0} r={22} aromatic color={solInk.carbon} />
          <line x1={22} y1={0} x2={38} y2={0} stroke={solInk.nitrogen} strokeWidth={2} />
          <text x={42} y={4} fill={solInk.nitrogen} fontSize={13} fontWeight={800} className="chem-text">N₂⁺Cl⁻</text>
        </g>
        <McqArrow x1={196} x2={316} y={60} top="H₂O, warm" bottom="− N₂↑, − HCl" colored topRole="oxygen" bottomRole="nitrogen" />
        <g transform="translate(368, 60)">
          <HexRing cx={0} cy={0} r={22} aromatic color={solInk.nitrogen} />
          <line x1={0} y1={-22} x2={0} y2={-36} stroke={solInk.oxygen} strokeWidth={2.2} />
          <text x={0} y={-40} textAnchor="middle" fill={solInk.oxygen} fontSize={13} fontWeight={800}>OH</text>
        </g>
        <text x={516} y={56} textAnchor="middle" fill={solInk.carbon} fontSize={13.5} fontWeight={800}>Carbolic acid = Phenol</text>
        <text x={516} y={78} textAnchor="middle" fill={solInk.muted} fontSize={12} fontWeight={700}>Picric acid = 2,4,6-trinitrophenol</text>
      </svg>
    );
  }
  if (key === 'pyq72-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={165} y={44} textAnchor="middle" fill={solInk.nucleophile} fontSize={13.5} fontWeight={800} className="chem-text">
          Br₂ / H₂O (Polar solvent, ε ≈ 80)
        </text>
        <text x={165} y={70} textAnchor="middle" fill={solInk.carbon} fontSize={12} fontWeight={700}>
          PhOH ⇌ PhO⁻ + H⁺ + polarized Br₂
        </text>
        <text x={165} y={94} textAnchor="middle" fill={solInk.nitrogen} fontSize={12} fontWeight={800}>
          → 2,4,6-Tribromophenol (exhaustive)
        </text>
        <line x1={320} y1={18} x2={320} y2={102} stroke="var(--mcq-divider, #CBD5E1)" strokeWidth={1.5} />
        <text x={478} y={44} textAnchor="middle" fill={solInk.hydrogen} fontSize={13.5} fontWeight={800} className="chem-text">
          Br₂ / CHCl₃ (Low polarity, ε ≈ 4.8)
        </text>
        <text x={478} y={70} textAnchor="middle" fill={solInk.carbon} fontSize={12} fontWeight={700}>
          Phenoxide ionization suppressed
        </text>
        <text x={478} y={94} textAnchor="middle" fill={solInk.nitrogen} fontSize={12} fontWeight={800}>
          → 4-Bromophenol (mono-EAS)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-73: Ph2C(OH)CH3 from 1 mol PhMgBr ==================== */
  if (key === 'pyq73-prompt') {
    return (
      <svg viewBox="0 0 540 126" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={126} />
        <g transform="translate(270, 64)" fontSize={15} fontWeight={800} fill={ink.carbon} className="chem-text">
          <text x={0} y={5} textAnchor="middle">C</text>
          <line x1={0} y1={-12} x2={0} y2={-30} stroke={ink.carbon} strokeWidth={2} />
          <text x={0} y={-35} textAnchor="middle">Ph</text>
          <line x1={0} y1={12} x2={0} y2={30} stroke={ink.carbon} strokeWidth={2} />
          <text x={0} y={45} textAnchor="middle">CH₃</text>
          <line x1={-14} y1={0} x2={-38} y2={0} stroke={ink.carbon} strokeWidth={2} />
          <text x={-44} y={5} textAnchor="end">Ph</text>
          <line x1={14} y1={0} x2={38} y2={0} stroke={ink.oxygen} strokeWidth={2} />
          <text x={44} y={5} textAnchor="start" fill={ink.oxygen}>OH</text>
        </g>
        <text x={110} y={68} textAnchor="middle" fill={ink.muted} fontSize={13} fontWeight={700}>? + 1 eq PhMgBr →</text>
      </svg>
    );
  }
  if (key === 'pyq73-opt-c' || key === 'pyq73-opt-d') {
    const isEster = key === 'pyq73-opt-c';
    return (
      <svg viewBox="0 0 260 112" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={112} />
        <text x={130} y={76} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800} className="chem-text">
          {isEster ? 'CH₃ — C — O — Ph' : 'Ph — C — CH₃'}
        </text>
        <VDoubleBond x={isEster ? 114 : 130} y1={42} y2={58} color={ink.oxygen} />
        <text x={isEster ? 114 : 130} y={36} textAnchor="middle" fill={ink.oxygen} fontSize={14} fontWeight={800}>O</text>
      </svg>
    );
  }
  if (key === 'pyq73-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={118} y={66} textAnchor="middle" fill={solInk.carbon} fontSize={14.5} fontWeight={800} className="chem-text">
          Ph—C(=O)—CH₃
        </text>
        <McqArrow x1={194} x2={326} y={62} top="1 mol PhMgBr" bottom="then H₃O⁺" colored topRole="nucleophile" bottomRole="hydrogen" />
        <text x={484} y={54} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800} className="chem-text">
          Ph₂C(OH)CH₃ (1,1-Diphenylethanol)
        </text>
        <text x={320} y={106} textAnchor="middle" fill={solInk.muted} fontSize={11.5} fontWeight={700}>
          Ketone + 1 eq Grignard → 3° alcohol; PhCO₂Me/OAc needs 2 eq; RCN stops at ketone
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-74: o-Nitroanisole Birch reduction ==================== */
  if (key === 'pyq74-prompt') {
    return (
      <svg viewBox="0 0 540 132" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={132} />
        <g transform="translate(150, 72)">
          <HexRing cx={0} cy={0} r={24} aromatic color={ink.carbon} />
          <line x1={0} y1={-24} x2={0} y2={-40} stroke={ink.oxygen} strokeWidth={2.1} />
          <text x={0} y={-44} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800} className="chem-text">OCH₃</text>
          <line x1={-20.8} y1={-12} x2={-36} y2={-21} stroke={ink.nitrogen} strokeWidth={2.1} />
          <text x={-40} y={-18} textAnchor="end" fill={ink.nitrogen} fontSize={13} fontWeight={800} className="chem-text">O₂N</text>
        </g>
        <McqArrow x1={214} x2={394} y={70} top="(i) Na / liq. NH₃" bottom="(ii) CH₃CH₂OH" colored={colored} />
        <text x={428} y={75} textAnchor="middle" fill={ink.carbon} fontSize={16} fontWeight={800}>?</text>
      </svg>
    );
  }
  if (
    key === 'pyq74-opt-a' ||
    key === 'pyq74-opt-b' ||
    key === 'pyq74-opt-c' ||
    key === 'pyq74-opt-d'
  ) {
    const leftGrp = key === 'pyq74-opt-b' ? 'H₂N' : 'O₂N';
    const topGrp = key === 'pyq74-opt-c' ? 'OH' : 'OCH₃';
    // Ring radius 22: vertices: top(0,-22), UR(19,-11), LR(19,11), bot(0,22), LL(-19,11), UL(-19,-11)
    // In A & B: double bonds at top-right (0,-22 -> 19,-11) and bottom-left (-19,11 -> 0,22), and H on UL(-19,-11)
    // In C: double bonds at right-vertical (19,-11 -> 19,11) and left-vertical (-19,-11 -> -19,11) or bottom-right/left? In C it's top-right and bot-left without H at UL; Wait: look at batch_02 PYQ-74:
    // A: C=C at TR and LL, H on UL (O2N)
    // B: C=C at TR and LL, H on UL (H2N)
    // C: C=C at right(LR-bot) and left(UL-LL), wait in C right edge is double (top-UR? No TR + bottom-right?) Wait in batch_02 C has OH at top, O2N at UL, C=C at right-vert(UR->LR) & bot-left(LL->bot)!
    // D: C=C at right-vert(UR->LR) & left-vert(UL->LL), H on top(OCH3)
    return (
      <svg viewBox="0 0 260 120" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={120} />
        <g transform="translate(132, 66)">
          <HexRing cx={0} cy={0} r={22} aromatic={false} color={ink.carbon} />
          {key === 'pyq74-opt-a' || key === 'pyq74-opt-b' ? (
            <>
              <line x1={0} y1={-16.5} x2={15} y2={-8} stroke={ink.carbon} strokeWidth={2} />
              <line x1={-15} y1={8} x2={0} y2={16.5} stroke={ink.carbon} strokeWidth={2} />
              <line x1={-19} y1={-11} x2={-19} y2={-25} stroke={ink.carbon} strokeWidth={1.8} />
              <text x={-19} y={-28} textAnchor="middle" fill={ink.carbon} fontSize={11.5} fontWeight={800}>H</text>
            </>
          ) : key === 'pyq74-opt-c' ? (
            <>
              <line x1={14.5} y1={-9} x2={14.5} y2={9} stroke={ink.carbon} strokeWidth={2} />
              <line x1={-15} y1={8} x2={0} y2={16.5} stroke={ink.carbon} strokeWidth={2} />
            </>
          ) : (
            <>
              <line x1={14.5} y1={-9} x2={14.5} y2={9} stroke={ink.carbon} strokeWidth={2} />
              <line x1={-14.5} y1={-9} x2={-14.5} y2={9} stroke={ink.carbon} strokeWidth={2} />
              <line x1={0} y1={-22} x2={-16} y2={-22} stroke={ink.carbon} strokeWidth={1.8} />
              <text x={-19} y={-18} textAnchor="end" fill={ink.carbon} fontSize={11.5} fontWeight={800}>H</text>
            </>
          )}
          <line x1={0} y1={-22} x2={0} y2={-36} stroke={ink.oxygen} strokeWidth={2} />
          <text x={8} y={-39} textAnchor="start" fill={ink.oxygen} fontSize={12} fontWeight={800} className="chem-text">{topGrp}</text>
          <line x1={-19} y1={-11} x2={-34} y2={-3} stroke={ink.nitrogen} strokeWidth={2} />
          <text x={-37} y={2} textAnchor="end" fill={ink.nitrogen} fontSize={12} fontWeight={800} className="chem-text">{leftGrp}</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq74-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <g transform="translate(104, 66)">
          <HexRing cx={0} cy={0} r={22} aromatic={false} color={solInk.nitrogen} />
          <line x1={0} y1={-16.5} x2={15} y2={-8} stroke={solInk.nitrogen} strokeWidth={2.2} />
          <line x1={-15} y1={8} x2={0} y2={16.5} stroke={solInk.nitrogen} strokeWidth={2.2} />
          <line x1={0} y1={-22} x2={0} y2={-36} stroke={solInk.oxygen} strokeWidth={2.1} />
          <text x={4} y={-40} textAnchor="middle" fill={solInk.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">OCH₃</text>
          <line x1={-19} y1={-11} x2={-35} y2={-3} stroke={solInk.nucleophile} strokeWidth={2.1} />
          <text x={-38} y={1} textAnchor="end" fill={solInk.nucleophile} fontSize={12} fontWeight={800} className="chem-text">O₂N</text>
          <line x1={-19} y1={-11} x2={-19} y2={-25} stroke={solInk.hydrogen} strokeWidth={2} />
          <text x={-19} y={-28} textAnchor="middle" fill={solInk.hydrogen} fontSize={11.5} fontWeight={800}>H</text>
        </g>
        <text x={392} y={48} textAnchor="middle" fill={solInk.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          EDG (—OCH₃) stays on sp² alkene carbon
        </text>
        <text x={392} y={78} textAnchor="middle" fill={solInk.nucleophile} fontSize={13} fontWeight={700} className="chem-text">
          EWG (—NO₂) sits at sp³ reduced carbon (1,4-reduction across C-NO₂ & para C)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-75: TsCl/Py then NaCN/DMF ==================== */
  if (key === 'pyq75-prompt') {
    return (
      <svg viewBox="0 0 580 140" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={140} />
        <g transform="translate(80, 68)">
          <line x1={-28} y1={16} x2={0} y2={0} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={0} y1={0} x2={28} y2={16} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={28} y1={16} x2={56} y2={0} stroke={ink.carbon} strokeWidth={2.1} />
          <SolidWedge x1={0} y1={0} x2={0} y2={-26} color={ink.oxygen} />
          <text x={0} y={-30} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800} className="chem-text">OH</text>
          <SolidWedge x1={28} y1={16} x2={28} y2={42} color={ink.carbon} />
          <line x1={28} y1={42} x2={52} y2={54} stroke={ink.carbon} strokeWidth={2.1} />
        </g>
        <McqArrow x1={182} x2={466} y={68} top="(i) p-CH₃—C₆H₄—SO₂Cl, Pyridine" bottom="(ii) NaCN, DMF" colored={colored} fontSize={12.5} />
        <text x={502} y={73} textAnchor="middle" fill={ink.carbon} fontSize={16} fontWeight={800}>?</text>
      </svg>
    );
  }
  if (
    key === 'pyq75-opt-a' ||
    key === 'pyq75-opt-b' ||
    key === 'pyq75-opt-c' ||
    key === 'pyq75-opt-d'
  ) {
    // Notice exact shapes from batch_02 PYQ-75:
    // Backbone rotated 180 deg: left valley = C3 (top-left Me, bot-left Et), right peak = C2 (top CN, bot-right Me)
    const cnType = key === 'pyq75-opt-a' ? 'line' : key === 'pyq75-opt-d' ? 'dash' : 'wedge';
    const etType = key === 'pyq75-opt-b' || key === 'pyq75-opt-d' ? 'dash' : 'wedge';
    return (
      <svg viewBox="0 0 260 124" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={124} />
        <g transform="translate(116, 66)">
          <line x1={-28} y1={-16} x2={0} y2={0} stroke={ink.carbon} strokeWidth={2} />
          <line x1={0} y1={0} x2={28} y2={-16} stroke={ink.carbon} strokeWidth={2} />
          <line x1={28} y1={-16} x2={54} y2={0} stroke={ink.carbon} strokeWidth={2} />
          {cnType === 'line' && <line x1={28} y1={-16} x2={28} y2={-38} stroke={ink.nitrogen} strokeWidth={2} />}
          {cnType === 'wedge' && <SolidWedge x1={28} y1={-16} x2={28} y2={-38} color={ink.nitrogen} />}
          {cnType === 'dash' && <DashedWedge x1={28} y1={-16} x2={28} y2={-38} color={ink.nitrogen} />}
          <text x={28} y={-41} textAnchor="middle" fill={ink.nitrogen} fontSize={12} fontWeight={800} className="chem-text">CN</text>
          {etType === 'wedge' ? (
            <SolidWedge x1={0} y1={0} x2={0} y2={24} color={ink.carbon} />
          ) : (
            <DashedWedge x1={0} y1={0} x2={0} y2={24} color={ink.carbon} />
          )}
          <line x1={0} y1={24} x2={-22} y2={36} stroke={ink.carbon} strokeWidth={2} />
        </g>
      </svg>
    );
  }
  if (key === 'pyq75-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={156} y={48} textAnchor="middle" fill={solInk.carbon} fontSize={13} fontWeight={800}>
          C-2: (R)-OH → (R)-OTs (Retention)
        </text>
        <text x={156} y={76} textAnchor="middle" fill={solInk.nitrogen} fontSize={13} fontWeight={800}>
          + CN⁻ / DMF → (S)-CN (Sₙ2 Inversion)
        </text>
        <McqArrow x1={302} x2={402} y={62} top="180° Y-rotation" colored topRole="nucleophile" />
        <text x={520} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={12.5} fontWeight={800}>
          Wedge CN at C-2 (still S)
        </text>
        <text x={520} y={76} textAnchor="middle" fill={solInk.carbon} fontSize={12.5} fontWeight={800}>
          Dash Ethyl at C-3 (unchanged)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-76: Glycerol + KHSO4 ==================== */
  if (key === 'pyq76-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={122} y={62} textAnchor="middle" fill={solInk.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          HOCH₂—CH(OH)—CH₂OH
        </text>
        <McqArrow x1={232} x2={342} y={58} top="KHSO₄, Δ" bottom="− 2 H₂O" colored topRole="nucleophile" bottomRole="oxygen" />
        <text x={492} y={52} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800} className="chem-text">
          CH₂=CH—CHO (Acrolein)
        </text>
        <text x={492} y={80} textAnchor="middle" fill={solInk.oxygen} fontSize={12} fontWeight={700}>
          Pungent irritating odour (Statement II incorrect)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-77: A + EtOH -> Benzene -> Phenol ==================== */
  if (key === 'pyq77-prompt') {
    return (
      <svg viewBox="0 0 580 122" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={122} />
        <text x={106} y={66} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800} className="chem-text">
          A + CH₃CH₂OH
        </text>
        <McqArrow x1={174} x2={244} y={62} colored={colored} />
        <g transform="translate(278, 62)">
          <HexRing cx={0} cy={0} r={21} aromatic color={ink.carbon} />
        </g>
        <McqArrow x1={314} x2={474} y={62} top2="(i) H₂SO₄ (oleum), Δ" top="(ii) NaOH" bottom="(iii) HCl" colored={colored} fontSize={11.5} />
        <text x={502} y={66} textAnchor="middle" fill={ink.carbon} fontSize={16} fontWeight={800}>B</text>
      </svg>
    );
  }
  if (
    key === 'pyq77-opt-a' ||
    key === 'pyq77-opt-b' ||
    key === 'pyq77-opt-c' ||
    key === 'pyq77-opt-d'
  ) {
    if (key === 'pyq77-opt-a' || key === 'pyq77-opt-b') {
      const isB = key === 'pyq77-opt-b';
      return (
        <svg viewBox="0 0 260 116" className="block w-full max-w-[260px] h-auto select-none">
          <McqSurfaceBg width={260} height={116} />
          <text x={74} y={66} textAnchor="middle" fill={ink.nitrogen} fontSize={12.5} fontWeight={800} className="chem-text">
            {isB ? 'A = C₆H₅N₂⁺Cl⁻' : 'A = C₆H₅NH₂'}
          </text>
          <text x={144} y={66} textAnchor="middle" fill={ink.muted} fontSize={11.5} fontWeight={700}>B =</text>
          <g transform="translate(198, 66)">
            <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} />
            <line x1={0} y1={-19} x2={0} y2={-32} stroke={isB ? ink.oxygen : ink.hydrogen} strokeWidth={2} />
            <text x={0} y={-35} textAnchor="middle" fill={isB ? ink.oxygen : ink.hydrogen} fontSize={11.5} fontWeight={800}>
              {isB ? 'OH' : 'Cl'}
            </text>
          </g>
        </svg>
      );
    }
    const isC = key === 'pyq77-opt-c';
    return (
      <svg viewBox="0 0 260 116" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={116} />
        <text x={24} y={66} fill={ink.muted} fontSize={11.5} fontWeight={700}>A =</text>
        <g transform="translate(82, 66)">
          <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} />
          <line x1={0} y1={-19} x2={0} y2={-32} stroke={isC ? ink.hydrogen : ink.oxygen} strokeWidth={2} />
          <text x={0} y={-35} textAnchor="middle" fill={isC ? ink.hydrogen : ink.oxygen} fontSize={11.5} fontWeight={800}>
            {isC ? 'Cl' : 'OH'}
          </text>
        </g>
        <text x={190} y={66} textAnchor="middle" fill={ink.nitrogen} fontSize={12.5} fontWeight={800} className="chem-text">
          {isC ? 'B = C₆H₅NH₂' : 'B = C₆H₅N₂⁺Cl⁻'}
        </text>
      </svg>
    );
  }
  if (key === 'pyq77-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={112} y={56} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800} className="chem-text">
          A: C₆H₅N₂⁺Cl⁻
        </text>
        <text x={112} y={78} textAnchor="middle" fill={solInk.muted} fontSize={11.5} fontWeight={700}>+ EtOH → CH₃CHO + N₂</text>
        <McqArrow x1={194} x2={278} y={60} top="− N₂" colored topRole="nitrogen" />
        <g transform="translate(322, 60)">
          <HexRing cx={0} cy={0} r={21} aromatic color={solInk.carbon} />
        </g>
        <McqArrow x1={360} x2={486} y={60} top="Oleum, Δ" bottom="NaOH then HCl" colored topRole="nucleophile" />
        <g transform="translate(540, 60)">
          <HexRing cx={0} cy={0} r={21} aromatic color={solInk.nitrogen} />
          <line x1={0} y1={-21} x2={0} y2={-35} stroke={solInk.oxygen} strokeWidth={2.2} />
          <text x={0} y={-38} textAnchor="middle" fill={solInk.oxygen} fontSize={12.5} fontWeight={800}>OH (B)</text>
        </g>
      </svg>
    );
  }

  /* ==================== PYQ-78: Phenol acidity statements ==================== */
  if (key === 'pyq78-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={44} textAnchor="middle" fontSize={14.5} fontWeight={800} className="chem-text">
          <tspan fill={solInk.nitrogen}>Phenol (pKₐ ≈ 10)</tspan>
          <tspan fill={solInk.muted}> &gt; </tspan>
          <tspan fill={solInk.nucleophile}>Water (pKₐ ≈ 15.7)</tspan>
          <tspan fill={solInk.muted}> &gt; </tspan>
          <tspan fill={solInk.carbon}>Alcohols (pKₐ ≈ 16–18)</tspan>
        </text>
        <text x={320} y={82} textAnchor="middle" fill={solInk.oxygen} fontSize={12.5} fontWeight={700}>
          Resonance-stabilized PhO⁻ makes phenol stronger than H₂O &amp; ROH (Statement II false)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-79: 2,2,5-trimethylcyclohexanol + H+ ==================== */
  if (key === 'pyq79-prompt') {
    return (
      <svg viewBox="0 0 540 144" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={144} />
        <g transform="translate(150, 74)">
          <HexRing cx={0} cy={0} r={25} aromatic={false} color={ink.carbon} />
          {/* C1 (top-right): OH, C2 (bot-right): gem-Me2, C5 (top-left): Me */}
          <line x1={21.7} y1={-12.5} x2={36} y2={-21} stroke={ink.oxygen} strokeWidth={2.1} />
          <text x={40} y={-18} fill={ink.oxygen} fontSize={13.5} fontWeight={800} className="chem-text">OH</text>
          <line x1={21.7} y1={12.5} x2={42} y2={12.5} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={45} y={17} fill={ink.carbon} fontSize={12.5} fontWeight={800}>Me</text>
          <line x1={21.7} y1={12.5} x2={21.7} y2={34} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={21.7} y={48} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800}>Me</text>
          <line x1={-21.7} y1={-12.5} x2={-38} y2={-22} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={-42} y={-20} textAnchor="end" fill={ink.carbon} fontSize={12.5} fontWeight={800}>Me</text>
        </g>
        <McqArrow x1={226} x2={336} y={74} top="H⁺" colored={colored} />
        <text x={392} y={68} textAnchor="middle" fill={ink.carbon} fontSize={15} fontWeight={800}>P</text>
        <text x={392} y={90} textAnchor="middle" fill={ink.muted} fontSize={12} fontWeight={700}>Major Product</text>
      </svg>
    );
  }
  if (
    key === 'pyq79-opt-a' ||
    key === 'pyq79-opt-b' ||
    key === 'pyq79-opt-c' ||
    key === 'pyq79-opt-d'
  ) {
    return (
      <svg viewBox="0 0 260 120" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={120} />
        <g transform="translate(130, 64)">
          <HexRing cx={0} cy={0} r={22} aromatic={false} color={ink.carbon} />
          <line x1={-19} y1={-11} x2={-34} y2={-20} stroke={ink.carbon} strokeWidth={2} />
          <text x={-37} y={-17} textAnchor="end" fill={ink.carbon} fontSize={11.5} fontWeight={800}>Me</text>
          {key === 'pyq79-opt-a' && (
            <>
              <line x1={0} y1={-17} x2={15} y2={-8.5} stroke={ink.carbon} strokeWidth={2} />
              <line x1={19} y1={11} x2={36} y2={11} stroke={ink.carbon} strokeWidth={2} />
              <text x={39} y={15} fill={ink.carbon} fontSize={11.5} fontWeight={800}>Me</text>
              <line x1={19} y1={11} x2={19} y2={30} stroke={ink.carbon} strokeWidth={2} />
              <text x={19} y={42} textAnchor="middle" fill={ink.carbon} fontSize={11.5} fontWeight={800}>Me</text>
            </>
          )}
          {key === 'pyq79-opt-b' && (
            <>
              <line x1={15} y1={8.5} x2={0} y2={17} stroke={ink.carbon} strokeWidth={2} />
              <line x1={19} y1={-11} x2={34} y2={-20} stroke={ink.carbon} strokeWidth={2} />
              <text x={37} y={-17} fill={ink.carbon} fontSize={11.5} fontWeight={800}>Me</text>
              <line x1={19} y1={11} x2={34} y2={20} stroke={ink.carbon} strokeWidth={2} />
              <text x={37} y={24} fill={ink.carbon} fontSize={11.5} fontWeight={800}>Me</text>
            </>
          )}
          {key === 'pyq79-opt-c' && (
            <>
              <line x1={14.5} y1={-9} x2={14.5} y2={9} stroke={ink.carbon} strokeWidth={2.2} />
              <line x1={19} y1={-11} x2={34} y2={-20} stroke={ink.carbon} strokeWidth={2} />
              <text x={37} y={-17} fill={ink.carbon} fontSize={11.5} fontWeight={800}>Me</text>
              <line x1={19} y1={11} x2={34} y2={20} stroke={ink.carbon} strokeWidth={2} />
              <text x={37} y={24} fill={ink.carbon} fontSize={11.5} fontWeight={800}>Me</text>
            </>
          )}
          {key === 'pyq79-opt-d' && (
            <>
              <line x1={19} y1={-11} x2={34} y2={-20} stroke={ink.carbon} strokeWidth={2} />
              <text x={37} y={-17} fill={ink.carbon} fontSize={11.5} fontWeight={800}>Me</text>
              <HDoubleBond x1={19} x2={39} y={11} color={ink.carbon} gap={3.6} />
              <text x={42} y={15} fill={ink.carbon} fontSize={11.5} fontWeight={800}>CH₂</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq79-sol') {
    return (
      <svg viewBox="0 0 640 126" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={126} />
        <g transform="translate(88, 66)">
          <HexRing cx={0} cy={0} r={21} aromatic={false} color={solInk.carbon} />
          <line x1={18.2} y1={-10.5} x2={18.2} y2={10.5} stroke={solInk.carbon} strokeWidth={2} />
          <text x={30} y={-10} fill={solInk.electrons} fontSize={13} fontWeight={800}>⊕</text>
          <text x={0} y={38} textAnchor="middle" fill={solInk.muted} fontSize={11.5} fontWeight={700}>2° Cation</text>
        </g>
        <McqArrow x1={142} x2={252} y={66} top="1,2-Me shift" colored topRole="nucleophile" />
        <g transform="translate(306, 66)">
          <HexRing cx={0} cy={0} r={21} aromatic={false} color={solInk.carbon} />
          <line x1={18.2} y1={-10.5} x2={32} y2={-18} stroke={solInk.nucleophile} strokeWidth={2} />
          <line x1={18.2} y1={10.5} x2={32} y2={18} stroke={solInk.carbon} strokeWidth={2} />
          <text x={36} y={22} fill={solInk.electrons} fontSize={13} fontWeight={800}>⊕</text>
          <text x={0} y={38} textAnchor="middle" fill={solInk.muted} fontSize={11.5} fontWeight={700}>3° Cation</text>
        </g>
        <McqArrow x1={372} x2={468} y={66} top="− H⁺ (Zaitsev)" colored topRole="hydrogen" />
        <g transform="translate(524, 66)">
          <HexRing cx={0} cy={0} r={21} aromatic={false} color={solInk.nitrogen} />
          <line x1={13.5} y1={-8.5} x2={13.5} y2={8.5} stroke={solInk.nitrogen} strokeWidth={2.2} />
          <line x1={18.2} y1={-10.5} x2={32} y2={-18} stroke={solInk.nucleophile} strokeWidth={2} />
          <text x={35} y={-15} fill={solInk.nucleophile} fontSize={11.5} fontWeight={800}>Me</text>
          <line x1={18.2} y1={10.5} x2={32} y2={18} stroke={solInk.carbon} strokeWidth={2} />
          <text x={35} y={22} fill={solInk.carbon} fontSize={11.5} fontWeight={800}>Me</text>
          <line x1={-18.2} y1={-10.5} x2={-32} y2={-18} stroke={solInk.carbon} strokeWidth={2} />
          <text x={-35} y={-15} textAnchor="end" fill={solInk.carbon} fontSize={11.5} fontWeight={800}>Me</text>
          <text x={0} y={40} textAnchor="middle" fill={solInk.nitrogen} fontSize={11.5} fontWeight={800}>Tetrasubstituted alkene</text>
        </g>
      </svg>
    );
  }

  /* ==================== PYQ-80: Match Phenol conversions ==================== */
  if (key === 'pyq80-prompt') {
    return (
      <svg viewBox="0 0 600 220" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={220} />
        <text x={24} y={28} fill={ink.muted} fontSize={12} fontWeight={800}>List I (Transformations)</text>
        <text x={378} y={28} fill={ink.muted} fontSize={12} fontWeight={800}>List II (Reagents)</text>
        <line x1={356} y1={14} x2={356} y2={206} stroke={ink.muted} strokeOpacity={0.35} strokeWidth={1.2} />
        {/* 4 compact rows */}
        {[
          { y: 58, tag: '(A)', prod: 'CHO', extra: 'o' },
          { y: 102, tag: '(B)', prod: '', extra: 'benzene' },
          { y: 146, tag: '(C)', prod: 'O', extra: 'quinone' },
          { y: 190, tag: '(D)', prod: 'Br', extra: 'p' },
        ].map((row) => (
          <g key={row.tag} transform={`translate(40, ${row.y})`}>
            <text x={0} y={4} fill={ink.carbon} fontSize={12.5} fontWeight={800}>{row.tag}</text>
            <g transform="translate(52, 0)">
              <HexRing cx={0} cy={0} r={14} aromatic color={ink.carbon} />
              <line x1={0} y1={-14} x2={0} y2={-22} stroke={ink.oxygen} strokeWidth={1.7} />
              <text x={6} y={-15} fill={ink.oxygen} fontSize={10.5} fontWeight={800}>OH</text>
            </g>
            <McqArrow x1={82} x2={132} y={0} colored={colored} />
            <g transform="translate(174, 0)">
              <HexRing cx={0} cy={0} r={14} aromatic={row.extra !== 'quinone'} color={ink.carbon} />
              {row.extra === 'o' && (
                <>
                  <line x1={0} y1={-14} x2={0} y2={-22} stroke={ink.oxygen} strokeWidth={1.7} />
                  <text x={6} y={-15} fill={ink.oxygen} fontSize={10.5} fontWeight={800}>OH</text>
                  <line x1={12.1} y1={-7} x2={21} y2={-11} stroke={ink.nucleophile} strokeWidth={1.7} />
                  <text x={24} y={-8} fill={ink.nucleophile} fontSize={10.5} fontWeight={800}>CHO</text>
                </>
              )}
              {row.extra === 'quinone' && (
                <>
                  <VDoubleBond x={-8.5} y1={-4.5} y2={4.5} color={ink.carbon} gap={3} />
                  <VDoubleBond x={8.5} y1={-4.5} y2={4.5} color={ink.carbon} gap={3} />
                  <line x1={0} y1={-14} x2={0} y2={-22} stroke={ink.oxygen} strokeWidth={2} />
                  <text x={6} y={-15} fill={ink.oxygen} fontSize={10.5} fontWeight={800}>=O</text>
                  <line x1={0} y1={14} x2={0} y2={22} stroke={ink.oxygen} strokeWidth={2} />
                  <text x={6} y={24} fill={ink.oxygen} fontSize={10.5} fontWeight={800}>=O</text>
                </>
              )}
              {row.extra === 'p' && (
                <>
                  <line x1={0} y1={-14} x2={0} y2={-22} stroke={ink.oxygen} strokeWidth={1.7} />
                  <text x={6} y={-15} fill={ink.oxygen} fontSize={10.5} fontWeight={800}>OH</text>
                  <line x1={0} y1={14} x2={0} y2={22} stroke={ink.hydrogen} strokeWidth={1.7} />
                  <text x={7} y={24} fill={ink.hydrogen} fontSize={10.5} fontWeight={800}>Br</text>
                </>
              )}
            </g>
          </g>
        ))}
        <g fontSize={13} fontWeight={700} fill={ink.carbon} className="chem-text">
          <text x={378} y={62}>I.   Br₂ in CS₂</text>
          <text x={378} y={106}>II.  Na₂Cr₂O₇ / H₂SO₄</text>
          <text x={378} y={150}>III. Zn</text>
          <text x={378} y={194}>IV.  CHCl₃ / NaOH</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq80-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={44} textAnchor="middle" fill={solInk.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          Salicylaldehyde → CHCl₃/NaOH (IV)  ·  Benzene → Zn (III)
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800} className="chem-text">
          p-Benzoquinone → Na₂Cr₂O₇/H₂SO₄ (II)  ·  4-Bromophenol → Br₂/CS₂ (I)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-81: BrMgCH2CH2MgBr + pentane-2,4-dione ==================== */
  if (key === 'pyq81-prompt') {
    return (
      <svg viewBox="0 0 600 130" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={130} />
        <g transform="translate(34, 42)" stroke={ink.carbon} strokeWidth={2}>
          <line x1={0} y1={14} x2={0} y2={38} />
          <line x1={0} y1={14} x2={18} y2={4} />
          <line x1={0} y1={38} x2={18} y2={48} />
          <text x={21} y={8} stroke="none" fill={ink.nucleophile} fontSize={12.5} fontWeight={800}>MgBr</text>
          <text x={21} y={53} stroke="none" fill={ink.nucleophile} fontSize={12.5} fontWeight={800}>MgBr</text>
        </g>
        <text x={112} y={72} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>+</text>
        <text x={228} y={74} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          CH₃—C(=O)—CH₂—C(=O)—CH₃
        </text>
        <McqArrow x1={336} x2={406} y={70} colored={colored} />
        <text x={422} y={74} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800}>&apos;A&apos;</text>
        <McqArrow x1={438} x2={514} y={70} top="H₂O" colored={colored} />
        <text x={546} y={74} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800}>&apos;B&apos;</text>
      </svg>
    );
  }
  if (
    key === 'pyq81-opt-a' ||
    key === 'pyq81-opt-b' ||
    key === 'pyq81-opt-c' ||
    key === 'pyq81-opt-d'
  ) {
    if (key === 'pyq81-opt-b') {
      return (
        <svg viewBox="0 0 260 118" className="block w-full max-w-[260px] h-auto select-none">
          <McqSurfaceBg width={260} height={118} />
          <g transform="translate(130, 58)">
            <HexRing cx={0} cy={0} r={22} aromatic={false} color={ink.carbon} />
            <line x1={0} y1={-22} x2={0} y2={-35} stroke={ink.oxygen} strokeWidth={2} />
            <text x={0} y={-38} textAnchor="middle" fill={ink.oxygen} fontSize={12} fontWeight={800}>OH</text>
            <line x1={0} y1={22} x2={0} y2={35} stroke={ink.oxygen} strokeWidth={2} />
            <text x={0} y={46} textAnchor="middle" fill={ink.oxygen} fontSize={12} fontWeight={800}>OH</text>
          </g>
        </svg>
      );
    }
    // Pentagon vertices centered at (130, 62), r=24: top(0,-24), UR(22.8,-7.4), LR(14.1,19.4), LL(-14.1,19.4), UL(-22.8,-7.4)
    return (
      <svg viewBox="0 0 260 118" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={118} />
        <g transform="translate(130, 64)">
          <polygon
            points="0,-23 22,-7 14,19 -14,19 -22,-7"
            fill="none"
            stroke={ink.carbon}
            strokeWidth={2.1}
            strokeLinejoin="round"
          />
          {key === 'pyq81-opt-a' && (
            <>
              <line x1={22} y1={-7} x2={34} y2={-20} stroke={ink.oxygen} strokeWidth={2} />
              <text x={37} y={-21} fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OH</text>
              <line x1={22} y1={-7} x2={36} y2={3} stroke={ink.carbon} strokeWidth={2} />
              <text x={39} y={8} fill={ink.carbon} fontSize={11.5} fontWeight={800}>CH₃</text>
              <line x1={-14} y1={19} x2={-29} y2={26} stroke={ink.oxygen} strokeWidth={2} />
              <text x={-32} y={29} textAnchor="end" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>HO</text>
              <line x1={-14} y1={19} x2={-4} y2={35} stroke={ink.carbon} strokeWidth={2} />
              <text x={2} y={44} fill={ink.carbon} fontSize={11.5} fontWeight={800}>CH₃</text>
            </>
          )}
          {key === 'pyq81-opt-c' && (
            <>
              <line x1={0} y1={-23} x2={0} y2={-37} stroke={ink.oxygen} strokeWidth={2} />
              <text x={0} y={-40} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OH</text>
              <line x1={14} y1={19} x2={26} y2={32} stroke={ink.oxygen} strokeWidth={2} />
              <text x={29} y={38} fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OH</text>
              <line x1={-22} y1={-7} x2={-36} y2={-15} stroke={ink.carbon} strokeWidth={2} />
              <text x={-39} y={-12} textAnchor="end" fill={ink.carbon} fontSize={11.5} fontWeight={800}>H₃C</text>
              <line x1={-14} y1={19} x2={-28} y2={28} stroke={ink.carbon} strokeWidth={2} />
              <text x={-31} y={32} textAnchor="end" fill={ink.carbon} fontSize={11.5} fontWeight={800}>H₃C</text>
            </>
          )}
          {key === 'pyq81-opt-d' && (
            <>
              <line x1={22} y1={-7} x2={36} y2={-16} stroke={ink.oxygen} strokeWidth={3} />
              <text x={39} y={-15} fill={ink.oxygen} fontSize={11.5} fontWeight={800}>O</text>
              <line x1={-22} y1={-7} x2={-36} y2={-16} stroke={ink.oxygen} strokeWidth={3} />
              <text x={-39} y={-15} textAnchor="end" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>O</text>
              <line x1={14} y1={19} x2={26} y2={32} stroke={ink.carbon} strokeWidth={2} />
              <text x={29} y={38} fill={ink.carbon} fontSize={11.5} fontWeight={800}>CH₃</text>
              <line x1={-14} y1={19} x2={-26} y2={32} stroke={ink.carbon} strokeWidth={2} />
              <text x={-29} y={38} textAnchor="end" fill={ink.carbon} fontSize={11.5} fontWeight={800}>H₃C</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq81-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={144} y={52} textAnchor="middle" fill={solInk.nucleophile} fontSize={13} fontWeight={800} className="chem-text">
          BrMg—CH₂—CH₂—MgBr (2 C)
        </text>
        <text x={144} y={78} textAnchor="middle" fill={solInk.carbon} fontSize={13} fontWeight={800} className="chem-text">
          + CH₃CO—CH₂—COCH₃ (3 C span)
        </text>
        <McqArrow x1={276} x2={382} y={62} top="Cyclization" bottom="then H₂O" colored topRole="nucleophile" />
        <text x={508} y={54} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          1,3-Dimethylcyclopentane-1,3-diol
        </text>
        <text x={320} y={108} textAnchor="middle" fill={solInk.muted} fontSize={11.5} fontWeight={700}>
          2 + 3 = 5-membered ring; both C=O become 3° alcohols
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-82: Methyl benzoate + 2 eq PhMgBr ==================== */
  if (key === 'pyq82-prompt') {
    return (
      <svg viewBox="0 0 580 144" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={144} />
        <text x={72} y={76} textAnchor="middle" fill={ink.carbon} fontSize={16} fontWeight={800}>2 A</text>
        <McqArrow x1={108} x2={292} y={72} top2="(i) 2 Mg, THF" top="(ii) Methyl benzoate" bottom="(iii) H₂O / H⁺" colored={colored} fontSize={12} />
        <g transform="translate(420, 72)">
          <text x={0} y={4} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>C</text>
          <line x1={0} y1={-10} x2={0} y2={-28} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-32} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800}>OH</text>
          <HexRing cx={-48} cy={14} r={18} aromatic color={ink.carbon} />
          <line x1={-8} y1={4} x2={-30} y2={8} stroke={ink.carbon} strokeWidth={2} />
          <HexRing cx={48} cy={14} r={18} aromatic color={ink.carbon} />
          <line x1={8} y1={4} x2={30} y2={8} stroke={ink.carbon} strokeWidth={2} />
          <HexRing cx={0} cy={46} r={18} aromatic color={ink.carbon} />
          <line x1={0} y1={10} x2={0} y2={28} stroke={ink.carbon} strokeWidth={2} />
        </g>
      </svg>
    );
  }
  if (key === 'pyq82-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={116} y={62} textAnchor="middle" fill={solInk.nucleophile} fontSize={14} fontWeight={800} className="chem-text">
          2 PhBr + 2 Mg → 2 PhMgBr
        </text>
        <McqArrow x1={230} x2={366} y={58} top="PhCO₂Me" bottom="then H₃O⁺" colored topRole="carbon" bottomRole="hydrogen" />
        <text x={500} y={54} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800} className="chem-text">
          Ph₃C—OH (Triphenylmethanol)
        </text>
        <text x={320} y={104} textAnchor="middle" fill={solInk.muted} fontSize={12} fontWeight={700}>
          1 Ph from ester + 2 Ph from PhMgBr (bromobenzene)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-83: Alcohol + 3,4-dihydro-2H-pyran / H+ ==================== */
  if (key === 'pyq83-prompt') {
    return (
      <svg viewBox="0 0 580 124" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={124} />
        <g transform="translate(88, 66)" stroke={ink.carbon} strokeWidth={2.1} strokeLinecap="round">
          <line x1={-36} y1={-12} x2={-16} y2={0} />
          <line x1={-36} y1={12} x2={-16} y2={0} />
          <line x1={-16} y1={0} x2={8} y2={-12} />
          <line x1={8} y1={-12} x2={32} y2={0} />
          <text x={36} y={5} stroke="none" fill={ink.oxygen} fontSize={14} fontWeight={800}>OH</text>
        </g>
        <text x={176} y={71} textAnchor="middle" fill={ink.carbon} fontSize={15} fontWeight={800}>+</text>
        <g transform="translate(232, 66)">
          <HexRing cx={0} cy={0} r={24} aromatic={false} color={ink.carbon} />
          <line x1={-16} y1={-9} x2={-16} y2={9} stroke={ink.carbon} strokeWidth={2.2} />
          <circle cx={0} cy={24} r={10} fill="var(--mcq-plate-fill, #FBF8F3)" />
          <text x={0} y={29} textAnchor="middle" fill={ink.oxygen} fontSize={14} fontWeight={800}>O</text>
        </g>
        <McqArrow x1={284} x2={394} y={66} top="H⁺" colored={colored} />
        <text x={426} y={71} textAnchor="middle" fill={ink.carbon} fontSize={16} fontWeight={800}>?</text>
      </svg>
    );
  }
  if (
    key === 'pyq83-opt-a' ||
    key === 'pyq83-opt-b' ||
    key === 'pyq83-opt-c' ||
    key === 'pyq83-opt-d'
  ) {
    if (key === 'pyq83-opt-b' || key === 'pyq83-opt-c') {
      return (
        <svg viewBox="0 0 260 112" className="block w-full max-w-[260px] h-auto select-none">
          <McqSurfaceBg width={260} height={112} />
          <g transform="translate(36, 58)" stroke={ink.carbon} strokeWidth={1.9} strokeLinecap="round">
            <line x1={0} y1={-10} x2={16} y2={0} />
            <line x1={0} y1={10} x2={16} y2={0} />
            <line x1={16} y1={0} x2={34} y2={-10} />
            <line x1={34} y1={-10} x2={50} y2={0} />
            <text x={55} y={4} stroke="none" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>O</text>
            <line x1={68} y1={0} x2={86} y2={-10} />
            <line x1={86} y1={-10} x2={104} y2={0} />
            <line x1={104} y1={0} x2={122} y2={-10} />
            <line x1={122} y1={-10} x2={140} y2={0} />
            {key === 'pyq83-opt-b' ? (
              <>
                <line x1={140} y1={0} x2={158} y2={-10} />
                <text x={162} y={-8} stroke="none" fill={ink.oxygen} fontSize={12} fontWeight={800}>OH</text>
              </>
            ) : (
              <>
                <line x1={140} y1={0} x2={158} y2={-10} />
                <VDoubleBond x={158} y1={-24} y2={-10} color={ink.oxygen} gap={3.4} />
                <text x={158} y={-27} textAnchor="middle" stroke="none" fill={ink.oxygen} fontSize={12} fontWeight={800}>O</text>
                <text x={166} y={4} stroke="none" fill={ink.carbon} fontSize={12} fontWeight={800}>H</text>
              </>
            )}
          </g>
        </svg>
      );
    }
    const atC2 = key === 'pyq83-opt-d';
    return (
      <svg viewBox="0 0 260 116" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={116} />
        <g transform="translate(52, 58)" stroke={ink.carbon} strokeWidth={2} strokeLinecap="round">
          <line x1={-16} y1={-10} x2={0} y2={0} />
          <line x1={-16} y1={10} x2={0} y2={0} />
          <line x1={0} y1={0} x2={22} y2={-10} />
          <line x1={22} y1={-10} x2={44} y2={0} />
          <text x={52} y={5} stroke="none" textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800}>O</text>
          <line x1={62} y1={0} x2={84} y2={atC2 ? -10 : 12} />
        </g>
        <g transform="translate(154, 58)">
          <HexRing cx={0} cy={0} r={21} aromatic={false} color={ink.carbon} />
          <circle cx={0} cy={21} r={9} fill="var(--mcq-plate-fill, #FBF8F3)" />
          <text x={0} y={26} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800}>O</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq83-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <g transform="translate(88, 60)">
          <HexRing cx={0} cy={0} r={21} aromatic={false} color={solInk.carbon} />
          <circle cx={0} cy={21} r={9} fill="var(--mcq-plate-fill, #FBF8F3)" />
          <text x={0} y={26} textAnchor="middle" fill={solInk.oxygen} fontSize={13} fontWeight={800}>O</text>
          <text x={-26} y={14} fill={solInk.electrons} fontSize={12.5} fontWeight={800}>⊕C-2</text>
        </g>
        <McqArrow x1={146} x2={274} y={60} top="ROH traps C-2" bottom="acetal C(OR)—O" colored topRole="nucleophile" />
        <text x={456} y={52} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          THP Ether Acetal (attached at C-2 next to ring O)
        </text>
        <text x={320} y={106} textAnchor="middle" fill={solInk.muted} fontSize={12} fontWeight={700}>
          Oxocarbenium lone-pair resonance stabilizes C-2 exclusively over C-3
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-84: Reimer-Tiemann intermediate X ==================== */
  if (key === 'pyq84-prompt') {
    return (
      <svg viewBox="0 0 580 150" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={150} />
        <text x={82} y={68} textAnchor="middle" fill={ink.carbon} fontSize={13} fontWeight={800} className="chem-text">
          CHCl₃ + Aq. NaOH +
        </text>
        <g transform="translate(184, 68)">
          <HexRing cx={0} cy={0} r={21} aromatic color={ink.carbon} />
          <line x1={0} y1={-21} x2={0} y2={-35} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-38} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>OH</text>
        </g>
        <McqArrow x1={222} x2={288} y={68} colored={colored} />
        <text x={312} y={72} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>[X]</text>
        <g>
          <line x1={312} y1={82} x2={312} y2={118} stroke={ink.arrow} strokeWidth={2} />
          <path d="M 307 110 L 312 120 L 317 110" fill="none" stroke={ink.arrow} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          <text x={324} y={96} fill={ink.muted} fontSize={11.5} fontWeight={700}>(1) NaOH</text>
          <text x={324} y={112} fill={ink.muted} fontSize={11.5} fontWeight={700}>(2) H⁺</text>
        </g>
        <g transform="translate(466, 86)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          <line x1={0} y1={-20} x2={0} y2={-33} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-36} textAnchor="middle" fill={ink.oxygen} fontSize={12} fontWeight={800}>OH</text>
          <line x1={17.3} y1={10} x2={30} y2={17} stroke={ink.nucleophile} strokeWidth={2} />
          <text x={34} y={22} fill={ink.nucleophile} fontSize={12} fontWeight={800}>CHO</text>
        </g>
      </svg>
    );
  }
  if (
    key === 'pyq84-opt-a' ||
    key === 'pyq84-opt-b' ||
    key === 'pyq84-opt-c' ||
    key === 'pyq84-opt-d'
  ) {
    const isSalt = key === 'pyq84-opt-c' || key === 'pyq84-opt-d';
    const isCCl3 = key === 'pyq84-opt-a' || key === 'pyq84-opt-d';
    return (
      <svg viewBox="0 0 260 116" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={116} />
        <g transform="translate(118, 66)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
          <line x1={0} y1={-22} x2={0} y2={-36} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-39} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">
            {isSalt ? 'O⁻Na⁺' : 'OH'}
          </text>
          <line x1={19} y1={11} x2={34} y2={19} stroke={ink.hydrogen} strokeWidth={2} />
          <text x={37} y={24} fill={ink.hydrogen} fontSize={12.5} fontWeight={800} className="chem-text">
            {isCCl3 ? 'CCl₃' : 'CHCl₂'}
          </text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq84-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={118} y={56} textAnchor="middle" fill={solInk.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          CHCl₃ + OH⁻ → :CCl₂
        </text>
        <text x={118} y={80} textAnchor="middle" fill={solInk.muted} fontSize={11.5} fontWeight={700}>Dichlorocarbene electrophile</text>
        <McqArrow x1={216} x2={316} y={62} top="PhO⁻Na⁺" colored topRole="oxygen" />
        <g transform="translate(366, 66)">
          <HexRing cx={0} cy={0} r={21} aromatic color={solInk.nitrogen} />
          <line x1={0} y1={-21} x2={0} y2={-34} stroke={solInk.oxygen} strokeWidth={2} />
          <text x={0} y={-37} textAnchor="middle" fill={solInk.oxygen} fontSize={12.5} fontWeight={800}>O⁻Na⁺</text>
          <line x1={18.2} y1={10.5} x2={32} y2={18} stroke={solInk.hydrogen} strokeWidth={2} />
          <text x={35} y={23} fill={solInk.hydrogen} fontSize={12.5} fontWeight={800} className="chem-text">CHCl₂</text>
        </g>
        <text x={528} y={66} textAnchor="middle" fill={solInk.nitrogen} fontSize={12.5} fontWeight={800}>
          [X] prior to —CHO hydrolysis
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-85: Cumene hydroperoxide ==================== */
  if (key === 'pyq85-prompt') {
    return (
      <svg viewBox="0 0 600 132" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={132} />
        <g transform="translate(74, 72)">
          <HexRing cx={0} cy={0} r={21} aromatic color={ink.carbon} />
          <line x1={0} y1={-21} x2={0} y2={-35} stroke={ink.carbon} strokeWidth={2} />
          <text x={0} y={-39} textAnchor="middle" fill={ink.carbon} fontSize={12} fontWeight={800}>CH(CH₃)₂</text>
        </g>
        <McqArrow x1={122} x2={198} y={68} top="+ O₂" colored={colored} />
        <g transform="translate(268, 72)">
          <HexRing cx={0} cy={0} r={21} aromatic color={ink.carbon} />
          <line x1={0} y1={-21} x2={0} y2={-35} stroke={ink.carbon} strokeWidth={2} />
          <text x={14} y={-39} textAnchor="middle" fill={ink.oxygen} fontSize={12} fontWeight={800} className="chem-text">
            C(CH₃)₂—O—O—H
          </text>
        </g>
        <McqArrow x1={356} x2={456} y={68} top="H⁺ / H₂O" colored={colored} />
        <text x={506} y={73} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>A and B</text>
      </svg>
    );
  }
  if (
    key === 'pyq85-opt-a' ||
    key === 'pyq85-opt-b' ||
    key === 'pyq85-opt-c' ||
    key === 'pyq85-opt-d'
  ) {
    const topGrp = key === 'pyq85-opt-a' ? 'CH₃' : 'OH';
    const rightTxt = key === 'pyq85-opt-a' ? 'CH₃COOH' : 'CH₃COCH₃';
    return (
      <svg viewBox="0 0 260 116" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={116} />
        <g transform="translate(76, 66)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          <line x1={0} y1={-20} x2={0} y2={-34} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-37} textAnchor="middle" fill={ink.oxygen} fontSize={12} fontWeight={800} className="chem-text">{topGrp}</text>
          {key === 'pyq85-opt-b' && (
            <>
              <line x1={17.3} y1={10} x2={30} y2={17} stroke={ink.oxygen} strokeWidth={2} />
              <text x={33} y={21} fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OH</text>
            </>
          )}
          {key === 'pyq85-opt-d' && (
            <>
              <line x1={17.3} y1={-10} x2={30} y2={-17} stroke={ink.oxygen} strokeWidth={2} />
              <text x={33} y={-14} fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OH</text>
            </>
          )}
        </g>
        <text x={182} y={70} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800} className="chem-text">
          , {rightTxt}
        </text>
      </svg>
    );
  }
  if (key === 'pyq85-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={144} y={56} textAnchor="middle" fill={solInk.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          Ph—C(Me)₂—O—O⁺H₂
        </text>
        <text x={144} y={80} textAnchor="middle" fill={solInk.muted} fontSize={11.5} fontWeight={700}>− H₂O + 1,2-Ph migration</text>
        <McqArrow x1={256} x2={358} y={60} top="H₂O cleavage" colored topRole="oxygen" />
        <text x={500} y={54} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800} className="chem-text">
          Phenol (PhOH) + Acetone (CH₃COCH₃)
        </text>
        <text x={500} y={80} textAnchor="middle" fill={solInk.muted} fontSize={11.5} fontWeight={700}>
          Industrial Hock cumene phenol synthesis
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-86: 3,3-dimethylbutan-2-ol dehydration ==================== */
  if (key === 'pyq86-prompt') {
    return (
      <svg viewBox="0 0 580 122" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={122} />
        <text x={148} y={66} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800} className="chem-text">
          (CH₃)₃C—CH(OH)—CH₃
        </text>
        <McqArrow x1={252} x2={394} y={62} top="conc. H₂SO₄" bottom="a few drops" colored={colored} />
        <text x={474} y={66} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>Major Product</text>
      </svg>
    );
  }
  if (
    key === 'pyq86-opt-a' ||
    key === 'pyq86-opt-b' ||
    key === 'pyq86-opt-c' ||
    key === 'pyq86-opt-d'
  ) {
    const formulaMap: Record<string, string> = {
      'pyq86-opt-a': '(CH₃)₂C = C(CH₃)₂',
      'pyq86-opt-b': '(CH₃)₂C = CH — CH₃',
      'pyq86-opt-c': '(CH₃)₃C — CH = CH₂',
      'pyq86-opt-d': 'CH₃—C(CH₃)=CH—CH₂CH₃',
    };
    return (
      <svg viewBox="0 0 260 100" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={100} />
        <text x={130} y={55} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          {formulaMap[key]}
        </text>
      </svg>
    );
  }
  if (key === 'pyq86-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={118} y={64} textAnchor="middle" fill={solInk.carbon} fontSize={13} fontWeight={800} className="chem-text">
          (CH₃)₃C—C⁺H—CH₃
        </text>
        <McqArrow x1={206} x2={316} y={60} top="1,2-Me shift" colored topRole="nucleophile" />
        <text x={402} y={64} textAnchor="middle" fill={solInk.electrons} fontSize={13} fontWeight={800} className="chem-text">
          (CH₃)₂C⁺—CH(CH₃)₂
        </text>
        <McqArrow x1={484} x2={548} y={60} top="− H⁺" colored topRole="hydrogen" />
        <text x={596} y={58} textAnchor="middle" fill={solInk.nitrogen} fontSize={12.5} fontWeight={800} className="chem-text">
          Me₂C=CMe₂
        </text>
        <text x={596} y={78} textAnchor="middle" fill={solInk.muted} fontSize={10.5} fontWeight={700}>Zaitsev</text>
      </svg>
    );
  }

  /* ==================== PYQ-87: Propene + Br2 water ==================== */
  if (key === 'pyq87-sol') {
    return (
      <svg viewBox="0 0 640 118" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={118} />
        <text x={122} y={62} textAnchor="middle" fill={solInk.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          CH₃—CH=CH₂ + Br₂
        </text>
        <McqArrow x1={206} x2={294} y={58} top="cyclic Br⁺" colored topRole="hydrogen" />
        <text x={380} y={52} textAnchor="middle" fill={solInk.electrons} fontSize={13} fontWeight={800}>
          δ⁺ stronger at 2° C-2
        </text>
        <text x={380} y={76} textAnchor="middle" fill={solInk.oxygen} fontSize={12} fontWeight={700}>
          H₂O attacks C-2 (Markovnikov)
        </text>
        <text x={552} y={62} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800} className="chem-text">
          BrCH₂—CH(OH)—CH₃
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-88: Phenol + 1-bromo-3-methylbut-2-ene SN2 ==================== */
  if (key === 'pyq88-prompt') {
    return (
      <svg viewBox="0 0 580 132" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={132} />
        <g transform="translate(72, 68)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
          <line x1={0} y1={-22} x2={0} y2={-36} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-39} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800}>OH</text>
        </g>
        <text x={124} y={72} textAnchor="middle" fill={ink.carbon} fontSize={15} fontWeight={800}>+</text>
        <g transform="translate(154, 68)" stroke={ink.carbon} strokeWidth={2} strokeLinecap="round">
          <line x1={0} y1={-12} x2={20} y2={0} />
          <line x1={0} y1={12} x2={20} y2={0} />
          <HDoubleBond x1={20} x2={46} y={0} color={ink.carbon} gap={4} />
          <line x1={46} y1={0} x2={68} y2={-12} />
          <line x1={68} y1={-12} x2={88} y2={0} />
          <text x={92} y={5} stroke="none" fill={ink.hydrogen} fontSize={13} fontWeight={800}>Br</text>
        </g>
        <McqArrow x1={296} x2={412} y={68} top="K₂CO₃" bottom="acetone" colored={colored} />
        <text x={446} y={73} textAnchor="middle" fill={ink.carbon} fontSize={16} fontWeight={800}>?</text>
      </svg>
    );
  }
  if (
    key === 'pyq88-opt-a' ||
    key === 'pyq88-opt-b' ||
    key === 'pyq88-opt-c' ||
    key === 'pyq88-opt-d'
  ) {
    if (key === 'pyq88-opt-a') {
      return (
        <svg viewBox="0 0 260 112" className="block w-full max-w-[260px] h-auto select-none">
          <McqSurfaceBg width={260} height={112} />
          <text x={130} y={60} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800} className="chem-text">
            (PhO)₂-alkyl di-ether adduct
          </text>
        </svg>
      );
    }
    if (key === 'pyq88-opt-b') {
      return (
        <svg viewBox="0 0 260 116" className="block w-full max-w-[260px] h-auto select-none">
          <McqSurfaceBg width={260} height={116} />
          <g transform="translate(74, 58)">
            <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
            <line x1={20} y1={0} x2={38} y2={-10} stroke={ink.oxygen} strokeWidth={2} />
            <text x={45} y={-6} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800}>O</text>
            <line x1={54} y1={-10} x2={76} y2={2} stroke={ink.carbon} strokeWidth={2} />
            <line x1={76} y1={2} x2={76} y2={-20} stroke={ink.carbon} strokeWidth={2} />
            <line x1={76} y1={2} x2={76} y2={24} stroke={ink.carbon} strokeWidth={2} />
            <line x1={76} y1={2} x2={98} y2={-10} stroke={ink.carbon} strokeWidth={2} />
            <line x1={98} y1={-10} x2={120} y2={2} stroke={ink.carbon} strokeWidth={3} />
          </g>
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 260 116" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={116} />
        <g transform="translate(68, 58)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          <line x1={20} y1={0} x2={38} y2={-10} stroke={ink.oxygen} strokeWidth={2} />
          <text x={45} y={-6} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800}>O</text>
          <line x1={54} y1={-10} x2={76} y2={2} stroke={ink.carbon} strokeWidth={2} />
          <line x1={76} y1={2} x2={98} y2={-10} stroke={ink.carbon} strokeWidth={2} />
          {key === 'pyq88-opt-d' ? (
            <>
              <HDoubleBond x1={98} x2={122} y={-10} color={ink.carbon} gap={3.6} />
              <line x1={122} y1={-10} x2={138} y2={-22} stroke={ink.carbon} strokeWidth={2} />
              <line x1={122} y1={-10} x2={138} y2={2} stroke={ink.carbon} strokeWidth={2} />
            </>
          ) : (
            <>
              <line x1={98} y1={-10} x2={120} y2={2} stroke={ink.carbon} strokeWidth={2} />
              <VDoubleBond x={120} y1={2} y2={22} color={ink.carbon} gap={3.6} />
              <line x1={120} y1={2} x2={140} y2={-8} stroke={ink.carbon} strokeWidth={2} />
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq88-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={118} y={58} textAnchor="middle" fill={solInk.oxygen} fontSize={13.5} fontWeight={800} className="chem-text">
          PhO⁻ + Br—CH₂—CH=CMe₂
        </text>
        <McqArrow x1={238} x2={346} y={54} top="Sₙ2 in acetone" colored topRole="nucleophile" />
        <text x={494} y={54} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800} className="chem-text">
          PhO—CH₂—CH=C(CH₃)₂
        </text>
        <text x={320} y={104} textAnchor="middle" fill={solInk.muted} fontSize={12} fontWeight={700}>
          Direct attack at primary C—Br; no allylic carbocation rearrangement
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-89: Propyne -> heptan-2-one ==================== */
  if (key === 'pyq89-prompt') {
    return (
      <svg viewBox="0 0 600 126" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={126} />
        <text x={82} y={70} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800} className="chem-text">
          CH₃—C≡CH + NaNH₂
        </text>
        <McqArrow x1={154} x2={204} y={66} colored={colored} />
        <text x={216} y={70} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>A</text>
        <McqArrow x1={230} x2={346} y={66} top="Br(CH₂)₂CH(OH)Me" colored={colored} fontSize={11} />
        <text x={358} y={70} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>B</text>
        <McqArrow x1={372} x2={446} y={66} top="H₂ / Pd-C" colored={colored} fontSize={11} />
        <text x={460} y={70} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>C</text>
        <McqArrow x1={474} x2={542} y={66} top="CrO₃" colored={colored} fontSize={11.5} />
        <text x={558} y={70} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>D</text>
      </svg>
    );
  }
  if (key === 'pyq89-opt-a' || key === 'pyq89-opt-d') {
    const isAld = key === 'pyq89-opt-a';
    return (
      <svg viewBox="0 0 280 106" className="block w-full max-w-[280px] h-auto select-none">
        <McqSurfaceBg width={280} height={106} />
        <text x={140} y={66} textAnchor="middle" fill={ink.carbon} fontSize={12} fontWeight={800} className="chem-text">
          {isAld ? 'H₃C—CH₂—CH₂—CH₂—CH₂—C—H' : 'CH₃—CH₂—CH₂—CH₂—CH₂—C—CH₃'}
        </text>
        <VDoubleBond x={isAld ? 216 : 204} y1={34} y2={50} color={ink.oxygen} gap={3.6} />
        <text x={isAld ? 216 : 204} y={29} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>O</text>
      </svg>
    );
  }
  if (key === 'pyq89-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={320} y={44} textAnchor="middle" fill={solInk.carbon} fontSize={13} fontWeight={800} className="chem-text">
          B: CH₃—C≡C—CH₂CH₂—CH(OH)—CH₃  →  C (H₂/Pd–C): CH₃(CH₂)₄CH(OH)CH₃
        </text>
        <text x={320} y={82} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800} className="chem-text">
          D (CrO₃ oxidation of 2° alcohol): CH₃—(CH₂)₄—C(=O)—CH₃ (Heptan-2-one)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-90: Ethyl phenyl ether Williamson ==================== */
  if (key === 'pyq90-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={170} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={13} fontWeight={800} className="chem-text">
          ✓ PhO⁻Na⁺ + CH₃CH₂Br → PhOCH₂CH₃
        </text>
        <text x={170} y={76} textAnchor="middle" fill={solInk.muted} fontSize={11.5} fontWeight={700}>Sₙ2 on 1° ethyl bromide works</text>
        <line x1={328} y1={18} x2={328} y2={102} stroke="var(--mcq-divider, #CBD5E1)" strokeWidth={1.5} />
        <text x={485} y={48} textAnchor="middle" fill={solInk.oxygen} fontSize={13} fontWeight={800} className="chem-text">
          ✕ Ph—Br + EtO⁻Na⁺ → No Sₙ2
        </text>
        <text x={485} y={76} textAnchor="middle" fill={solInk.muted} fontSize={11.5} fontWeight={700}>Partial C(sp²)—Br double bond resists attack</text>
      </svg>
    );
  }

  /* ==================== PYQ-91: Phthalein test negative for p-cresol ==================== */
  if (
    key === 'pyq91-opt-a' ||
    key === 'pyq91-opt-b' ||
    key === 'pyq91-opt-c' ||
    key === 'pyq91-opt-d'
  ) {
    return (
      <svg viewBox="0 0 260 118" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={118} />
        <g transform="translate(130, 62)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
          <line x1={0} y1={-22} x2={0} y2={-36} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-39} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>OH</text>
          {key === 'pyq91-opt-b' && (
            <>
              <line x1={0} y1={22} x2={0} y2={35} stroke={ink.carbon} strokeWidth={2} />
              <text x={0} y={46} textAnchor="middle" fill={ink.carbon} fontSize={12} fontWeight={800} className="chem-text">CH₃</text>
            </>
          )}
          {key === 'pyq91-opt-c' && (
            <>
              <line x1={19} y1={11} x2={32} y2={19} stroke={ink.oxygen} strokeWidth={2} />
              <text x={35} y={24} fill={ink.oxygen} fontSize={12} fontWeight={800}>OH</text>
            </>
          )}
          {key === 'pyq91-opt-d' && (
            <>
              <line x1={19} y1={-11} x2={32} y2={-19} stroke={ink.oxygen} strokeWidth={2} />
              <text x={35} y={-16} fill={ink.oxygen} fontSize={12} fontWeight={800}>OH</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq91-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <g transform="translate(106, 62)">
          <HexRing cx={0} cy={0} r={22} aromatic color={solInk.oxygen} />
          <line x1={0} y1={-22} x2={0} y2={-35} stroke={solInk.oxygen} strokeWidth={2.2} />
          <text x={0} y={-38} textAnchor="middle" fill={solInk.oxygen} fontSize={12.5} fontWeight={800}>OH</text>
          <line x1={0} y1={22} x2={0} y2={35} stroke={solInk.nucleophile} strokeWidth={2.2} />
          <text x={0} y={46} textAnchor="middle" fill={solInk.nucleophile} fontSize={12} fontWeight={800} className="chem-text">CH₃ (p-blocked)</text>
        </g>
        <text x={392} y={48} textAnchor="middle" fill={solInk.carbon} fontSize={13.5} fontWeight={800}>
          Phthalein coupling requires an open para C—H to phenolic —OH
        </text>
        <text x={392} y={76} textAnchor="middle" fill={solInk.nitrogen} fontSize={12.5} fontWeight={700}>
          Phenol, resorcinol (1,3-diol), and catechol (1,2-diol) all retain free para positions
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-92: Phenol + Br2/H2O vs Br2/CS2 ==================== */
  if (key === 'pyq92-prompt') {
    return (
      <svg viewBox="0 0 580 126" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={126} />
        <text x={44} y={70} textAnchor="middle" fill={ink.carbon} fontSize={16} fontWeight={800}>A</text>
        <g>
          <line x1={182} y1={66} x2={70} y2={66} stroke={ink.arrow} strokeWidth={2} />
          <path d="M 78 61 L 68 66 L 78 71" fill="none" stroke={ink.arrow} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          <text x={126} y={54} textAnchor="middle" fill={ink.nucleophile} fontSize={12} fontWeight={700}>Br₂ (Excess)</text>
          <text x={126} y={84} textAnchor="middle" fill={ink.muted} fontSize={12} fontWeight={700}>H₂O</text>
        </g>
        <g transform="translate(244, 68)">
          <HexRing cx={0} cy={0} r={24} aromatic color={ink.carbon} />
          <line x1={0} y1={-24} x2={0} y2={-38} stroke={ink.oxygen} strokeWidth={2.1} />
          <text x={0} y={-41} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800}>OH</text>
        </g>
        <McqArrow x1={296} x2={428} y={66} top="Br₂" bottom="CS₂, &lt; 5°C" colored={colored} />
        <text x={456} y={70} textAnchor="middle" fill={ink.carbon} fontSize={16} fontWeight={800}>B</text>
      </svg>
    );
  }
  if (
    key === 'pyq92-opt-a' ||
    key === 'pyq92-opt-b' ||
    key === 'pyq92-opt-c' ||
    key === 'pyq92-opt-d'
  ) {
    const drawTri = (cx: number, mode: 'tri' | 'di' | 'tetra' | 'mono' | '26di') => (
      <g transform={`translate(${cx}, 62)`}>
        <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} />
        <line x1={0} y1={-19} x2={0} y2={-32} stroke={ink.oxygen} strokeWidth={2} />
        <text x={0} y={-35} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OH</text>
        {(mode === 'tri' || mode === 'di' || mode === 'mono' || mode === 'tetra') && (
          <>
            <line x1={0} y1={19} x2={0} y2={32} stroke={ink.hydrogen} strokeWidth={1.9} />
            <text x={0} y={42} textAnchor="middle" fill={ink.hydrogen} fontSize={10.5} fontWeight={800}>Br</text>
          </>
        )}
        {(mode === 'tri' || mode === 'di' || mode === 'tetra' || mode === '26di') && (
          <>
            <line x1={16.5} y1={-9.5} x2={27} y2={-16} stroke={ink.hydrogen} strokeWidth={1.9} />
            <text x={30} y={-13} fill={ink.hydrogen} fontSize={10.5} fontWeight={800}>Br</text>
          </>
        )}
        {(mode === 'tri' || mode === 'tetra' || mode === '26di') && (
          <>
            <line x1={-16.5} y1={-9.5} x2={-27} y2={-16} stroke={ink.hydrogen} strokeWidth={1.9} />
            <text x={-30} y={-13} textAnchor="end" fill={ink.hydrogen} fontSize={10.5} fontWeight={800}>Br</text>
          </>
        )}
        {mode === 'tetra' && (
          <>
            <line x1={16.5} y1={9.5} x2={27} y2={16} stroke={ink.hydrogen} strokeWidth={1.9} />
            <text x={30} y={20} fill={ink.hydrogen} fontSize={10.5} fontWeight={800}>Br</text>
          </>
        )}
      </g>
    );
    const leftMode =
      key === 'pyq92-opt-a' || key === 'pyq92-opt-b'
        ? 'tri'
        : key === 'pyq92-opt-c'
          ? 'tetra'
          : 'mono';
    const rightMode =
      key === 'pyq92-opt-a'
        ? 'di'
        : key === 'pyq92-opt-c'
          ? '26di'
          : 'mono';
    return (
      <svg viewBox="0 0 260 116" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={116} />
        {drawTri(68, leftMode)}
        <text x={132} y={66} textAnchor="middle" fill={ink.muted} fontSize={11} fontWeight={700}>,</text>
        {drawTri(194, rightMode)}
      </svg>
    );
  }
  if (key === 'pyq92-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={165} y={50} textAnchor="middle" fill={solInk.nucleophile} fontSize={13.5} fontWeight={800}>
          A (Br₂ / H₂O): 2,4,6-Tribromophenol
        </text>
        <text x={165} y={76} textAnchor="middle" fill={solInk.muted} fontSize={12} fontWeight={700}>
          White ppt via hyper-reactive PhO⁻ ion
        </text>
        <line x1={328} y1={18} x2={328} y2={102} stroke="var(--mcq-divider, #CBD5E1)" strokeWidth={1.5} />
        <text x={485} y={50} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          B (Br₂ / CS₂, &lt; 5 °C): 4-Bromophenol
        </text>
        <text x={485} y={76} textAnchor="middle" fill={solInk.muted} fontSize={12} fontWeight={700}>
          Neutral phenol undergoes selective para-EAS
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-93: Allylic hydroxy ester + Conc. HBr ==================== */
  if (key === 'pyq93-prompt') {
    return (
      <svg viewBox="0 0 580 128" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={128} />
        <g transform="translate(88, 66)" stroke={ink.carbon} strokeWidth={2} strokeLinecap="round">
          <text x={-10} y={5} stroke="none" textAnchor="end" fill={ink.carbon} fontSize={13} fontWeight={800}>H₃C</text>
          <line x1={-6} y1={0} x2={18} y2={-14} />
          <line x1={18} y1={-14} x2={42} y2={0} />
          <line x1={18} y1={-14} x2={18} y2={-32} stroke={ink.oxygen} />
          <text x={18} y={-36} stroke="none" textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800}>OH</text>
          <VDoubleBond x={42} y1={0} y2={26} color={ink.carbon} gap={3.6} />
          <line x1={42} y1={0} x2={72} y2={-14} />
          <VDoubleBond x={72} y1={-32} y2={-14} color={ink.oxygen} gap={3.6} />
          <text x={72} y={-36} stroke="none" textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800}>O</text>
          <line x1={72} y1={-14} x2={96} y2={0} />
          <text x={100} y={5} stroke="none" fill={ink.oxygen} fontSize={13} fontWeight={800} className="chem-text">OCH₃</text>
        </g>
        <McqArrow x1={276} x2={404} y={66} top="Conc. HBr" colored={colored} />
        <text x={486} y={62} textAnchor="middle" fill={ink.carbon} fontSize={15} fontWeight={800}>&quot;P&quot;</text>
        <text x={486} y={84} textAnchor="middle" fill={ink.muted} fontSize={12} fontWeight={700}>Major Product</text>
      </svg>
    );
  }
  if (
    key === 'pyq93-opt-a' ||
    key === 'pyq93-opt-b' ||
    key === 'pyq93-opt-c' ||
    key === 'pyq93-opt-d'
  ) {
    const labelMap: Record<string, string> = {
      'pyq93-opt-a': 'CH₃—CH(Br)—C(=CH₂)—COOCH₃',
      'pyq93-opt-b': 'CH₃—CH=C(CH₂Br)—COOCH₃',
      'pyq93-opt-c': 'CH₃—CH(OBr)—C(=CH₂)—COOCH₃',
      'pyq93-opt-d': 'CH₃—CH(Br)—C(=CH₂)—COBr',
    };
    return (
      <svg viewBox="0 0 260 100" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={100} />
        <text x={130} y={55} textAnchor="middle" fill={ink.carbon} fontSize={12} fontWeight={800} className="chem-text">
          {labelMap[key]}
        </text>
      </svg>
    );
  }
  if (key === 'pyq93-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={158} y={52} textAnchor="middle" fill={solInk.electrons} fontSize={12.5} fontWeight={800} className="chem-text">
          CH₃—CH⁺—C(=CH₂)—CO₂Me ↔ CH₃—CH=C(—CH₂⁺)—CO₂Me
        </text>
        <McqArrow x1={328} x2={414} y={52} top="Br⁻ (Sₙ1′)" colored topRole="hydrogen" />
        <text x={526} y={54} textAnchor="middle" fill={solInk.nitrogen} fontSize={13} fontWeight={800} className="chem-text">
          CH₃—CH=C(CH₂Br)—CO₂Me
        </text>
        <text x={320} y={88} textAnchor="middle" fill={solInk.muted} fontSize={12} fontWeight={700}>
          Terminal Br⁻ capture yields the more stable trisubstituted conjugated alkene ester
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-94: 1-Phenylpropan-1-ol -> E vs Z ==================== */
  if (key === 'pyq94-prompt') {
    return (
      <svg viewBox="0 0 600 130" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={130} />
        <g transform="translate(68, 72)">
          <HexRing cx={0} cy={0} r={21} aromatic color={ink.carbon} />
          <line x1={18.2} y1={-10.5} x2={38} y2={-22} stroke={ink.carbon} strokeWidth={2} />
          <line x1={38} y1={-22} x2={38} y2={-38} stroke={ink.oxygen} strokeWidth={2} />
          <text x={38} y={-41} textAnchor="middle" fill={ink.oxygen} fontSize={12} fontWeight={800}>OH</text>
          <line x1={38} y1={-22} x2={58} y2={-11} stroke={ink.carbon} strokeWidth={2} />
          <line x1={58} y1={-11} x2={78} y2={-22} stroke={ink.carbon} strokeWidth={2} />
        </g>
        <McqArrow x1={174} x2={278} y={68} top="Conc. H₂SO₄" bottom="Δ" colored={colored} />
        {/* A (trans) */}
        <g transform="translate(324, 72)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          <line x1={17.3} y1={-10} x2={36} y2={-20} stroke={ink.carbon} strokeWidth={2} />
          <HDoubleBond x1={36} x2={58} y={-20} color={ink.carbon} gap={3.6} />
          <line x1={58} y1={-20} x2={74} y2={-30} stroke={ink.carbon} strokeWidth={2} />
          <text x={44} y={14} textAnchor="middle" fill={ink.muted} fontSize={12.5} fontWeight={800}>A</text>
        </g>
        <text x={430} y={70} textAnchor="middle" fill={ink.carbon} fontSize={15} fontWeight={800}>+</text>
        {/* B (cis) */}
        <g transform="translate(476, 72)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          <line x1={17.3} y1={-10} x2={36} y2={-20} stroke={ink.carbon} strokeWidth={2} />
          <HDoubleBond x1={36} x2={58} y={-20} color={ink.carbon} gap={3.6} />
          <line x1={58} y1={-20} x2={58} y2={-2} stroke={ink.carbon} strokeWidth={2} />
          <text x={44} y={14} textAnchor="middle" fill={ink.muted} fontSize={12.5} fontWeight={800}>B</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq94-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={182} y={52} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          A = (E) / trans-1-phenylprop-1-ene (Major)
        </text>
        <text x={182} y={78} textAnchor="middle" fill={solInk.muted} fontSize={12} fontWeight={700}>
          Ph and CH₃ opposite → zero steric clash
        </text>
        <line x1={364} y1={20} x2={364} y2={100} stroke="var(--mcq-divider, #CBD5E1)" strokeWidth={1.5} />
        <text x={502} y={52} textAnchor="middle" fill={solInk.oxygen} fontSize={13.5} fontWeight={800}>
          B = (Z) / cis isomer (Minor)
        </text>
        <text x={502} y={78} textAnchor="middle" fill={solInk.muted} fontSize={12} fontWeight={700}>
          Ph···CH₃ steric crowding destabilizes Z
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-95: Cyclohexylmethanol + H3PO4 -> (BH3)2/H2O2 ==================== */
  if (key === 'pyq95-prompt') {
    return (
      <svg viewBox="0 0 580 128" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={128} />
        <g transform="translate(70, 72)">
          <HexRing cx={0} cy={0} r={22} aromatic={false} color={ink.carbon} />
          <line x1={0} y1={-22} x2={0} y2={-38} stroke={ink.carbon} strokeWidth={2} />
          <text x={0} y={-41} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>OH (CH₂OH)</text>
        </g>
        <McqArrow x1={124} x2={236} y={68} top="H₃PO₄" bottom="120°C" colored={colored} />
        <text x={274} y={66} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>A</text>
        <text x={274} y={84} textAnchor="middle" fill={ink.muted} fontSize={10.5} fontWeight={700}>(Major)</text>
        <McqArrow x1={314} x2={446} y={68} top="(BH₃)₂" bottom="H₂O₂ / OH⁻" colored={colored} fontSize={12} />
        <text x={492} y={66} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>P</text>
        <text x={492} y={84} textAnchor="middle" fill={ink.muted} fontSize={10.5} fontWeight={700}>(Major)</text>
      </svg>
    );
  }
  if (
    key === 'pyq95-opt-a' ||
    key === 'pyq95-opt-b' ||
    key === 'pyq95-opt-c' ||
    key === 'pyq95-opt-d'
  ) {
    return (
      <svg viewBox="0 0 260 116" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={116} />
        <g transform="translate(130, 66)">
          <HexRing cx={0} cy={0} r={22} aromatic={false} color={ink.carbon} />
          {key === 'pyq95-opt-a' && (
            <>
              <line x1={0} y1={-22} x2={0} y2={-36} stroke={ink.carbon} strokeWidth={2} />
              <text x={0} y={-40} textAnchor="middle" fill={ink.oxygen} fontSize={12} fontWeight={800} className="chem-text">CH₂OH</text>
            </>
          )}
          {key === 'pyq95-opt-b' && (
            <>
              <line x1={0} y1={-22} x2={-16} y2={-34} stroke={ink.carbon} strokeWidth={2} />
              <text x={-19} y={-35} textAnchor="end" fill={ink.carbon} fontSize={11.5} fontWeight={800}>CH₃</text>
              <line x1={0} y1={-22} x2={16} y2={-34} stroke={ink.oxygen} strokeWidth={2} />
              <text x={19} y={-35} fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OH</text>
            </>
          )}
          {key === 'pyq95-opt-c' && (
            <>
              <line x1={0} y1={-22} x2={0} y2={-36} stroke={ink.carbon} strokeWidth={2} />
              <text x={0} y={-40} textAnchor="middle" fill={ink.oxygen} fontSize={12} fontWeight={800}>CH₂OH</text>
              <line x1={19} y1={-11} x2={32} y2={-19} stroke={ink.oxygen} strokeWidth={2} />
              <text x={35} y={-16} fill={ink.oxygen} fontSize={12} fontWeight={800}>OH</text>
            </>
          )}
          {key === 'pyq95-opt-d' && (
            <>
              <line x1={0} y1={-22} x2={0} y2={-36} stroke={ink.carbon} strokeWidth={2} />
              <text x={0} y={-40} textAnchor="middle" fill={ink.carbon} fontSize={12} fontWeight={800}>CH₃</text>
              <line x1={19} y1={-11} x2={32} y2={-19} stroke={ink.oxygen} strokeWidth={2} />
              <text x={35} y={-16} fill={ink.oxygen} fontSize={12} fontWeight={800}>OH</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq95-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <g transform="translate(88, 66)">
          <HexRing cx={0} cy={0} r={21} aromatic={false} color={solInk.carbon} />
          <line x1={0} y1={-21} x2={0} y2={-35} stroke={solInk.carbon} strokeWidth={2} />
          <text x={24} y={-32} fill={solInk.hydrogen} fontSize={11.5} fontWeight={800}>1,2-H⁻</text>
        </g>
        <McqArrow x1={138} x2={244} y={64} top="H₃PO₄, 120°C" colored topRole="nucleophile" />
        <g transform="translate(294, 66)">
          <HexRing cx={0} cy={0} r={21} aromatic={false} color={solInk.carbon} />
          <line x1={0} y1={-16} x2={14} y2={-8} stroke={solInk.nucleophile} strokeWidth={2.2} />
          <line x1={0} y1={-21} x2={0} y2={-35} stroke={solInk.carbon} strokeWidth={2} />
          <text x={0} y={-38} textAnchor="middle" fill={solInk.carbon} fontSize={11.5} fontWeight={800}>CH₃ (A)</text>
        </g>
        <McqArrow x1={340} x2={464} y={64} top="(BH₃)₂ / H₂O₂" bottom="anti-Markovnikov" colored topRole="oxygen" />
        <g transform="translate(524, 66)">
          <HexRing cx={0} cy={0} r={21} aromatic={false} color={solInk.nitrogen} />
          <line x1={0} y1={-21} x2={0} y2={-35} stroke={solInk.carbon} strokeWidth={2} />
          <text x={0} y={-38} textAnchor="middle" fill={solInk.carbon} fontSize={11.5} fontWeight={800}>CH₃</text>
          <line x1={18.2} y1={-10.5} x2={32} y2={-18} stroke={solInk.oxygen} strokeWidth={2} />
          <text x={35} y={-15} fill={solInk.oxygen} fontSize={12} fontWeight={800}>OH (P)</text>
        </g>
      </svg>
    );
  }

  /* ==================== PYQ-96: MVK + EtMgBr then H2O, HCl ==================== */
  if (key === 'pyq96-prompt') {
    return (
      <svg viewBox="0 0 560 126" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={126} />
        <g transform="translate(68, 72)" stroke={ink.carbon} strokeWidth={2.1} strokeLinecap="round">
          <line x1={0} y1={12} x2={22} y2={0} strokeWidth={3.6} />
          <line x1={22} y1={0} x2={44} y2={12} />
          <line x1={44} y1={12} x2={66} y2={0} />
          <VDoubleBond x={66} y1={-20} y2={0} color={ink.oxygen} gap={3.6} />
          <text x={66} y={-24} stroke="none" textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800}>O</text>
          <line x1={66} y1={0} x2={88} y2={12} />
        </g>
        <McqArrow x1={188} x2={378} y={68} top="(i) C₂H₅MgBr, dry ether" bottom="(ii) H₂O, HCl" colored={colored} fontSize={12.5} />
        <text x={456} y={62} textAnchor="middle" fill={ink.carbon} fontSize={15} fontWeight={800}>P</text>
        <text x={456} y={84} textAnchor="middle" fill={ink.muted} fontSize={12} fontWeight={700}>Major Product</text>
      </svg>
    );
  }
  if (
    key === 'pyq96-opt-a' ||
    key === 'pyq96-opt-b' ||
    key === 'pyq96-opt-c' ||
    key === 'pyq96-opt-d'
  ) {
    const optMap: Record<string, string> = {
      'pyq96-opt-a': 'CH₂=CH—C(CH₃)(OH)—CH₂CH₃',
      'pyq96-opt-b': 'CH₃(CH₂)₃—C(CH₃)(OH)—CH₂CH₃',
      'pyq96-opt-c': 'CH₃—CH(Cl)—C(CH₃)(OH)—CH₂CH₃',
      'pyq96-opt-d': 'Cl—CH₂—CH₂—C(CH₃)(OH)—CH₂CH₃',
    };
    return (
      <svg viewBox="0 0 260 100" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={100} />
        <text x={130} y={55} textAnchor="middle" fill={ink.carbon} fontSize={12} fontWeight={800} className="chem-text">
          {optMap[key]}
        </text>
      </svg>
    );
  }
  if (key === 'pyq96-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={118} y={58} textAnchor="middle" fill={solInk.carbon} fontSize={13} fontWeight={800} className="chem-text">
          CH₂=CH—C(Me)(OH)—Et
        </text>
        <McqArrow x1={226} x2={346} y={54} top="H⁺ / Cl⁻ (Markovnikov)" colored topRole="hydrogen" />
        <text x={496} y={52} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800} className="chem-text">
          CH₃—CH(Cl)—C(Me)(OH)—CH₂CH₃
        </text>
        <text x={320} y={106} textAnchor="middle" fill={solInk.muted} fontSize={11.5} fontWeight={700}>
          1,2-Addition alcohol adds HCl across vinyl alkene (gentle NH₄Cl stops at ene-ol)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-97: A(C6H6O) -> B -> C + PCC ==================== */
  if (
    key === 'pyq97-opt-a' ||
    key === 'pyq97-opt-b' ||
    key === 'pyq97-opt-c' ||
    key === 'pyq97-opt-d'
  ) {
    const drawMiniRing = (x: number, lbl: string, top: string, ortho?: string) => (
      <g transform={`translate(${x}, 62)`}>
        <text x={-32} y={4} textAnchor="end" fill={ink.muted} fontSize={10.5} fontWeight={800}>{lbl}</text>
        <HexRing cx={0} cy={0} r={14} aromatic color={ink.carbon} />
        <line x1={0} y1={-14} x2={0} y2={-22} stroke={ink.oxygen} strokeWidth={1.7} />
        <text x={4} y={-24} textAnchor="middle" fill={ink.oxygen} fontSize={9.5} fontWeight={800}>{top}</text>
        {ortho && (
          <>
            <line x1={12.1} y1={-7} x2={20} y2={-11} stroke={ink.nucleophile} strokeWidth={1.7} />
            <text x={22} y={-8} fill={ink.nucleophile} fontSize={9} fontWeight={800}>{ortho}</text>
          </>
        )}
      </g>
    );
    return (
      <svg viewBox="0 0 280 112" className="block w-full max-w-[280px] h-auto select-none">
        <McqSurfaceBg width={280} height={112} />
        {key === 'pyq97-opt-a' && (
          <>
            {drawMiniRing(54, 'A:', 'OH')}
            {drawMiniRing(136, 'B:', 'OH', 'CHO')}
            {drawMiniRing(220, 'C:', 'OH', 'CH₂OH')}
          </>
        )}
        {key === 'pyq97-opt-b' && (
          <>
            {drawMiniRing(54, 'A:', 'OH')}
            {drawMiniRing(136, 'B:', 'OH', 'CH₂OH')}
            {drawMiniRing(220, 'C:', 'OH', 'CHO')}
          </>
        )}
        {key === 'pyq97-opt-c' && (
          <>
            {drawMiniRing(54, 'A:', 'OH', 'CH₂OH')}
            {drawMiniRing(136, 'B:', 'OH', 'CHO')}
            {drawMiniRing(220, 'C:', 'OH')}
          </>
        )}
        {key === 'pyq97-opt-d' && (
          <>
            {drawMiniRing(54, 'A:', 'OH', 'CHO')}
            {drawMiniRing(136, 'B:', 'OH', 'CH₂OH')}
            {drawMiniRing(220, 'C:', 'OH')}
          </>
        )}
      </svg>
    );
  }
  if (key === 'pyq97-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={110} y={56} textAnchor="middle" fill={solInk.oxygen} fontSize={13.5} fontWeight={800}>
          A: Phenol (C₆H₆O)
        </text>
        <McqArrow x1={194} x2={304} y={52} top="CHCl₃/KOH" bottom="Reimer–Tiemann" colored topRole="nucleophile" />
        <text x={412} y={56} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          B: Salicylaldehyde
        </text>
        <text x={412} y={84} textAnchor="middle" fill={solInk.nucleophile} fontSize={12.5} fontWeight={800}>
          ← PCC oxidation of C (2-Hydroxybenzyl alcohol)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-98: Solvolysis with 1,2-Me shift ==================== */
  if (key === 'pyq98-sol') {
    return (
      <svg viewBox="0 0 640 118" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={118} />
        <text x={118} y={62} textAnchor="middle" fill={solInk.carbon} fontSize={13} fontWeight={800} className="chem-text">
          (CH₃)₃C—CHBr—CH₃
        </text>
        <McqArrow x1={206} x2={326} y={58} top="− Br⁻, 1,2-Me shift" colored topRole="hydrogen" />
        <text x={412} y={62} textAnchor="middle" fill={solInk.electrons} fontSize={13} fontWeight={800} className="chem-text">
          (CH₃)₂C⁺—CH(CH₃)₂
        </text>
        <McqArrow x1={490} x2={548} y={58} top="EtOH" colored topRole="oxygen" />
        <text x={594} y={54} textAnchor="middle" fill={solInk.nitrogen} fontSize={11.5} fontWeight={800}>2-Ethoxy-</text>
        <text x={594} y={72} textAnchor="middle" fill={solInk.nitrogen} fontSize={11.5} fontWeight={800}>2,3-diMe-butane</text>
      </svg>
    );
  }

  /* ==================== PYQ-99: 1-Methoxynaphthalene + HI ==================== */
  if (
    key === 'pyq99-opt-a' ||
    key === 'pyq99-opt-b' ||
    key === 'pyq99-opt-c' ||
    key === 'pyq99-opt-d'
  ) {
    const topAtom = key === 'pyq99-opt-a' || key === 'pyq99-opt-c' ? 'I' : 'OH';
    const sideProd = key === 'pyq99-opt-a' || key === 'pyq99-opt-d' ? 'CH₃I' : 'CH₃OH';
    return (
      <svg viewBox="0 0 260 116" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={116} />
        <Naphthalene cx={88} cy={66} r={19} color={ink.carbon} />
        <line x1={104.5} y1={47} x2={104.5} y2={33} stroke={ink.oxygen} strokeWidth={2} />
        <text x={104.5} y={29} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>{topAtom}</text>
        <text x={196} y={70} textAnchor="middle" fill={ink.hydrogen} fontSize={13} fontWeight={800} className="chem-text">
          and {sideProd}
        </text>
      </svg>
    );
  }
  if (key === 'pyq99-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <Naphthalene cx={92} cy={64} r={19} color={solInk.carbon} />
        <line x1={108.5} y1={45} x2={108.5} y2={31} stroke={solInk.oxygen} strokeWidth={2} />
        <text x={108.5} y={27} textAnchor="middle" fill={solInk.oxygen} fontSize={12} fontWeight={800} className="chem-text">OCH₃</text>
        <McqArrow x1={154} x2={268} y={62} top="HI (Sₙ2 at Me)" bottom="C(sp²)—O stays" colored topRole="nucleophile" />
        <Naphthalene cx={332} cy={64} r={19} color={solInk.nitrogen} />
        <line x1={348.5} y1={45} x2={348.5} y2={31} stroke={solInk.oxygen} strokeWidth={2.2} />
        <text x={348.5} y={27} textAnchor="middle" fill={solInk.oxygen} fontSize={12.5} fontWeight={800}>OH</text>
        <text x={486} y={66} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800} className="chem-text">
          + CH₃I (1-Naphthol + Iodomethane)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-100: Nitrile + PhMgBr sparing benzylic ether ==================== */
  if (key === 'pyq100-prompt') {
    return (
      <svg viewBox="0 0 580 144" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={144} />
        <g transform="translate(88, 66)">
          <HexRing cx={0} cy={0} r={24} aromatic color={ink.carbon} />
          <line x1={20.8} y1={-12} x2={36} y2={-21} stroke={ink.nitrogen} strokeWidth={2} />
          <text x={40} y={-18} fill={ink.nitrogen} fontSize={13} fontWeight={800}>CN</text>
          <line x1={20.8} y1={12} x2={38} y2={22} stroke={ink.carbon} strokeWidth={2} />
          <line x1={38} y1={22} x2={54} y2={12} stroke={ink.carbon} strokeWidth={2} />
          <DashedWedge x1={38} y1={22} x2={38} y2={42} color={ink.oxygen} />
          <text x={38} y={55} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">OCH₃</text>
        </g>
        <McqArrow x1={182} x2={414} y={68} top="(i) C₆H₅MgBr (1 eq), dry ether" bottom="(ii) H₃O⁺" colored={colored} fontSize={12} />
        <text x={474} y={64} textAnchor="middle" fill={ink.carbon} fontSize={15} fontWeight={800}>X</text>
        <text x={474} y={84} textAnchor="middle" fill={ink.muted} fontSize={11.5} fontWeight={700}>Major Product</text>
      </svg>
    );
  }
  if (
    key === 'pyq100-opt-a' ||
    key === 'pyq100-opt-b' ||
    key === 'pyq100-opt-c' ||
    key === 'pyq100-opt-d'
  ) {
    const isKetone = key === 'pyq100-opt-c' || key === 'pyq100-opt-d';
    const botGrp = key === 'pyq100-opt-b' || key === 'pyq100-opt-c' ? 'OCH₃' : 'C₆H₅';
    return (
      <svg viewBox="0 0 260 124" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={124} />
        <g transform="translate(88, 62)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          <line x1={17.3} y1={-10} x2={34} y2={-19} stroke={ink.carbon} strokeWidth={2} />
          {isKetone ? (
            <>
              <VDoubleBond x={34} y1={-36} y2={-19} color={ink.oxygen} gap={3.4} />
              <text x={34} y={-40} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>O</text>
              <line x1={34} y1={-19} x2={52} y2={-10} stroke={ink.carbon} strokeWidth={2} />
              <text x={55} y={-6} fill={ink.carbon} fontSize={11.5} fontWeight={800}>C₆H₅</text>
            </>
          ) : (
            <>
              <line x1={34} y1={-19} x2={52} y2={-10} stroke={ink.nitrogen} strokeWidth={2} />
              <text x={55} y={-6} fill={ink.nitrogen} fontSize={11.5} fontWeight={800}>NH₂</text>
            </>
          )}
          <line x1={17.3} y1={10} x2={34} y2={19} stroke={ink.carbon} strokeWidth={2} />
          <line x1={34} y1={19} x2={48} y2={11} stroke={ink.carbon} strokeWidth={2} />
          <line x1={34} y1={19} x2={34} y2={34} stroke={ink.oxygen} strokeWidth={2} />
          <text x={34} y={46} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800} className="chem-text">{botGrp}</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq100-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={128} y={54} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800} className="chem-text">
          Ar—C≡N + PhMgBr → Ar—C(Ph)=NMgBr
        </text>
        <McqArrow x1={274} x2={358} y={52} top="H₃O⁺" colored topRole="hydrogen" />
        <text x={500} y={52} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800} className="chem-text">
          Ar—C(=O)—Ph (Ketone)
        </text>
        <text x={320} y={88} textAnchor="middle" fill={solInk.oxygen} fontSize={12.5} fontWeight={700}>
          Ether side chain —CH(CH₃)OCH₃ is inert toward PhMgBr and keeps its configuration intact
        </text>
      </svg>
    );
  }

  return null;
}
