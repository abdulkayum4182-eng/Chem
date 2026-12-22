import React from 'react';
import {
  HDoubleBond,
  HexRing,
  McqArrow,
  McqSurfaceBg,
  VDoubleBond,
  getMcqInk,
} from './McqSvgPrimitives';

export function renderVisualPage3A(
  key: string,
  colored: boolean
): React.ReactElement | null {
  const ink = getMcqInk(colored);
  const solInk = getMcqInk(true);

  /* ==================== Q130: Acetone + K2Cr2O7, Δ ==================== */
  if (key === 'q130-prompt') {
    return (
      <svg viewBox="0 0 460 128" className="block w-full max-w-[460px] h-auto mx-auto select-none">
        <McqSurfaceBg width={460} height={128} />
        <g transform="translate(116, 78)">
          <polyline points="-26,14 0,-2 26,14" fill="none" stroke={ink.carbon} strokeWidth={2.3} strokeLinejoin="round" />
          <VDoubleBond x={0} y1={-4} y2={-30} color={ink.oxygen} gap={4} />
          <text x={-7} y={-35} fill={ink.oxygen} fontSize={17} className="chem-text">O</text>
        </g>
        <McqArrow x1={182} x2={326} y={70} top="K₂Cr₂O₇" bottom="Δ" colored={colored} topRole="oxygen" bottomRole="muted" />
        <text x={368} y={76} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key === 'q130-sol') {
    return (
      <svg viewBox="0 0 640 132" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={132} />
        <g transform="translate(80, 78)">
          <polyline points="-26,14 0,-2 26,14" fill="none" stroke={solInk.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <VDoubleBond x={0} y1={-4} y2={-28} color={solInk.oxygen} gap={3.8} />
          <text x={-6} y={-33} fill={solInk.oxygen} fontSize={16} className="chem-text">O</text>
          <line x1={12} y1={-12} x2={12} y2={22} stroke={solInk.oxygen} strokeWidth={1.8} strokeDasharray="3 3" />
        </g>
        <McqArrow x1={144} x2={266} y={70} top="K₂Cr₂O₇, Δ" bottom="enol cleavage" colored={true} topRole="oxygen" bottomRole="electrons" fontSize={12} />
        <text x={286} y={76} fontSize={17} className="chem-text">
          <tspan fill={solInk.carbon}>CH₃—</tspan>
          <tspan fill={solInk.oxygen}>COOH</tspan>
          <tspan fill={solInk.muted}>  +  [HCOOH]  →  </tspan>
          <tspan fill={solInk.nitrogen} fontWeight={700}>CO₂ + H₂O</tspan>
        </text>
      </svg>
    );
  }

  /* ==================== Q131: 1-Phenylpropan-2-one + K2Cr2O7, Δ ==================== */
  if (key === 'q131-prompt') {
    return (
      <svg viewBox="0 0 470 132" className="block w-full max-w-[470px] h-auto mx-auto select-none">
        <McqSurfaceBg width={470} height={132} />
        {/* Exact Slide 81 orientation: Ph left, peak up, =O straight DOWN, methyl up-right */}
        <g transform="translate(64, 62)">
          <text x={0} y={8} fill={ink.carbon} fontSize={18} className="chem-text">Ph</text>
          <polyline points="28,2 54,-14 80,2 106,-14" fill="none" stroke={ink.carbon} strokeWidth={2.3} strokeLinejoin="round" />
          <VDoubleBond x={80} y1={4} y2={28} color={ink.oxygen} gap={4} />
          <text x={73} y={45} fill={ink.oxygen} fontSize={17} className="chem-text">O</text>
        </g>
        <McqArrow x1={202} x2={342} y={64} top="K₂Cr₂O₇" bottom="Δ" colored={colored} topRole="oxygen" bottomRole="muted" />
        <text x={384} y={70} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key === 'q131-sol') {
    return (
      <svg viewBox="0 0 640 136" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={136} />
        <g transform="translate(36, 62)">
          <text x={0} y={6} fill={solInk.carbon} fontSize={17} className="chem-text">Ph</text>
          <polyline points="26,0 50,-14 76,0 100,-14" fill="none" stroke={solInk.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <line x1={52} y1={-8} x2={74} y2={4} stroke={solInk.nitrogen} strokeWidth={2.2} />
          <line x1={62} y1={-22} x2={62} y2={16} stroke={solInk.oxygen} strokeWidth={1.8} strokeDasharray="3 3" />
          <line x1={76} y1={0} x2={76} y2={22} stroke={solInk.oxygen} strokeWidth={2} />
          <text x={66} y={38} fontSize={14} className="chem-text"><tspan fill={solInk.oxygen}>O</tspan><tspan fill={solInk.hydrogen}>H</tspan></text>
          <text x={14} y={56} fill={solInk.nitrogen} fontSize={11.5} fontWeight={700}>Ph-conjugated enol (Major)</text>
        </g>
        <McqArrow x1={174} x2={304} y={62} top="K₂Cr₂O₇, Δ" bottom="cleave C=C" colored={true} topRole="oxygen" bottomRole="electrons" fontSize={12} />
        <g transform="translate(324, 68)">
          <text x={0} y={0} fontSize={18} className="chem-text">
            <tspan fill={solInk.carbon}>Ph—</tspan>
            <tspan fill={solInk.oxygen}>COOH</tspan>
            <tspan fill={solInk.muted}>  +  </tspan>
            <tspan fill={solInk.carbon}>CH₃—</tspan>
            <tspan fill={solInk.oxygen}>COOH</tspan>
          </text>
          <text x={0} y={28} fill={solInk.nitrogen} fontSize={12} fontWeight={700}>
            Major pair (Popoff + Resonance)
          </text>
        </g>
      </svg>
    );
  }

  /* ==================== Q132: Butan-2-one + K2Cr2O7, Δ ==================== */
  if (key === 'q132-prompt') {
    return (
      <svg viewBox="0 0 460 128" className="block w-full max-w-[460px] h-auto mx-auto select-none">
        <McqSurfaceBg width={460} height={128} />
        {/* Exact Slide 81 orientation: Me down-left, C=O straight UP, down-right, up-right */}
        <g transform="translate(106, 76)">
          <polyline points="-26,14 0,-2 26,14 52,-2" fill="none" stroke={ink.carbon} strokeWidth={2.3} strokeLinejoin="round" />
          <VDoubleBond x={0} y1={-4} y2={-30} color={ink.oxygen} gap={4} />
          <text x={-7} y={-35} fill={ink.oxygen} fontSize={17} className="chem-text">O</text>
        </g>
        <McqArrow x1={194} x2={334} y={68} top="K₂Cr₂O₇" bottom="Δ" colored={colored} topRole="oxygen" bottomRole="muted" />
        <text x={376} y={74} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key === 'q132-sol') {
    return (
      <svg viewBox="0 0 640 132" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={132} />
        <g transform="translate(80, 74)">
          <polyline points="-24,14 0,-2 24,14 48,-2" fill="none" stroke={solInk.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <VDoubleBond x={0} y1={-4} y2={-28} color={solInk.oxygen} gap={3.8} />
          <text x={-6} y={-33} fill={solInk.oxygen} fontSize={16} className="chem-text">O</text>
          <line x1={12} y1={-12} x2={12} y2={24} stroke={solInk.oxygen} strokeWidth={1.8} strokeDasharray="3 3" />
          <text x={-36} y={36} fill={solInk.nitrogen} fontSize={11.5} fontWeight={700}>C=O stays with smaller CH₃</text>
        </g>
        <McqArrow x1={164} x2={304} y={68} top="Popoff Cleavage" bottom="C2–C3 bond" colored={true} topRole="electrons" bottomRole="oxygen" fontSize={12} />
        <g transform="translate(326, 74)">
          <text x={0} y={0} fontSize={18} className="chem-text">
            <tspan fill={solInk.nitrogen} fontWeight={700}>2 CH₃—COOH</tspan>
            <tspan fill={solInk.muted} fontSize={13.5}>  (Major)</tspan>
          </text>
          <text x={0} y={26} fill={solInk.muted} fontSize={12}>
            Minor (C1–C2 break): CH₃CH₂COOH + CO₂
          </text>
        </g>
      </svg>
    );
  }

  /* ==================== Q133: Pentan-3-one + K2Cr2O7, Δ ==================== */
  if (key === 'q133-prompt') {
    return (
      <svg viewBox="0 0 470 132" className="block w-full max-w-[470px] h-auto mx-auto select-none">
        <McqSurfaceBg width={470} height={132} />
        {/* Exact Slide 81 orientation: symmetric M with =O straight DOWN in center */}
        <g transform="translate(116, 62)">
          <polyline points="-52,2 -26,-14 0,2 26,-14 52,2" fill="none" stroke={ink.carbon} strokeWidth={2.3} strokeLinejoin="round" />
          <VDoubleBond x={0} y1={4} y2={28} color={ink.oxygen} gap={4} />
          <text x={-7} y={45} fill={ink.oxygen} fontSize={17} className="chem-text">O</text>
        </g>
        <McqArrow x1={202} x2={342} y={64} top="K₂Cr₂O₇" bottom="Δ" colored={colored} topRole="oxygen" bottomRole="muted" />
        <text x={384} y={70} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key === 'q133-sol') {
    return (
      <svg viewBox="0 0 640 132" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={132} />
        <g transform="translate(96, 60)">
          <polyline points="-48,2 -24,-12 0,2 24,-12 48,2" fill="none" stroke={solInk.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <VDoubleBond x={0} y1={4} y2={26} color={solInk.oxygen} gap={3.8} />
          <text x={-6} y={42} fill={solInk.oxygen} fontSize={15.5} className="chem-text">O</text>
          <line x1={12} y1={-22} x2={12} y2={18} stroke={solInk.oxygen} strokeWidth={1.8} strokeDasharray="3 3" />
        </g>
        <McqArrow x1={174} x2={296} y={64} top="K₂Cr₂O₇, Δ" bottom="3C + 2C split" colored={true} topRole="oxygen" bottomRole="electrons" fontSize={12} />
        <text x={316} y={70} fontSize={17.5} className="chem-text">
          <tspan fill={solInk.carbon}>CH₃CH₂—</tspan>
          <tspan fill={solInk.oxygen}>COOH</tspan>
          <tspan fill={solInk.muted}>  +  </tspan>
          <tspan fill={solInk.carbon}>CH₃—</tspan>
          <tspan fill={solInk.oxygen}>COOH</tspan>
        </text>
      </svg>
    );
  }

  /* ==================== Q134 & Q137: Acetylcyclohexane + H2CrO4 / KMnO4, Δ ==================== */
  if (key === 'q134-prompt') {
    return (
      <svg viewBox="0 0 510 156" className="block w-full max-w-[510px] h-auto mx-auto select-none">
        <McqSurfaceBg width={510} height={156} />
        {/* Exact Slide 81 Q134 & Q137 orientation: pointy-top cyclohexane, upper-right vertex to C(=O)CH3 */}
        <g transform="translate(106, 92)">
          <HexRing cx={0} cy={0} r={28} color={ink.carbon} strokeWidth={2.2} />
          <polyline points="24.2,-14 50,-28 74,-14" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <VDoubleBond x={50} y1={-30} y2={-54} color={ink.oxygen} gap={3.8} />
          <text x={44} y={-59} fill={ink.oxygen} fontSize={16.5} className="chem-text">O</text>
        </g>
        <McqArrow x1={212} x2={372} y={84} top="H₂CrO₄ (Q134)" bottom="or KMnO₄, Δ (Q137)" colored={colored} topRole="oxygen" bottomRole="nucleophile" fontSize={12.5} />
        <text x={414} y={90} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key.startsWith('q134-opt-')) {
    return (
      <svg viewBox="0 0 210 100" className="block w-full max-w-[194px] h-auto mx-auto select-none">
        {key === 'q134-opt-a' && (
          <g transform="translate(64, 54)">
            <HexRing cx={0} cy={0} r={20} color={ink.carbon} strokeWidth={1.9} />
            <g stroke={ink.electrons} strokeWidth={1.9}>
              <line x1={17} y1={-12} x2={36} y2={-23} />
              <line x1={19} y1={-8} x2={38} y2={-19} />
            </g>
            <line x1={38} y1={-21} x2={38} y2={-38} stroke={ink.oxygen} strokeWidth={1.8} />
            <text x={30} y={-40} fontSize={11.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            <line x1={38} y1={-21} x2={58} y2={-10} stroke={ink.carbon} strokeWidth={1.9} />
          </g>
        )}
        {key === 'q134-opt-b' && (
          <g transform="translate(48, 54)">
            <HexRing cx={0} cy={0} r={20} color={ink.carbon} strokeWidth={1.9} />
            <g stroke={ink.oxygen} strokeWidth={1.9}>
              <line x1={16} y1={-12} x2={32} y2={-22} />
              <line x1={19} y1={-8} x2={35} y2={-18} />
            </g>
            <text x={37} y={-18} fill={ink.oxygen} fontSize={13} className="chem-text">O</text>
            <text x={58} y={6} fill={ink.carbon} fontSize={13} className="chem-text">+ CH₃COOH</text>
          </g>
        )}
        {key === 'q134-opt-c' && (
          <text x={105} y={54} textAnchor="middle" fill={ink.carbon} fontSize={13} className="chem-text">
            HOOC—(CH₂)₄—COOH
          </text>
        )}
        {key === 'q134-opt-d' && (
          <g transform="translate(52, 54)">
            <HexRing cx={0} cy={0} r={20} color={ink.carbon} strokeWidth={1.9} />
            <line x1={17.3} y1={-10} x2={34} y2={-20} stroke={ink.carbon} strokeWidth={1.9} />
            <text x={37} y={-16} fill={ink.oxygen} fontSize={12.5} className="chem-text">COOH + CO₂</text>
          </g>
        )}
      </svg>
    );
  }
  if (key === 'q134-sol') {
    return (
      <svg viewBox="0 0 640 150" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={150} />
        <g transform="translate(62, 86)">
          <HexRing cx={0} cy={0} r={22} color={solInk.carbon} />
          <g stroke={solInk.nitrogen} strokeWidth={2}>
            <line x1={18} y1={-13} x2={38} y2={-25} />
            <line x1={21} y1={-9} x2={41} y2={-21} />
          </g>
          <line x1={40} y1={-23} x2={40} y2={-42} stroke={solInk.oxygen} strokeWidth={1.9} />
          <text x={31} y={-45} fontSize={13} className="chem-text"><tspan fill={solInk.oxygen}>O</tspan><tspan fill={solInk.hydrogen}>H</tspan></text>
          <line x1={40} y1={-23} x2={60} y2={-11} stroke={solInk.carbon} strokeWidth={2} />
          <text x={16} y={40} textAnchor="middle" fill={solInk.nitrogen} fontSize={11} fontWeight={700}>4°-Subst. Enol</text>
        </g>
        <McqArrow x1={146} x2={236} y={82} top="cleave" colored={true} topRole="oxygen" fontSize={11.5} />
        <g transform="translate(278, 86)">
          <HexRing cx={0} cy={0} r={22} color={solInk.carbon} />
          <g stroke={solInk.oxygen} strokeWidth={2}>
            <line x1={18} y1={-13} x2={34} y2={-23} />
            <line x1={21} y1={-9} x2={37} y2={-19} />
          </g>
          <text x={39} y={-19} fill={solInk.oxygen} fontSize={14} className="chem-text">O</text>
          <text x={58} y={6} fill={solInk.carbon} fontSize={14} className="chem-text">+ AcOH</text>
        </g>
        <McqArrow x1={404} x2={480} y={82} top="Δ [O]" colored={true} topRole="oxygen" fontSize={11.5} />
        <g transform="translate(492, 86)">
          <text x={0} y={4} fill={solInk.electrons} fontSize={13.5} fontWeight={700} className="chem-text">HOOC—(CH₂)₄—COOH</text>
          <text x={0} y={24} fill={solInk.muted} fontSize={11} fontWeight={600}>Adipic acid (ring opens)</text>
        </g>
      </svg>
    );
  }

  /* ==================== Q135: Cyclopentanone + H2CrO4 ==================== */
  if (key === 'q135-prompt') {
    return (
      <svg viewBox="0 0 460 128" className="block w-full max-w-[460px] h-auto mx-auto select-none">
        <McqSurfaceBg width={460} height={128} />
        {/* Exact Slide 81 Q135 orientation: flat-left pentagon, horizontal =O pointing RIGHT */}
        <g transform="translate(106, 66)">
          <polygon points="-24,-18 4,-28 24,0 4,28 -24,18" fill="none" stroke={ink.carbon} strokeWidth={2.3} strokeLinejoin="round" />
          <HDoubleBond x1={24} x2={48} y={0} color={ink.oxygen} gap={4.4} />
          <text x={54} y={6} fill={ink.oxygen} fontSize={17.5} className="chem-text">O</text>
        </g>
        <McqArrow x1={194} x2={334} y={66} top="H₂CrO₄" colored={colored} topRole="oxygen" />
        <text x={376} y={72} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key.startsWith('q135-opt-')) {
    return (
      <svg viewBox="0 0 210 78" className="block w-full max-w-[194px] h-auto mx-auto select-none">
        {key === 'q135-opt-a' && (
          <text x={105} y={44} textAnchor="middle" fill={ink.carbon} fontSize={13.5} className="chem-text">HOOC—(CH₂)₃—COOH</text>
        )}
        {key === 'q135-opt-b' && (
          <text x={105} y={44} textAnchor="middle" fill={ink.carbon} fontSize={13.5} className="chem-text">HOOC—(CH₂)₄—COOH</text>
        )}
        {key === 'q135-opt-c' && (
          <text x={105} y={44} textAnchor="middle" fill={ink.carbon} fontSize={13.5} className="chem-text">HOOC—(CH₂)₂—COOH</text>
        )}
        {key === 'q135-opt-d' && (
          <g transform="translate(88, 40)">
            <polygon points="-18,-14 3,-21 18,0 3,21 -18,14" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <line x1={18} y1={0} x2={34} y2={0} stroke={ink.oxygen} strokeWidth={2} />
            <text x={37} y={5} fontSize={13} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          </g>
        )}
      </svg>
    );
  }
  if (key === 'q135-sol') {
    return (
      <svg viewBox="0 0 640 128" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={128} />
        <g transform="translate(88, 66)">
          <polygon points="-22,-16 4,-26 22,0 4,26 -22,16" fill="none" stroke={solInk.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <HDoubleBond x1={22} x2={44} y={0} color={solInk.oxygen} gap={4} />
          <text x={49} y={6} fill={solInk.oxygen} fontSize={16} className="chem-text">O</text>
          <line x1={6} y1={-22} x2={22} y2={-8} stroke={solInk.oxygen} strokeWidth={1.8} strokeDasharray="3 3" />
        </g>
        <McqArrow x1={174} x2={316} y={66} top="H₂CrO₄" bottom="cleave C1–C2 (5C intact)" colored={true} topRole="oxygen" bottomRole="electrons" fontSize={12} />
        <g transform="translate(340, 72)">
          <text x={0} y={0} fontSize={17} className="chem-text">
            <tspan fill={solInk.oxygen}>HOOC</tspan>
            <tspan fill={solInk.carbon}>—CH₂—CH₂—CH₂—</tspan>
            <tspan fill={solInk.oxygen}>COOH</tspan>
          </text>
          <text x={0} y={24} fill={solInk.nitrogen} fontSize={12} fontWeight={700}>
            Glutaric acid (5C diacid)
          </text>
        </g>
      </svg>
    );
  }

  /* ==================== Q136: 2-Methylcyclohexanone + H2CrO4 ==================== */
  if (key === 'q136-prompt') {
    return (
      <svg viewBox="0 0 460 154" className="block w-full max-w-[460px] h-auto mx-auto select-none">
        <McqSurfaceBg width={460} height={154} />
        {/* Exact Slide 81 Q136 orientation: pointy-top hexagon, =O straight UP at top, methyl up-right at C2 */}
        <g transform="translate(116, 94)">
          <HexRing cx={0} cy={0} r={28} color={ink.carbon} strokeWidth={2.2} />
          <VDoubleBond x={0} y1={-28} y2={-54} color={ink.oxygen} gap={4} />
          <text x={-7} y={-59} fill={ink.oxygen} fontSize={17} className="chem-text">O</text>
          <line x1={24.2} y1={-14} x2={48} y2={-28} stroke={ink.carbon} strokeWidth={2.2} />
        </g>
        <McqArrow x1={194} x2={334} y={84} top="H₂CrO₄" colored={colored} topRole="oxygen" />
        <text x={376} y={90} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key.startsWith('q136-opt-')) {
    return (
      <svg viewBox="0 0 215 80" className="block w-full max-w-[200px] h-auto mx-auto select-none">
        {key === 'q136-opt-a' && (
          <text x={107} y={44} textAnchor="middle" fill={ink.carbon} fontSize={12.5} className="chem-text">CH₃CO—(CH₂)₄—COOH</text>
        )}
        {key === 'q136-opt-b' && (
          <text x={107} y={44} textAnchor="middle" fill={ink.carbon} fontSize={12} className="chem-text">HOOC—CH(CH₃)(CH₂)₃COOH</text>
        )}
        {key === 'q136-opt-c' && (
          <text x={107} y={44} textAnchor="middle" fill={ink.carbon} fontSize={12.5} className="chem-text">HOOC—(CH₂)₄—COOH + CO₂</text>
        )}
        {key === 'q136-opt-d' && (
          <text x={107} y={44} textAnchor="middle" fill={ink.carbon} fontSize={12.5} className="chem-text">Cyclohexanone + HCOOH</text>
        )}
      </svg>
    );
  }
  if (key === 'q136-sol') {
    return (
      <svg viewBox="0 0 640 150" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={150} />
        <g transform="translate(86, 88)">
          <HexRing cx={0} cy={0} r={25} color={solInk.carbon} />
          <line x1={0} y1={-25} x2={0} y2={-46} stroke={solInk.oxygen} strokeWidth={2} />
          <text x={-10} y={-50} fontSize={14} className="chem-text"><tspan fill={solInk.oxygen}>O</tspan><tspan fill={solInk.hydrogen}>H</tspan></text>
          {/* Major C1=C2 double bond inside ring */}
          <line x1={3} y1={-19} x2={18} y2={-10} stroke={solInk.nitrogen} strokeWidth={2.2} />
          <line x1={21.6} y1={-12.5} x2={42} y2={-24} stroke={solInk.carbon} strokeWidth={2.2} />
          <line x1={4} y1={-30} x2={22} y2={-2} stroke={solInk.oxygen} strokeWidth={1.8} strokeDasharray="3 3" />
          <text x={12} y={42} textAnchor="middle" fill={solInk.nitrogen} fontSize={11} fontWeight={700}>C1=C2 Enol (Major)</text>
        </g>
        <McqArrow x1={164} x2={296} y={82} top="H₂CrO₄" bottom="cleave C1=C2" colored={true} topRole="oxygen" bottomRole="electrons" fontSize={12} />
        <g transform="translate(316, 86)">
          <text x={0} y={0} fontSize={16.5} className="chem-text">
            <tspan fill={solInk.carbon}>CH₃</tspan>
            <tspan fill={solInk.oxygen}>CO</tspan>
            <tspan fill={solInk.carbon}>—(CH₂)₄—</tspan>
            <tspan fill={solInk.oxygen}>COOH</tspan>
          </text>
          <text x={0} y={24} fill={solInk.nitrogen} fontSize={12} fontWeight={700}>
            6-Oxoheptanoic acid (C2 → Ketone!)
          </text>
        </g>
      </svg>
    );
  }

  /* ==================== Q138: 1-Cyclopentylpropan-1-one + KMnO4, Δ ==================== */
  if (key === 'q138-prompt') {
    return (
      <svg viewBox="0 0 480 144" className="block w-full max-w-[480px] h-auto mx-auto select-none">
        <McqSurfaceBg width={480} height={144} />
        {/* Exact Slide 81 Q138 orientation: flat-left pentagon, horizontal bond to C(=O) up, then Et down-right + up-right */}
        <g transform="translate(88, 84)">
          <polygon points="-24,-18 4,-28 24,0 4,28 -24,18" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <polyline points="24,0 52,0 76,14 100,0" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <VDoubleBond x={52} y1={-2} y2={-28} color={ink.oxygen} gap={3.8} />
          <text x={45} y={-33} fill={ink.oxygen} fontSize={16.5} className="chem-text">O</text>
        </g>
        <McqArrow x1={216} x2={352} y={82} top="KMnO₄" bottom="Δ" colored={colored} topRole="oxygen" bottomRole="muted" />
        <text x={394} y={88} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key.startsWith('q138-opt-')) {
    return (
      <svg viewBox="0 0 215 86" className="block w-full max-w-[200px] h-auto mx-auto select-none">
        {key === 'q138-opt-a' && (
          <g transform="translate(40, 46)">
            <polygon points="-16,-12 3,-19 16,0 3,19 -16,12" fill="none" stroke={ink.carbon} strokeWidth={1.9} />
            <HDoubleBond x1={16} x2={30} y={0} color={ink.oxygen} gap={3.4} />
            <text x={33} y={5} fill={ink.oxygen} fontSize={12.5} className="chem-text">O</text>
            <text x={50} y={5} fill={ink.carbon} fontSize={12.5} className="chem-text">+ EtCOOH</text>
          </g>
        )}
        {key === 'q138-opt-b' && (
          <g transform="translate(38, 46)">
            <polygon points="-16,-12 3,-19 16,0 3,19 -16,12" fill="none" stroke={ink.carbon} strokeWidth={1.9} />
            <line x1={16} y1={0} x2={30} y2={0} stroke={ink.carbon} strokeWidth={1.9} />
            <text x={33} y={5} fill={ink.carbon} fontSize={12} className="chem-text">COOH + AcOH</text>
          </g>
        )}
        {key === 'q138-opt-c' && (
          <text x={107} y={48} textAnchor="middle" fill={ink.carbon} fontSize={12.5} className="chem-text">Adipic acid + CH₃COOH</text>
        )}
        {key === 'q138-opt-d' && (
          <text x={107} y={48} textAnchor="middle" fill={ink.carbon} fontSize={12.5} className="chem-text">Glutaric acid + CO₂</text>
        )}
      </svg>
    );
  }
  if (key === 'q138-sol') {
    return (
      <svg viewBox="0 0 640 136" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={136} />
        <g transform="translate(66, 78)">
          <polygon points="-20,-15 3,-23 20,0 3,23 -20,15" fill="none" stroke={solInk.carbon} strokeWidth={2.1} />
          <polyline points="20,0 46,0 68,12 90,0" fill="none" stroke={solInk.carbon} strokeWidth={2.1} />
          <VDoubleBond x={46} y1={-2} y2={-24} color={solInk.oxygen} gap={3.6} />
          <text x={40} y={-28} fill={solInk.oxygen} fontSize={15} className="chem-text">O</text>
          <line x1={33} y1={-20} x2={33} y2={20} stroke={solInk.oxygen} strokeWidth={1.8} strokeDasharray="3 3" />
        </g>
        <McqArrow x1={182} x2={296} y={76} top="KMnO₄, Δ" bottom="Popoff break" colored={true} topRole="oxygen" bottomRole="electrons" fontSize={12} />
        <g transform="translate(336, 78)">
          <polygon points="-18,-13 3,-21 18,0 3,21 -18,13" fill="none" stroke={solInk.carbon} strokeWidth={2} />
          <HDoubleBond x1={18} x2={34} y={0} color={solInk.oxygen} gap={3.6} />
          <text x={38} y={5} fill={solInk.oxygen} fontSize={14} className="chem-text">O</text>
          <text x={58} y={5} fontSize={15.5} className="chem-text">
            <tspan fill={solInk.muted}>+ </tspan>
            <tspan fill={solInk.carbon}>CH₃CH₂</tspan>
            <tspan fill={solInk.oxygen}>COOH</tspan>
          </text>
          <text x={-16} y={36} fill={solInk.nitrogen} fontSize={11.5} fontWeight={700}>
            (Cyclopentanone opens further → Glutaric acid)
          </text>
        </g>
      </svg>
    );
  }

  /* ==================== Q139: 3-Methylpentan-2-one + KMnO4, Δ ==================== */
  if (key === 'q139-prompt') {
    return (
      <svg viewBox="0 0 470 138" className="block w-full max-w-[470px] h-auto mx-auto select-none">
        <McqSurfaceBg width={470} height={138} />
        {/* Exact Slide 81 Q139 orientation: =O UP on C2, vertical methyl DOWN on C3, ethyl extending right */}
        <g transform="translate(88, 70)">
          <polyline points="-26,14 0,-2 26,14 52,-2 78,14" fill="none" stroke={ink.carbon} strokeWidth={2.3} strokeLinejoin="round" />
          <VDoubleBond x={0} y1={-4} y2={-30} color={ink.oxygen} gap={4} />
          <text x={-7} y={-35} fill={ink.oxygen} fontSize={17} className="chem-text">O</text>
          <line x1={26} y1={14} x2={26} y2={42} stroke={ink.carbon} strokeWidth={2.3} />
        </g>
        <McqArrow x1={198} x2={338} y={70} top="KMnO₄" bottom="Δ" colored={colored} topRole="oxygen" bottomRole="muted" />
        <text x={380} y={76} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key === 'q139-sol') {
    return (
      <svg viewBox="0 0 640 138" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={138} />
        <g transform="translate(66, 68)">
          <polyline points="-22,12 0,-2 24,12 46,-2 68,12" fill="none" stroke={solInk.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <VDoubleBond x={0} y1={-4} y2={-26} color={solInk.oxygen} gap={3.6} />
          <text x={-6} y={-31} fill={solInk.oxygen} fontSize={15} className="chem-text">O</text>
          <line x1={24} y1={12} x2={24} y2={36} stroke={solInk.carbon} strokeWidth={2.2} />
          <line x1={12} y1={-16} x2={12} y2={26} stroke={solInk.oxygen} strokeWidth={1.8} strokeDasharray="3 3" />
          <text x={24} y={50} textAnchor="middle" fill={solInk.nitrogen} fontSize={11} fontWeight={700}>3° α-H at C3</text>
        </g>
        <McqArrow x1={164} x2={288} y={68} top="KMnO₄, Δ" bottom="cleave C2=C3" colored={true} topRole="oxygen" bottomRole="electrons" fontSize={12} />
        <g transform="translate(308, 72)">
          <text x={0} y={0} fontSize={16.5} className="chem-text">
            <tspan fill={solInk.carbon}>CH₃</tspan>
            <tspan fill={solInk.oxygen}>COOH</tspan>
            <tspan fill={solInk.muted}>  +  </tspan>
            <tspan fill={solInk.electrons} fontWeight={700}>Butan-2-one</tspan>
          </text>
          <text x={0} y={24} fill={solInk.nitrogen} fontSize={12} fontWeight={700}>
            (Further hot KMnO₄: Butan-2-one → 2 CH₃COOH)
          </text>
        </g>
      </svg>
    );
  }

  return null;
}
