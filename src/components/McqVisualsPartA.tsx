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

export function renderVisualPartA(
  key: string,
  colored: boolean
): React.ReactElement | null {
  const ink = getMcqInk(colored);

  /* ==================== Q12: 4-oxo-4-phenylbutanoic acid ==================== */
  if (key === 'q12-prompt') {
    return (
      <svg viewBox="0 0 560 156" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={156} />
        <g transform="translate(88, 86)">
          <HexRing cx={0} cy={0} r={28} aromatic color={ink.carbon} />
          {/* Exact slide orientation: Ph — C(=O) — CH2 — CH2 — C(=O)OH */}
          <polyline
            points="24,-14 52,-30 80,-14 108,-30 136,-14 162,-28"
            fill="none"
            stroke={ink.carbon}
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
          <VDoubleBond x={52} y1={-32} y2={-58} color={ink.oxygen} />
          <text x={45} y={-62} fill={ink.oxygen} fontSize={17} className="chem-text">O</text>
          <VDoubleBond x={136} y1={-12} y2={16} color={ink.oxygen} />
          <text x={129} y={32} fill={ink.oxygen} fontSize={17} className="chem-text">O</text>
          <text x={165} y={-23} fontSize={17} className="chem-text">
            <tspan fill={ink.oxygen}>O</tspan>
            <tspan fill={ink.hydrogen}>H</tspan>
          </text>
        </g>
        <McqArrow x1={296} x2={394} y={76} top="Reagent(s) ??" colored={colored} topRole="nucleophile" />
        <g transform="translate(432, 86)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} strokeWidth={1.9} />
          <polyline
            points="19,-11 40,-23 61,-11 82,-23 103,-11"
            fill="none"
            stroke={ink.carbon}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <line x1={40} y1={-23} x2={40} y2={-44} stroke={ink.oxygen} strokeWidth={1.9} />
          <text x={32} y={-48} fontSize={14} className="chem-text">
            <tspan fill={ink.oxygen}>O</tspan>
            <tspan fill={ink.hydrogen}>H</tspan>
          </text>
          <VDoubleBond x={103} y1={-9} y2={12} color={ink.oxygen} gap={3.8} />
          <text x={98} y={26} fill={ink.oxygen} fontSize={14} className="chem-text">O</text>
          <line x1={103} y1={-11} x2={119} y2={-21} stroke={ink.oxygen} strokeWidth={1.9} />
          <text x={104} y={-26} fontSize={13} className="chem-text">
            <tspan fill={ink.oxygen}>O</tspan>
            <tspan fill={ink.hydrogen}>H</tspan>
          </text>
        </g>
      </svg>
    );
  }
  if (key === 'q12-sol') {
    return (
      <svg viewBox="0 0 700 184" className="block w-full h-auto select-none">
        <McqSurfaceBg width={700} height={184} />
        {/* Substrate */}
        <g transform="translate(64, 98)">
          <HexRing cx={0} cy={0} r={24} aromatic color={ink.carbon} />
          <polyline points="21,-12 45,-26 69,-12 93,-26 117,-12 138,-24" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <VDoubleBond x={45} y1={-28} y2={-50} color={ink.oxygen} />
          <text x={39} y={-54} fill={ink.oxygen} fontSize={15} className="chem-text">O</text>
          <VDoubleBond x={117} y1={-10} y2={13} color={ink.oxygen} />
          <text x={111} y={27} fill={ink.oxygen} fontSize={15} className="chem-text">O</text>
          <text x={141} y={-19} fontSize={15} className="chem-text">
            <tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan>
          </text>
        </g>
        <path d="M 240 94 L 260 94 M 260 52 L 260 138" stroke={ink.arrow} strokeWidth={2} fill="none" />
        <McqArrow x1={260} x2={414} y={52} top="NaBH₄ or DIBAL-H" bottom="Ketone only" colored={true} topRole="nitrogen" bottomRole="nitrogen" fontSize={12.5} />
        <McqArrow x1={260} x2={414} y={138} top="LiAlH₄ or B₂H₆" bottom="Both reduced" colored={true} topRole="oxygen" bottomRole="oxygen" fontSize={12.5} />
        {/* Top product: hydroxy-acid */}
        <g transform="translate(460, 58)">
          <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} strokeWidth={1.9} />
          <polyline points="16,-10 36,-21 56,-10 76,-21 96,-10 114,-20" fill="none" stroke={ink.carbon} strokeWidth={2} />
          <line x1={36} y1={-21} x2={36} y2={-38} stroke={ink.oxygen} strokeWidth={1.9} />
          <text x={28} y={-41} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <VDoubleBond x={96} y1={-8} y2={10} color={ink.oxygen} gap={3.6} />
          <text x={91} y={23} fill={ink.oxygen} fontSize={13} className="chem-text">O</text>
          <text x={117} y={-15} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <text x={170} y={-2} fill={ink.nitrogen} fontSize={12} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>✓ (A, B)</text>
        </g>
        {/* Bottom product: diol */}
        <g transform="translate(460, 142)">
          <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} strokeWidth={1.9} />
          <polyline points="16,-10 36,-21 56,-10 76,-21 96,-10 114,-20" fill="none" stroke={ink.carbon} strokeWidth={2} />
          <line x1={36} y1={-21} x2={36} y2={-38} stroke={ink.oxygen} strokeWidth={1.9} />
          <text x={28} y={-41} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <text x={117} y={-15} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <text x={170} y={-2} fill={ink.oxygen} fontSize={12} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>Diol (C, D)</text>
        </g>
      </svg>
    );
  }

  /* ==================== Q13: 3-methylcyclohexanone (dashed C3) ==================== */
  if (key === 'q13-prompt') {
    return (
      <svg viewBox="0 0 460 156" className="block w-full max-w-[460px] h-auto mx-auto select-none">
        <McqSurfaceBg width={460} height={156} />
        <g transform="translate(120, 92)">
          <HexRing cx={0} cy={0} r={30} color={ink.carbon} />
          <VDoubleBond x={0} y1={-30} y2={-58} color={ink.oxygen} />
          <text x={-7} y={-62} fill={ink.oxygen} fontSize={18} className="chem-text">O</text>
          <DashedWedge x1={26} y1={15} x2={48} y2={28} color={ink.carbon} />
        </g>
        <McqArrow x1={196} x2={342} y={82} top="(1) CH₃MgBr" bottom="(2) H₂O" colored={colored} topRole="nucleophile" bottomRole="hydrogen" />
        <text x={380} y={88} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key.startsWith('q13-opt-')) {
    return (
      <svg viewBox="0 0 180 120" className="block w-full max-w-[168px] h-auto mx-auto select-none">
        <g transform="translate(86, 68)">
          <HexRing cx={0} cy={0} r={25} color={ink.carbon} strokeWidth={2} />
          {key === 'q13-opt-a' && (
            <>
              <line x1={0} y1={-25} x2={-16} y2={-42} stroke={ink.nucleophile} strokeWidth={2} />
              <line x1={0} y1={-25} x2={14} y2={-42} stroke={ink.oxygen} strokeWidth={2} />
              <text x={16} y={-40} fontSize={14} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
              <DashedWedge x1={21.6} y1={12.5} x2={40} y2={23} color={ink.carbon} />
            </>
          )}
          {key === 'q13-opt-b' && (
            <>
              <line x1={0} y1={-25} x2={0} y2={-44} stroke={ink.oxygen} strokeWidth={2} />
              <text x={-7} y={-48} fontSize={14} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
              <DashedWedge x1={21.6} y1={12.5} x2={40} y2={23} color={ink.carbon} />
            </>
          )}
          {key === 'q13-opt-c' && (
            <>
              <line x1={0} y1={-25} x2={-16} y2={-42} stroke={ink.nucleophile} strokeWidth={2} />
              <line x1={0} y1={-25} x2={14} y2={-42} stroke={ink.oxygen} strokeWidth={2} />
              <text x={16} y={-40} fontSize={14} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
              <SolidWedge x1={21.6} y1={12.5} x2={40} y2={23} color={ink.carbon} />
            </>
          )}
          {key === 'q13-opt-d' && (
            <>
              <line x1={0} y1={-25} x2={0} y2={-44} stroke={ink.oxygen} strokeWidth={2} />
              <text x={-7} y={-48} fontSize={14} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
              <line x1={21.6} y1={-12.5} x2={38} y2={-22} stroke={ink.nucleophile} strokeWidth={2} />
              <DashedWedge x1={21.6} y1={12.5} x2={40} y2={23} color={ink.carbon} />
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'q13-sol') {
    return (
      <svg viewBox="0 0 640 156" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={156} />
        <g transform="translate(86, 92)">
          <HexRing cx={0} cy={0} r={28} color={ink.carbon} />
          <VDoubleBond x={0} y1={-28} y2={-54} color={ink.oxygen} />
          <text x={-7} y={-58} fill={ink.oxygen} fontSize={17} className="chem-text">O</text>
          <DashedWedge x1={24} y1={14} x2={44} y2={25} color={ink.carbon} />
        </g>
        <McqArrow x1={160} x2={292} y={84} top="CH₃ᵟ⁻ (both faces)" bottom="then H₂O" colored={true} topRole="nucleophile" bottomRole="hydrogen" />
        {/* Diastereomer 1 */}
        <g transform="translate(362, 92)">
          <HexRing cx={0} cy={0} r={26} color={ink.carbon} />
          <SolidWedge x1={0} y1={-26} x2={-16} y2={-44} color={ink.nucleophile} halfWidth={3.5} />
          <DashedWedge x1={0} y1={-26} x2={15} y2={-43} color={ink.oxygen} steps={4} halfWidth={3.5} />
          <text x={18} y={-40} fontSize={14} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <DashedWedge x1={22.5} y1={13} x2={41} y2={24} color={ink.carbon} />
          <text x={0} y={44} textAnchor="middle" fill={ink.muted} fontSize={11} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>trans-Me/Me</text>
        </g>
        <text x={442} y={96} fill={ink.muted} fontSize={20} fontWeight={700}>+</text>
        {/* Diastereomer 2 */}
        <g transform="translate(524, 92)">
          <HexRing cx={0} cy={0} r={26} color={ink.carbon} />
          <DashedWedge x1={0} y1={-26} x2={-16} y2={-44} color={ink.nucleophile} steps={4} halfWidth={3.5} />
          <SolidWedge x1={0} y1={-26} x2={15} y2={-43} color={ink.oxygen} halfWidth={3.5} />
          <text x={18} y={-40} fontSize={14} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <DashedWedge x1={22.5} y1={13} x2={41} y2={24} color={ink.carbon} />
          <text x={0} y={44} textAnchor="middle" fill={ink.nitrogen} fontSize={11} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>cis-Me/Me (Diastereomers)</text>
        </g>
      </svg>
    );
  }

  /* ==================== Q14: 4-methylcyclohexanone (wedged C4) ==================== */
  if (key === 'q14-prompt') {
    return (
      <svg viewBox="0 0 460 164" className="block w-full max-w-[460px] h-auto mx-auto select-none">
        <McqSurfaceBg width={460} height={164} />
        <g transform="translate(120, 86)">
          <HexRing cx={0} cy={0} r={28} color={ink.carbon} />
          <VDoubleBond x={0} y1={-28} y2={-54} color={ink.oxygen} />
          <text x={-7} y={-58} fill={ink.oxygen} fontSize={17} className="chem-text">O</text>
          <SolidWedge x1={0} y1={28} x2={0} y2={54} color={ink.carbon} />
        </g>
        <McqArrow x1={194} x2={340} y={84} top="NaBH₄" bottom="EtOH" colored={colored} topRole="nucleophile" bottomRole="hydrogen" />
        <text x={378} y={90} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key.startsWith('q14-opt-')) {
    return (
      <svg viewBox="0 0 180 124" className="block w-full max-w-[168px] h-auto mx-auto select-none">
        <g transform="translate(90, 62)">
          <HexRing cx={0} cy={0} r={24} color={ink.carbon} strokeWidth={2} />
          <SolidWedge x1={0} y1={24} x2={0} y2={46} color={ink.carbon} halfWidth={3.6} />
          {key === 'q14-opt-a' && (
            <>
              <line x1={0} y1={-24} x2={0} y2={-42} stroke={ink.oxygen} strokeWidth={2} />
              <text x={-7} y={-45} fontSize={14} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            </>
          )}
          {key === 'q14-opt-b' && (
            <>
              <line x1={0} y1={-24} x2={-15} y2={-40} stroke={ink.nucleophile} strokeWidth={2} />
              <line x1={0} y1={-24} x2={14} y2={-40} stroke={ink.oxygen} strokeWidth={2} />
              <text x={16} y={-38} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            </>
          )}
          {key === 'q14-opt-c' && (
            <text x={0} y={-34} textAnchor="middle" fill={ink.muted} fontSize={11.5} style={{ fontFamily: 'var(--font-ui)' }}>CH₂ at C1</text>
          )}
          {key === 'q14-opt-d' && (
            <line x1={4} y1={-20} x2={18} y2={-11} stroke={ink.carbon} strokeWidth={2} />
          )}
        </g>
      </svg>
    );
  }
  if (key === 'q14-sol') {
    return (
      <svg viewBox="0 0 620 156" className="block w-full h-auto select-none">
        <McqSurfaceBg width={620} height={156} />
        <g transform="translate(88, 80)">
          <HexRing cx={0} cy={0} r={26} color={ink.carbon} />
          <VDoubleBond x={0} y1={-26} y2={-50} color={ink.oxygen} />
          <text x={-7} y={-54} fill={ink.oxygen} fontSize={16} className="chem-text">O</text>
          <SolidWedge x1={0} y1={26} x2={0} y2={48} color={ink.carbon} />
        </g>
        <McqArrow x1={154} x2={288} y={78} top="H⊖ (NaBH₄)" bottom="EtOH" colored={true} topRole="nucleophile" bottomRole="hydrogen" />
        <g transform="translate(362, 80)">
          <HexRing cx={0} cy={0} r={25} color={ink.carbon} />
          <SolidWedge x1={0} y1={-25} x2={0} y2={-44} color={ink.oxygen} halfWidth={3.5} />
          <text x={-7} y={-48} fontSize={14} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <SolidWedge x1={0} y1={25} x2={0} y2={46} color={ink.carbon} halfWidth={3.5} />
          <line x1={0} y1={-32} x2={0} y2={32} stroke={ink.electrons} strokeWidth={1.3} strokeDasharray="3 3" />
          <text x={0} y={62} textAnchor="middle" fill={ink.electrons} fontSize={10.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>cis (POS → achiral)</text>
        </g>
        <text x={440} y={84} fill={ink.muted} fontSize={20} fontWeight={700}>+</text>
        <g transform="translate(520, 80)">
          <HexRing cx={0} cy={0} r={25} color={ink.carbon} />
          <DashedWedge x1={0} y1={-25} x2={0} y2={-44} color={ink.oxygen} steps={4} halfWidth={3.5} />
          <text x={-7} y={-48} fontSize={14} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <SolidWedge x1={0} y1={25} x2={0} y2={46} color={ink.carbon} halfWidth={3.5} />
          <line x1={0} y1={-32} x2={0} y2={32} stroke={ink.electrons} strokeWidth={1.3} strokeDasharray="3 3" />
          <text x={0} y={62} textAnchor="middle" fill={ink.electrons} fontSize={10.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>trans (POS → achiral)</text>
        </g>
      </svg>
    );
  }

  /* ==================== Q29: Butan-2-one + PhMgBr / D2O ==================== */
  if (key === 'q29-prompt') {
    return (
      <svg viewBox="0 0 460 132" className="block w-full max-w-[460px] h-auto mx-auto select-none">
        <McqSurfaceBg width={460} height={132} />
        <g transform="translate(74, 86)">
          <polyline points="0,8 28,-10 56,8 84,-10" fill="none" stroke={ink.carbon} strokeWidth={2.3} strokeLinejoin="round" />
          <VDoubleBond x={28} y1={-12} y2={-40} color={ink.oxygen} />
          <text x={21} y={-44} fill={ink.oxygen} fontSize={18} className="chem-text">O</text>
        </g>
        <McqArrow x1={194} x2={340} y={76} top="(1) PhMgBr" bottom="(2) D₂O" colored={colored} topRole="nucleophile" bottomRole="hydrogen" />
        <text x={378} y={82} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key.startsWith('q29-opt-')) {
    return (
      <svg viewBox="0 0 180 110" className="block w-full max-w-[168px] h-auto mx-auto select-none">
        <g transform="translate(36, 72)">
          <polyline points="0,8 30,-8 60,8 90,-8" fill="none" stroke={ink.carbon} strokeWidth={2.1} strokeLinejoin="round" />
          {key === 'q29-opt-a' && (
            <>
              <line x1={30} y1={-8} x2={16} y2={-30} stroke={ink.oxygen} strokeWidth={2} />
              <text x={4} y={-34} fontSize={14} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>D</tspan></text>
              <line x1={30} y1={-8} x2={46} y2={-30} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={48} y={-32} fill={ink.nucleophile} fontSize={14} className="chem-text">Ph</text>
            </>
          )}
          {key === 'q29-opt-b' && (
            <>
              <line x1={30} y1={-8} x2={16} y2={-30} stroke={ink.oxygen} strokeWidth={2} />
              <text x={4} y={-34} fontSize={14} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
              <line x1={30} y1={-8} x2={46} y2={-30} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={48} y={-32} fill={ink.nucleophile} fontSize={14} className="chem-text">Ph</text>
            </>
          )}
          {key === 'q29-opt-c' && (
            <>
              <line x1={30} y1={-8} x2={16} y2={-30} stroke={ink.hydrogen} strokeWidth={2} />
              <text x={9} y={-34} fill={ink.hydrogen} fontSize={14} className="chem-text">D</text>
              <line x1={30} y1={-8} x2={46} y2={-30} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={48} y={-32} fill={ink.nucleophile} fontSize={14} className="chem-text">Ph</text>
            </>
          )}
          {key === 'q29-opt-d' && (
            <>
              <line x1={30} y1={-8} x2={16} y2={-30} stroke={ink.oxygen} strokeWidth={2} />
              <text x={4} y={-34} fontSize={14} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
              <line x1={30} y1={-8} x2={46} y2={-30} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={48} y={-32} fill={ink.nucleophile} fontSize={14} className="chem-text">Ph</text>
              <text x={-16} y={13} fill={ink.hydrogen} fontSize={13} className="chem-text">D</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'q29-sol') {
    return (
      <svg viewBox="0 0 640 136" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={136} />
        <g transform="translate(36, 86)">
          <polyline points="0,8 26,-8 52,8 78,-8" fill="none" stroke={ink.carbon} strokeWidth={2.2} />
          <VDoubleBond x={26} y1={-10} y2={-36} color={ink.oxygen} />
          <text x={19} y={-40} fill={ink.oxygen} fontSize={16} className="chem-text">O</text>
        </g>
        <McqArrow x1={132} x2={228} y={76} top="PhMgBr" bottom="Nu⁻ add." colored={true} topRole="nucleophile" bottomRole="electrons" fontSize={12.5} />
        <g transform="translate(248, 86)">
          <polyline points="0,8 28,-8 56,8 84,-8" fill="none" stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={28} y1={-8} x2={14} y2={-30} stroke={ink.oxygen} strokeWidth={2} />
          <text x={2} y={-34} fontSize={14.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.electrons}>⊖</tspan></text>
          <line x1={28} y1={-8} x2={44} y2={-30} stroke={ink.nucleophile} strokeWidth={2} />
          <text x={46} y={-32} fill={ink.nucleophile} fontSize={14.5} className="chem-text">Ph</text>
        </g>
        <McqArrow x1={356} x2={446} y={76} top="D₂O" bottom="Deuteration" colored={true} topRole="hydrogen" bottomRole="hydrogen" fontSize={12.5} />
        <g transform="translate(470, 86)">
          <polyline points="0,8 28,-8 56,8 84,-8" fill="none" stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={28} y1={-8} x2={14} y2={-30} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-34} fontSize={15} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>D</tspan></text>
          <line x1={28} y1={-8} x2={44} y2={-30} stroke={ink.nucleophile} strokeWidth={2} />
          <text x={46} y={-32} fill={ink.nucleophile} fontSize={15} className="chem-text">Ph</text>
          <text x={25} y={14} fill={ink.electrons} fontSize={15} fontWeight={700}>*</text>
          <text x={42} y={32} textAnchor="middle" fill={ink.muted} fontSize={11} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>(±) Racemic</text>
        </g>
      </svg>
    );
  }

  /* ==================== Q31: C4H8O + CH3MgBr ==================== */
  if (key === 'q31-prompt') {
    return (
      <svg viewBox="0 0 540 120" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={120} />
        <text x={96} y={56} textAnchor="middle" fill={ink.carbon} fontSize={22} fontWeight={700} className="chem-text">C₄H₈O</text>
        <text x={96} y={78} textAnchor="middle" fill={ink.muted} fontSize={12} fontWeight={600} style={{ fontFamily: 'var(--font-ui)' }}>[Carbonyl compound]</text>
        <McqArrow x1={180} x2={316} y={60} top="CH₃MgBr" bottom="then H₂O" colored={colored} topRole="nucleophile" bottomRole="hydrogen" />
        <text x={428} y={65} textAnchor="middle" fill={ink.carbon} fontSize={15} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>Total products = ?</text>
      </svg>
    );
  }
  if (key === 'q31-sol') {
    return (
      <svg viewBox="0 0 680 156" className="block w-full h-auto select-none">
        <McqSurfaceBg width={680} height={156} />
        {/* Isomer 1: Butanal -> pentan-2-ol (2) */}
        <g transform="translate(26, 62)">
          <polyline points="0,6 22,-8 44,6 66,-8" fill="none" stroke={ink.carbon} strokeWidth={2} />
          <VDoubleBond x={66} y1={-10} y2={-32} color={ink.oxygen} gap={3.8} />
          <text x={60} y={-35} fill={ink.oxygen} fontSize={14} className="chem-text">O</text>
          <text x={82} y={-2} fill={ink.arrow} fontSize={14}>→</text>
          <polyline points="102,6 122,-8 142,6 162,-8 182,6" fill="none" stroke={ink.carbon} strokeWidth={2} />
          <line x1={162} y1={-8} x2={162} y2={-28} stroke={ink.oxygen} strokeWidth={1.9} />
          <text x={154} y={-31} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <text x={159} y={10} fill={ink.electrons} fontSize={14} fontWeight={700}>*</text>
          <text x={96} y={54} textAnchor="middle" fill={ink.nitrogen} fontSize={12} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>Butanal → 2 (d + l)</text>
        </g>
        {/* Isomer 2: Butan-2-one -> 2-methylbutan-2-ol (1) */}
        <g transform="translate(248, 62)">
          <polyline points="0,6 22,-8 44,6 66,-8" fill="none" stroke={ink.carbon} strokeWidth={2} />
          <VDoubleBond x={22} y1={-10} y2={-32} color={ink.oxygen} gap={3.8} />
          <text x={16} y={-35} fill={ink.oxygen} fontSize={14} className="chem-text">O</text>
          <text x={80} y={-2} fill={ink.arrow} fontSize={14}>→</text>
          <polyline points="100,6 120,-8 140,6 160,-8" fill="none" stroke={ink.carbon} strokeWidth={2} />
          <line x1={120} y1={-8} x2={108} y2={-26} stroke={ink.nucleophile} strokeWidth={1.9} />
          <line x1={120} y1={-8} x2={132} y2={-26} stroke={ink.oxygen} strokeWidth={1.9} />
          <text x={134} y={-25} fontSize={13} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <text x={86} y={54} textAnchor="middle" fill={ink.nucleophile} fontSize={12} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>Butan-2-one → 1 (achiral)</text>
        </g>
        {/* Isomer 3: 2-Methylpropanal -> 3-methylbutan-2-ol (2) */}
        <g transform="translate(466, 62)">
          <polyline points="0,6 22,-8 44,6" fill="none" stroke={ink.carbon} strokeWidth={2} />
          <line x1={22} y1={-8} x2={22} y2={-28} stroke={ink.carbon} strokeWidth={2} />
          <VDoubleBond x={44} y1={4} y2={-18} color={ink.oxygen} gap={3.6} />
          <text x={38} y={-22} fill={ink.oxygen} fontSize={13.5} className="chem-text">O</text>
          <text x={64} y={-2} fill={ink.arrow} fontSize={14}>→</text>
          <polyline points="84,6 106,-8 128,6 150,-8" fill="none" stroke={ink.carbon} strokeWidth={2} />
          <line x1={106} y1={-8} x2={106} y2={-28} stroke={ink.carbon} strokeWidth={2} />
          <line x1={128} y1={6} x2={128} y2={-16} stroke={ink.oxygen} strokeWidth={1.9} />
          <text x={120} y={-20} fontSize={13} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <text x={125} y={24} fill={ink.electrons} fontSize={14} fontWeight={700}>*</text>
          <text x={92} y={54} textAnchor="middle" fill={ink.nitrogen} fontSize={12} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>Isobutanal → 2 (d + l)</text>
        </g>
        <text x={340} y={142} textAnchor="middle" fill={ink.carbon} fontSize={13} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
          Total = 2 + 1 + 2 = 5 stereoisomeric alcohols
        </text>
      </svg>
    );
  }

  /* ==================== Q20: Phthalide + Excess CH3MgBr ==================== */
  if (key === 'q20-prompt') {
    return (
      <svg viewBox="0 0 480 154" className="block w-full max-w-[480px] h-auto mx-auto select-none">
        <McqSurfaceBg width={480} height={154} />
        <g transform="translate(106, 86)">
          {/* Exact phthalide orientation: pointy-top benzene + fused 5-ring with O right and =O upper-right */}
          <HexRing cx={0} cy={0} r={28} aromatic color={ink.carbon} />
          <polyline points="24,-14 54,-22 68,-6" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <polyline points="24,14 54,22 68,6" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <text x={68} y={6} fill={ink.oxygen} fontSize={18} className="chem-text">O</text>
          <g stroke={ink.oxygen} strokeWidth={2} strokeLinecap="round">
            <line x1={52} y1={-23} x2={64} y2={-44} />
            <line x1={57} y1={-20} x2={69} y2={-41} />
          </g>
          <text x={66} y={-45} fill={ink.oxygen} fontSize={17} className="chem-text">O</text>
        </g>
        <McqArrow x1={214} x2={364} y={84} top="(1) Excess CH₃MgBr" bottom="(2) H₂O" colored={colored} topRole="nucleophile" bottomRole="hydrogen" />
        <text x={402} y={90} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key.startsWith('q20-opt-')) {
    return (
      <svg viewBox="0 0 200 116" className="block w-full max-w-[186px] h-auto mx-auto select-none">
        <g transform="translate(64, 62)">
          <HexRing cx={0} cy={0} r={23} aromatic color={ink.carbon} strokeWidth={2} />
          {key === 'q20-opt-a' && (
            <>
              {/* Upper arm: C(Me)2(OH) */}
              <polyline points="20,-11.5 46,-22 64,-34" fill="none" stroke={ink.carbon} strokeWidth={2} />
              <line x1={46} y1={-22} x2={44} y2={-42} stroke={ink.nucleophile} strokeWidth={2} />
              <line x1={46} y1={-22} x2={66} y2={-16} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={66} y={-32} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
              {/* Lower arm: CH2OH */}
              <polyline points="20,11.5 46,24 66,16" fill="none" stroke={ink.carbon} strokeWidth={2} />
              <text x={68} y={20} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            </>
          )}
          {key === 'q20-opt-b' && (
            <>
              <polyline points="20,-11.5 46,-18 58,-5" fill="none" stroke={ink.carbon} strokeWidth={2} />
              <polyline points="20,11.5 46,18 58,5" fill="none" stroke={ink.carbon} strokeWidth={2} />
              <text x={58} y={5} fill={ink.oxygen} fontSize={15} className="chem-text">O</text>
              <line x1={46} y1={-18} x2={40} y2={-36} stroke={ink.nucleophile} strokeWidth={2} />
              <line x1={46} y1={-18} x2={62} y2={-32} stroke={ink.oxygen} strokeWidth={2} />
              <text x={64} y={-30} fontSize={13} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            </>
          )}
          {key === 'q20-opt-c' && (
            <>
              <polyline points="20,-11.5 46,-22 66,-14" fill="none" stroke={ink.carbon} strokeWidth={2} />
              <text x={68} y={-10} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
              <polyline points="20,11.5 46,22 66,14" fill="none" stroke={ink.carbon} strokeWidth={2} />
              <text x={68} y={18} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            </>
          )}
          {key === 'q20-opt-d' && (
            <>
              <polyline points="20,-11.5 46,-22 68,-12" fill="none" stroke={ink.carbon} strokeWidth={2} />
              <VDoubleBond x={46} y1={-24} y2={-44} color={ink.oxygen} gap={3.6} />
              <text x={41} y={-46} fill={ink.oxygen} fontSize={13.5} className="chem-text">O</text>
              <polyline points="20,11.5 46,24 66,16" fill="none" stroke={ink.carbon} strokeWidth={2} />
              <text x={68} y={20} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'q20-sol') {
    return (
      <svg viewBox="0 0 680 150" className="block w-full h-auto select-none">
        <McqSurfaceBg width={680} height={150} />
        {/* Phthalide */}
        <g transform="translate(56, 82)">
          <HexRing cx={0} cy={0} r={24} aromatic color={ink.carbon} />
          <polyline points="21,-12 46,-19 58,-5" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <polyline points="21,12 46,19 58,5" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <text x={58} y={5} fill={ink.oxygen} fontSize={16} className="chem-text">O</text>
          <g stroke={ink.oxygen} strokeWidth={1.9}>
            <line x1={44} y1={-20} x2={54} y2={-38} />
            <line x1={49} y1={-17} x2={59} y2={-35} />
          </g>
          <text x={56} y={-38} fill={ink.oxygen} fontSize={15} className="chem-text">O</text>
        </g>
        <McqArrow x1={140} x2={234} y={80} top="1st CH₃MgBr" bottom="Ring opens" colored={true} topRole="nucleophile" bottomRole="oxygen" fontSize={12} />
        {/* Intermediate keto-alkoxide */}
        <g transform="translate(278, 82)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
          <polyline points="19,-11 42,-22 64,-12" fill="none" stroke={ink.carbon} strokeWidth={2} />
          <VDoubleBond x={42} y1={-24} y2={-44} color={ink.oxygen} gap={3.6} />
          <text x={37} y={-46} fill={ink.oxygen} fontSize={14} className="chem-text">O</text>
          <polyline points="19,11 42,22 60,15" fill="none" stroke={ink.carbon} strokeWidth={2} />
          <text x={62} y={20} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.electrons}>⊖</tspan></text>
        </g>
        <McqArrow x1={380} x2={474} y={80} top="2nd CH₃MgBr" bottom="then H₂O" colored={true} topRole="nucleophile" bottomRole="hydrogen" fontSize={12} />
        {/* Final 1°,3°-diol */}
        <g transform="translate(522, 82)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
          <polyline points="19,-11 44,-22 64,-34" fill="none" stroke={ink.carbon} strokeWidth={2} />
          <line x1={44} y1={-22} x2={42} y2={-42} stroke={ink.nucleophile} strokeWidth={2} />
          <line x1={44} y1={-22} x2={66} y2={-16} stroke={ink.nucleophile} strokeWidth={2} />
          <text x={66} y={-32} fontSize={14} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <polyline points="19,11 44,23 64,15" fill="none" stroke={ink.carbon} strokeWidth={2} />
          <text x={66} y={20} fontSize={14} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
        </g>
      </svg>
    );
  }

  /* ==================== Q22: Enone-Ester + NaBH4 / EtOH ==================== */
  if (key === 'q22-prompt') {
    return (
      <svg viewBox="0 0 540 162" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={162} />
        <g transform="translate(92, 96)">
          <HexRing cx={0} cy={0} r={28} color={ink.carbon} />
          {/* C=C on lower-right edge */}
          <line x1={19} y1={11} x2={0} y2={22} stroke={ink.carbon} strokeWidth={2} />
          <VDoubleBond x={0} y1={-28} y2={-54} color={ink.oxygen} />
          <text x={-7} y={-58} fill={ink.oxygen} fontSize={17} className="chem-text">O</text>
          {/* Side chain from upper-right vertex */}
          <polyline points="24,-14 52,-28 80,-14 108,-28 134,-14" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <VDoubleBond x={108} y1={-30} y2={-54} color={ink.oxygen} />
          <text x={101} y={-58} fill={ink.oxygen} fontSize={17} className="chem-text">O</text>
          <text x={138} y={-8} fontSize={16.5} className="chem-text">
            <tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.carbon}>CH₃</tspan>
          </text>
        </g>
        <McqArrow x1={294} x2={416} y={86} top="NaBH₄" bottom="EtOH" colored={colored} topRole="nucleophile" bottomRole="hydrogen" />
        <text x={456} y={92} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key.startsWith('q22-opt-')) {
    return (
      <svg viewBox="0 0 220 116" className="block w-full max-w-[208px] h-auto mx-auto select-none">
        <g transform="translate(46, 68)">
          <HexRing cx={0} cy={0} r={21} color={ink.carbon} strokeWidth={1.9} />
          {key !== 'q22-opt-c' && <line x1={14} y1={8} x2={0} y2={16} stroke={ink.carbon} strokeWidth={1.8} />}
          {key === 'q22-opt-d' ? (
            <>
              <VDoubleBond x={0} y1={-21} y2={-40} color={ink.oxygen} gap={3.6} />
              <text x={-5} y={-43} fill={ink.oxygen} fontSize={13} className="chem-text">O</text>
            </>
          ) : (
            <>
              <line x1={0} y1={-21} x2={0} y2={-38} stroke={ink.oxygen} strokeWidth={1.9} />
              <text x={-7} y={-41} fontSize={13} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            </>
          )}
          <polyline points="18,-10.5 40,-21 62,-10.5 84,-21 106,-10.5" fill="none" stroke={ink.carbon} strokeWidth={1.9} />
          {(key === 'q22-opt-a' || key === 'q22-opt-c') && (
            <>
              <VDoubleBond x={84} y1={-22} y2={-40} color={ink.oxygen} gap={3.6} />
              <text x={79} y={-43} fill={ink.oxygen} fontSize={13} className="chem-text">O</text>
              <text x={109} y={-6} fontSize={12.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.carbon}>CH₃</tspan></text>
            </>
          )}
          {(key === 'q22-opt-b' || key === 'q22-opt-d') && (
            <text x={109} y={-6} fontSize={13} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'q22-sol') {
    return (
      <svg viewBox="0 0 640 148" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={148} />
        <g transform="translate(64, 88)">
          <HexRing cx={0} cy={0} r={24} color={ink.carbon} />
          <line x1={16} y1={9} x2={0} y2={18} stroke={ink.carbon} strokeWidth={1.9} />
          <VDoubleBond x={0} y1={-24} y2={-46} color={ink.oxygen} />
          <text x={-6} y={-50} fill={ink.oxygen} fontSize={15} className="chem-text">O</text>
          <polyline points="21,-12 44,-24 67,-12 90,-24 113,-12" fill="none" stroke={ink.carbon} strokeWidth={2} />
          <VDoubleBond x={90} y1={-26} y2={-46} color={ink.oxygen} gap={3.8} />
          <text x={84} y={-50} fill={ink.oxygen} fontSize={15} className="chem-text">O</text>
          <text x={116} y={-7} fontSize={14.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.carbon}>CH₃</tspan></text>
        </g>
        <McqArrow x1={236} x2={346} y={80} top="NaBH₄ / EtOH" bottom="Ketone only" colored={true} topRole="nucleophile" bottomRole="nitrogen" fontSize={12.5} />
        <g transform="translate(408, 88)">
          <HexRing cx={0} cy={0} r={24} color={ink.carbon} />
          <line x1={16} y1={9} x2={0} y2={18} stroke={ink.carbon} strokeWidth={1.9} />
          <line x1={0} y1={-24} x2={0} y2={-44} stroke={ink.oxygen} strokeWidth={2} />
          <text x={-8} y={-48} fontSize={15} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <polyline points="21,-12 44,-24 67,-12 90,-24 113,-12" fill="none" stroke={ink.carbon} strokeWidth={2} />
          <VDoubleBond x={90} y1={-26} y2={-46} color={ink.oxygen} gap={3.8} />
          <text x={84} y={-50} fill={ink.oxygen} fontSize={15} className="chem-text">O</text>
          <text x={116} y={-7} fontSize={14.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.carbon}>CH₃</tspan></text>
          <text x={100} y={24} textAnchor="middle" fill={ink.muted} fontSize={11} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>Ester &amp; C=C untouched</text>
        </g>
      </svg>
    );
  }

  /* ==================== Q25: Ethylene Carbonate + Excess CH3MgBr ==================== */
  if (key === 'q25-prompt') {
    return (
      <svg viewBox="0 0 470 138" className="block w-full max-w-[470px] h-auto mx-auto select-none">
        <McqSurfaceBg width={470} height={138} />
        <g transform="translate(94, 70)">
          {/* Exact slide orientation: vertical left CH2-CH2, top O, bottom O, right C=O */}
          <polyline points="24,-22 0,-16 0,16 24,22" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <text x={28} y={-18} fill={ink.oxygen} fontSize={18} className="chem-text">O</text>
          <text x={28} y={30} fill={ink.oxygen} fontSize={18} className="chem-text">O</text>
          <line x1={43} y1={-16} x2={56} y2={0} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={43} y1={16} x2={56} y2={0} stroke={ink.carbon} strokeWidth={2.2} />
          <HDoubleBond x1={56} x2={82} y={0} color={ink.oxygen} />
          <text x={86} y={6} fill={ink.oxygen} fontSize={18} className="chem-text">O</text>
        </g>
        <McqArrow x1={212} x2={358} y={70} top="(1) Excess CH₃MgBr" bottom="(2) H₂O" colored={colored} topRole="nucleophile" bottomRole="hydrogen" />
        <text x={396} y={76} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key.startsWith('q25-opt-')) {
    return (
      <svg viewBox="0 0 200 96" className="block w-full max-w-[188px] h-auto mx-auto select-none">
        {key === 'q25-opt-a' && (
          <g transform="translate(22, 48)">
            <polyline points="22,-16 0,-16 0,16 22,16" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <text x={25} y={-11} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            <text x={25} y={21} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            <text x={66} y={6} fill={ink.muted} fontSize={16} fontWeight={700}>+</text>
            <g transform="translate(120, 6)">
              <line x1={0} y1={0} x2={-22} y2={14} stroke={ink.nucleophile} strokeWidth={2} />
              <line x1={0} y1={0} x2={22} y2={14} stroke={ink.nucleophile} strokeWidth={2} />
              <line x1={0} y1={0} x2={0} y2={22} stroke={ink.nucleophile} strokeWidth={2} />
              <line x1={0} y1={0} x2={0} y2={-20} stroke={ink.oxygen} strokeWidth={2} />
              <text x={-8} y={-24} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            </g>
          </g>
        )}
        {key === 'q25-opt-b' && (
          <g transform="translate(22, 48)">
            <polyline points="22,-16 0,-16 0,16 22,16" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <text x={25} y={-11} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            <text x={25} y={21} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            <text x={66} y={6} fill={ink.muted} fontSize={16} fontWeight={700}>+</text>
            <g transform="translate(120, 8)">
              <polyline points="-22,14 0,0 22,14" fill="none" stroke={ink.nucleophile} strokeWidth={2} />
              <VDoubleBond x={0} y1={-2} y2={-22} color={ink.oxygen} gap={3.6} />
              <text x={-5} y={-26} fill={ink.oxygen} fontSize={13.5} className="chem-text">O</text>
            </g>
          </g>
        )}
        {key === 'q25-opt-c' && (
          <g transform="translate(36, 54)">
            <text x={0} y={5} fontSize={13.5} className="chem-text"><tspan fill={ink.hydrogen}>H</tspan><tspan fill={ink.oxygen}>O</tspan></text>
            <polyline points="24,0 44,-12 64,0 84,-12 104,0 124,-12" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <text x={60} y={14} fill={ink.oxygen} fontSize={13} className="chem-text">O</text>
            <VDoubleBond x={104} y1={-2} y2={-22} color={ink.oxygen} gap={3.6} />
            <text x={99} y={-26} fill={ink.oxygen} fontSize={13} className="chem-text">O</text>
          </g>
        )}
        {key === 'q25-opt-d' && (
          <g transform="translate(20, 48)">
            <polyline points="20,-16 0,-16 0,16 20,16" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <text x={23} y={-11} fontSize={13} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            <text x={23} y={21} fontSize={13} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            <text x={60} y={6} fill={ink.muted} fontSize={15} fontWeight={700}>+</text>
            <text x={80} y={6} fill={ink.carbon} fontSize={14} className="chem-text">CH₃COOH</text>
          </g>
        )}
      </svg>
    );
  }
  if (key === 'q25-sol') {
    return (
      <svg viewBox="0 0 640 138" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={138} />
        <g transform="translate(46, 70)">
          <polyline points="22,-20 0,-14 0,14 22,20" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <text x={25} y={-15} fill={ink.oxygen} fontSize={16} className="chem-text">O</text>
          <text x={25} y={26} fill={ink.oxygen} fontSize={16} className="chem-text">O</text>
          <line x1={38} y1={-14} x2={50} y2={0} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={38} y1={14} x2={50} y2={0} stroke={ink.carbon} strokeWidth={2.1} />
          <HDoubleBond x1={50} x2={72} y={0} color={ink.oxygen} gap={3.8} />
          <text x={76} y={5} fill={ink.oxygen} fontSize={16} className="chem-text">O</text>
        </g>
        <McqArrow x1={162} x2={316} y={70} top="3 eq CH₃MgBr" bottom="2× SₙAE + Add., H₂O" colored={true} topRole="nucleophile" bottomRole="hydrogen" fontSize={12.5} />
        <g transform="translate(360, 70)">
          <polyline points="26,-20 0,-20 0,20 26,20" fill="none" stroke={ink.carbon} strokeWidth={2.2} />
          <text x={30} y={-14} fontSize={16} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <text x={30} y={26} fontSize={16} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <text x={82} y={6} fill={ink.muted} fontSize={20} fontWeight={700}>+</text>
          <g transform="translate(154, 6)">
            <line x1={0} y1={0} x2={-28} y2={16} stroke={ink.nucleophile} strokeWidth={2.2} />
            <line x1={0} y1={0} x2={28} y2={16} stroke={ink.nucleophile} strokeWidth={2.2} />
            <line x1={0} y1={0} x2={0} y2={26} stroke={ink.nucleophile} strokeWidth={2.2} />
            <line x1={0} y1={0} x2={0} y2={-24} stroke={ink.oxygen} strokeWidth={2.2} />
            <text x={-9} y={-28} fontSize={16} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            <text x={0} y={44} textAnchor="middle" fill={ink.nucleophile} fontSize={11} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>3 Me added</text>
          </g>
        </g>
      </svg>
    );
  }

  /* ==================== Q26: Succinic Anhydride + Excess CH3MgBr ==================== */
  if (key === 'q26-prompt') {
    return (
      <svg viewBox="0 0 470 162" className="block w-full max-w-[470px] h-auto mx-auto select-none">
        <McqSurfaceBg width={470} height={162} />
        <g transform="translate(106, 82)">
          {/* Exact orientation: left vertical CH2-CH2, top C=O up, bottom C=O down, right O */}
          <polyline points="42,-8 28,-22 0,-14 0,14 28,22 42,8" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <text x={42} y={6} fill={ink.oxygen} fontSize={18} className="chem-text">O</text>
          <VDoubleBond x={28} y1={-24} y2={-48} color={ink.oxygen} />
          <text x={21} y={-52} fill={ink.oxygen} fontSize={17} className="chem-text">O</text>
          <VDoubleBond x={28} y1={24} y2={48} color={ink.oxygen} />
          <text x={21} y={64} fill={ink.oxygen} fontSize={17} className="chem-text">O</text>
        </g>
        <McqArrow x1={194} x2={344} y={82} top="(1) Excess CH₃MgBr" bottom="(2) H₂O" colored={colored} topRole="nucleophile" bottomRole="hydrogen" />
        <text x={384} y={88} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key.startsWith('q26-opt-')) {
    return (
      <svg viewBox="0 0 190 110" className="block w-full max-w-[178px] h-auto mx-auto select-none">
        <g transform="translate(46, 56)">
          {key === 'q26-opt-a' && (
            <>
              <polyline points="26,-20 0,-14 0,14 26,22" fill="none" stroke={ink.carbon} strokeWidth={2} />
              <line x1={26} y1={-20} x2={16} y2={-38} stroke={ink.nucleophile} strokeWidth={2} />
              <line x1={26} y1={-20} x2={38} y2={-38} stroke={ink.nucleophile} strokeWidth={2} />
              <line x1={26} y1={-20} x2={46} y2={-20} stroke={ink.oxygen} strokeWidth={2} />
              <text x={49} y={-15} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
              <text x={30} y={28} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>COO</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            </>
          )}
          {key === 'q26-opt-b' && (
            <>
              <polyline points="26,-20 0,-14 0,14 26,20" fill="none" stroke={ink.carbon} strokeWidth={2} />
              <line x1={26} y1={-20} x2={18} y2={-36} stroke={ink.nucleophile} strokeWidth={2} />
              <line x1={26} y1={-20} x2={38} y2={-36} stroke={ink.nucleophile} strokeWidth={2} />
              <line x1={26} y1={-20} x2={46} y2={-20} stroke={ink.oxygen} strokeWidth={2} />
              <text x={49} y={-15} fontSize={13} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
              <line x1={26} y1={20} x2={18} y2={36} stroke={ink.nucleophile} strokeWidth={2} />
              <line x1={26} y1={20} x2={38} y2={36} stroke={ink.nucleophile} strokeWidth={2} />
              <line x1={26} y1={20} x2={46} y2={20} stroke={ink.oxygen} strokeWidth={2} />
              <text x={49} y={25} fontSize={13} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            </>
          )}
          {key === 'q26-opt-c' && (
            <>
              <polyline points="26,-20 0,-14 0,14 26,22" fill="none" stroke={ink.carbon} strokeWidth={2} />
              <VDoubleBond x={26} y1={-22} y2={-40} color={ink.oxygen} gap={3.6} />
              <text x={20} y={-43} fill={ink.oxygen} fontSize={13} className="chem-text">O</text>
              <line x1={26} y1={-20} x2={46} y2={-12} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={30} y={28} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>COO</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            </>
          )}
          {key === 'q26-opt-d' && (
            <>
              <polyline points="26,-20 0,-14 0,14 26,20" fill="none" stroke={ink.carbon} strokeWidth={2} />
              <text x={30} y={-16} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
              <text x={30} y={26} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'q26-sol') {
    return (
      <svg viewBox="0 0 640 154" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={154} />
        <g transform="translate(52, 78)">
          <polyline points="38,-7 24,-20 0,-12 0,12 24,20 38,7" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <text x={38} y={5} fill={ink.oxygen} fontSize={16} className="chem-text">O</text>
          <VDoubleBond x={24} y1={-22} y2={-42} color={ink.oxygen} gap={3.8} />
          <text x={18} y={-45} fill={ink.oxygen} fontSize={15} className="chem-text">O</text>
          <VDoubleBond x={24} y1={22} y2={42} color={ink.oxygen} gap={3.8} />
          <text x={18} y={56} fill={ink.oxygen} fontSize={15} className="chem-text">O</text>
        </g>
        <McqArrow x1={128} x2={228} y={78} top="1st CH₃MgBr" bottom="Opens ring" colored={true} topRole="nucleophile" bottomRole="oxygen" fontSize={12} />
        <g transform="translate(260, 78)">
          <polyline points="28,-18 0,-12 0,12 28,20" fill="none" stroke={ink.carbon} strokeWidth={2} />
          <VDoubleBond x={28} y1={-20} y2={-40} color={ink.oxygen} gap={3.6} />
          <text x={22} y={-43} fill={ink.oxygen} fontSize={14} className="chem-text">O</text>
          <line x1={28} y1={-18} x2={48} y2={-10} stroke={ink.nucleophile} strokeWidth={2} />
          <text x={32} y={26} fontSize={14} className="chem-text"><tspan fill={ink.oxygen}>COO</tspan><tspan fill={ink.electrons}>⊖</tspan></text>
          <text x={42} y={45} fill={ink.muted} fontSize={10.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>(unreactive)</text>
        </g>
        <McqArrow x1={368} x2={472} y={78} top="2nd CH₃MgBr" bottom="then H₂O" colored={true} topRole="nucleophile" bottomRole="hydrogen" fontSize={12} />
        <g transform="translate(504, 78)">
          <polyline points="28,-18 0,-12 0,12 28,20" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={28} y1={-18} x2={16} y2={-38} stroke={ink.nucleophile} strokeWidth={2.1} />
          <line x1={28} y1={-18} x2={40} y2={-38} stroke={ink.nucleophile} strokeWidth={2.1} />
          <line x1={28} y1={-18} x2={48} y2={-18} stroke={ink.oxygen} strokeWidth={2} />
          <text x={52} y={-13} fontSize={14.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <text x={32} y={26} fontSize={14.5} className="chem-text"><tspan fill={ink.oxygen}>COO</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
        </g>
      </svg>
    );
  }

  /* ==================== Q70 & Q73: 2,2-Dimethyloxirane (Uncatalyzed vs AlCl3) ==================== */
  if (key === 'q70-prompt' || key === 'q73-prompt') {
    const isAlCl3 = key === 'q73-prompt';
    return (
      <svg viewBox="0 0 490 132" className="block w-full max-w-[490px] h-auto mx-auto select-none">
        <McqSurfaceBg width={490} height={132} />
        <text x={56} y={72} fill={ink.nucleophile} fontSize={17} fontWeight={600} className="chem-text">CH₃MgCl</text>
        <text x={144} y={72} fill={ink.muted} fontSize={18} fontWeight={700}>+</text>
        {/* Exact inverted triangle epoxide with O at bottom and two methyl sticks at top-right */}
        <g transform="translate(174, 52)">
          <line x1={0} y1={0} x2={48} y2={0} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={0} y1={0} x2={20} y2={34} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={48} y1={0} x2={28} y2={34} stroke={ink.carbon} strokeWidth={2.2} />
          <text x={18} y={50} fill={ink.oxygen} fontSize={18} className="chem-text">O</text>
          <line x1={48} y1={0} x2={60} y2={-18} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={48} y1={0} x2={64} y2={12} stroke={ink.carbon} strokeWidth={2.2} />
        </g>
        {isAlCl3 && (
          <text x={250} y={72} fill={ink.electrons} fontSize={17} fontWeight={600} className="chem-text">/ AlCl₃</text>
        )}
        <McqArrow x1={isAlCl3 ? 316 : 264} x2={410} y={66} bottom="then H₂O" colored={colored} bottomRole="hydrogen" />
        <text x={442} y={72} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key.startsWith('q70-opt-') || key.startsWith('q73-opt-')) {
    // Map option letters cleanly
    const is2MeBut2Ol = key === 'q70-opt-a' || key === 'q73-opt-b';
    const isNeopentyl = key === 'q70-opt-b' || key === 'q73-opt-a';
    const is3MeBut1Ol = key === 'q70-opt-c';
    const isTBuOH = key === 'q73-opt-c';
    return (
      <svg viewBox="0 0 190 94" className="block w-full max-w-[178px] h-auto mx-auto select-none">
        {is2MeBut2Ol && (
          <g transform="translate(36, 54)">
            <polyline points="0,8 28,-8 56,8 84,-8" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
            <line x1={0} y1={8} x2={28} y2={-8} stroke={ink.nucleophile} strokeWidth={2.1} />
            <line x1={84} y1={-8} x2={96} y2={-26} stroke={ink.carbon} strokeWidth={2.1} />
            <line x1={84} y1={-8} x2={98} y2={12} stroke={ink.carbon} strokeWidth={2.1} />
            <line x1={84} y1={-8} x2={106} y2={-8} stroke={ink.oxygen} strokeWidth={2} />
            <text x={110} y={-3} fontSize={14} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          </g>
        )}
        {isNeopentyl && (
          <g transform="translate(26, 52)">
            <text x={0} y={14} fontSize={14} className="chem-text"><tspan fill={ink.hydrogen}>H</tspan><tspan fill={ink.oxygen}>O</tspan></text>
            <polyline points="26,8 52,-8 82,-8" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
            <line x1={82} y1={-8} x2={94} y2={-26} stroke={ink.carbon} strokeWidth={2.1} />
            <line x1={82} y1={-8} x2={96} y2={12} stroke={ink.carbon} strokeWidth={2.1} />
            <line x1={82} y1={-8} x2={106} y2={-8} stroke={ink.nucleophile} strokeWidth={2.1} />
          </g>
        )}
        {is3MeBut1Ol && (
          <g transform="translate(24, 54)">
            <polyline points="0,8 24,-8 48,8 72,-8 96,8" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
            <line x1={24} y1={-8} x2={24} y2={-28} stroke={ink.carbon} strokeWidth={2.1} />
            <text x={100} y={13} fontSize={14} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          </g>
        )}
        {isTBuOH && (
          <g transform="translate(82, 48)">
            <line x1={0} y1={0} x2={-24} y2={-16} stroke={ink.carbon} strokeWidth={2.1} />
            <line x1={0} y1={0} x2={-24} y2={16} stroke={ink.carbon} strokeWidth={2.1} />
            <line x1={0} y1={0} x2={0} y2={24} stroke={ink.carbon} strokeWidth={2.1} />
            <line x1={0} y1={0} x2={24} y2={0} stroke={ink.oxygen} strokeWidth={2.1} />
            <text x={28} y={5} fontSize={14} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          </g>
        )}
        {key === 'q70-opt-d' && (
          <text x={95} y={52} textAnchor="middle" fill={ink.muted} fontSize={14} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>No Reaction</text>
        )}
        {key === 'q73-opt-d' && (
          <g transform="translate(46, 52)">
            <polyline points="0,-14 22,0 0,14" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
            <line x1={22} y1={0} x2={46} y2={0} stroke={ink.oxygen} strokeWidth={2.1} />
            <text x={50} y={5} fontSize={14.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.carbon}>CH₃</tspan></text>
          </g>
        )}
      </svg>
    );
  }
  if (key === 'q70-sol' || key === 'q73-sol') {
    const isAlCl3 = key === 'q73-sol';
    return (
      <svg viewBox="0 0 640 144" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={144} />
        <g transform="translate(64, 54)">
          <line x1={0} y1={0} x2={52} y2={0} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={0} y1={0} x2={22} y2={36} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={52} y1={0} x2={30} y2={36} stroke={ink.carbon} strokeWidth={2.2} />
          <text x={20} y={52} fill={ink.oxygen} fontSize={18} className="chem-text">O</text>
          <line x1={52} y1={0} x2={66} y2={-18} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={52} y1={0} x2={68} y2={14} stroke={ink.carbon} strokeWidth={2.2} />
          {isAlCl3 ? (
            <>
              <text x={54} y={-22} fill={ink.electrons} fontSize={12} fontWeight={700}>δ⁺ (3°)</text>
              <text x={12} y={70} fill={ink.electrons} fontSize={12} fontWeight={700}>—AlCl₃</text>
            </>
          ) : (
            <text x={-16} y={-12} fill={ink.nucleophile} fontSize={12} fontWeight={700}>Less hindered (Sₙ2)</text>
          )}
        </g>
        <McqArrow
          x1={194}
          x2={358}
          y={72}
          top={isAlCl3 ? 'CH₃ᵟ⁻ → 3° C (Sₙ1-like)' : 'CH₃ᵟ⁻ → 1° CH₂ (Sₙ2)'}
          bottom="then H₂O"
          colored={true}
          topRole={isAlCl3 ? 'electrons' : 'nucleophile'}
          bottomRole="hydrogen"
          fontSize={12.5}
        />
        {isAlCl3 ? (
          <g transform="translate(410, 74)">
            <text x={0} y={14} fontSize={16} className="chem-text"><tspan fill={ink.hydrogen}>H</tspan><tspan fill={ink.oxygen}>O</tspan></text>
            <polyline points="28,8 58,-8 92,-8" fill="none" stroke={ink.carbon} strokeWidth={2.3} />
            <line x1={92} y1={-8} x2={108} y2={-28} stroke={ink.carbon} strokeWidth={2.3} />
            <line x1={92} y1={-8} x2={110} y2={14} stroke={ink.carbon} strokeWidth={2.3} />
            <line x1={92} y1={-8} x2={124} y2={-8} stroke={ink.nucleophile} strokeWidth={2.4} />
            <text x={128} y={-3} fill={ink.nucleophile} fontSize={15} className="chem-text">CH₃</text>
          </g>
        ) : (
          <g transform="translate(408, 76)">
            <line x1={0} y1={8} x2={34} y2={-8} stroke={ink.nucleophile} strokeWidth={2.4} />
            <polyline points="34,-8 64,8 94,-8" fill="none" stroke={ink.carbon} strokeWidth={2.3} />
            <line x1={94} y1={-8} x2={108} y2={-28} stroke={ink.carbon} strokeWidth={2.3} />
            <line x1={94} y1={-8} x2={110} y2={12} stroke={ink.carbon} strokeWidth={2.3} />
            <line x1={94} y1={-8} x2={122} y2={-8} stroke={ink.oxygen} strokeWidth={2.2} />
            <text x={126} y={-3} fontSize={16} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            <text x={-16} y={24} fill={ink.nucleophile} fontSize={13} className="chem-text">CH₃</text>
          </g>
        )}
      </svg>
    );
  }

  /* ==================== Q4–Q8: Active H Quench ==================== */
  if (key === 'q5-prompt') {
    return (
      <svg viewBox="0 0 460 116" className="block w-full max-w-[460px] h-auto mx-auto select-none">
        <McqSurfaceBg width={460} height={116} />
        <text x={96} y={64} textAnchor="middle" fill={ink.nucleophile} fontSize={20} fontWeight={600} className="chem-text">CH₃MgBr</text>
        <McqArrow x1={164} x2={296} y={58} top="Substrate (A–D)" colored={colored} topRole="carbon" />
        <text x={378} y={64} textAnchor="middle" fill={ink.hydrogen} fontSize={18} fontWeight={600} className="chem-text">CH₄↑ + Salt ?</text>
      </svg>
    );
  }
  if (key === 'q5-sol') {
    return (
      <svg viewBox="0 0 640 132" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={132} />
        <text x={320} y={32} textAnchor="middle" fill={ink.carbon} fontSize={13} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
          Active Hydrogen Rule: CH₃ᵟ⁻ abstracts any H attached to O, N, or S
        </text>
        <g transform="translate(40, 68)" fontSize={14.5} className="chem-text">
          <text x={0} y={0}><tspan fill={ink.nitrogen}>R—NH—</tspan><tspan fill={ink.hydrogen} fontWeight={700}>H</tspan><tspan fill={ink.nitrogen}> → CH₄↑ ✓</tspan></text>
          <text x={210} y={0}><tspan fill={ink.nitrogen}>R₂N—</tspan><tspan fill={ink.hydrogen} fontWeight={700}>H</tspan><tspan fill={ink.nitrogen}> → CH₄↑ ✓</tspan></text>
          <text x={420} y={0}><tspan fill={ink.nitrogen}>R—S—</tspan><tspan fill={ink.hydrogen} fontWeight={700}>H</tspan><tspan fill={ink.nitrogen}> → CH₄↑ ✓</tspan></text>
        </g>
        <text x={320} y={108} textAnchor="middle" fill={ink.oxygen} fontSize={13.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
          R₃N has NO N—H bond → No CH₄ evolved (lone pair only coordinates Mg²⁺)
        </text>
      </svg>
    );
  }

  /* ==================== Q9: Acidic C–H Compounds ==================== */
  if (key === 'q9-prompt') {
    return (
      <svg viewBox="0 0 460 112" className="block w-full max-w-[460px] h-auto mx-auto select-none">
        <McqSurfaceBg width={460} height={112} />
        <text x={96} y={62} textAnchor="middle" fill={ink.nucleophile} fontSize={20} fontWeight={600} className="chem-text">CH₃MgBr</text>
        <McqArrow x1={164} x2={296} y={56} top="Active C—H ?" colored={colored} topRole="hydrogen" />
        <text x={378} y={62} textAnchor="middle" fill={ink.hydrogen} fontSize={18} fontWeight={600} className="chem-text">CH₄↑ + Carbanion</text>
      </svg>
    );
  }
  if (key.startsWith('q9-opt-')) {
    return (
      <svg viewBox="0 0 180 96" className="block w-full max-w-[168px] h-auto mx-auto select-none">
        {key === 'q9-opt-a' && (
          <g transform="translate(36, 66)">
            <polyline points="0,6 26,-10 52,6 78,-10 104,6" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
            <VDoubleBond x={26} y1={-12} y2={-34} color={ink.oxygen} gap={3.6} />
            <text x={20} y={-38} fill={ink.oxygen} fontSize={14} className="chem-text">O</text>
            <VDoubleBond x={78} y1={-12} y2={-34} color={ink.oxygen} gap={3.6} />
            <text x={72} y={-38} fill={ink.oxygen} fontSize={14} className="chem-text">O</text>
          </g>
        )}
        {key === 'q9-opt-b' && (
          <g transform="translate(34, 56)">
            <polyline points="0,8 28,-10 56,8 84,-10 112,8" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
            <line x1={3} y1={13} x2={28} y2={-4} stroke={ink.carbon} strokeWidth={1.9} />
            <line x1={84} y1={-4} x2={109} y2={13} stroke={ink.carbon} strokeWidth={1.9} />
          </g>
        )}
        {key === 'q9-opt-c' && (
          <g transform="translate(90, 50)">
            {/* Exact slide orientation: cyclopentadiene pointing down */}
            <polygon points="-22,-22 22,-22 28,6 0,26 -28,6" fill="none" stroke={ink.carbon} strokeWidth={2.1} strokeLinejoin="round" />
            <line x1={-18} y1={-15} x2={-22} y2={4} stroke={ink.carbon} strokeWidth={1.9} />
            <line x1={18} y1={-15} x2={22} y2={4} stroke={ink.carbon} strokeWidth={1.9} />
          </g>
        )}
        {key === 'q9-opt-d' && (
          <g transform="translate(90, 54)">
            <text x={0} y={0} textAnchor="middle" fill={ink.carbon} fontSize={17} className="chem-text">
              R—<tspan fill={ink.oxygen}>O</tspan>—R
            </text>
          </g>
        )}
      </svg>
    );
  }
  if (key === 'q9-sol') {
    return (
      <svg viewBox="0 0 640 138" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={138} />
        <g transform="translate(54, 72)">
          <polyline points="0,6 24,-10 48,6 72,-10 96,6" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <VDoubleBond x={24} y1={-12} y2={-34} color={ink.oxygen} gap={3.6} />
          <text x={18} y={-38} fill={ink.oxygen} fontSize={14} className="chem-text">O</text>
          <VDoubleBond x={72} y1={-12} y2={-34} color={ink.oxygen} gap={3.6} />
          <text x={66} y={-38} fill={ink.oxygen} fontSize={14} className="chem-text">O</text>
          <text x={48} y={24} textAnchor="middle" fill={ink.nitrogen} fontSize={11.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>pKₐ ≈ 9 → CH₄↑ ✓</text>
        </g>
        <g transform="translate(274, 62)">
          <polygon points="-20,-20 20,-20 26,6 0,24 -26,6" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={-16} y1={-14} x2={-20} y2={4} stroke={ink.carbon} strokeWidth={1.9} />
          <line x1={16} y1={-14} x2={20} y2={4} stroke={ink.carbon} strokeWidth={1.9} />
          <text x={0} y={42} textAnchor="middle" fill={ink.nitrogen} fontSize={11.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>6π Cp⁻ (pKₐ ≈ 16) → CH₄↑ ✓</text>
        </g>
        <g transform="translate(462, 68)">
          <polyline points="0,8 22,-8 44,8 66,-8 88,8" fill="none" stroke={ink.muted} strokeWidth={2} />
          <line x1={3} y1={12} x2={22} y2={-2} stroke={ink.muted} strokeWidth={1.8} />
          <line x1={66} y1={-2} x2={85} y2={12} stroke={ink.muted} strokeWidth={1.8} />
          <text x={44} y={32} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>pKₐ ≈ 43 → No Rxn ✕</text>
        </g>
      </svg>
    );
  }

  /* ==================== Q21: 4-Acetylbenzonitrile + Excess CH3MgBr ==================== */
  if (key === 'q21-prompt') {
    return (
      <svg viewBox="0 0 460 184" className="block w-full max-w-[460px] h-auto mx-auto select-none">
        <McqSurfaceBg width={460} height={184} />
        <g transform="translate(120, 92)">
          <HexRing cx={0} cy={0} r={28} aromatic color={ink.carbon} />
          {/* Top CN */}
          <line x1={0} y1={-28} x2={0} y2={-50} stroke={ink.carbon} strokeWidth={2.2} />
          <text x={-10} y={-54} fill={ink.nitrogen} fontSize={17} className="chem-text">CN</text>
          {/* Bottom acetyl with =O down-left and Me down-right */}
          <line x1={0} y1={28} x2={0} y2={50} stroke={ink.carbon} strokeWidth={2.2} />
          <g stroke={ink.oxygen} strokeWidth={2}>
            <line x1={-1} y1={48} x2={-22} y2={62} />
            <line x1={2} y1={52} x2={-19} y2={66} />
          </g>
          <text x={-36} y={74} fill={ink.oxygen} fontSize={17} className="chem-text">O</text>
          <line x1={0} y1={50} x2={24} y2={64} stroke={ink.carbon} strokeWidth={2.2} />
        </g>
        <McqArrow x1={194} x2={346} y={92} top="(1) Excess CH₃MgBr" bottom="(2) H₂O" colored={colored} topRole="nucleophile" bottomRole="hydrogen" />
        <text x={384} y={98} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key.startsWith('q21-opt-')) {
    return (
      <svg viewBox="0 0 180 144" className="block w-full max-w-[164px] h-auto mx-auto select-none">
        <g transform="translate(90, 72)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} strokeWidth={1.9} />
          {/* Top group */}
          {key === 'q21-opt-a' && (
            <>
              <line x1={0} y1={-22} x2={0} y2={-38} stroke={ink.carbon} strokeWidth={1.9} />
              <g stroke={ink.oxygen} strokeWidth={1.8}>
                <line x1={-1} y1={-36} x2={-18} y2={-48} />
                <line x1={2} y1={-40} x2={-15} y2={-52} />
              </g>
              <text x={-30} y={-48} fill={ink.oxygen} fontSize={13} className="chem-text">O</text>
              <line x1={0} y1={-38} x2={20} y2={-50} stroke={ink.nucleophile} strokeWidth={1.9} />
            </>
          )}
          {key === 'q21-opt-b' && (
            <>
              <line x1={0} y1={-22} x2={0} y2={-38} stroke={ink.carbon} strokeWidth={1.9} />
              <line x1={0} y1={-38} x2={-16} y2={-50} stroke={ink.nucleophile} strokeWidth={1.9} />
              <line x1={0} y1={-38} x2={16} y2={-50} stroke={ink.nucleophile} strokeWidth={1.9} />
              <text x={18} y={-46} fontSize={12.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            </>
          )}
          {key === 'q21-opt-c' && (
            <>
              <line x1={0} y1={-22} x2={0} y2={-40} stroke={ink.carbon} strokeWidth={1.9} />
              <text x={-9} y={-44} fill={ink.nitrogen} fontSize={13.5} className="chem-text">CN</text>
            </>
          )}
          {key === 'q21-opt-d' && (
            <>
              <line x1={0} y1={-22} x2={0} y2={-40} stroke={ink.carbon} strokeWidth={1.9} />
              <text x={-22} y={-44} fill={ink.nitrogen} fontSize={12.5} className="chem-text">CH₂NH₂</text>
            </>
          )}
          {/* Bottom group */}
          {key === 'q21-opt-d' ? (
            <>
              <line x1={0} y1={22} x2={0} y2={38} stroke={ink.carbon} strokeWidth={1.9} />
              <line x1={0} y1={38} x2={-16} y2={50} stroke={ink.oxygen} strokeWidth={1.9} />
              <text x={-36} y={58} fontSize={12.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
              <line x1={0} y1={38} x2={18} y2={50} stroke={ink.carbon} strokeWidth={1.9} />
            </>
          ) : (
            <>
              <line x1={0} y1={22} x2={0} y2={38} stroke={ink.carbon} strokeWidth={1.9} />
              <line x1={0} y1={38} x2={-18} y2={48} stroke={ink.oxygen} strokeWidth={1.9} />
              <text x={-38} y={56} fontSize={12.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
              <line x1={0} y1={38} x2={18} y2={48} stroke={ink.carbon} strokeWidth={1.9} />
              <line x1={0} y1={38} x2={0} y2={56} stroke={ink.nucleophile} strokeWidth={1.9} />
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'q21-sol') {
    return (
      <svg viewBox="0 0 640 168" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={168} />
        <g transform="translate(88, 84)">
          <HexRing cx={0} cy={0} r={24} aromatic color={ink.carbon} />
          <line x1={0} y1={-24} x2={0} y2={-44} stroke={ink.carbon} strokeWidth={2} />
          <text x={-9} y={-48} fill={ink.nitrogen} fontSize={15} className="chem-text">CN</text>
          <line x1={0} y1={24} x2={0} y2={44} stroke={ink.carbon} strokeWidth={2} />
          <g stroke={ink.oxygen} strokeWidth={1.9}>
            <line x1={-1} y1={42} x2={-18} y2={54} />
            <line x1={2} y1={46} x2={-15} y2={58} />
          </g>
          <text x={-30} y={64} fill={ink.oxygen} fontSize={15} className="chem-text">O</text>
          <line x1={0} y1={44} x2={20} y2={56} stroke={ink.carbon} strokeWidth={2} />
        </g>
        <McqArrow x1={154} x2={278} y={84} top="2 eq CH₃MgBr" bottom="Imine + Alkoxide" colored={true} topRole="nucleophile" bottomRole="nitrogen" fontSize={12} />
        <g transform="translate(332, 84)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
          <line x1={0} y1={-22} x2={0} y2={-38} stroke={ink.carbon} strokeWidth={2} />
          <text x={-26} y={-44} fontSize={13} className="chem-text"><tspan fill={ink.nucleophile}>Me</tspan><tspan fill={ink.carbon}>C=</tspan><tspan fill={ink.nitrogen}>N⊖</tspan></text>
          <line x1={0} y1={22} x2={0} y2={38} stroke={ink.carbon} strokeWidth={2} />
          <text x={-28} y={56} fontSize={13} className="chem-text"><tspan fill={ink.oxygen}>O⊖</tspan><tspan fill={ink.carbon}>C(</tspan><tspan fill={ink.nucleophile}>Me</tspan><tspan fill={ink.carbon}>)₂</tspan></text>
        </g>
        <McqArrow x1={396} x2={480} y={84} top="H₂O" bottom="Hydrolysis" colored={true} topRole="hydrogen" bottomRole="hydrogen" fontSize={12} />
        <g transform="translate(544, 84)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
          <line x1={0} y1={-22} x2={0} y2={-38} stroke={ink.carbon} strokeWidth={2} />
          <g stroke={ink.oxygen} strokeWidth={1.8}>
            <line x1={-1} y1={-36} x2={-18} y2={-48} />
            <line x1={2} y1={-40} x2={-15} y2={-52} />
          </g>
          <text x={-30} y={-48} fill={ink.oxygen} fontSize={14} className="chem-text">O</text>
          <line x1={0} y1={-38} x2={22} y2={-50} stroke={ink.nucleophile} strokeWidth={2} />
          <line x1={0} y1={22} x2={0} y2={38} stroke={ink.carbon} strokeWidth={2} />
          <line x1={0} y1={38} x2={-18} y2={48} stroke={ink.oxygen} strokeWidth={2} />
          <text x={-38} y={58} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <line x1={0} y1={38} x2={18} y2={48} stroke={ink.carbon} strokeWidth={2} />
          <line x1={0} y1={38} x2={0} y2={58} stroke={ink.nucleophile} strokeWidth={2} />
        </g>
      </svg>
    );
  }

  /* ==================== Q28: HO-(CH2)4-Cl + CH3MgBr -> THF ==================== */
  if (key === 'q28-prompt') {
    return (
      <svg viewBox="0 0 500 120" className="block w-full max-w-[500px] h-auto mx-auto select-none">
        <McqSurfaceBg width={500} height={120} />
        <g transform="translate(40, 68)">
          <text x={0} y={8} fontSize={17} className="chem-text"><tspan fill={ink.hydrogen}>H</tspan><tspan fill={ink.oxygen}>O</tspan></text>
          <polyline points="28,0 56,-14 84,0 112,-14 140,0 164,-12" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <text x={168} y={-8} fill={ink.oxygen} fontSize={17} className="chem-text">Cl</text>
        </g>
        <McqArrow x1={250} x2={382} y={60} top="CH₃MgBr" bottom="then H₂O" colored={colored} topRole="nucleophile" bottomRole="hydrogen" />
        <text x={420} y={66} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key.startsWith('q28-opt-')) {
    return (
      <svg viewBox="0 0 180 96" className="block w-full max-w-[168px] h-auto mx-auto select-none">
        {key === 'q28-opt-a' && (
          <g transform="translate(90, 50)">
            <polyline points="-10,20 -26,4 -18,-22 18,-22 26,4 10,20" fill="none" stroke={ink.carbon} strokeWidth={2.1} strokeLinejoin="round" />
            <text x={0} y={28} textAnchor="middle" fill={ink.oxygen} fontSize={17} className="chem-text">O</text>
          </g>
        )}
        {key === 'q28-opt-b' && (
          <g transform="translate(22, 54)">
            <text x={0} y={6} fontSize={13.5} className="chem-text"><tspan fill={ink.hydrogen}>H</tspan><tspan fill={ink.oxygen}>O</tspan></text>
            <polyline points="24,0 44,-12 64,0 84,-12 104,0 124,-12" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <line x1={104} y1={0} x2={124} y2={-12} stroke={ink.nucleophile} strokeWidth={2} />
          </g>
        )}
        {key === 'q28-opt-c' && (
          <g transform="translate(28, 54)">
            <text x={0} y={6} fontSize={13.5} className="chem-text"><tspan fill={ink.hydrogen}>H</tspan><tspan fill={ink.oxygen}>O</tspan></text>
            <polyline points="24,0 48,-12 72,0 96,-12 120,0" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <line x1={96} y1={-6} x2={118} y2={5} stroke={ink.carbon} strokeWidth={1.8} />
          </g>
        )}
        {key === 'q28-opt-d' && (
          <g transform="translate(20, 54)">
            <text x={0} y={6} fontSize={13.5} className="chem-text"><tspan fill={ink.hydrogen}>H</tspan><tspan fill={ink.oxygen}>O</tspan></text>
            <polyline points="24,0 46,-12 68,0 90,-12 112,0" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <text x={115} y={6} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          </g>
        )}
      </svg>
    );
  }
  if (key === 'q28-sol') {
    return (
      <svg viewBox="0 0 640 132" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={132} />
        <g transform="translate(22, 72)">
          <text x={0} y={6} fontSize={15.5} className="chem-text"><tspan fill={ink.hydrogen}>H</tspan><tspan fill={ink.oxygen}>O</tspan></text>
          <polyline points="24,0 48,-12 72,0 96,-12 120,0 140,-10" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <text x={144} y={-6} fill={ink.oxygen} fontSize={15.5} className="chem-text">Cl</text>
        </g>
        <McqArrow x1={194} x2={292} y={66} top="CH₃MgBr" bottom="−CH₄↑ (AB)" colored={true} topRole="nucleophile" bottomRole="hydrogen" fontSize={12} />
        <g transform="translate(308, 72)">
          <text x={0} y={6} fontSize={15.5} className="chem-text"><tspan fill={ink.electrons}>⊖</tspan><tspan fill={ink.oxygen}>O</tspan></text>
          <polyline points="24,0 46,-12 68,0 90,-12 112,0 130,-10" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <text x={134} y={-6} fill={ink.oxygen} fontSize={15.5} className="chem-text">Cl</text>
          <path d="M 16 -10 Q 74 -44 122 -14" fill="none" stroke={ink.electrons} strokeWidth={1.8} strokeDasharray="4 2" />
        </g>
        <McqArrow x1={474} x2={546} y={66} top="Intra Sₙ2" bottom="−Cl⁻" colored={true} topRole="electrons" bottomRole="oxygen" fontSize={11.5} />
        <g transform="translate(594, 68)">
          <polyline points="-10,18 -24,2 -16,-20 16,-20 24,2 10,18" fill="none" stroke={ink.carbon} strokeWidth={2.2} />
          <text x={0} y={26} textAnchor="middle" fill={ink.oxygen} fontSize={16} className="chem-text">O</text>
          <text x={0} y={44} textAnchor="middle" fill={ink.nitrogen} fontSize={11} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>THF</text>
        </g>
      </svg>
    );
  }

  /* ==================== Q30: Hexasubstituted Benzene (x = 8) ==================== */
  if (key === 'q30-prompt' || key === 'q30-sol') {
    const showBreakdown = key === 'q30-sol';
    return (
      <svg viewBox="0 0 600 212" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={212} />
        <g transform="translate(174, 108)">
          <HexRing cx={0} cy={0} r={30} aromatic color={ink.carbon} />
          {/* Exact clockwise substituents from slide: OH (top), COOH (top-right), COCl (bot-right), CHO (bot), H3COOC (bot-left), HS (top-left) */}
          <line x1={0} y1={-30} x2={0} y2={-50} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={-11} y={-54} fontSize={16} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>

          <line x1={26} y1={-15} x2={46} y2={-26} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={50} y={-24} fontSize={15.5} className="chem-text"><tspan fill={ink.oxygen}>COO</tspan><tspan fill={ink.hydrogen}>H</tspan></text>

          <line x1={26} y1={15} x2={46} y2={26} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={50} y={36} fill={ink.oxygen} fontSize={15.5} className="chem-text">COCl</text>

          <line x1={0} y1={30} x2={0} y2={50} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={-16} y={68} fill={ink.electrons} fontSize={15.5} className="chem-text">CHO</text>

          <line x1={-26} y1={15} x2={-46} y2={26} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={-116} y={36} fontSize={15.5} className="chem-text"><tspan fill={ink.carbon}>H₃C</tspan><tspan fill={ink.oxygen}>OOC</tspan></text>

          <line x1={-26} y1={-15} x2={-46} y2={-26} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={-76} y={-24} fontSize={15.5} className="chem-text"><tspan fill={ink.hydrogen}>H</tspan><tspan fill={ink.oxygen}>S</tspan></text>

          {showBreakdown && (
            <>
              <text x={0} y={-76} textAnchor="middle" fill={ink.hydrogen} fontSize={11.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>1 AB</text>
              <text x={108} y={-25} fill={ink.hydrogen} fontSize={11.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>1 AB</text>
              <text x={98} y={36} fill={ink.nucleophile} fontSize={11.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>2 π*</text>
              <text x={0} y={88} textAnchor="middle" fill={ink.nucleophile} fontSize={11.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>1 π*</text>
              <text x={-136} y={54} fill={ink.nucleophile} fontSize={11.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>2 π*</text>
              <text x={-106} y={-25} fill={ink.hydrogen} fontSize={11.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>1 AB</text>
            </>
          )}
        </g>
        <McqArrow x1={326} x2={448} y={106} top="'x' CH₃MgBr" colored={colored || showBreakdown} topRole="nucleophile" />
        {showBreakdown ? (
          <g transform="translate(468, 92)" style={{ fontFamily: 'var(--font-ui)' }}>
            <text x={0} y={0} fill={ink.hydrogen} fontSize={13} fontWeight={700}>AB = 3 eq</text>
            <text x={0} y={20} fill={ink.nucleophile} fontSize={13} fontWeight={700}>π* = 5 eq</text>
            <text x={0} y={42} fill={ink.carbon} fontSize={14} fontWeight={800}>Total x = 8</text>
          </g>
        ) : (
          <text x={490} y={112} fill={ink.muted} fontSize={19} fontWeight={700} className="chem-text">x = ?</text>
        )}
      </svg>
    );
  }

  /* ==================== Q85: 4-Ethynylbenzoic Acid + 1 mol CH3MgBr ==================== */
  if (key === 'q85-prompt' || key === 'q85-sol') {
    const isSol = key === 'q85-sol';
    return (
      <svg viewBox="0 0 590 176" className="block w-full max-w-[590px] h-auto mx-auto select-none">
        <McqSurfaceBg width={590} height={176} />
        <g transform="translate(114, 86)">
          <HexRing cx={0} cy={0} r={26} aromatic color={ink.carbon} />
          <line x1={0} y1={-26} x2={0} y2={-46} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={-22} y={-50} fontSize={16} className="chem-text"><tspan fill={ink.oxygen}>COO</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <line x1={0} y1={26} x2={0} y2={44} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={-26} y={62} fontSize={16} className="chem-text"><tspan fill={ink.carbon}>C≡C</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <text x={0} y={80} textAnchor="middle" fill={ink.muted} fontSize={11.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>(146 g = 1 mol)</text>
        </g>
        <McqArrow x1={186} x2={326} y={86} top="CH₃MgBr" bottom="1 mole" colored={colored || isSol} topRole="nucleophile" bottomRole="electrons" />
        {isSol ? (
          <g transform="translate(390, 86)">
            <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
            <line x1={0} y1={-22} x2={0} y2={-38} stroke={ink.carbon} strokeWidth={2} />
            <text x={-24} y={-42} fontSize={14} className="chem-text"><tspan fill={ink.oxygen}>COO</tspan><tspan fill={ink.electrons}>⊖</tspan><tspan fill={ink.muted}>MgBr⁺</tspan></text>
            <line x1={0} y1={22} x2={0} y2={36} stroke={ink.carbon} strokeWidth={2} />
            <text x={-22} y={52} fill={ink.carbon} fontSize={14} className="chem-text">C≡CH</text>
            <text x={78} y={6} fill={ink.hydrogen} fontSize={15} fontWeight={700} className="chem-text">+ 1 mol CH₄</text>
            <text x={78} y={24} fill={ink.nitrogen} fontSize={12} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>(22.4 L at STP)</text>
          </g>
        ) : (
          <text x={426} y={91} textAnchor="middle" fill={ink.carbon} fontSize={15} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>Volume of gas ??</text>
        )}
      </svg>
    );
  }

  /* ==================== Q86(b): Isotopic Triol Cross (x_min = 3) ==================== */
  if (key === 'q86b-prompt' || key === 'q86b-sol') {
    const isSol = key === 'q86b-sol';
    return (
      <svg viewBox="0 0 580 170" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={170} />
        {/* Left reactant: exact slide cross orientation */}
        <g transform="translate(116, 86)">
          {/* Top arm: up then right to OH */}
          <polyline points="0,0 0,-40 34,-40" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <text x={38} y={-34} fontSize={16} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          {/* Right arm: right then down to OD */}
          <polyline points="0,0 40,0 40,34" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <text x={30} y={52} fontSize={16} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.electrons}>D</tspan></text>
          {/* Bottom arm: down then left to TO */}
          <polyline points="0,0 0,40 -34,40" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <text x={-64} y={46} fontSize={16} className="chem-text"><tspan fill={ink.nitrogen}>T</tspan><tspan fill={ink.oxygen}>O</tspan></text>
          {/* Left arm: left then up to CH3 */}
          <polyline points="0,0 -40,0 -40,-34" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <text x={-56} y={-40} fill={ink.carbon} fontSize={15} className="chem-text">CH₃</text>
          {isSol && (
            <>
              <text x={68} y={-36} fill={ink.hydrogen} fontSize={11} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>① Fastest</text>
              <text x={58} y={50} fill={ink.electrons} fontSize={11} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>② 2nd</text>
              <text x={-96} y={46} fill={ink.nitrogen} fontSize={11} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>③ 3rd</text>
            </>
          )}
        </g>
        <McqArrow
          x1={222}
          x2={364}
          y={86}
          top={isSol ? '3 mol CH₃MgBr' : 'x_min CH₃MgBr'}
          bottom="then H₂O"
          colored={colored || isSol}
          topRole="nucleophile"
          bottomRole="hydrogen"
        />
        {/* Right product: all three arms OH */}
        <g transform="translate(468, 86)">
          <polyline points="0,0 0,-40 34,-40" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <text x={38} y={-34} fontSize={16} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <polyline points="0,0 40,0 40,34" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <text x={30} y={52} fontSize={16} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <polyline points="0,0 0,40 -34,40" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <text x={-64} y={46} fontSize={16} className="chem-text"><tspan fill={ink.hydrogen}>H</tspan><tspan fill={ink.oxygen}>O</tspan></text>
          <polyline points="0,0 -40,0 -40,-34" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <text x={-56} y={-40} fill={ink.carbon} fontSize={15} className="chem-text">CH₃</text>
        </g>
      </svg>
    );
  }

  return null;
}
