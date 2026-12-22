import React from 'react';
import {
  HexRing,
  McqArrow,
  McqSurfaceBg,
  SolidWedge,
  VDoubleBond,
  getMcqInk,
} from './McqSvgPrimitives';

export function renderVisualPage3B(
  key: string,
  colored: boolean
): React.ReactElement | null {
  const ink = getMcqInk(colored);
  const solInk = getMcqInk(true);

  /* ==================== Q140: CH3-OH + Reagents 1-10 ==================== */
  if (key === 'q140-prompt') {
    return (
      <svg viewBox="0 0 460 116" className="block w-full max-w-[460px] h-auto mx-auto select-none">
        <McqSurfaceBg width={460} height={116} />
        <text x={74} y={64} fontSize={19} className="chem-text">
          <tspan fill={ink.carbon}>CH₃—</tspan>
          <tspan fill={ink.oxygen}>O</tspan>
          <tspan fill={ink.hydrogen}>H</tspan>
        </text>
        <McqArrow x1={186} x2={334} y={58} top="1 — 10" colored={colored} topRole="nucleophile" />
        <text x={374} y={64} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key === 'q140-sol') {
    return (
      <svg viewBox="0 0 640 132" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={132} />
        <g transform="translate(40, 42)" fontSize={16} className="chem-text">
          <text x={0} y={4} fill={solInk.carbon}>CH₃—OH</text>
          <McqArrow x1={102} x2={252} y={0} top="Mild (4–10)" colored={true} topRole="nitrogen" fontSize={12} />
          <text x={270} y={4}>
            <tspan fill={solInk.nitrogen} fontWeight={700}>HCHO</tspan>
            <tspan fill={solInk.muted} fontSize={13}>  (Stops at formaldehyde ✓)</tspan>
          </text>
        </g>
        <g transform="translate(40, 96)" fontSize={16} className="chem-text">
          <text x={0} y={4} fill={solInk.carbon}>CH₃—OH</text>
          <McqArrow x1={102} x2={252} y={0} top="Strong (1–3)" colored={true} topRole="oxygen" fontSize={12} />
          <text x={270} y={4}>
            <tspan fill={solInk.muted}>HCHO → HCOOH → </tspan>
            <tspan fill={solInk.oxygen} fontWeight={700}>CO₂ + H₂O</tspan>
          </text>
        </g>
      </svg>
    );
  }

  /* ==================== Q141 & Q142: Ethanol (1-10) vs. Propan-2-ol (CrO3, acetone) ==================== */
  if (key === 'q141-prompt') {
    return (
      <svg viewBox="0 0 570 144" className="block w-full max-w-[570px] h-auto mx-auto select-none">
        <McqSurfaceBg width={570} height={144} />
        {/* Q141 exact orientation: up-right, down-right to OH */}
        <g transform="translate(42, 42)">
          <text x={0} y={4} fill={ink.muted} fontSize={12} fontWeight={700}>Q141:</text>
          <polyline points="50,6 76,-8 102,6" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <text x={106} y={12} fontSize={16.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <McqArrow x1={164} x2={316} y={2} top="1 — 10" colored={colored} topRole="nucleophile" />
          <text x={346} y={8} fill={ink.muted} fontSize={16} fontWeight={700} className="chem-text">P₁ (1–3) / P₂ (4–10)</text>
        </g>
        {/* Q142 exact orientation: > pointing right to —OH */}
        <g transform="translate(42, 102)">
          <text x={0} y={4} fill={ink.muted} fontSize={12} fontWeight={700}>Q142:</text>
          <polyline points="62,-16 80,2 62,20" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <line x1={80} y1={2} x2={104} y2={2} stroke={ink.oxygen} strokeWidth={2.2} />
          <text x={108} y={8} fontSize={16.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <McqArrow x1={164} x2={316} y={2} top="CrO₃, acetone" bottom="(or 1–10)" colored={colored} topRole="oxygen" bottomRole="muted" fontSize={12} />
          <text x={346} y={8} fill={ink.muted} fontSize={16} fontWeight={700} className="chem-text">Product ?</text>
        </g>
      </svg>
    );
  }
  if (key.startsWith('q141-opt-')) {
    return (
      <svg viewBox="0 0 185 76" className="block w-full max-w-[174px] h-auto mx-auto select-none">
        {key === 'q141-opt-a' && (
          <text x={92} y={44} textAnchor="middle" fill={ink.carbon} fontSize={15} className="chem-text">CH₃—COOH</text>
        )}
        {key === 'q141-opt-b' && (
          <text x={92} y={44} textAnchor="middle" fill={ink.carbon} fontSize={15} className="chem-text">CH₃—CHO</text>
        )}
        {key === 'q141-opt-c' && (
          <g transform="translate(80, 40)">
            <polyline points="-18,-14 0,0 -18,14" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
            <line x1={0} y1={-2.5} x2={22} y2={-2.5} stroke={ink.oxygen} strokeWidth={2} />
            <line x1={0} y1={2.5} x2={22} y2={2.5} stroke={ink.oxygen} strokeWidth={2} />
            <text x={26} y={5} fill={ink.oxygen} fontSize={15} className="chem-text">O</text>
          </g>
        )}
        {key === 'q141-opt-d' && (
          <text x={92} y={44} textAnchor="middle" fill={ink.carbon} fontSize={14} className="chem-text">CH₃CH₂COOH</text>
        )}
      </svg>
    );
  }
  if (key === 'q141-sol') {
    return (
      <svg viewBox="0 0 640 136" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={136} />
        <g transform="translate(36, 44)" fontSize={15.5} className="chem-text">
          <text x={0} y={4} fill={solInk.carbon}>Q141: Et—OH (1°)</text>
          <McqArrow x1={154} x2={252} y={0} top="1–3 / 4–10" colored={true} topRole="nucleophile" fontSize={11.5} />
          <text x={270} y={4}>
            <tspan fill={solInk.oxygen} fontWeight={700}>CH₃COOH (1–3)</tspan>
            <tspan fill={solInk.muted}>   ·   </tspan>
            <tspan fill={solInk.nitrogen} fontWeight={700}>CH₃CHO (4–10)</tspan>
          </text>
        </g>
        <g transform="translate(36, 98)" fontSize={15.5} className="chem-text">
          <text x={0} y={4} fill={solInk.carbon}>Q142: i-Pr—OH (2°)</text>
          <McqArrow x1={154} x2={252} y={0} top="CrO₃/acetone" colored={true} topRole="electrons" fontSize={11.5} />
          <text x={270} y={4}>
            <tspan fill={solInk.electrons} fontWeight={700}>(CH₃)₂C=O</tspan>
            <tspan fill={solInk.muted} fontSize={13}>  (Acetone for all 1–10 ✓)</tspan>
          </text>
        </g>
      </svg>
    );
  }

  /* ==================== Q143: tert-Butanol + Reagents 1-10 ==================== */
  if (key === 'q143-prompt') {
    return (
      <svg viewBox="0 0 460 132" className="block w-full max-w-[460px] h-auto mx-auto select-none">
        <McqSurfaceBg width={460} height={132} />
        {/* Exact Slide 82 Q143 orientation: 3 methyl sticks left, horizontal bond right to OH */}
        <g transform="translate(110, 66)">
          <line x1={0} y1={0} x2={-26} y2={0} stroke={ink.carbon} strokeWidth={2.3} />
          <line x1={0} y1={0} x2={-16} y2={-26} stroke={ink.carbon} strokeWidth={2.3} />
          <line x1={0} y1={0} x2={-16} y2={26} stroke={ink.carbon} strokeWidth={2.3} />
          <line x1={0} y1={0} x2={28} y2={0} stroke={ink.oxygen} strokeWidth={2.3} />
          <text x={32} y={6} fontSize={17.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
        </g>
        <McqArrow x1={194} x2={334} y={66} top="1 — 10" colored={colored} topRole="nucleophile" />
        <text x={376} y={72} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key === 'q143-opt-b' || key === 'q143-opt-c') {
    return (
      <svg viewBox="0 0 185 82" className="block w-full max-w-[174px] h-auto mx-auto select-none">
        {key === 'q143-opt-b' && (
          <g transform="translate(92, 48)">
            <polyline points="-22,12 0,-2 22,12" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
            <VDoubleBond x={0} y1={-4} y2={-26} color={ink.electrons} gap={3.8} />
          </g>
        )}
        {key === 'q143-opt-c' && (
          <g transform="translate(64, 48)">
            <polyline points="-18,10 0,-2 18,10" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <VDoubleBond x={0} y1={-4} y2={-24} color={ink.oxygen} gap={3.6} />
            <text x={-5} y={-28} fill={ink.oxygen} fontSize={13} className="chem-text">O</text>
            <text x={30} y={6} fill={ink.oxygen} fontSize={14} className="chem-text">+ CO₂</text>
          </g>
        )}
      </svg>
    );
  }
  if (key === 'q143-sol') {
    return (
      <svg viewBox="0 0 640 156" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={156} />
        <g transform="translate(32, 36)" fontSize={14.5} className="chem-text">
          <text x={0} y={4} fill={solInk.carbon}>Mild (4–9):</text>
          <McqArrow x1={116} x2={220} y={0} top="no α-H" colored={true} topRole="muted" fontSize={11.5} />
          <text x={238} y={4} fill={solInk.muted} fontWeight={700}>No Reaction</text>
        </g>
        <g transform="translate(32, 82)" fontSize={14.5} className="chem-text">
          <text x={0} y={4} fill={solInk.nitrogen}>Cu, 300 °C (10):</text>
          <McqArrow x1={146} x2={236} y={0} top="−H₂O" colored={true} topRole="oxygen" fontSize={11.5} />
          <text x={252} y={4} fill={solInk.nitrogen} fontWeight={700}>(CH₃)₂C=CH₂  (Dehydration!)</text>
        </g>
        <g transform="translate(32, 126)" fontSize={14.5} className="chem-text">
          <text x={0} y={4} fill={solInk.oxygen}>Strong H⁺ (1–3):</text>
          <McqArrow x1={146} x2={236} y={0} top="−H₂O, [O]" colored={true} topRole="oxygen" fontSize={11.5} />
          <text x={252} y={4} fill={solInk.oxygen} fontWeight={700}>(CH₃)₂C=O  +  CO₂</text>
        </g>
      </svg>
    );
  }

  /* ==================== Q144: Multifunctional Aromatic Triol (Slide 82 exact) ==================== */
  if (key === 'q144-prompt') {
    return (
      <svg viewBox="0 0 490 194" className="block w-full max-w-[490px] h-auto mx-auto select-none">
        <McqSurfaceBg width={490} height={194} />
        {/* Exact Slide 82 Q144 orientation: pointy-top benzene, top OH, lower-left CH(OH)CH3, lower-right CH2OH */}
        <g transform="translate(132, 96)">
          <HexRing cx={0} cy={0} r={28} aromatic color={ink.carbon} strokeWidth={2.2} />
          {/* Top phenolic OH */}
          <line x1={0} y1={-28} x2={0} y2={-52} stroke={ink.oxygen} strokeWidth={2.2} />
          <text x={-10} y={-57} fontSize={16.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          {/* Lower-left 2° alcohol: bond down-left to CH, methyl up-left, OH straight down */}
          <line x1={-24.2} y1={14} x2={-48} y2={28} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={-48} y1={28} x2={-72} y2={14} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={-48} y1={28} x2={-48} y2={54} stroke={ink.oxygen} strokeWidth={2.2} />
          <text x={-58} y={71} fontSize={16.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          {/* Lower-right 1° alcohol: bond down-right to CH2, up-right to OH */}
          <polyline points="24.2,14 48,28 70,15" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <text x={73} y={19} fontSize={16.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
        </g>
        <McqArrow x1={256} x2={382} y={96} top="1 — 10" colored={colored} topRole="nucleophile" />
        <text x={422} y={102} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key.startsWith('q144-opt-')) {
    return (
      <svg viewBox="0 0 210 144" className="block w-full max-w-[192px] h-auto mx-auto select-none">
        <g transform="translate(100, 74)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} strokeWidth={1.9} />
          {/* Top substituent */}
          {key === 'q144-opt-c' ? (
            <>
              <VDoubleBond x={0} y1={-20} y2={-38} color={ink.oxygen} gap={3.4} />
              <text x={-6} y={-42} fill={ink.oxygen} fontSize={12.5} className="chem-text">O</text>
            </>
          ) : (
            <>
              <line x1={0} y1={-20} x2={0} y2={-38} stroke={ink.oxygen} strokeWidth={1.9} />
              <text x={-9} y={-42} fontSize={12.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            </>
          )}
          {/* Lower-left substituent */}
          <line x1={-17.3} y1={10} x2={-35} y2={20} stroke={ink.carbon} strokeWidth={1.9} />
          <line x1={-35} y1={20} x2={-52} y2={10} stroke={ink.carbon} strokeWidth={1.9} />
          {key === 'q144-opt-d' ? (
            <>
              <line x1={-35} y1={20} x2={-35} y2={38} stroke={ink.oxygen} strokeWidth={1.9} />
              <text x={-44} y={51} fontSize={12} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            </>
          ) : (
            <>
              <VDoubleBond x={-35} y1={21} y2={39} color={ink.oxygen} gap={3.4} />
              <text x={-40} y={52} fill={ink.oxygen} fontSize={12.5} className="chem-text">O</text>
            </>
          )}
          {/* Lower-right substituent */}
          <line x1={17.3} y1={10} x2={34} y2={20} stroke={ink.carbon} strokeWidth={1.9} />
          {key === 'q144-opt-a' ? (
            <text x={36} y={26} fill={ink.oxygen} fontSize={12.5} className="chem-text">COOH</text>
          ) : (
            <text x={36} y={26} fill={ink.oxygen} fontSize={12.5} className="chem-text">CHO</text>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'q144-sol') {
    return (
      <svg viewBox="0 0 640 184" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={184} />
        <line x1={320} y1={16} x2={320} y2={168} stroke="var(--mcq-divider, #CBD6E6)" strokeWidth={1.5} strokeDasharray="5 5" />
        {/* Left: Strong (1-3) */}
        <g transform="translate(152, 92)">
          <text x={0} y={-68} textAnchor="middle" fill={solInk.oxygen} fontSize={12.5} fontWeight={700}>Strong (1–3)</text>
          <HexRing cx={0} cy={0} r={22} aromatic color={solInk.carbon} />
          <line x1={0} y1={-22} x2={0} y2={-40} stroke={solInk.oxygen} strokeWidth={2} />
          <text x={-10} y={-44} fontSize={13.5} className="chem-text"><tspan fill={solInk.oxygen}>O</tspan><tspan fill={solInk.hydrogen}>H</tspan></text>
          <line x1={-19} y1={11} x2={-38} y2={22} stroke={solInk.carbon} strokeWidth={2} />
          <line x1={-38} y1={22} x2={-58} y2={11} stroke={solInk.carbon} strokeWidth={2} />
          <VDoubleBond x={-38} y1={23} y2={42} color={solInk.oxygen} gap={3.5} />
          <text x={-43} y={56} fill={solInk.oxygen} fontSize={13.5} className="chem-text">O</text>
          <line x1={19} y1={11} x2={38} y2={22} stroke={solInk.carbon} strokeWidth={2} />
          <text x={41} y={28} fill={solInk.oxygen} fontSize={14} fontWeight={700} className="chem-text">COOH</text>
          <text x={0} y={76} textAnchor="middle" fill={solInk.muted} fontSize={11.5} fontWeight={600}>1° → COOH, 2° → Ketone, Phenol intact</text>
        </g>
        {/* Right: Mild (4-10) */}
        <g transform="translate(474, 92)">
          <text x={0} y={-68} textAnchor="middle" fill={solInk.nitrogen} fontSize={12.5} fontWeight={700}>Mild (4–10)</text>
          <HexRing cx={0} cy={0} r={22} aromatic color={solInk.carbon} />
          <line x1={0} y1={-22} x2={0} y2={-40} stroke={solInk.oxygen} strokeWidth={2} />
          <text x={-10} y={-44} fontSize={13.5} className="chem-text"><tspan fill={solInk.oxygen}>O</tspan><tspan fill={solInk.hydrogen}>H</tspan></text>
          <line x1={-19} y1={11} x2={-38} y2={22} stroke={solInk.carbon} strokeWidth={2} />
          <line x1={-38} y1={22} x2={-58} y2={11} stroke={solInk.carbon} strokeWidth={2} />
          <VDoubleBond x={-38} y1={23} y2={42} color={solInk.oxygen} gap={3.5} />
          <text x={-43} y={56} fill={solInk.oxygen} fontSize={13.5} className="chem-text">O</text>
          <line x1={19} y1={11} x2={38} y2={22} stroke={solInk.carbon} strokeWidth={2} />
          <text x={41} y={28} fill={solInk.nitrogen} fontSize={14} fontWeight={700} className="chem-text">CHO</text>
          <text x={0} y={76} textAnchor="middle" fill={solInk.muted} fontSize={11.5} fontWeight={600}>1° → CHO, 2° → Ketone, Phenol intact</text>
        </g>
      </svg>
    );
  }

  /* ==================== Q145: Stereochemical Cyclohexanol + 1-10 (Slide 82 exact) ==================== */
  if (key === 'q145-prompt') {
    return (
      <svg viewBox="0 0 490 176" className="block w-full max-w-[490px] h-auto mx-auto select-none">
        <McqSurfaceBg width={490} height={176} />
        {/* Exact Slide 82 Q145 orientation: pointy-top cyclohexane, top OH, lower-left WEDGE HOH2C, lower-right WEDGE CHO */}
        <g transform="translate(142, 92)">
          <HexRing cx={0} cy={0} r={28} color={ink.carbon} strokeWidth={2.2} />
          <line x1={0} y1={-28} x2={0} y2={-52} stroke={ink.oxygen} strokeWidth={2.2} />
          <text x={-10} y={-57} fontSize={16.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <SolidWedge x1={-24.2} y1={14} x2={-48} y2={28} halfWidth={4.2} color={ink.carbon} />
          <text x={-108} y={38} fontSize={16} className="chem-text">
            <tspan fill={ink.hydrogen}>H</tspan>
            <tspan fill={ink.oxygen}>O</tspan>
            <tspan fill={ink.carbon}>H₂C</tspan>
          </text>
          <SolidWedge x1={24.2} y1={14} x2={48} y2={28} halfWidth={4.2} color={ink.carbon} />
          <text x={52} y={38} fill={ink.oxygen} fontSize={16} className="chem-text">CHO</text>
        </g>
        <McqArrow x1={258} x2={382} y={92} top="1 — 10" colored={colored} topRole="nucleophile" />
        <text x={422} y={98} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key === 'q145-opt-a' || key === 'q145-opt-b') {
    const groupText = key === 'q145-opt-a' ? 'COOH' : 'CHO';
    const leftText = key === 'q145-opt-a' ? 'HOOC' : 'OHC';
    return (
      <svg viewBox="0 0 215 130" className="block w-full max-w-[196px] h-auto mx-auto select-none">
        <g transform="translate(107, 72)">
          <HexRing cx={0} cy={0} r={20} color={ink.carbon} strokeWidth={1.9} />
          <VDoubleBond x={0} y1={-20} y2={-38} color={ink.oxygen} gap={3.4} />
          <text x={-5} y={-42} fill={ink.oxygen} fontSize={13} className="chem-text">O</text>
          <SolidWedge x1={-17.3} y1={10} x2={-36} y2={21} halfWidth={3.5} color={ink.carbon} />
          <text x={-78} y={29} fill={ink.oxygen} fontSize={12.5} className="chem-text">{leftText}</text>
          <SolidWedge x1={17.3} y1={10} x2={36} y2={21} halfWidth={3.5} color={ink.carbon} />
          <text x={39} y={29} fill={ink.oxygen} fontSize={12.5} className="chem-text">{groupText}</text>
        </g>
      </svg>
    );
  }
  if (key === 'q145-sol') {
    return (
      <svg viewBox="0 0 640 176" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={176} />
        <line x1={320} y1={16} x2={320} y2={160} stroke="var(--mcq-divider, #CBD6E6)" strokeWidth={1.5} strokeDasharray="5 5" />
        {/* Strong 1-3: meso diacid */}
        <g transform="translate(160, 92)">
          <text x={0} y={-66} textAnchor="middle" fill={solInk.oxygen} fontSize={12.5} fontWeight={700}>Strong (1–3) → Meso (Achiral)</text>
          <HexRing cx={0} cy={0} r={22} color={solInk.carbon} />
          <VDoubleBond x={0} y1={-22} y2={-42} color={solInk.oxygen} gap={3.6} />
          <text x={-6} y={-46} fill={solInk.oxygen} fontSize={14} className="chem-text">O</text>
          {/* Vertical plane of symmetry */}
          <line x1={0} y1={-56} x2={0} y2={42} stroke={solInk.electrons} strokeWidth={1.3} strokeDasharray="3 3" />
          <SolidWedge x1={-19} y1={11} x2={-40} y2={23} halfWidth={3.8} color={solInk.carbon} />
          <text x={-88} y={31} fill={solInk.oxygen} fontSize={13.5} fontWeight={700} className="chem-text">HOOC</text>
          <SolidWedge x1={19} y1={11} x2={40} y2={23} halfWidth={3.8} color={solInk.carbon} />
          <text x={44} y={31} fill={solInk.oxygen} fontSize={13.5} fontWeight={700} className="chem-text">COOH</text>
          <text x={0} y={66} textAnchor="middle" fill={solInk.electrons} fontSize={11.5} fontWeight={700}>Plane of symmetry σ</text>
        </g>
        {/* Mild 4-10: meso dialdehyde */}
        <g transform="translate(480, 92)">
          <text x={0} y={-66} textAnchor="middle" fill={solInk.nitrogen} fontSize={12.5} fontWeight={700}>Mild (4–10) → Meso (Achiral)</text>
          <HexRing cx={0} cy={0} r={22} color={solInk.carbon} />
          <VDoubleBond x={0} y1={-22} y2={-42} color={solInk.oxygen} gap={3.6} />
          <text x={-6} y={-46} fill={solInk.oxygen} fontSize={14} className="chem-text">O</text>
          <line x1={0} y1={-56} x2={0} y2={42} stroke={solInk.electrons} strokeWidth={1.3} strokeDasharray="3 3" />
          <SolidWedge x1={-19} y1={11} x2={-40} y2={23} halfWidth={3.8} color={solInk.carbon} />
          <text x={-78} y={31} fill={solInk.nitrogen} fontSize={13.5} fontWeight={700} className="chem-text">OHC</text>
          <SolidWedge x1={19} y1={11} x2={40} y2={23} halfWidth={3.8} color={solInk.carbon} />
          <text x={44} y={31} fill={solInk.nitrogen} fontSize={13.5} fontWeight={700} className="chem-text">CHO</text>
          <text x={0} y={66} textAnchor="middle" fill={solInk.electrons} fontSize={11.5} fontWeight={700}>Plane of symmetry σ</text>
        </g>
      </svg>
    );
  }

  /* ==================== Q146: Butan-2-ol + Cu, 573 K ==================== */
  if (key === 'q146-prompt') {
    return (
      <svg viewBox="0 0 460 132" className="block w-full max-w-[460px] h-auto mx-auto select-none">
        <McqSurfaceBg width={460} height={132} />
        {/* Exact Slide 82 Q146 orientation: Me down-left, OH straight UP on C2, down-right, up-right */}
        <g transform="translate(106, 78)">
          <polyline points="-26,14 0,-2 26,14 52,-2" fill="none" stroke={ink.carbon} strokeWidth={2.3} strokeLinejoin="round" />
          <line x1={0} y1={-2} x2={0} y2={-28} stroke={ink.oxygen} strokeWidth={2.3} />
          <text x={-10} y={-33} fontSize={17} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
        </g>
        <McqArrow x1={192} x2={334} y={70} top="Cu, 573 K" colored={colored} topRole="nucleophile" />
        <text x={376} y={76} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key.startsWith('q146-opt-')) {
    return (
      <svg viewBox="0 0 185 88" className="block w-full max-w-[174px] h-auto mx-auto select-none">
        {key === 'q146-opt-a' && (
          <g transform="translate(76, 56)">
            <polyline points="-22,12 0,-2 22,12 44,-2" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
            <VDoubleBond x={0} y1={-4} y2={-26} color={ink.oxygen} gap={3.6} />
            <text x={-6} y={-30} fill={ink.oxygen} fontSize={14} className="chem-text">O</text>
          </g>
        )}
        {key === 'q146-opt-b' && (
          <g transform="translate(72, 48)">
            <polyline points="-22,10 0,-4 24,10 46,-4" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
            <line x1={2} y1={2} x2={22} y2={14} stroke={ink.electrons} strokeWidth={2} />
          </g>
        )}
        {key === 'q146-opt-c' && (
          <text x={92} y={48} textAnchor="middle" fill={ink.carbon} fontSize={14} className="chem-text">CH₃CH₂CH₂CHO</text>
        )}
        {key === 'q146-opt-d' && (
          <text x={92} y={48} textAnchor="middle" fill={ink.carbon} fontSize={14} className="chem-text">2 CH₃COOH</text>
        )}
      </svg>
    );
  }
  if (key === 'q146-sol') {
    return (
      <svg viewBox="0 0 640 132" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={132} />
        <g transform="translate(88, 76)">
          <polyline points="-24,14 0,-2 24,14 48,-2" fill="none" stroke={solInk.carbon} strokeWidth={2.2} />
          <line x1={0} y1={-2} x2={0} y2={-26} stroke={solInk.oxygen} strokeWidth={2.2} />
          <text x={-10} y={-31} fontSize={15.5} className="chem-text"><tspan fill={solInk.oxygen}>O</tspan><tspan fill={solInk.hydrogen}>H</tspan></text>
          <text x={12} y={36} textAnchor="middle" fill={solInk.muted} fontSize={11.5} fontWeight={700}>2° Alcohol</text>
        </g>
        <McqArrow x1={168} x2={316} y={68} top="Cu, 573 K (300 °C)" bottom="−H₂ (Dehydrogenation)" colored={true} topRole="nucleophile" bottomRole="nitrogen" fontSize={12} />
        <g transform="translate(382, 76)">
          <polyline points="-24,14 0,-2 24,14 48,-2" fill="none" stroke={solInk.carbon} strokeWidth={2.2} />
          <VDoubleBond x={0} y1={-4} y2={-28} color={solInk.oxygen} gap={3.8} />
          <text x={-6} y={-33} fill={solInk.oxygen} fontSize={15.5} className="chem-text">O</text>
          <text x={68} y={6} fill={solInk.hydrogen} fontSize={16} fontWeight={700} className="chem-text">+ H₂↑</text>
          <text x={36} y={36} textAnchor="middle" fill={solInk.nitrogen} fontSize={11.5} fontWeight={700}>Butan-2-one (No dehydration)</text>
        </g>
      </svg>
    );
  }

  /* ==================== Q147: Benzyl Alcohol + PCC (Slide 82 exact) ==================== */
  if (key === 'q147-prompt') {
    return (
      <svg viewBox="0 0 470 150" className="block w-full max-w-[470px] h-auto mx-auto select-none">
        <McqSurfaceBg width={470} height={150} />
        {/* Exact Slide 82 Q147 orientation: pointy-top benzene, upper-right vertex up-right then down-right to OH */}
        <g transform="translate(96, 82)">
          <HexRing cx={0} cy={0} r={28} aromatic color={ink.carbon} strokeWidth={2.2} />
          <polyline points="24.2,-14 50,-28 74,-14" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <text x={78} y={-8} fontSize={17} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
        </g>
        <McqArrow x1={214} x2={346} y={76} top="PCC" bottom="CH₂Cl₂" colored={colored} topRole="nitrogen" bottomRole="muted" />
        <text x={386} y={82} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key.startsWith('q147-opt-')) {
    return (
      <svg viewBox="0 0 185 112" className="block w-full max-w-[170px] h-auto mx-auto select-none">
        <g transform="translate(68, 60)">
          <HexRing cx={0} cy={0} r={21} aromatic color={ink.carbon} strokeWidth={1.9} />
          {key === 'q147-opt-a' && (
            <>
              <line x1={18.2} y1={-10.5} x2={38} y2={-22} stroke={ink.carbon} strokeWidth={1.9} />
              <text x={41} y={-18} fill={ink.oxygen} fontSize={13.5} className="chem-text">CHO</text>
            </>
          )}
          {key === 'q147-opt-b' && (
            <>
              <line x1={18.2} y1={-10.5} x2={38} y2={-22} stroke={ink.carbon} strokeWidth={1.9} />
              <text x={41} y={-18} fill={ink.oxygen} fontSize={13} className="chem-text">COOH</text>
            </>
          )}
          {key === 'q147-opt-c' && (
            <>
              <line x1={18.2} y1={-10.5} x2={38} y2={-22} stroke={ink.carbon} strokeWidth={1.9} />
              <text x={41} y={-18} fill={ink.carbon} fontSize={13.5} className="chem-text">CH₃</text>
            </>
          )}
          {key === 'q147-opt-d' && (
            <>
              <line x1={18.2} y1={-10.5} x2={38} y2={-22} stroke={ink.oxygen} strokeWidth={1.9} />
              <text x={41} y={-18} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'q147-sol') {
    return (
      <svg viewBox="0 0 640 144" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={144} />
        <g transform="translate(88, 78)">
          <HexRing cx={0} cy={0} r={24} aromatic color={solInk.carbon} />
          <polyline points="20.8,-12 44,-24 66,-12" fill="none" stroke={solInk.carbon} strokeWidth={2.2} />
          <text x={70} y={-6} fontSize={16} className="chem-text"><tspan fill={solInk.oxygen}>O</tspan><tspan fill={solInk.hydrogen}>H</tspan></text>
          <text x={24} y={42} textAnchor="middle" fill={solInk.muted} fontSize={11.5} fontWeight={700}>1° Benzylic Alcohol</text>
        </g>
        <McqArrow x1={206} x2={366} y={74} top="PCC / CH₂Cl₂ (Mild)" bottom="Anhydrous: stops at aldehyde" colored={true} topRole="nitrogen" bottomRole="electrons" fontSize={12} />
        <g transform="translate(446, 78)">
          <HexRing cx={0} cy={0} r={24} aromatic color={solInk.carbon} />
          <line x1={20.8} y1={-12} x2={46} y2={-26} stroke={solInk.carbon} strokeWidth={2.2} />
          <text x={50} y={-22} fill={solInk.nitrogen} fontSize={16.5} fontWeight={700} className="chem-text">CHO</text>
          <text x={24} y={42} textAnchor="middle" fill={solInk.nitrogen} fontSize={11.5} fontWeight={700}>Benzaldehyde ✓</text>
        </g>
      </svg>
    );
  }

  return null;
}
