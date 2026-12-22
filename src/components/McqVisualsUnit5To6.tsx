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

/**
 * Structure-first skeletal bond-line SVG renderer for Unit 5.3 (Aldehyde Diagnostic Tests)
 * and Unit 6 (Carbenes, Carbylamine & Alkene Cyclopropanation).
 * Monochrome before submission (`colored=false`), conserved-unit colored after (`colored=true`).
 */
export function renderVisualUnit5To6(
  key: string,
  colored: boolean
): React.ReactElement | null {
  const ink = getMcqInk(colored);

  /* ==========================================================================
     UNIT 5.3 · ALDEHYDE DIAGNOSTIC TESTS (Q149–Q153)
     ========================================================================== */

  /* Q149: Benzaldehyde with Tollens' vs Fehling's */
  if (key === 'u53-q149-prompt') {
    return (
      <svg viewBox="0 0 540 144" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={144} />
        <g transform="translate(86, 76)">
          <HexRing cx={0} cy={0} r={26} color={ink.carbon} aromatic />
          <line x1={22.5} y1={-13} x2={48} y2={-26} stroke={ink.carbon} strokeWidth={2.2} />
          <VDoubleBond x={48} y1={-50} y2={-26} color={ink.oxygen} gap={4.2} />
          <text x={48} y={-55} textAnchor="middle" fill={ink.oxygen} fontSize={14} fontWeight={700} className="chem-text">O</text>
          <line x1={48} y1={-26} x2={72} y2={-13} stroke={ink.hydrogen} strokeWidth={2.2} />
          <text x={80} y={-8} fill={ink.hydrogen} fontSize={14} fontWeight={700} className="chem-text">H</text>
        </g>
        <McqArrow x1={196} x2={342} y={48} top="[Ag(NH₃)₂]⁺ / OH⁻" bottom="Tollens’ (Δ)" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={12} />
        <text x={378} y={53} fill={ink.muted} fontSize={16} fontWeight={700} className="chem-text">Test 1 ?</text>
        <McqArrow x1={196} x2={342} y={104} top="Fehling’s A + B" bottom="Cu²⁺ / OH⁻, Δ" colored={colored} topRole="oxygen" bottomRole="muted" fontSize={12} />
        <text x={378} y={109} fill={ink.muted} fontSize={16} fontWeight={700} className="chem-text">Test 2 ?</text>
      </svg>
    );
  }
  if (key === 'u53-q149-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 600 144" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={144} />
        <g transform="translate(74, 76)">
          <HexRing cx={0} cy={0} r={24} color={c.carbon} aromatic />
          <line x1={20.8} y1={-12} x2={44} y2={-24} stroke={c.carbon} strokeWidth={2.2} />
          <VDoubleBond x={44} y1={-46} y2={-24} color={c.oxygen} gap={4} />
          <text x={44} y={-50} textAnchor="middle" fill={c.oxygen} fontSize={13.5} fontWeight={700} className="chem-text">O</text>
          <line x1={44} y1={-24} x2={64} y2={-12} stroke={c.hydrogen} strokeWidth={2.2} />
          <text x={71} y={-7} fill={c.hydrogen} fontSize={13.5} fontWeight={700} className="chem-text">H</text>
        </g>
        <McqArrow x1={174} x2={316} y={48} top="[Ag(NH₃)₂]⁺ / OH⁻" colored={true} topRole="nucleophile" fontSize={12} />
        <g transform="translate(362, 48)">
          <HexRing cx={0} cy={0} r={18} color={c.carbon} aromatic />
          <line x1={15.6} y1={-9} x2={34} y2={-9} stroke={c.carbon} strokeWidth={2} />
          <text x={38} y={-4} fill={c.oxygen} fontSize={13.5} fontWeight={700} className="chem-text">COO⁻</text>
          <text x={92} y={-4} fill={c.nucleophile} fontSize={13} fontWeight={700} className="chem-text">+ 2 Ag↓ (mirror ✓)</text>
        </g>
        <McqArrow x1={174} x2={316} y={104} top="Fehling’s Cu²⁺ / OH⁻" colored={true} topRole="oxygen" fontSize={12} />
        <text x={340} y={109} fill={c.oxygen} fontSize={13.5} fontWeight={700} className="chem-text">No Reaction (no Cu₂O ppt ✗)</text>
      </svg>
    );
  }

  /* Q150: Formic acid vs Acetic acid vs Benzoic acid vs Acetone */
  if (key === 'u53-q150-prompt') {
    return (
      <svg viewBox="0 0 480 96" className="block w-full max-w-[480px] h-auto mx-auto select-none">
        <McqSurfaceBg width={480} height={96} />
        <text x={76} y={54} textAnchor="middle" fill={ink.carbon} fontSize={17} fontWeight={700} className="chem-text">Substrate ?</text>
        <McqArrow x1={146} x2={292} y={48} top="Tollens’  &  Fehling’s" bottom="Ag↓ mirror  +  Cu₂O↓ red" colored={colored} topRole="nucleophile" bottomRole="oxygen" fontSize={12} />
        <text x={386} y={54} textAnchor="middle" fill={ink.nitrogen} fontSize={15} fontWeight={700} className="chem-text">BOTH Positive</text>
      </svg>
    );
  }
  if (key === 'u53-q150-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 560 118" className="block w-full h-auto select-none">
        <McqSurfaceBg width={560} height={118} />
        <g transform="translate(114, 70)">
          <rect x={-52} y={-46} width={68} height={64} rx={10} fill={c.highlightFill} stroke={c.nucleophile} strokeWidth={1.4} strokeDasharray="4 3" />
          <line x1={-32} y1={0} x2={0} y2={-16} stroke={c.nucleophile} strokeWidth={2.4} />
          <text x={-42} y={6} textAnchor="middle" fill={c.nucleophile} fontSize={15} fontWeight={800} className="chem-text">H</text>
          <VDoubleBond x={0} y1={-40} y2={-16} color={c.oxygen} gap={4.2} />
          <text x={0} y={-45} textAnchor="middle" fill={c.oxygen} fontSize={14} fontWeight={800} className="chem-text">O</text>
          <line x1={0} y1={-16} x2={30} y2={0} stroke={c.oxygen} strokeWidth={2.3} />
          <text x={44} y={6} fill={c.oxygen} fontSize={14.5} fontWeight={700} className="chem-text">OH</text>
          <text x={-18} y={32} textAnchor="middle" fill={c.nucleophile} fontSize={11.5} fontWeight={700}>Aldehydic H—C=O</text>
        </g>
        <McqArrow x1={206} x2={346} y={56} top="Ag⁺ or Cu²⁺ / OH⁻" bottom="oxidized cleanly" colored={true} topRole="nucleophile" bottomRole="muted" fontSize={12} />
        <text x={368} y={50} fill={c.oxygen} fontSize={15} fontWeight={800} className="chem-text">CO₂ / CO₃²⁻</text>
        <text x={368} y={72} fill={c.nitrogen} fontSize={13} fontWeight={700} className="chem-text">+ Ag↓ (mirror) / Cu₂O↓</text>
      </svg>
    );
  }
  if (key === 'u53-q150-opt-a') {
    return (
      <svg viewBox="0 0 180 96" className="block w-full max-w-[180px] h-auto mx-auto select-none">
        <g transform="translate(86, 60)">
          <line x1={-30} y1={12} x2={0} y2={-4} stroke={ink.nucleophile} strokeWidth={2.2} />
          <text x={-40} y={18} textAnchor="middle" fill={ink.nucleophile} fontSize={15} fontWeight={700} className="chem-text">H</text>
          <VDoubleBond x={0} y1={-28} y2={-4} color={ink.oxygen} gap={4} />
          <text x={0} y={-33} textAnchor="middle" fill={ink.oxygen} fontSize={14} fontWeight={700} className="chem-text">O</text>
          <line x1={0} y1={-4} x2={28} y2={12} stroke={ink.oxygen} strokeWidth={2.2} />
          <text x={34} y={18} fill={ink.oxygen} fontSize={14.5} fontWeight={700} className="chem-text">OH</text>
        </g>
      </svg>
    );
  }
  if (key === 'u53-q150-opt-b') {
    return (
      <svg viewBox="0 0 180 96" className="block w-full max-w-[180px] h-auto mx-auto select-none">
        <g transform="translate(86, 60)">
          <line x1={-32} y1={12} x2={0} y2={-4} stroke={ink.carbon} strokeWidth={2.2} />
          <VDoubleBond x={0} y1={-28} y2={-4} color={ink.oxygen} gap={4} />
          <text x={0} y={-33} textAnchor="middle" fill={ink.oxygen} fontSize={14} fontWeight={700} className="chem-text">O</text>
          <line x1={0} y1={-4} x2={28} y2={12} stroke={ink.oxygen} strokeWidth={2.2} />
          <text x={34} y={18} fill={ink.oxygen} fontSize={14.5} fontWeight={700} className="chem-text">OH</text>
        </g>
      </svg>
    );
  }
  if (key === 'u53-q150-opt-c') {
    return (
      <svg viewBox="0 0 190 96" className="block w-full max-w-[190px] h-auto mx-auto select-none">
        <g transform="translate(64, 52)">
          <HexRing cx={0} cy={0} r={22} color={ink.carbon} aromatic />
          <line x1={19} y1={-11} x2={42} y2={-22} stroke={ink.carbon} strokeWidth={2.1} />
          <VDoubleBond x={42} y1={-42} y2={-22} color={ink.oxygen} gap={3.8} />
          <text x={42} y={-45} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={700} className="chem-text">O</text>
          <line x1={42} y1={-22} x2={64} y2={-10} stroke={ink.oxygen} strokeWidth={2.1} />
          <text x={68} y={-5} fill={ink.oxygen} fontSize={13.5} fontWeight={700} className="chem-text">OH</text>
        </g>
      </svg>
    );
  }
  if (key === 'u53-q150-opt-d') {
    return (
      <svg viewBox="0 0 180 96" className="block w-full max-w-[180px] h-auto mx-auto select-none">
        <g transform="translate(90, 62)">
          <line x1={-32} y1={12} x2={0} y2={-4} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={0} y1={-4} x2={32} y2={12} stroke={ink.carbon} strokeWidth={2.2} />
          <VDoubleBond x={0} y1={-28} y2={-4} color={ink.oxygen} gap={4} />
          <text x={0} y={-33} textAnchor="middle" fill={ink.oxygen} fontSize={14} fontWeight={700} className="chem-text">O</text>
        </g>
      </svg>
    );
  }

  /* Q151: α-Hydroxyketone screening */
  if (key === 'u53-q151-prompt') {
    return (
      <svg viewBox="0 0 480 94" className="block w-full max-w-[480px] h-auto mx-auto select-none">
        <McqSurfaceBg width={480} height={94} />
        <text x={96} y={53} textAnchor="middle" fill={ink.carbon} fontSize={16} fontWeight={700} className="chem-text">Ketone Substrate</text>
        <McqArrow x1={182} x2={316} y={48} top="[Ag(NH₃)₂]⁺ / OH⁻" bottom="warm" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={12} />
        <text x={398} y={53} textAnchor="middle" fill={ink.nitrogen} fontSize={15} fontWeight={700} className="chem-text">Ag↓ Mirror</text>
      </svg>
    );
  }
  if (key === 'u53-q151-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 600 112" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={112} />
        <text x={24} y={46} fill={c.carbon} fontSize={13.5} fontWeight={700} className="chem-text">
          α-Hydroxyketone: <tspan fill={c.oxygen}>R—C(=O)—CH(OH)—R′</tspan>
        </text>
        <McqArrow x1={274} x2={358} y={41} top="OH⁻" bottom="enediol" colored={true} topRole="nucleophile" bottomRole="muted" fontSize={11.5} />
        <text x={372} y={46} fill={c.nitrogen} fontSize={13.5} fontWeight={700} className="chem-text">Ag↓ Silver Mirror ✓</text>
        <text x={24} y={84} fill={c.muted} fontSize={13} fontWeight={600} className="chem-text">
          β-Hydroxyketone (CH₃COCH₂CH₂OH) &amp; PhCOCH₃ lack an α—OH → Negative ✗
        </text>
      </svg>
    );
  }
  if (key === 'u53-q151-opt-a') {
    return (
      <svg viewBox="0 0 210 96" className="block w-full max-w-[210px] h-auto mx-auto select-none">
        <g transform="translate(54, 54)">
          <HexRing cx={0} cy={0} r={21} color={ink.carbon} aromatic />
          <line x1={18.2} y1={-10.5} x2={44} y2={-18} stroke={ink.carbon} strokeWidth={2.1} />
          <VDoubleBond x={44} y1={-38} y2={-18} color={ink.oxygen} gap={3.8} />
          <text x={44} y={-41} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={700} className="chem-text">O</text>
          <line x1={44} y1={-18} x2={72} y2={-4} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={72} y1={-4} x2={98} y2={-16} stroke={ink.nucleophile} strokeWidth={2.1} />
          <text x={102} y={-12} fill={ink.nucleophile} fontSize={13.5} fontWeight={700} className="chem-text">OH</text>
        </g>
      </svg>
    );
  }
  if (key === 'u53-q151-opt-b') {
    return (
      <svg viewBox="0 0 200 96" className="block w-full max-w-[200px] h-auto mx-auto select-none">
        <g transform="translate(46, 62)">
          <polyline points="0,8 28,-8 58,8 88,-8" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <VDoubleBond x={28} y1={-30} y2={-8} color={ink.oxygen} gap={3.8} />
          <text x={28} y={-34} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={700} className="chem-text">O</text>
          <line x1={58} y1={8} x2={58} y2={-16} stroke={ink.nucleophile} strokeWidth={2.1} />
          <text x={58} y={-20} textAnchor="middle" fill={ink.nucleophile} fontSize={13} fontWeight={700} className="chem-text">OH</text>
        </g>
      </svg>
    );
  }
  if (key === 'u53-q151-opt-c') {
    return (
      <svg viewBox="0 0 210 96" className="block w-full max-w-[210px] h-auto mx-auto select-none">
        <g transform="translate(36, 62)">
          <polyline points="0,8 26,-8 54,8 82,-8 108,8" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <VDoubleBond x={26} y1={-30} y2={-8} color={ink.oxygen} gap={3.8} />
          <text x={26} y={-34} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={700} className="chem-text">O</text>
          <text x={112} y={13} fill={ink.muted} fontSize={13.5} fontWeight={700} className="chem-text">OH</text>
        </g>
      </svg>
    );
  }
  if (key === 'u53-q151-opt-d') {
    return (
      <svg viewBox="0 0 200 96" className="block w-full max-w-[200px] h-auto mx-auto select-none">
        <g transform="translate(64, 54)">
          <HexRing cx={0} cy={0} r={21} color={ink.carbon} aromatic />
          <line x1={18.2} y1={-10.5} x2={44} y2={-18} stroke={ink.carbon} strokeWidth={2.1} />
          <VDoubleBond x={44} y1={-38} y2={-18} color={ink.oxygen} gap={3.8} />
          <text x={44} y={-41} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={700} className="chem-text">O</text>
          <line x1={44} y1={-18} x2={72} y2={-4} stroke={ink.carbon} strokeWidth={2.1} />
        </g>
      </svg>
    );
  }

  /* Q152: Cyclic hemiacetal vs locked acetal */
  if (key === 'u53-q152-prompt') {
    return (
      <svg viewBox="0 0 480 94" className="block w-full max-w-[480px] h-auto mx-auto select-none">
        <McqSurfaceBg width={480} height={94} />
        <text x={86} y={53} textAnchor="middle" fill={ink.carbon} fontSize={15.5} fontWeight={700} className="chem-text">Cyclic O-Ring ?</text>
        <McqArrow x1={164} x2={316} y={48} top="OH⁻  →  Tollens’ / Benedict’s" bottom="ring-opening test" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={11.5} />
        <text x={402} y={53} textAnchor="middle" fill={ink.nitrogen} fontSize={14.5} fontWeight={700} className="chem-text">Ag↓ / Cu₂O↓</text>
      </svg>
    );
  }
  if (key === 'u53-q152-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={120} />
        {/* 2-Hydroxytetrahydropyran */}
        <g transform="translate(88, 66)">
          <polyline points="0,-24 -21,-12 -21,12 0,24 21,12 21,-12" fill="none" stroke={c.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <line x1={0} y1={-24} x2={13} y2={-16} stroke={c.oxygen} strokeWidth={2.2} />
          <text x={20} y={-10} textAnchor="middle" fill={c.oxygen} fontSize={14} fontWeight={800} className="chem-text">O</text>
          <line x1={21} y1={12} x2={46} y2={20} stroke={c.nucleophile} strokeWidth={2.3} />
          <text x={52} y={25} fill={c.nucleophile} fontSize={14} fontWeight={800} className="chem-text">OH</text>
          <text x={6} y={44} textAnchor="middle" fill={c.nucleophile} fontSize={11} fontWeight={700}>Free hemiacetal</text>
        </g>
        <McqArrow x1={194} x2={310} y={62} top="aq. OH⁻" bottom="opens ring" colored={true} topRole="nucleophile" bottomRole="muted" fontSize={12} />
        <g transform="translate(332, 66)">
          <text x={0} y={0} fill={c.carbon} fontSize={14} fontWeight={700} className="chem-text">
            HO—(CH₂)₄—<tspan fill={c.oxygen}>CH=O</tspan>
          </text>
          <text x={0} y={24} fill={c.nitrogen} fontSize={12.5} fontWeight={700} className="chem-text">
            Free —CHO reduces Ag⁺ &amp; Cu²⁺ ✓
          </text>
        </g>
      </svg>
    );
  }
  if (key === 'u53-q152-opt-a') {
    return (
      <svg viewBox="0 0 180 96" className="block w-full max-w-[180px] h-auto mx-auto select-none">
        <g transform="translate(76, 50)">
          <polyline points="20,-10 0,-22 -20,-10 -20,12 0,24 20,12" fill="none" stroke={ink.carbon} strokeWidth={2.1} strokeLinejoin="round" />
          <line x1={20} y1={12} x2={20} y2={-1} stroke={ink.carbon} strokeWidth={2.1} />
          <circle cx={20} cy={-10} r={9} fill="var(--mcq-plate-fill, #F8FAFD)" />
          <text x={20} y={-5} textAnchor="middle" fill={ink.oxygen} fontSize={13.5} fontWeight={700} className="chem-text">O</text>
          <line x1={20} y1={12} x2={44} y2={20} stroke={ink.nucleophile} strokeWidth={2.2} />
          <text x={48} y={25} fill={ink.nucleophile} fontSize={13.5} fontWeight={700} className="chem-text">OH</text>
        </g>
      </svg>
    );
  }
  if (key === 'u53-q152-opt-b') {
    return (
      <svg viewBox="0 0 190 96" className="block w-full max-w-[190px] h-auto mx-auto select-none">
        <g transform="translate(72, 50)">
          <polyline points="20,-10 0,-22 -20,-10 -20,12 0,24 20,12" fill="none" stroke={ink.carbon} strokeWidth={2.1} strokeLinejoin="round" />
          <line x1={20} y1={12} x2={20} y2={-1} stroke={ink.carbon} strokeWidth={2.1} />
          <circle cx={20} cy={-10} r={9} fill="var(--mcq-plate-fill, #F8FAFD)" />
          <text x={20} y={-5} textAnchor="middle" fill={ink.oxygen} fontSize={13.5} fontWeight={700} className="chem-text">O</text>
          <line x1={20} y1={12} x2={42} y2={20} stroke={ink.oxygen} strokeWidth={2.1} />
          <text x={46} y={25} fill={ink.oxygen} fontSize={13} fontWeight={700} className="chem-text">OCH₃</text>
        </g>
      </svg>
    );
  }
  if (key === 'u53-q152-opt-c') {
    return (
      <svg viewBox="0 0 180 96" className="block w-full max-w-[180px] h-auto mx-auto select-none">
        <g transform="translate(90, 50)">
          <polyline points="20,-10 0,-22 -20,-10 -20,12 0,24 20,12" fill="none" stroke={ink.carbon} strokeWidth={2.1} strokeLinejoin="round" />
          <line x1={20} y1={12} x2={20} y2={-1} stroke={ink.carbon} strokeWidth={2.1} />
          <circle cx={20} cy={-10} r={9} fill="var(--mcq-plate-fill, #F8FAFD)" />
          <text x={20} y={-5} textAnchor="middle" fill={ink.oxygen} fontSize={13.5} fontWeight={700} className="chem-text">O</text>
        </g>
      </svg>
    );
  }
  if (key === 'u53-q152-opt-d') {
    return (
      <svg viewBox="0 0 190 96" className="block w-full max-w-[190px] h-auto mx-auto select-none">
        <g transform="translate(95, 50)">
          <line x1={-28} y1={-16} x2={0} y2={0} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={-28} y1={16} x2={0} y2={0} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={0} y1={0} x2={28} y2={-16} stroke={ink.oxygen} strokeWidth={2.1} />
          <line x1={0} y1={0} x2={28} y2={16} stroke={ink.oxygen} strokeWidth={2.1} />
          <text x={32} y={-13} fill={ink.oxygen} fontSize={13} fontWeight={700} className="chem-text">OCH₃</text>
          <text x={32} y={21} fill={ink.oxygen} fontSize={13} fontWeight={700} className="chem-text">OCH₃</text>
        </g>
      </svg>
    );
  }

  /* Q153: 1-Butyne vs Butanal with Tollens' */
  if (key === 'u53-q153-prompt') {
    return (
      <svg viewBox="0 0 540 132" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={132} />
        <g transform="translate(46, 44)">
          <polyline points="0,12 24,-4 48,12 72,-4" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <VDoubleBond x={72} y1={-26} y2={-4} color={ink.oxygen} gap={3.8} />
          <text x={72} y={-29} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={700} className="chem-text">O</text>
          <line x1={72} y1={-4} x2={92} y2={8} stroke={ink.hydrogen} strokeWidth={2.1} />
          <text x={97} y={13} fill={ink.hydrogen} fontSize={13} fontWeight={700} className="chem-text">H</text>
          <McqArrow x1={134} x2={284} y={2} top="[Ag(NH₃)₂]⁺ / OH⁻" colored={colored} topRole="nucleophile" fontSize={12} />
          <text x={312} y={7} fill={ink.muted} fontSize={15} fontWeight={700} className="chem-text">Observation 1 ?</text>
        </g>
        <g transform="translate(46, 98)">
          <polyline points="0,6 24,-8 48,6" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <line x1={48} y1={1} x2={78} y2={1} stroke={ink.carbon} strokeWidth={1.9} />
          <line x1={48} y1={6} x2={78} y2={6} stroke={ink.carbon} strokeWidth={1.9} />
          <line x1={48} y1={11} x2={78} y2={11} stroke={ink.carbon} strokeWidth={1.9} />
          <text x={85} y={11} fill={ink.hydrogen} fontSize={13.5} fontWeight={700} className="chem-text">H</text>
          <McqArrow x1={134} x2={284} y={6} top="[Ag(NH₃)₂]⁺ / OH⁻" colored={colored} topRole="nucleophile" fontSize={12} />
          <text x={312} y={11} fill={ink.muted} fontSize={15} fontWeight={700} className="chem-text">Observation 2 ?</text>
        </g>
      </svg>
    );
  }
  if (key === 'u53-q153-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 600 132" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={132} />
        <g transform="translate(32, 44)" fontSize={14} fontWeight={700} className="chem-text">
          <text x={0} y={4} fill={c.carbon}>CH₃CH₂CH₂<tspan fill={c.oxygen}>CHO</tspan></text>
          <McqArrow x1={146} x2={250} y={0} top="Redox" colored={true} topRole="nucleophile" fontSize={11.5} />
          <text x={264} y={4} fill={c.carbon}>Pr<tspan fill={c.oxygen}>COO⁻</tspan> + <tspan fill={c.nucleophile}>2 Ag⁰↓ (Silver Mirror ✓)</tspan></text>
        </g>
        <g transform="translate(32, 96)" fontSize={14} fontWeight={700} className="chem-text">
          <text x={0} y={4} fill={c.carbon}>CH₃CH₂C≡C—<tspan fill={c.hydrogen}>H</tspan></text>
          <McqArrow x1={146} x2={250} y={0} top="Acid–Base" colored={true} topRole="hydrogen" fontSize={11.5} />
          <text x={264} y={4} fill={c.carbon}>CH₃CH₂C≡C—<tspan fill={c.hydrogen}>Ag↓ (White Salt ppt)</tspan></text>
        </g>
      </svg>
    );
  }

  /* ==========================================================================
     UNIT 6.1 · CARBENE STABILITY & GEOMETRY (Q165–Q165D)
     ========================================================================== */
  if (key === 'u61-q165-prompt') {
    return (
      <svg viewBox="0 0 540 116" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={116} />
        {[
          { x: 96, hal: 'F', role: ink.nucleophile },
          { x: 212, hal: 'Cl', role: ink.nitrogen },
          { x: 328, hal: 'Br', role: ink.hydrogen },
          { x: 444, hal: 'I', role: ink.oxygen },
        ].map((item) => (
          <g key={item.hal} transform={`translate(${item.x}, 54)`}>
            <ellipse cx={0} cy={-24} rx={6} ry={12} fill="none" stroke={ink.muted} strokeWidth={1.4} strokeDasharray="3 2" />
            <text x={0} y={4} textAnchor="middle" fill={ink.carbon} fontSize={16} fontWeight={800} className="chem-text">C</text>
            <circle cx={-3.5} cy={16} r={2} fill={ink.carbon} />
            <circle cx={3.5} cy={16} r={2} fill={ink.carbon} />
            <line x1={-10} y1={6} x2={-28} y2={24} stroke={item.role} strokeWidth={2.2} />
            <line x1={10} y1={6} x2={28} y2={24} stroke={item.role} strokeWidth={2.2} />
            <text x={-34} y={36} textAnchor="middle" fill={item.role} fontSize={14} fontWeight={800} className="chem-text">{item.hal}</text>
            <text x={34} y={36} textAnchor="middle" fill={item.role} fontSize={14} fontWeight={800} className="chem-text">{item.hal}</text>
          </g>
        ))}
      </svg>
    );
  }
  if (key === 'u61-q165-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 118" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={118} />
        <text x={290} y={36} textAnchor="middle" fill={c.nucleophile} fontSize={16} fontWeight={800} className="chem-text">
          :CF₂  &gt;  :CCl₂  &gt;  :CBr₂  &gt;  :CI₂
        </text>
        <text x={290} y={66} textAnchor="middle" fill={c.carbon} fontSize={13} fontWeight={700}>
          Back-bonding overlap into empty carbon 2p orbital:
        </text>
        <text x={290} y={92} textAnchor="middle" fill={c.nitrogen} fontSize={13.5} fontWeight={700} className="chem-text">
          2p(F)–2p(C)  &gt;&gt;  3p(Cl)–2p(C)  &gt;  4p(Br)–2p(C)  &gt;  5p(I)–2p(C)
        </text>
      </svg>
    );
  }

  /* Q165B: CHFClBr + aq. KOH -> :CFCl */
  if (key === 'u61-q165b-prompt') {
    return (
      <svg viewBox="0 0 480 128" className="block w-full max-w-[480px] h-auto mx-auto select-none">
        <McqSurfaceBg width={480} height={128} />
        <g transform="translate(110, 68)">
          <text x={0} y={5} textAnchor="middle" fill={ink.carbon} fontSize={16} fontWeight={800} className="chem-text">C</text>
          <line x1={0} y1={-12} x2={0} y2={-36} stroke={ink.hydrogen} strokeWidth={2.2} />
          <text x={0} y={-41} textAnchor="middle" fill={ink.hydrogen} fontSize={14} fontWeight={700} className="chem-text">H</text>
          <line x1={-12} y1={5} x2={-38} y2={20} stroke={ink.nucleophile} strokeWidth={2.2} />
          <text x={-48} y={28} textAnchor="middle" fill={ink.nucleophile} fontSize={14} fontWeight={700} className="chem-text">F</text>
          <line x1={0} y1={14} x2={0} y2={36} stroke={ink.nucleophile} strokeWidth={2.2} />
          <text x={0} y={50} textAnchor="middle" fill={ink.nucleophile} fontSize={14} fontWeight={700} className="chem-text">Cl</text>
          <line x1={12} y1={4} x2={42} y2={4} stroke={ink.oxygen} strokeWidth={2.2} />
          <text x={55} y={9} fill={ink.oxygen} fontSize={14} fontWeight={700} className="chem-text">Br</text>
        </g>
        <McqArrow x1={204} x2={342} y={68} top="aq. KOH, Δ" bottom="α-elimination" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={12.5} />
        <text x={404} y={74} textAnchor="middle" fill={ink.muted} fontSize={20} fontWeight={700} className="chem-text">:CX₂ ?</text>
      </svg>
    );
  }
  if (key === 'u61-q165b-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={120} />
        <text x={32} y={64} fill={c.carbon} fontSize={15} fontWeight={700} className="chem-text">
          <tspan fill={c.hydrogen}>H</tspan>—C(<tspan fill={c.nucleophile}>F</tspan>)(<tspan fill={c.nucleophile}>Cl</tspan>)(<tspan fill={c.oxygen}>Br</tspan>)
        </text>
        <McqArrow x1={174} x2={316} y={59} top="OH⁻ (−H₂O)" bottom="−Br⁻ (weakest C—X)" colored={true} topRole="hydrogen" bottomRole="oxygen" fontSize={12} />
        <g transform="translate(384, 58)">
          <text x={0} y={4} textAnchor="middle" fill={c.carbon} fontSize={16} fontWeight={800} className="chem-text">C</text>
          <circle cx={-3.5} cy={-14} r={2.1} fill={c.nucleophile} />
          <circle cx={3.5} cy={-14} r={2.1} fill={c.nucleophile} />
          <line x1={-10} y1={6} x2={-28} y2={24} stroke={c.nucleophile} strokeWidth={2.3} />
          <line x1={10} y1={6} x2={28} y2={24} stroke={c.nucleophile} strokeWidth={2.3} />
          <text x={-36} y={35} textAnchor="middle" fill={c.nucleophile} fontSize={14} fontWeight={800} className="chem-text">F</text>
          <text x={36} y={35} textAnchor="middle" fill={c.nucleophile} fontSize={14} fontWeight={800} className="chem-text">Cl</text>
        </g>
        <text x={464} y={64} fill={c.oxygen} fontSize={14.5} fontWeight={800} className="chem-text">+ KBr + H₂O</text>
      </svg>
    );
  }
  const renderCarbeneOption = (left: string, right: string) => (
    <svg viewBox="0 0 170 92" className="block w-full max-w-[170px] h-auto mx-auto select-none">
      <g transform="translate(85, 42)">
        <circle cx={-4} cy={-16} r={2.2} fill={ink.nucleophile} />
        <circle cx={4} cy={-16} r={2.2} fill={ink.nucleophile} />
        <text x={0} y={5} textAnchor="middle" fill={ink.carbon} fontSize={16.5} fontWeight={800} className="chem-text">C</text>
        <line x1={-10} y1={7} x2={-30} y2={26} stroke={ink.nucleophile} strokeWidth={2.2} />
        <line x1={10} y1={7} x2={30} y2={26} stroke={ink.nucleophile} strokeWidth={2.2} />
        <text x={-38} y={38} textAnchor="middle" fill={ink.nucleophile} fontSize={14.5} fontWeight={800} className="chem-text">{left}</text>
        <text x={38} y={38} textAnchor="middle" fill={ink.nucleophile} fontSize={14.5} fontWeight={800} className="chem-text">{right}</text>
      </g>
    </svg>
  );
  if (key === 'u61-q165b-opt-a') return renderCarbeneOption('F', 'Cl');
  if (key === 'u61-q165b-opt-b') return renderCarbeneOption('F', 'Br');
  if (key === 'u61-q165b-opt-c') return renderCarbeneOption('Cl', 'Br');
  if (key === 'u61-q165b-opt-d') return renderCarbeneOption('H', 'Cl');

  /* Q165C: Electronic structure of :CCl2 */
  if (key === 'u61-q165c-prompt') {
    return (
      <svg viewBox="0 0 460 116" className="block w-full max-w-[460px] h-auto mx-auto select-none">
        <McqSurfaceBg width={460} height={116} />
        <text x={96} y={62} textAnchor="middle" fill={ink.carbon} fontSize={16} fontWeight={700} className="chem-text">CHCl₃</text>
        <McqArrow x1={148} x2={264} y={56} top="aq. KOH" bottom="α-elim." colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={12.5} />
        <g transform="translate(342, 54)">
          <ellipse cx={0} cy={-24} rx={7} ry={13} fill="none" stroke={ink.muted} strokeWidth={1.5} strokeDasharray="3 2" />
          <text x={0} y={5} textAnchor="middle" fill={ink.carbon} fontSize={16.5} fontWeight={800} className="chem-text">C</text>
          <circle cx={-4} cy={17} r={2.2} fill={ink.nucleophile} />
          <circle cx={4} cy={17} r={2.2} fill={ink.nucleophile} />
          <line x1={-11} y1={7} x2={-32} y2={26} stroke={ink.nucleophile} strokeWidth={2.2} />
          <line x1={11} y1={7} x2={32} y2={26} stroke={ink.nucleophile} strokeWidth={2.2} />
          <text x={-42} y={37} textAnchor="middle" fill={ink.nucleophile} fontSize={14} fontWeight={800} className="chem-text">Cl</text>
          <text x={42} y={37} textAnchor="middle" fill={ink.nucleophile} fontSize={14} fontWeight={800} className="chem-text">Cl</text>
        </g>
      </svg>
    );
  }
  if (key === 'u61-q165c-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 600 112" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={112} />
        <text x={300} y={38} textAnchor="middle" fill={c.nucleophile} fontSize={14} fontWeight={800} className="chem-text">
          Singlet :CCl₂  →  sp² Bent · Paired ↑↓ (Diamagnetic) · Empty 2p
        </text>
        <text x={300} y={70} textAnchor="middle" fill={c.carbon} fontSize={13.5} fontWeight={700}>
          6 valence e⁻ (neutral sextet) → Strong Electrophile (Lewis acid)
        </text>
        <text x={300} y={96} textAnchor="middle" fill={c.oxygen} fontSize={12.5} fontWeight={600}>
          Linear paramagnetic triplet applies to parent :CH₂, NOT :CCl₂
        </text>
      </svg>
    );
  }

  /* Q165D: CHCl3 + NaOD / D2O -> CDCl3 */
  if (key === 'u61-q165d-prompt') {
    return (
      <svg viewBox="0 0 500 104" className="block w-full max-w-[500px] h-auto mx-auto select-none">
        <McqSurfaceBg width={500} height={104} />
        <text x={92} y={58} textAnchor="middle" fill={ink.carbon} fontSize={17} fontWeight={700} className="chem-text">
          <tspan fill={ink.hydrogen}>H</tspan>—CCl₃
        </text>
        <McqArrow x1={152} x2={316} y={52} top="NaOD / D₂O" bottom="fast H/D exchange" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={12.5} />
        <text x={392} y={58} textAnchor="middle" fill={ink.carbon} fontSize={17} fontWeight={700} className="chem-text">
          <tspan fill={ink.nucleophile}>D</tspan>—CCl₃
        </text>
      </svg>
    );
  }
  if (key === 'u61-q165d-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 600 112" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={112} />
        <text x={32} y={58} fill={c.carbon} fontSize={14.5} fontWeight={700} className="chem-text">CHCl₃</text>
        <McqArrow x1={96} x2={224} y={53} top="OD⁻ (fast, rev.)" bottom="⇌ CDCl₃" colored={true} topRole="nucleophile" bottomRole="nitrogen" fontSize={11.5} />
        <text x={242} y={58} fill={c.nucleophile} fontSize={15} fontWeight={800} className="chem-text">⁻CCl₃</text>
        <McqArrow x1={304} x2={446} y={53} top="−Cl⁻ (SLOW, RDS)" bottom="α-elimination" colored={true} topRole="oxygen" bottomRole="muted" fontSize={11.5} />
        <text x={464} y={58} fill={c.carbon} fontSize={15.5} fontWeight={800} className="chem-text">:CCl₂ + Cl⁻</text>
      </svg>
    );
  }

  /* ==========================================================================
     UNIT 6.2 · CARBYLAMINE AMINE TEST (Q166, Q168, Q170)
     ========================================================================== */
  if (key === 'u62-q166-prompt') {
    return (
      <svg viewBox="0 0 480 94" className="block w-full max-w-[480px] h-auto mx-auto select-none">
        <McqSurfaceBg width={480} height={94} />
        <text x={88} y={53} textAnchor="middle" fill={ink.carbon} fontSize={15.5} fontWeight={700} className="chem-text">N-Compound ?</text>
        <McqArrow x1={164} x2={316} y={48} top="CHCl₃ + alc. KOH" bottom="Δ (Carbylamine)" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={12} />
        <text x={400} y={53} textAnchor="middle" fill={ink.nitrogen} fontSize={15} fontWeight={700} className="chem-text">R—N⁺≡C⁻</text>
      </svg>
    );
  }
  if (key === 'u62-q166-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 112" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={112} />
        <text x={290} y={42} textAnchor="middle" fill={c.nitrogen} fontSize={14.5} fontWeight={800} className="chem-text">
          Positive (1° Amines):  (CH₃)₃C—NH₂  &amp;  p-CH₃—C₆H₄—NH₂  →  R—N⁺≡C⁻ ✓
        </text>
        <text x={290} y={80} textAnchor="middle" fill={c.oxygen} fontSize={13.5} fontWeight={700} className="chem-text">
          Negative:  Ph—NH—CH₃ (2° amine, 1 N—H)  &amp;  Ph—CONH₂ (amide) ✗
        </text>
      </svg>
    );
  }
  if (key === 'u62-q166-opt-a') {
    /* tert-Butylamine */
    return (
      <svg viewBox="0 0 180 96" className="block w-full max-w-[180px] h-auto mx-auto select-none">
        <g transform="translate(80, 50)">
          <line x1={0} y1={0} x2={-26} y2={0} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={0} y1={0} x2={-16} y2={-24} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={0} y1={0} x2={-16} y2={24} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={0} y1={0} x2={28} y2={0} stroke={ink.nitrogen} strokeWidth={2.2} />
          <text x={34} y={6} fill={ink.nitrogen} fontSize={15} fontWeight={700} className="chem-text">NH₂</text>
        </g>
      </svg>
    );
  }
  if (key === 'u62-q166-opt-b') {
    /* p-Toluidine */
    return (
      <svg viewBox="0 0 190 96" className="block w-full max-w-[190px] h-auto mx-auto select-none">
        <g transform="translate(82, 48)">
          <line x1={-42} y1={0} x2={-22} y2={0} stroke={ink.carbon} strokeWidth={2.2} />
          <HexRing cx={0} cy={0} r={22} color={ink.carbon} aromatic />
          <line x1={22} y1={0} x2={44} y2={0} stroke={ink.nitrogen} strokeWidth={2.2} />
          <text x={48} y={5} fill={ink.nitrogen} fontSize={14.5} fontWeight={700} className="chem-text">NH₂</text>
        </g>
      </svg>
    );
  }
  if (key === 'u62-q166-opt-c') {
    /* N-Methylaniline */
    return (
      <svg viewBox="0 0 200 96" className="block w-full max-w-[200px] h-auto mx-auto select-none">
        <g transform="translate(64, 48)">
          <HexRing cx={0} cy={0} r={21} color={ink.carbon} aromatic />
          <line x1={21} y1={0} x2={42} y2={0} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={46} y={5} fill={ink.nitrogen} fontSize={14} fontWeight={700} className="chem-text">NH</text>
          <line x1={72} y1={0} x2={96} y2={-14} stroke={ink.carbon} strokeWidth={2.1} />
        </g>
      </svg>
    );
  }
  if (key === 'u62-q166-opt-d') {
    /* Benzamide */
    return (
      <svg viewBox="0 0 200 96" className="block w-full max-w-[200px] h-auto mx-auto select-none">
        <g transform="translate(56, 54)">
          <HexRing cx={0} cy={0} r={21} color={ink.carbon} aromatic />
          <line x1={18.2} y1={-10.5} x2={42} y2={-20} stroke={ink.carbon} strokeWidth={2.1} />
          <VDoubleBond x={42} y1={-40} y2={-20} color={ink.oxygen} gap={3.8} />
          <text x={42} y={-43} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={700} className="chem-text">O</text>
          <line x1={42} y1={-20} x2={64} y2={-8} stroke={ink.nitrogen} strokeWidth={2.1} />
          <text x={68} y={-3} fill={ink.nitrogen} fontSize={13.5} fontWeight={700} className="chem-text">NH₂</text>
        </g>
      </svg>
    );
  }

  /* Q168: Aniline -> Carbylamine -> LiAlH4 -> N-methylaniline */
  if (key === 'u62-q168-prompt') {
    return (
      <svg viewBox="0 0 540 112" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={112} />
        <g transform="translate(66, 58)">
          <HexRing cx={0} cy={0} r={23} color={ink.carbon} aromatic />
          <line x1={23} y1={0} x2={44} y2={0} stroke={ink.nitrogen} strokeWidth={2.2} />
          <text x={48} y={5} fill={ink.nitrogen} fontSize={14.5} fontWeight={700} className="chem-text">NH₂</text>
        </g>
        <McqArrow x1={154} x2={264} y={58} top="CHCl₃ / KOH" bottom="Δ" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={12} />
        <text x={286} y={63} textAnchor="middle" fill={ink.muted} fontSize={16} fontWeight={800} className="chem-text">X</text>
        <McqArrow x1={308} x2={426} y={58} top="(1) LiAlH₄" bottom="(2) H₂O" colored={colored} topRole="hydrogen" bottomRole="muted" fontSize={12} />
        <text x={464} y={64} textAnchor="middle" fill={ink.muted} fontSize={18} fontWeight={800} className="chem-text">Y ?</text>
      </svg>
    );
  }
  if (key === 'u62-q168-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 600 112" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={112} />
        <g transform="translate(52, 58)">
          <HexRing cx={0} cy={0} r={21} color={c.carbon} aromatic />
          <line x1={21} y1={0} x2={38} y2={0} stroke={c.nitrogen} strokeWidth={2.1} />
          <text x={42} y={5} fill={c.nitrogen} fontSize={14} fontWeight={700} className="chem-text">NH₂</text>
        </g>
        <McqArrow x1={128} x2={212} y={58} top="CHCl₃/KOH" colored={true} topRole="nucleophile" fontSize={11} />
        <text x={224} y={63} fill={c.carbon} fontSize={14} fontWeight={800} className="chem-text">
          Ph—<tspan fill={c.nitrogen}>N⁺</tspan>≡<tspan fill={c.nucleophile}>C⁻</tspan>
        </text>
        <McqArrow x1={314} x2={402} y={58} top="LiAlH₄ / H₂O" colored={true} topRole="hydrogen" fontSize={11} />
        <g transform="translate(446, 58)">
          <HexRing cx={0} cy={0} r={21} color={c.carbon} aromatic />
          <line x1={21} y1={0} x2={38} y2={0} stroke={c.nitrogen} strokeWidth={2.1} />
          <text x={42} y={5} fill={c.nitrogen} fontSize={14} fontWeight={800} className="chem-text">NH—<tspan fill={c.nucleophile}>CH₃</tspan></text>
        </g>
      </svg>
    );
  }
  if (key === 'u62-q168-opt-a') {
    return (
      <svg viewBox="0 0 200 92" className="block w-full max-w-[200px] h-auto mx-auto select-none">
        <g transform="translate(58, 46)">
          <HexRing cx={0} cy={0} r={21} color={ink.carbon} aromatic />
          <line x1={21} y1={0} x2={40} y2={0} stroke={ink.nitrogen} strokeWidth={2.1} />
          <text x={44} y={5} fill={ink.nitrogen} fontSize={14} fontWeight={700} className="chem-text">NH</text>
          <line x1={70} y1={0} x2={94} y2={-14} stroke={ink.nucleophile} strokeWidth={2.1} />
        </g>
      </svg>
    );
  }
  if (key === 'u62-q168-opt-b') {
    return (
      <svg viewBox="0 0 200 92" className="block w-full max-w-[200px] h-auto mx-auto select-none">
        <g transform="translate(56, 48)">
          <HexRing cx={0} cy={0} r={21} color={ink.carbon} aromatic />
          <polyline points="21,0 46,-14 70,0" fill="none" stroke={ink.carbon} strokeWidth={2.1} strokeLinejoin="round" />
          <text x={74} y={5} fill={ink.nitrogen} fontSize={14} fontWeight={700} className="chem-text">NH₂</text>
        </g>
      </svg>
    );
  }
  if (key === 'u62-q168-opt-c') {
    return (
      <svg viewBox="0 0 200 92" className="block w-full max-w-[200px] h-auto mx-auto select-none">
        <g transform="translate(58, 46)">
          <HexRing cx={0} cy={0} r={21} color={ink.carbon} aromatic />
          <line x1={21} y1={0} x2={42} y2={0} stroke={ink.nitrogen} strokeWidth={2.1} />
          <text x={46} y={5} fill={ink.nitrogen} fontSize={14.5} fontWeight={700} className="chem-text">N</text>
          <line x1={62} y1={-4} x2={86} y2={-18} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={62} y1={4} x2={86} y2={18} stroke={ink.carbon} strokeWidth={2.1} />
        </g>
      </svg>
    );
  }
  if (key === 'u62-q168-opt-d') {
    return (
      <svg viewBox="0 0 200 92" className="block w-full max-w-[200px] h-auto mx-auto select-none">
        <g transform="translate(84, 46)">
          <line x1={-42} y1={0} x2={-21} y2={0} stroke={ink.carbon} strokeWidth={2.1} />
          <HexRing cx={0} cy={0} r={21} color={ink.carbon} aromatic />
          <line x1={21} y1={0} x2={42} y2={0} stroke={ink.nitrogen} strokeWidth={2.1} />
          <text x={46} y={5} fill={ink.nitrogen} fontSize={14} fontWeight={700} className="chem-text">NH₂</text>
        </g>
      </svg>
    );
  }

  /* Q170: Nitrobenzene -> Sn/HCl -> CHCl3/KOH -> H3O+ */
  if (key === 'u62-q170-prompt') {
    return (
      <svg viewBox="0 0 540 112" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={112} />
        <g transform="translate(66, 58)">
          <HexRing cx={0} cy={0} r={23} color={ink.carbon} aromatic />
          <line x1={23} y1={0} x2={44} y2={0} stroke={ink.oxygen} strokeWidth={2.2} />
          <text x={48} y={5} fill={ink.oxygen} fontSize={14.5} fontWeight={700} className="chem-text">NO₂</text>
        </g>
        <McqArrow x1={154} x2={384} y={58} top="(1) Sn / HCl   (2) CHCl₃ / KOH, Δ" bottom="(3) excess H₃O⁺ / Δ" colored={colored} topRole="nucleophile" bottomRole="oxygen" fontSize={12} />
        <text x={456} y={64} textAnchor="middle" fill={ink.muted} fontSize={17} fontWeight={800} className="chem-text">Products ?</text>
      </svg>
    );
  }
  if (key === 'u62-q170-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 600 108" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={108} />
        <text x={24} y={58} fill={c.carbon} fontSize={13.5} fontWeight={700} className="chem-text">Ph—NO₂</text>
        <McqArrow x1={96} x2={176} y={53} top="Sn/HCl" colored={true} topRole="hydrogen" fontSize={11} />
        <text x={186} y={58} fill={c.nitrogen} fontSize={13.5} fontWeight={700} className="chem-text">Ph—NH₂</text>
        <McqArrow x1={256} x2={342} y={53} top="CHCl₃/KOH" colored={true} topRole="nucleophile" fontSize={10.5} />
        <text x={352} y={58} fill={c.nucleophile} fontSize={13.5} fontWeight={800} className="chem-text">Ph—N≡C</text>
        <McqArrow x1={422} x2={486} y={53} top="H₃O⁺" colored={true} topRole="oxygen" fontSize={11} />
        <text x={496} y={48} fill={c.nitrogen} fontSize={12.5} fontWeight={800} className="chem-text">Ph—NH₃⁺</text>
        <text x={496} y={70} fill={c.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">+ HCOOH</text>
      </svg>
    );
  }
  if (key === 'u62-q170-opt-a') {
    return (
      <svg viewBox="0 0 216 92" className="block w-full max-w-[216px] h-auto mx-auto select-none">
        <g transform="translate(46, 48)">
          <HexRing cx={0} cy={0} r={19} color={ink.carbon} aromatic />
          <line x1={19} y1={0} x2={34} y2={0} stroke={ink.nitrogen} strokeWidth={2} />
          <text x={38} y={5} fill={ink.nitrogen} fontSize={13} fontWeight={700} className="chem-text">NH₃⁺</text>
          <text x={82} y={5} fill={ink.muted} fontSize={13} fontWeight={700}>+</text>
          <text x={98} y={5} fill={ink.oxygen} fontSize={13} fontWeight={700} className="chem-text">HCOOH</text>
        </g>
      </svg>
    );
  }
  if (key === 'u62-q170-opt-b') {
    return (
      <svg viewBox="0 0 216 92" className="block w-full max-w-[216px] h-auto mx-auto select-none">
        <g transform="translate(46, 48)">
          <HexRing cx={0} cy={0} r={19} color={ink.carbon} aromatic />
          <line x1={19} y1={0} x2={34} y2={0} stroke={ink.oxygen} strokeWidth={2} />
          <text x={38} y={5} fill={ink.oxygen} fontSize={13} fontWeight={700} className="chem-text">COOH</text>
          <text x={86} y={5} fill={ink.muted} fontSize={13} fontWeight={700}>+</text>
          <text x={102} y={5} fill={ink.nitrogen} fontSize={13} fontWeight={700} className="chem-text">NH₄⁺</text>
        </g>
      </svg>
    );
  }
  if (key === 'u62-q170-opt-c') {
    return (
      <svg viewBox="0 0 216 92" className="block w-full max-w-[216px] h-auto mx-auto select-none">
        <g transform="translate(46, 48)">
          <HexRing cx={0} cy={0} r={19} color={ink.carbon} aromatic />
          <line x1={19} y1={0} x2={34} y2={0} stroke={ink.nitrogen} strokeWidth={2} />
          <text x={38} y={5} fill={ink.nitrogen} fontSize={12.5} fontWeight={700} className="chem-text">NHMe + CO₂</text>
        </g>
      </svg>
    );
  }
  if (key === 'u62-q170-opt-d') {
    return (
      <svg viewBox="0 0 216 92" className="block w-full max-w-[216px] h-auto mx-auto select-none">
        <g transform="translate(52, 48)">
          <HexRing cx={0} cy={0} r={19} color={ink.carbon} aromatic />
          <line x1={19} y1={0} x2={34} y2={0} stroke={ink.oxygen} strokeWidth={2} />
          <text x={38} y={5} fill={ink.oxygen} fontSize={13} fontWeight={700} className="chem-text">OH</text>
          <text x={68} y={5} fill={ink.muted} fontSize={13} fontWeight={700}>+</text>
          <text x={84} y={5} fill={ink.carbon} fontSize={13} fontWeight={700} className="chem-text">HCN</text>
        </g>
      </svg>
    );
  }

  /* ==========================================================================
     UNIT 6.3 · ALKENE CYCLOPROPANATION (Q183, Q184, Q186, Q187)
     ========================================================================== */
  const renderCyclopropaneOption = (
    stereo: 'cis' | 'trans' | 'both' | 'open',
    labelNote?: string
  ) => (
    <svg viewBox="0 0 206 106" className="block w-full max-w-[206px] h-auto mx-auto select-none">
      {stereo === 'open' ? (
        <g transform="translate(44, 58)">
          <polyline points="0,10 30,-10 64,10 94,-10" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <line x1={30} y1={-10} x2={30} y2={-30} stroke={ink.nucleophile} strokeWidth={2.1} />
          <text x={30} y={-34} textAnchor="middle" fill={ink.nucleophile} fontSize={13} fontWeight={700} className="chem-text">Cl</text>
          <line x1={64} y1={10} x2={64} y2={30} stroke={ink.nucleophile} strokeWidth={2.1} />
          <text x={64} y={42} textAnchor="middle" fill={ink.nucleophile} fontSize={13} fontWeight={700} className="chem-text">Cl</text>
        </g>
      ) : (
        <g transform="translate(103, 56)">
          <line x1={-32} y1={12} x2={32} y2={12} stroke={ink.carbon} strokeWidth={2.4} strokeLinecap="round" />
          <line x1={-32} y1={12} x2={0} y2={-28} stroke={ink.nucleophile} strokeWidth={2.3} strokeLinecap="round" />
          <line x1={32} y1={12} x2={0} y2={-28} stroke={ink.nucleophile} strokeWidth={2.3} strokeLinecap="round" />
          <line x1={0} y1={-28} x2={-18} y2={-42} stroke={ink.nucleophile} strokeWidth={1.9} />
          <line x1={0} y1={-28} x2={18} y2={-42} stroke={ink.nucleophile} strokeWidth={1.9} />
          <text x={-26} y={-40} textAnchor="middle" fill={ink.nucleophile} fontSize={12} fontWeight={800} className="chem-text">Cl</text>
          <text x={26} y={-40} textAnchor="middle" fill={ink.nucleophile} fontSize={12} fontWeight={800} className="chem-text">Cl</text>
          {stereo === 'cis' && (
            <>
              <SolidWedge x1={-32} y1={12} x2={-58} y2={24} halfWidth={3.8} color={ink.nitrogen} />
              <SolidWedge x1={32} y1={12} x2={58} y2={24} halfWidth={3.8} color={ink.nitrogen} />
              <text x={-76} y={30} textAnchor="middle" fill={ink.nitrogen} fontSize={12} fontWeight={700} className="chem-text">CH₃</text>
              <text x={76} y={30} textAnchor="middle" fill={ink.nitrogen} fontSize={12} fontWeight={700} className="chem-text">CH₃</text>
            </>
          )}
          {stereo === 'trans' && (
            <>
              <SolidWedge x1={-32} y1={12} x2={-58} y2={24} halfWidth={3.8} color={ink.nitrogen} />
              <DashedWedge x1={32} y1={12} x2={58} y2={24} halfWidth={4} color={ink.nitrogen} />
              <text x={-76} y={30} textAnchor="middle" fill={ink.nitrogen} fontSize={12} fontWeight={700} className="chem-text">CH₃</text>
              <text x={76} y={30} textAnchor="middle" fill={ink.nitrogen} fontSize={12} fontWeight={700} className="chem-text">CH₃</text>
            </>
          )}
          {stereo === 'both' && (
            <>
              <line x1={-32} y1={12} x2={-58} y2={24} stroke={ink.muted} strokeWidth={2} strokeDasharray="3 2" />
              <line x1={32} y1={12} x2={58} y2={24} stroke={ink.muted} strokeWidth={2} strokeDasharray="3 2" />
              <text x={-72} y={30} textAnchor="middle" fill={ink.muted} fontSize={12} fontWeight={700} className="chem-text">CH₃</text>
              <text x={72} y={30} textAnchor="middle" fill={ink.muted} fontSize={12} fontWeight={700} className="chem-text">CH₃</text>
            </>
          )}
          {labelNote && (
            <text x={0} y={42} textAnchor="middle" fill={ink.muted} fontSize={10.5} fontWeight={700}>
              {labelNote}
            </text>
          )}
        </g>
      )}
    </svg>
  );

  /* Q183: cis-2-Butene + CHCl3/KOH */
  if (key === 'u63-q183-prompt') {
    return (
      <svg viewBox="0 0 480 120" className="block w-full max-w-[480px] h-auto mx-auto select-none">
        <McqSurfaceBg width={480} height={120} />
        <g transform="translate(88, 68)">
          <HDoubleBond x1={-28} x2={28} y={0} color={ink.carbon} gap={4.8} />
          <line x1={-28} y1={0} x2={-48} y2={-26} stroke={ink.carbon} strokeWidth={2.3} />
          <line x1={28} y1={0} x2={48} y2={-26} stroke={ink.carbon} strokeWidth={2.3} />
          <text x={-52} y={-32} textAnchor="middle" fill={ink.nitrogen} fontSize={13} fontWeight={700} className="chem-text">CH₃</text>
          <text x={52} y={-32} textAnchor="middle" fill={ink.nitrogen} fontSize={13} fontWeight={700} className="chem-text">CH₃</text>
          <text x={0} y={30} textAnchor="middle" fill={ink.muted} fontSize={11.5} fontWeight={700}>cis-2-Butene</text>
        </g>
        <McqArrow x1={182} x2={342} y={64} top="CHCl₃ / aq. KOH" bottom=":CCl₂ (singlet)" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={12} />
        <text x={410} y={70} textAnchor="middle" fill={ink.muted} fontSize={20} fontWeight={800} className="chem-text">?</text>
      </svg>
    );
  }
  if (key === 'u63-q183-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={124} />
        <g transform="translate(88, 66)">
          <HDoubleBond x1={-26} x2={26} y={0} color={c.carbon} gap={4.8} />
          <line x1={-26} y1={0} x2={-46} y2={-24} stroke={c.carbon} strokeWidth={2.3} />
          <line x1={26} y1={0} x2={46} y2={-24} stroke={c.carbon} strokeWidth={2.3} />
          <text x={-50} y={-30} textAnchor="middle" fill={c.nitrogen} fontSize={12.5} fontWeight={800} className="chem-text">CH₃</text>
          <text x={50} y={-30} textAnchor="middle" fill={c.nitrogen} fontSize={12.5} fontWeight={800} className="chem-text">CH₃</text>
        </g>
        <McqArrow x1={174} x2={320} y={64} top="Concerted syn :CCl₂" bottom="zero rotation" colored={true} topRole="nucleophile" bottomRole="nitrogen" fontSize={12} />
        <g transform="translate(454, 68)">
          <line x1={-32} y1={12} x2={32} y2={12} stroke={c.carbon} strokeWidth={2.5} />
          <line x1={-32} y1={12} x2={0} y2={-28} stroke={c.nucleophile} strokeWidth={2.4} />
          <line x1={32} y1={12} x2={0} y2={-28} stroke={c.nucleophile} strokeWidth={2.4} />
          <line x1={0} y1={-28} x2={-18} y2={-42} stroke={c.nucleophile} strokeWidth={2} />
          <line x1={0} y1={-28} x2={18} y2={-42} stroke={c.nucleophile} strokeWidth={2} />
          <text x={-26} y={-41} textAnchor="middle" fill={c.nucleophile} fontSize={12} fontWeight={800}>Cl</text>
          <text x={26} y={-41} textAnchor="middle" fill={c.nucleophile} fontSize={12} fontWeight={800}>Cl</text>
          <SolidWedge x1={-32} y1={12} x2={-58} y2={24} halfWidth={3.8} color={c.nitrogen} />
          <SolidWedge x1={32} y1={12} x2={58} y2={24} halfWidth={3.8} color={c.nitrogen} />
          <text x={-72} y={30} textAnchor="middle" fill={c.nitrogen} fontSize={12} fontWeight={800}>CH₃</text>
          <text x={72} y={30} textAnchor="middle" fill={c.nitrogen} fontSize={12} fontWeight={800}>CH₃</text>
          <line x1={0} y1={-46} x2={0} y2={24} stroke={c.oxygen} strokeWidth={1.3} strokeDasharray="3 3" />
          <text x={0} y={42} textAnchor="middle" fill={c.nitrogen} fontSize={11.5} fontWeight={800}>1 meso (σ-plane)</text>
        </g>
      </svg>
    );
  }
  if (key === 'u63-q183-opt-a') return renderCyclopropaneOption('cis', '1 meso');
  if (key === 'u63-q183-opt-b') return renderCyclopropaneOption('trans', '(±) racemic');
  if (key === 'u63-q183-opt-c') return renderCyclopropaneOption('both', 'cis + trans mix');
  if (key === 'u63-q183-opt-d') return renderCyclopropaneOption('open');

  /* Q184: trans-2-Butene + CHCl3/KOH */
  if (key === 'u63-q184-prompt') {
    return (
      <svg viewBox="0 0 480 120" className="block w-full max-w-[480px] h-auto mx-auto select-none">
        <McqSurfaceBg width={480} height={120} />
        <g transform="translate(88, 62)">
          <HDoubleBond x1={-28} x2={28} y={0} color={ink.carbon} gap={4.8} />
          <line x1={-28} y1={0} x2={-48} y2={-24} stroke={ink.carbon} strokeWidth={2.3} />
          <line x1={28} y1={0} x2={48} y2={24} stroke={ink.carbon} strokeWidth={2.3} />
          <text x={-52} y={-29} textAnchor="middle" fill={ink.nitrogen} fontSize={13} fontWeight={700} className="chem-text">CH₃</text>
          <text x={54} y={37} textAnchor="middle" fill={ink.nitrogen} fontSize={13} fontWeight={700} className="chem-text">CH₃</text>
          <text x={-6} y={40} textAnchor="middle" fill={ink.muted} fontSize={11.5} fontWeight={700}>trans-2-Butene</text>
        </g>
        <McqArrow x1={182} x2={342} y={62} top="CHCl₃ / aq. KOH" bottom=":CCl₂ (singlet)" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={12} />
        <text x={410} y={68} textAnchor="middle" fill={ink.muted} fontSize={20} fontWeight={800} className="chem-text">?</text>
      </svg>
    );
  }
  if (key === 'u63-q184-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={124} />
        <g transform="translate(88, 62)">
          <HDoubleBond x1={-26} x2={26} y={0} color={c.carbon} gap={4.8} />
          <line x1={-26} y1={0} x2={-46} y2={-22} stroke={c.carbon} strokeWidth={2.3} />
          <line x1={26} y1={0} x2={46} y2={22} stroke={c.carbon} strokeWidth={2.3} />
          <text x={-50} y={-28} textAnchor="middle" fill={c.nitrogen} fontSize={12.5} fontWeight={800}>CH₃</text>
          <text x={52} y={35} textAnchor="middle" fill={c.nitrogen} fontSize={12.5} fontWeight={800}>CH₃</text>
        </g>
        <McqArrow x1={174} x2={320} y={62} top="Syn top/bottom face" bottom="50:50 racemate" colored={true} topRole="nucleophile" bottomRole="nitrogen" fontSize={12} />
        <g transform="translate(454, 68)">
          <line x1={-32} y1={12} x2={32} y2={12} stroke={c.carbon} strokeWidth={2.5} />
          <line x1={-32} y1={12} x2={0} y2={-28} stroke={c.nucleophile} strokeWidth={2.4} />
          <line x1={32} y1={12} x2={0} y2={-28} stroke={c.nucleophile} strokeWidth={2.4} />
          <line x1={0} y1={-28} x2={-18} y2={-42} stroke={c.nucleophile} strokeWidth={2} />
          <line x1={0} y1={-28} x2={18} y2={-42} stroke={c.nucleophile} strokeWidth={2} />
          <text x={-26} y={-41} textAnchor="middle" fill={c.nucleophile} fontSize={12} fontWeight={800}>Cl</text>
          <text x={26} y={-41} textAnchor="middle" fill={c.nucleophile} fontSize={12} fontWeight={800}>Cl</text>
          <SolidWedge x1={-32} y1={12} x2={-58} y2={24} halfWidth={3.8} color={c.nitrogen} />
          <DashedWedge x1={32} y1={12} x2={58} y2={24} halfWidth={4} color={c.nitrogen} />
          <text x={-72} y={30} textAnchor="middle" fill={c.nitrogen} fontSize={12} fontWeight={800}>CH₃</text>
          <text x={72} y={30} textAnchor="middle" fill={c.nitrogen} fontSize={12} fontWeight={800}>CH₃</text>
          <text x={0} y={42} textAnchor="middle" fill={c.nitrogen} fontSize={11.5} fontWeight={800}>(±) Pair (2 enantiomers)</text>
        </g>
      </svg>
    );
  }
  if (key === 'u63-q184-opt-a') return renderCyclopropaneOption('trans', '(±) 2 enantiomers');
  if (key === 'u63-q184-opt-b') return renderCyclopropaneOption('cis', '1 meso');
  if (key === 'u63-q184-opt-c') return renderCyclopropaneOption('trans', 'single (+) only');
  if (key === 'u63-q184-opt-d') {
    return (
      <svg viewBox="0 0 206 106" className="block w-full max-w-[206px] h-auto mx-auto select-none">
        <g transform="translate(88, 56)">
          <line x1={-28} y1={12} x2={28} y2={12} stroke={ink.carbon} strokeWidth={2.4} />
          <line x1={-28} y1={12} x2={0} y2={-26} stroke={ink.nucleophile} strokeWidth={2.3} />
          <line x1={28} y1={12} x2={0} y2={-26} stroke={ink.nucleophile} strokeWidth={2.3} />
          <line x1={0} y1={-26} x2={-16} y2={-40} stroke={ink.nucleophile} strokeWidth={1.9} />
          <line x1={0} y1={-26} x2={16} y2={-40} stroke={ink.nucleophile} strokeWidth={1.9} />
          <text x={-24} y={-39} textAnchor="middle" fill={ink.nucleophile} fontSize={12} fontWeight={800}>Cl</text>
          <text x={24} y={-39} textAnchor="middle" fill={ink.nucleophile} fontSize={12} fontWeight={800}>Cl</text>
          <polyline points="28,12 54,24 78,10" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
        </g>
      </svg>
    );
  }

  /* Q186: 5-Methylhexa-1,4-diene + 1 eq CHCl3 / KOH */
  if (key === 'u63-q186-prompt') {
    return (
      <svg viewBox="0 0 540 116" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={116} />
        <g transform="translate(46, 66)">
          {/* C1=C2-C3-C4=C5(Me)2 */}
          <line x1={0} y1={10} x2={30} y2={-8} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={3} y1={15} x2={33} y2={-3} stroke={ink.carbon} strokeWidth={1.8} />
          <polyline points="30,-8 60,10 90,-8" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <HDoubleBond x1={90} x2={126} y={-8} color={ink.electrons} gap={4.5} />
          <line x1={126} y1={-8} x2={148} y2={-26} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={126} y1={-8} x2={148} y2={12} stroke={ink.carbon} strokeWidth={2.2} />
        </g>
        <McqArrow x1={232} x2={382} y={60} top="1 eq CHCl₃ / KOH" bottom="electrophilic :CCl₂" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={12} />
        <text x={452} y={66} textAnchor="middle" fill={ink.muted} fontSize={20} fontWeight={800} className="chem-text">?</text>
      </svg>
    );
  }
  if (key === 'u63-q186-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={120} />
        <g transform="translate(40, 68)">
          <line x1={0} y1={10} x2={28} y2={-8} stroke={c.carbon} strokeWidth={2.2} />
          <line x1={3} y1={15} x2={31} y2={-3} stroke={c.carbon} strokeWidth={1.8} />
          <polyline points="28,-8 54,10 82,-8" fill="none" stroke={c.carbon} strokeWidth={2.2} />
          <HDoubleBond x1={82} x2={116} y={-8} color={c.nucleophile} gap={4.5} />
          <line x1={116} y1={-8} x2={136} y2={-24} stroke={c.carbon} strokeWidth={2.2} />
          <line x1={116} y1={-8} x2={136} y2={10} stroke={c.carbon} strokeWidth={2.2} />
          <text x={100} y={24} textAnchor="middle" fill={c.nucleophile} fontSize={11} fontWeight={800}>3° C=C (e⁻ rich!)</text>
        </g>
        <McqArrow x1={206} x2={312} y={62} top="1 eq :CCl₂" colored={true} topRole="nucleophile" fontSize={12} />
        <g transform="translate(342, 72)">
          <line x1={0} y1={10} x2={28} y2={-8} stroke={c.carbon} strokeWidth={2.2} />
          <line x1={3} y1={15} x2={31} y2={-3} stroke={c.carbon} strokeWidth={1.8} />
          <polyline points="28,-8 54,10 84,-8 128,-8" fill="none" stroke={c.carbon} strokeWidth={2.3} strokeLinejoin="round" />
          {/* CCl2 triangle on C4-C5 */}
          <line x1={84} y1={-8} x2={106} y2={-38} stroke={c.nucleophile} strokeWidth={2.3} />
          <line x1={128} y1={-8} x2={106} y2={-38} stroke={c.nucleophile} strokeWidth={2.3} />
          <text x={106} y={-44} textAnchor="middle" fill={c.nucleophile} fontSize={12} fontWeight={800}>CCl₂</text>
          <line x1={128} y1={-8} x2={150} y2={-24} stroke={c.carbon} strokeWidth={2.2} />
          <line x1={128} y1={-8} x2={150} y2={10} stroke={c.carbon} strokeWidth={2.2} />
          <text x={78} y={28} textAnchor="middle" fill={c.nitrogen} fontSize={11.5} fontWeight={800}>Terminal C=C untouched ✓</text>
        </g>
      </svg>
    );
  }
  if (key === 'u63-q186-opt-a') {
    return (
      <svg viewBox="0 0 214 100" className="block w-full max-w-[214px] h-auto mx-auto select-none">
        <g transform="translate(24, 62)">
          <line x1={0} y1={10} x2={26} y2={-6} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={3} y1={15} x2={29} y2={-1} stroke={ink.carbon} strokeWidth={1.7} />
          <polyline points="26,-6 52,10 80,-6 122,-6" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <line x1={80} y1={-6} x2={101} y2={-34} stroke={ink.nucleophile} strokeWidth={2.2} />
          <line x1={122} y1={-6} x2={101} y2={-34} stroke={ink.nucleophile} strokeWidth={2.2} />
          <text x={101} y={-40} textAnchor="middle" fill={ink.nucleophile} fontSize={11.5} fontWeight={800}>CCl₂</text>
          <line x1={122} y1={-6} x2={144} y2={-22} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={122} y1={-6} x2={144} y2={12} stroke={ink.carbon} strokeWidth={2.1} />
        </g>
      </svg>
    );
  }
  if (key === 'u63-q186-opt-b') {
    return (
      <svg viewBox="0 0 214 100" className="block w-full max-w-[214px] h-auto mx-auto select-none">
        <g transform="translate(24, 62)">
          <line x1={0} y1={0} x2={40} y2={0} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={0} y1={0} x2={20} y2={-28} stroke={ink.nucleophile} strokeWidth={2.2} />
          <line x1={40} y1={0} x2={20} y2={-28} stroke={ink.nucleophile} strokeWidth={2.2} />
          <text x={20} y={-34} textAnchor="middle" fill={ink.nucleophile} fontSize={11.5} fontWeight={800}>CCl₂</text>
          <polyline points="40,0 66,14 92,-4" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <HDoubleBond x1={92} x2={126} y={-4} color={ink.carbon} gap={4.2} />
          <line x1={126} y1={-4} x2={146} y2={-20} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={126} y1={-4} x2={146} y2={12} stroke={ink.carbon} strokeWidth={2.1} />
        </g>
      </svg>
    );
  }
  if (key === 'u63-q186-opt-c') {
    return (
      <svg viewBox="0 0 214 100" className="block w-full max-w-[214px] h-auto mx-auto select-none">
        <g transform="translate(20, 64)">
          <line x1={0} y1={0} x2={36} y2={0} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={0} y1={0} x2={18} y2={-26} stroke={ink.nucleophile} strokeWidth={2.1} />
          <line x1={36} y1={0} x2={18} y2={-26} stroke={ink.nucleophile} strokeWidth={2.1} />
          <text x={18} y={-32} textAnchor="middle" fill={ink.nucleophile} fontSize={11} fontWeight={800}>CCl₂</text>
          <polyline points="36,0 62,14 88,0 124,0" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={88} y1={0} x2={106} y2={-26} stroke={ink.nucleophile} strokeWidth={2.1} />
          <line x1={124} y1={0} x2={106} y2={-26} stroke={ink.nucleophile} strokeWidth={2.1} />
          <text x={106} y={-32} textAnchor="middle" fill={ink.nucleophile} fontSize={11} fontWeight={800}>CCl₂</text>
          <line x1={124} y1={0} x2={144} y2={-16} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={124} y1={0} x2={144} y2={14} stroke={ink.carbon} strokeWidth={2.1} />
        </g>
      </svg>
    );
  }
  if (key === 'u63-q186-opt-d') {
    return (
      <svg viewBox="0 0 214 100" className="block w-full max-w-[214px] h-auto mx-auto select-none">
        <g transform="translate(24, 62)">
          <line x1={0} y1={10} x2={26} y2={-6} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={3} y1={15} x2={29} y2={-1} stroke={ink.carbon} strokeWidth={1.7} />
          <polyline points="26,-6 54,10 82,-6" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={54} y1={10} x2={54} y2={-18} stroke={ink.nucleophile} strokeWidth={2.1} />
          <text x={54} y={-23} textAnchor="middle" fill={ink.nucleophile} fontSize={11.5} fontWeight={800}>CHCl₂</text>
          <HDoubleBond x1={82} x2={116} y={-6} color={ink.carbon} gap={4.2} />
          <line x1={116} y1={-6} x2={138} y2={-22} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={116} y1={-6} x2={138} y2={10} stroke={ink.carbon} strokeWidth={2.1} />
        </g>
      </svg>
    );
  }

  /* Q187: Cyclohexene + CHCl3 / aq. KOH -> 7,7-dichlorobicyclo[4.1.0]heptane */
  if (key === 'u63-q187-prompt') {
    return (
      <svg viewBox="0 0 480 116" className="block w-full max-w-[480px] h-auto mx-auto select-none">
        <McqSurfaceBg width={480} height={116} />
        <g transform="translate(94, 58)">
          <HexRing cx={0} cy={0} r={26} color={ink.carbon} />
          {/* Double bond on right vertical edge */}
          <line x1={17} y1={-10} x2={17} y2={10} stroke={ink.electrons} strokeWidth={2.2} />
        </g>
        <McqArrow x1={164} x2={326} y={58} top="CHCl₃ / aq. KOH" bottom="phase-transfer cat." colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={12} />
        <text x={396} y={64} textAnchor="middle" fill={ink.muted} fontSize={20} fontWeight={800} className="chem-text">?</text>
      </svg>
    );
  }
  if (key === 'u63-q187-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={120} />
        <g transform="translate(80, 60)">
          <HexRing cx={0} cy={0} r={24} color={c.carbon} />
          <line x1={15.5} y1={-9} x2={15.5} y2={9} stroke={c.electrons} strokeWidth={2.2} />
        </g>
        <McqArrow x1={146} x2={292} y={60} top="Singlet :CCl₂" bottom="cis syn-fusion" colored={true} topRole="nucleophile" bottomRole="nitrogen" fontSize={12} />
        <g transform="translate(370, 60)">
          <HexRing cx={0} cy={0} r={24} color={c.carbon} />
          {/* Fused 3-membered ring on right edge (+20.8, -12) to (+20.8, +12) -> apex (+46, 0) */}
          <line x1={20.8} y1={-12} x2={46} y2={0} stroke={c.nucleophile} strokeWidth={2.4} />
          <line x1={20.8} y1={12} x2={46} y2={0} stroke={c.nucleophile} strokeWidth={2.4} />
          <line x1={46} y1={0} x2={64} y2={-16} stroke={c.nucleophile} strokeWidth={2} />
          <line x1={46} y1={0} x2={64} y2={16} stroke={c.nucleophile} strokeWidth={2} />
          <text x={74} y={-14} fill={c.nucleophile} fontSize={12.5} fontWeight={800}>Cl</text>
          <text x={74} y={22} fill={c.nucleophile} fontSize={12.5} fontWeight={800}>Cl</text>
          <text x={42} y={42} textAnchor="middle" fill={c.nitrogen} fontSize={11.5} fontWeight={800}>7,7-Dichlorobicyclo[4.1.0]heptane</text>
        </g>
      </svg>
    );
  }
  if (key === 'u63-q187-opt-a') {
    return (
      <svg viewBox="0 0 190 96" className="block w-full max-w-[190px] h-auto mx-auto select-none">
        <g transform="translate(74, 48)">
          <HexRing cx={0} cy={0} r={22} color={ink.carbon} />
          <line x1={19} y1={-11} x2={42} y2={0} stroke={ink.nucleophile} strokeWidth={2.3} />
          <line x1={19} y1={11} x2={42} y2={0} stroke={ink.nucleophile} strokeWidth={2.3} />
          <line x1={42} y1={0} x2={58} y2={-15} stroke={ink.nucleophile} strokeWidth={1.9} />
          <line x1={42} y1={0} x2={58} y2={15} stroke={ink.nucleophile} strokeWidth={1.9} />
          <text x={68} y={-13} fill={ink.nucleophile} fontSize={12} fontWeight={800}>Cl</text>
          <text x={68} y={20} fill={ink.nucleophile} fontSize={12} fontWeight={800}>Cl</text>
        </g>
      </svg>
    );
  }
  if (key === 'u63-q187-opt-b') {
    return (
      <svg viewBox="0 0 190 96" className="block w-full max-w-[190px] h-auto mx-auto select-none">
        <g transform="translate(80, 48)">
          <HexRing cx={0} cy={0} r={22} color={ink.carbon} />
          <SolidWedge x1={19} y1={-11} x2={40} y2={-20} halfWidth={3.5} color={ink.nucleophile} />
          <DashedWedge x1={19} y1={11} x2={40} y2={20} halfWidth={3.8} color={ink.nucleophile} />
          <text x={50} y={-18} fill={ink.nucleophile} fontSize={12.5} fontWeight={800}>Cl</text>
          <text x={50} y={26} fill={ink.nucleophile} fontSize={12.5} fontWeight={800}>Cl</text>
        </g>
      </svg>
    );
  }
  if (key === 'u63-q187-opt-c') {
    return (
      <svg viewBox="0 0 190 96" className="block w-full max-w-[190px] h-auto mx-auto select-none">
        <g transform="translate(82, 48)">
          <HexRing cx={0} cy={0} r={22} color={ink.carbon} />
          <line x1={14} y1={-8} x2={14} y2={8} stroke={ink.carbon} strokeWidth={2} />
          <line x1={0} y1={22} x2={20} y2={34} stroke={ink.nucleophile} strokeWidth={2.1} />
          <text x={28} y={39} fill={ink.nucleophile} fontSize={12.5} fontWeight={800}>Cl</text>
        </g>
      </svg>
    );
  }
  if (key === 'u63-q187-opt-d') {
    /* 7-membered cycloheptatriene ring */
    return (
      <svg viewBox="0 0 190 96" className="block w-full max-w-[190px] h-auto mx-auto select-none">
        <g transform="translate(95, 50)">
          <polygon
            points="0,-24 20,-15 24,7 11,22 -11,22 -24,7 -20,-15"
            fill="none"
            stroke={ink.carbon}
            strokeWidth={2.1}
            strokeLinejoin="round"
          />
          <line x1={14} y1={-11} x2={17} y2={5} stroke={ink.carbon} strokeWidth={1.8} />
          <line x1={-14} y1={-11} x2={-17} y2={5} stroke={ink.carbon} strokeWidth={1.8} />
          <line x1={-8} y1={17} x2={8} y2={17} stroke={ink.carbon} strokeWidth={1.8} />
        </g>
      </svg>
    );
  }

  return null;
}
