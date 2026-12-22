import React from 'react';
import {
  getMcqInk,
  HDoubleBond,
  HexRing,
  McqArrow,
  McqSurfaceBg,
  VDoubleBond,
} from './McqSvgPrimitives';

export function renderVisualBackfillC(
  visualKey: string,
  colored: boolean
): React.ReactNode | null {
  const ink = getMcqInk(colored);

  /* ==================== Q76–Q78: ZnCl2, CuCl, PbCl4 Transmetallation ==================== */
  if (visualKey === 'q76-prompt' || visualKey === 'q76-sol') {
    const isSol = visualKey === 'q76-sol';
    return (
      <svg viewBox="0 0 600 168" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={168} />
        {[
          { y: 36, q: 'Q76:  CH₃MgCl (xs) + ZnCl₂', eq: '2 eq', p: '(CH₃)₂Zn + 2 MgCl₂' },
          { y: 86, q: 'Q77:  CH₃MgCl (xs) + CuCl', eq: '1 eq', p: 'CH₃Cu + MgCl₂' },
          { y: 136, q: 'Q78:  CH₃MgCl (xs) + PbCl₄', eq: '4 eq', p: '(CH₃)₄Pb + 4 MgCl₂' },
        ].map((row) => (
          <g key={row.q}>
            <text x={34} y={row.y + 5} fill={ink.carbon} fontSize={15.5} className="chem-text">{row.q}</text>
            <McqArrow x1={276} x2={364} y={row.y} top={isSol ? row.eq : undefined} colored={colored || isSol} topRole="nucleophile" fontSize={11.5} />
            <text x={380} y={row.y + 5} fill={isSol ? ink.nitrogen : ink.muted} fontSize={15} fontWeight={isSol ? 700 : 500} className="chem-text">
              {isSol ? row.p : '?'}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  /* ==================== Q80–Q81: PhCl -> PhH & PhD ==================== */
  if (visualKey === 'q80-prompt' || visualKey === 'q80-sol') {
    const isSol = visualKey === 'q80-sol';
    return (
      <svg viewBox="0 0 600 182" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={182} />
        {/* Q80 */}
        <text x={32} y={54} fill={ink.carbon} fontSize={15.5} className="chem-text">Q80:</text>
        <g transform="translate(114, 58)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} strokeWidth={1.9} />
          <line x1={0} y1={-20} x2={0} y2={-35} stroke={ink.oxygen} strokeWidth={2} />
          <text x={-7} y={-39} fill={ink.oxygen} fontSize={13.5} className="chem-text">Cl</text>
        </g>
        <McqArrow
          x1={164}
          x2={330}
          y={54}
          top={isSol ? '(1) Mg / Et₂O' : '??'}
          bottom={isSol ? '(2) H₂O' : undefined}
          colored={colored || isSol}
          topRole="nucleophile"
          bottomRole="hydrogen"
          fontSize={12}
        />
        <g transform="translate(384, 58)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} strokeWidth={1.9} />
          {isSol && <text x={32} y={4} fill={ink.nitrogen} fontSize={12.5} fontWeight={700}>Benzene (C₆H₆)</text>}
        </g>

        {/* Q81 */}
        <text x={32} y={142} fill={ink.carbon} fontSize={15.5} className="chem-text">Q81:</text>
        <g transform="translate(114, 142)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} strokeWidth={1.9} />
          <line x1={0} y1={-20} x2={0} y2={-35} stroke={ink.oxygen} strokeWidth={2} />
          <text x={-7} y={-39} fill={ink.oxygen} fontSize={13.5} className="chem-text">Cl</text>
        </g>
        <McqArrow
          x1={164}
          x2={330}
          y={140}
          top={isSol ? '(1) Mg / Et₂O' : '??'}
          bottom={isSol ? '(2) D₂O' : undefined}
          colored={colored || isSol}
          topRole="nucleophile"
          bottomRole="electrons"
          fontSize={12}
        />
        <g transform="translate(384, 142)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} strokeWidth={1.9} />
          <line x1={17.3} y1={-10} x2={31} y2={-18} stroke={ink.electrons} strokeWidth={2} />
          <text x={34} y={-15} fill={ink.electrons} fontSize={14} className="chem-text">D</text>
          {isSol && <text x={54} y={4} fill={ink.electrons} fontSize={12.5} fontWeight={700}>C₆H₅D</text>}
        </g>
      </svg>
    );
  }

  /* ==================== Q83: Enol-Lactone + 1 eq CH3MgBr -> 3-OH-3-Me-cyclopentanone ==================== */
  if (visualKey === 'q83-prompt' || visualKey === 'q83-sol') {
    const isSol = visualKey === 'q83-sol';
    return (
      <svg viewBox="0 0 600 176" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={176} />
        {/* Exact slide 53 Q83 orientation: 5-ring with vertical left edge, O at right apex, =O UP, =CH2 DOWN */}
        <g transform="translate(106, 90)">
          <polyline points="20,-8 4,-22 -24,-14 -24,14 4,22 20,8" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <text x={17} y={6} fill={ink.oxygen} fontSize={16} className="chem-text">O</text>
          <VDoubleBond x={4} y1={-22} y2={-46} color={ink.oxygen} />
          <text x={-3} y={-51} fill={ink.oxygen} fontSize={16.5} className="chem-text">O</text>
          <VDoubleBond x={4} y1={22} y2={46} color={ink.electrons} />
        </g>
        <McqArrow
          x1={164}
          x2={342}
          y={90}
          top="(1) CH₃MgBr (1 eq)"
          bottom="(2) NH₄Cl"
          colored={colored || isSol}
          topRole="nucleophile"
          bottomRole="hydrogen"
          fontSize={12.5}
        />
        {isSol ? (
          <g transform="translate(434, 92)">
            {/* Exact slide 95 (78) product: 5-ring with OH + Me at top, =O straight down */}
            <polygon points="0,-24 24,-7 15,20 -15,20 -24,-7" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
            <line x1={0} y1={-24} x2={-16} y2={-44} stroke={ink.oxygen} strokeWidth={2.2} />
            <line x1={0} y1={-24} x2={16} y2={-44} stroke={ink.nucleophile} strokeWidth={2.2} />
            <text x={-34} y={-46} fontSize={14.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            <text x={18} y={-44} fill={ink.nucleophile} fontSize={13.5} className="chem-text">CH₃</text>
            <VDoubleBond x={0} y1={20} y2={42} color={ink.oxygen} />
            <text x={-6} y={56} fill={ink.oxygen} fontSize={15} className="chem-text">O</text>
            <text x={44} y={4} fill={ink.nitrogen} fontSize={12} fontWeight={700}>Aldol 5-ring</text>
          </g>
        ) : (
          <text x={386} y={98} fill={ink.muted} fontSize={22} className="chem-text">?</text>
        )}
      </svg>
    );
  }

  if (visualKey.startsWith('q83-opt-')) {
    return (
      <svg viewBox="0 0 240 96" className="block w-full max-w-[240px] h-auto mx-auto select-none">
        <McqSurfaceBg width={240} height={96} />
        {visualKey === 'q83-opt-a' && (
          <g transform="translate(120, 50)">
            <polygon points="0,-18 18,-5 11,16 -11,16 -18,-5" fill="none" stroke={ink.carbon} strokeWidth={1.9} />
            <line x1={0} y1={-18} x2={-12} y2={-32} stroke={ink.oxygen} strokeWidth={1.9} />
            <line x1={0} y1={-18} x2={12} y2={-32} stroke={ink.nucleophile} strokeWidth={1.9} />
            <text x={-30} y={-31} fontSize={12} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            <VDoubleBond x={0} y1={16} y2={31} color={ink.oxygen} gap={3.6} />
            <text x={-5} y={42} fill={ink.oxygen} fontSize={12.5} className="chem-text">O</text>
          </g>
        )}
        {visualKey === 'q83-opt-b' && (
          <g transform="translate(48, 56)">
            <polyline points="0,8 22,-4 44,8 66,-4 88,8 110,-4 132,8" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <VDoubleBond x={22} y1={-4} y2={-22} color={ink.oxygen} gap={3.6} />
            <text x={17} y={-26} fill={ink.oxygen} fontSize={12.5} className="chem-text">O</text>
            <VDoubleBond x={110} y1={-4} y2={-22} color={ink.oxygen} gap={3.6} />
            <text x={105} y={-26} fill={ink.oxygen} fontSize={12.5} className="chem-text">O</text>
          </g>
        )}
        {visualKey === 'q83-opt-c' && (
          <g transform="translate(120, 50)">
            <polyline points="16,-6 3,-18 -20,-12 -20,12 3,18 16,6" fill="none" stroke={ink.carbon} strokeWidth={1.9} />
            <text x={13} y={5} fill={ink.oxygen} fontSize={13.5} className="chem-text">O</text>
            <line x1={3} y1={-18} x2={-8} y2={-32} stroke={ink.nucleophile} strokeWidth={1.9} />
            <line x1={3} y1={-18} x2={16} y2={-31} stroke={ink.oxygen} strokeWidth={1.9} />
            <text x={18} y={-30} fontSize={12} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            <VDoubleBond x={3} y1={18} y2={33} color={ink.electrons} gap={3.6} />
          </g>
        )}
        {visualKey === 'q83-opt-d' && (
          <g transform="translate(120, 50)">
            <HexRing cx={0} cy={0} r={17} color={ink.carbon} strokeWidth={1.9} />
            <VDoubleBond x={0} y1={-17} y2={-31} color={ink.oxygen} gap={3.6} />
            <text x={-5} y={-34} fill={ink.oxygen} fontSize={12.5} className="chem-text">O</text>
            <line x1={0} y1={17} x2={-11} y2={30} stroke={ink.nucleophile} strokeWidth={1.9} />
            <line x1={0} y1={17} x2={11} y2={30} stroke={ink.oxygen} strokeWidth={1.9} />
            <text x={14} y={34} fontSize={12} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          </g>
        )}
      </svg>
    );
  }

  /* ==================== Q86(a): Polyfunctional Bicyclic Molecule (10 moles CH3MgBr) ==================== */
  if (visualKey === 'q86a-prompt' || visualKey === 'q86a-sol') {
    const isSol = visualKey === 'q86a-sol';
    return (
      <svg viewBox="0 0 600 226" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={226} />
        {/* Exact slide 53 Q86(a) orientation: fused upper cyclohexane + lower-right benzene + lower-left cyclic carbonate */}
        <g transform="translate(212, 92)">
          {/* Upper cyclohexane ring */}
          <HexRing cx={0} cy={0} r={26} color={ink.carbon} strokeWidth={2.1} />
          {/* Lower-right benzene ring fused along lower-right edge of upper ring */}
          <HexRing cx={22.5} cy={39} r={26} aromatic color={ink.carbon} strokeWidth={2.1} />

          {/* Upper-left H2N */}
          <line x1={-22.5} y1={-13} x2={-42} y2={-22} stroke={ink.nitrogen} strokeWidth={2} />
          <text x={-76} y={-20} fill={ink.nitrogen} fontSize={14.5} className="chem-text">H₂N</text>
          {isSol && <text x={-96} y={-36} fill={ink.hydrogen} fontSize={11} fontWeight={700}>1 AB</text>}

          {/* Top CHO */}
          <line x1={0} y1={-26} x2={0} y2={-44} stroke={ink.electrons} strokeWidth={2} />
          <text x={-16} y={-49} fill={ink.electrons} fontSize={14.5} className="chem-text">CHO</text>
          {isSol && <text x={-12} y={-65} fill={ink.nucleophile} fontSize={11} fontWeight={700}>1 π*</text>}

          {/* Upper-right SO3H */}
          <line x1={22.5} y1={-13} x2={42} y2={-22} stroke={ink.hydrogen} strokeWidth={2} />
          <text x={45} y={-20} fill={ink.hydrogen} fontSize={14.5} className="chem-text">SO₃H</text>
          {isSol && <text x={88} y={-22} fill={ink.hydrogen} fontSize={11} fontWeight={700}>1 AB</text>}

          {/* Lower-right benzene: COOH upper-right */}
          <line x1={45} y1={26} x2={66} y2={16} stroke={ink.hydrogen} strokeWidth={2} />
          <text x={70} y={20} fill={ink.hydrogen} fontSize={14.5} className="chem-text">COOH</text>
          {isSol && <text x={118} y={20} fill={ink.hydrogen} fontSize={11} fontWeight={700}>1 AB</text>}

          {/* Lower-right benzene: COCl lower-right */}
          <line x1={45} y1={52} x2={66} y2={62} stroke={ink.oxygen} strokeWidth={2} />
          <text x={70} y={68} fill={ink.oxygen} fontSize={14.5} className="chem-text">COCl</text>
          {isSol && <text x={112} y={68} fill={ink.nucleophile} fontSize={11} fontWeight={700}>2 π*</text>}

          {/* Lower-right benzene: HS lower-left */}
          <line x1={0} y1={52} x2={-18} y2={64} stroke={ink.hydrogen} strokeWidth={2} />
          <text x={-42} y={76} fill={ink.hydrogen} fontSize={14.5} className="chem-text">HS</text>
          {isSol && <text x={-36} y={96} fill={ink.hydrogen} fontSize={11} fontWeight={700}>1 AB</text>}

          {/* Lower-left 6-membered cyclic carbonate attached to lower-left vertex (-22.5, 13) */}
          <line x1={-22.5} y1={13} x2={-42} y2={24} stroke={ink.carbon} strokeWidth={2} />
          <g transform="translate(-62, 36)">
            <polyline points="20,-12 2,-22 -14,-13" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <polyline points="20,-12 20,10 6,18" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <text x={-26} y={-6} fill={ink.oxygen} fontSize={13.5} className="chem-text">O</text>
            <text x={-4} y={26} fill={ink.oxygen} fontSize={13.5} className="chem-text">O</text>
            <line x1={-18} y1={2} x2={-18} y2={16} stroke={ink.carbon} strokeWidth={2} />
            <line x1={-18} y1={16} x2={-6} y2={21} stroke={ink.carbon} strokeWidth={2} />
            {/* =O pointing lower-left */}
            <line x1={-19} y1={15} x2={-34} y2={25} stroke={ink.oxygen} strokeWidth={1.9} />
            <line x1={-16} y1={19} x2={-31} y2={29} stroke={ink.oxygen} strokeWidth={1.9} />
            <text x={-46} y={36} fill={ink.oxygen} fontSize={14} className="chem-text">O</text>
            {isSol && <text x={-112} y={56} fill={ink.nucleophile} fontSize={11} fontWeight={700}>3 π* (carbonate)</text>}
          </g>
        </g>

        <McqArrow x1={374} x2={466} y={114} top="'x' CH₃MgBr" colored={colored || isSol} topRole="nucleophile" fontSize={12.5} />
        {isSol ? (
          <g transform="translate(480, 96)">
            <text x={0} y={0} fill={ink.hydrogen} fontSize={13} fontWeight={700}>AB = 4 eq</text>
            <text x={0} y={20} fill={ink.nucleophile} fontSize={13} fontWeight={700}>π* = 6 eq</text>
            <text x={0} y={42} fill={ink.carbon} fontSize={14.5} fontWeight={800}>Total x = 10</text>
          </g>
        ) : (
          <text x={486} y={120} fill={ink.muted} fontSize={18} className="chem-text">x = ?</text>
        )}
      </svg>
    );
  }

  /* ==================== Q87(a): Cyclopentane -> P -> Q ==================== */
  if (visualKey === 'q87a-prompt' || visualKey === 'q87a-sol') {
    const isSol = visualKey === 'q87a-sol';
    return (
      <svg viewBox="0 0 600 176" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={176} />
        {/* Exact slide 54 flat-bottom cyclopentane */}
        <g transform="translate(54, 92)">
          <polygon points="0,-22 22,-6 14,18 -14,18 -22,-6" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
        </g>
        <McqArrow
          x1={92}
          x2={244}
          y={92}
          top2="(1) Br₂/hν  (2) Mg/Et₂O"
          top="(3) CH₃CHO"
          bottom="(4) H₂SO₄, Δ"
          colored={colored || isSol}
          topRole="nucleophile"
          bottomRole="oxygen"
          fontSize={11.5}
        />
        {isSol ? (
          <g transform="translate(284, 92)">
            {/* P = 1-methylcyclohexene */}
            <HexRing cx={0} cy={0} r={20} color={ink.carbon} strokeWidth={2} />
            <line x1={12} y1={-7} x2={12} y2={7} stroke={ink.electrons} strokeWidth={2} />
            <line x1={0} y1={-20} x2={0} y2={-34} stroke={ink.nucleophile} strokeWidth={2} />
            <text x={-5} y={36} fill={ink.nitrogen} fontSize={12} fontWeight={700}>P</text>
          </g>
        ) : (
          <g transform="translate(274, 92)">
            <circle cx={0} cy={0} r={14} fill="none" stroke={ink.oxygen} strokeWidth={2} />
            <text x={0} y={5} textAnchor="middle" fill={ink.oxygen} fontSize={14} fontWeight={700}>P</text>
          </g>
        )}
        <McqArrow
          x1={314}
          x2={474}
          y={92}
          top2="(1) BH₃/THF  (2) H₂O₂/OH⁻"
          top="(3) SOCl₂"
          bottom="(4) EtONa, Δ"
          colored={colored || isSol}
          topRole="nitrogen"
          bottomRole="oxygen"
          fontSize={11.5}
        />
        {isSol ? (
          <g transform="translate(524, 92)">
            {/* Q = 3-methylcyclohexene */}
            <HexRing cx={0} cy={0} r={20} color={ink.carbon} strokeWidth={2} />
            <line x1={12} y1={-7} x2={12} y2={7} stroke={ink.electrons} strokeWidth={2} />
            <line x1={0} y1={20} x2={0} y2={34} stroke={ink.nucleophile} strokeWidth={2} />
            <text x={-5} y={-28} fill={ink.nitrogen} fontSize={12} fontWeight={700}>Q</text>
          </g>
        ) : (
          <g transform="translate(508, 92)">
            <circle cx={0} cy={0} r={14} fill="none" stroke={ink.oxygen} strokeWidth={2} />
            <text x={0} y={5} textAnchor="middle" fill={ink.oxygen} fontSize={14} fontWeight={700}>Q</text>
          </g>
        )}
      </svg>
    );
  }

  if (visualKey.startsWith('q87a-opt-')) {
    const map: Record<string, [string, string]> = {
      'q87a-opt-a': ['1-Me-cyclohexene', '3-Me-cyclohexene'],
      'q87a-opt-b': ['Vinylcyclopentane', '1-Me-cyclohexene'],
      'q87a-opt-c': ['1-Me-cyclohexene', '1-Me-cyclohexene'],
      'q87a-opt-d': ['Ethylidenecyclopentane', 'Methylenecyclohexane'],
    };
    const [p, q] = map[visualKey];
    return (
      <svg viewBox="0 0 240 66" className="block w-full max-w-[240px] h-auto mx-auto select-none">
        <McqSurfaceBg width={240} height={66} />
        <text x={120} y={28} textAnchor="middle" fill={ink.carbon} fontSize={12} className="chem-text">P: {p}</text>
        <text x={120} y={48} textAnchor="middle" fill={ink.nucleophile} fontSize={12} className="chem-text">Q: {q}</text>
      </svg>
    );
  }

  /* ==================== Q87(b): Q -> O3/Zn,H2O (R) and NBS/hv (12 products) ==================== */
  if (visualKey === 'q87b-prompt' || visualKey === 'q87b-sol') {
    const isSol = visualKey === 'q87b-sol';
    return (
      <svg viewBox="0 0 600 166" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={166} />
        <g transform="translate(76, 86)">
          <HexRing cx={0} cy={0} r={24} color={ink.carbon} strokeWidth={2.1} />
          <line x1={15} y1={-9} x2={15} y2={9} stroke={ink.electrons} strokeWidth={2.1} />
          <line x1={0} y1={24} x2={0} y2={42} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={-46} y={6} fill={ink.carbon} fontSize={14} fontWeight={700}>Q:</text>
        </g>
        <line x1={122} y1={86} x2={152} y2={86} stroke={ink.arrow} strokeWidth={2} />
        <line x1={152} y1={46} x2={152} y2={124} stroke={ink.arrow} strokeWidth={2} />
        <McqArrow x1={152} x2={292} y={46} top="O₃ / Zn, H₂O" colored={colored || isSol} topRole="oxygen" fontSize={12.5} />
        <McqArrow x1={152} x2={292} y={124} top="NBS / hν" colored={colored || isSol} topRole="nucleophile" fontSize={12.5} />
        <text x={312} y={52} fill={isSol ? ink.nitrogen : ink.muted} fontSize={14.5} fontWeight={isSol ? 700 : 500} className="chem-text">
          {isSol ? 'R: OHC—CH*(Me)—(CH₂)₃—CHO (R/S)' : 'R = ?'}
        </text>
        <text x={312} y={130} fill={isSol ? ink.electrons : ink.muted} fontSize={14.5} fontWeight={isSol ? 700 : 500} className="chem-text">
          {isSol ? 'Total = 12  (2 + 2 + 4 + 4 via resonance)' : 'Total monobrominated = ?'}
        </text>
      </svg>
    );
  }

  /* ==================== Q92: N-Methylacetamide + LAH or B2H6 ==================== */
  if (visualKey === 'q92-prompt' || visualKey === 'q92-sol') {
    const isSol = visualKey === 'q92-sol';
    return (
      <svg viewBox="0 0 600 154" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={154} />
        {/* Exact slide 55 Q92 orientation */}
        <g transform="translate(64, 92)">
          <polyline points="0,12 24,-4 48,12" fill="none" stroke={ink.carbon} strokeWidth={2.2} />
          <VDoubleBond x={24} y1={-4} y2={-30} color={ink.oxygen} />
          <text x={17} y={-35} fill={ink.oxygen} fontSize={16.5} className="chem-text">O</text>
          <text x={52} y={19} fontSize={16.5} className="chem-text">
            <tspan fill={ink.nitrogen}>NH</tspan>
            <tspan fill={ink.carbon}>—CH₃</tspan>
          </text>
        </g>
        <McqArrow x1={212} x2={346} y={88} top="LAH  or  B₂H₆" bottom="(then H₂O)" colored={colored || isSol} topRole="nucleophile" bottomRole="hydrogen" fontSize={12.5} />
        {isSol ? (
          <g transform="translate(386, 92)">
            <polyline points="0,10 24,-6 48,10" fill="none" stroke={ink.carbon} strokeWidth={2.2} />
            <text x={52} y={16} fontSize={16.5} className="chem-text">
              <tspan fill={ink.nitrogen}>NH</tspan>
              <tspan fill={ink.carbon}>—CH₃</tspan>
            </text>
            <text x={12} y={38} fill={ink.nitrogen} fontSize={12} fontWeight={700}>2° Amine (C=O → CH₂)</text>
          </g>
        ) : (
          <text x={392} y={96} fill={ink.muted} fontSize={22} className="chem-text">?</text>
        )}
      </svg>
    );
  }

  if (visualKey.startsWith('q92-opt-')) {
    const map: Record<string, string> = {
      'q92-opt-a': 'CH₃—CH₂—NH—CH₃',
      'q92-opt-b': 'CH₃CH₂OH + CH₃NH₂',
      'q92-opt-c': 'CH₃—CH₂—NH₂',
      'q92-opt-d': 'CH₃CONHCH₂CH₃',
    };
    return (
      <svg viewBox="0 0 240 64" className="block w-full max-w-[240px] h-auto mx-auto select-none">
        <McqSurfaceBg width={240} height={64} />
        <text x={120} y={38} textAnchor="middle" fill={ink.carbon} fontSize={14} className="chem-text">{map[visualKey]}</text>
      </svg>
    );
  }

  /* ==================== Q93: Benzene 4-step with AgCN + LiAlH4 ==================== */
  if (visualKey === 'q93-prompt' || visualKey === 'q93-sol') {
    const isSol = visualKey === 'q93-sol';
    return (
      <svg viewBox="0 0 600 176" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={176} />
        <g transform="translate(82, 92)">
          <HexRing cx={0} cy={0} r={26} aromatic color={ink.carbon} />
        </g>
        <McqArrow
          x1={134}
          x2={366}
          y={92}
          top2="(1) HCHO / HCl, ZnCl₂"
          top="(2) AgCN"
          bottom="(3) LiAlH₄"
          bottom2="(4) H₂O"
          colored={colored || isSol}
          topRole="nitrogen"
          bottomRole="nucleophile"
          fontSize={12.5}
        />
        {isSol ? (
          <g transform="translate(388, 92)">
            <text x={0} y={6} fontSize={17} fontWeight={700} className="chem-text">
              <tspan fill={ink.carbon}>PhCH₂—</tspan>
              <tspan fill={ink.nitrogen}>NH—CH₃</tspan>
            </text>
            <text x={0} y={28} fill={ink.muted} fontSize={12} fontWeight={600}>
              via PhCH₂Cl → PhCH₂—NC
            </text>
          </g>
        ) : (
          <text x={406} y={98} fill={ink.muted} fontSize={22} className="chem-text">?</text>
        )}
      </svg>
    );
  }

  if (visualKey.startsWith('q93-opt-')) {
    const map: Record<string, string> = {
      'q93-opt-a': 'Ph—CH₂—NH—CH₃',
      'q93-opt-b': 'Ph—CH₂—CH₂—NH₂',
      'q93-opt-c': 'Ph—CH₂—OH',
      'q93-opt-d': 'Ph—NH—CH₃',
    };
    return (
      <svg viewBox="0 0 240 64" className="block w-full max-w-[240px] h-auto mx-auto select-none">
        <McqSurfaceBg width={240} height={64} />
        <text x={120} y={38} textAnchor="middle" fill={ink.carbon} fontSize={14.5} className="chem-text">{map[visualKey]}</text>
      </svg>
    );
  }

  /* ==================== Q94: CH3-CH=NH + SBH/EtOH ==================== */
  if (visualKey === 'q94-prompt' || visualKey === 'q94-sol') {
    const isSol = visualKey === 'q94-sol';
    return (
      <svg viewBox="0 0 600 132" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={132} />
        <text x={58} y={72} fontSize={18} className="chem-text">
          <tspan fill={ink.carbon}>CH₃—CH</tspan>
          <tspan fill={ink.nitrogen}>=NH</tspan>
        </text>
        <McqArrow x1={212} x2={346} y={66} top="SBH (NaBH₄)" bottom="EtOH" colored={colored || isSol} topRole="nucleophile" bottomRole="hydrogen" fontSize={12.5} />
        <text x={372} y={72} fill={isSol ? ink.nitrogen : ink.muted} fontSize={18} fontWeight={isSol ? 700 : 500} className="chem-text">
          {isSol ? 'CH₃—CH₂—NH₂ (1° amine)' : '?'}
        </text>
      </svg>
    );
  }

  /* ==================== Q95: N-Methylcyclopentanimine + SBH/EtOH ==================== */
  if (visualKey === 'q95-prompt' || visualKey === 'q95-sol') {
    const isSol = visualKey === 'q95-sol';
    return (
      <svg viewBox="0 0 600 148" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={148} />
        {/* Exact slide 55 Q95 orientation: pentagon pointing right with =N-CH3 horizontal */}
        <g transform="translate(88, 76)">
          <polygon points="24,0 6,-22 -20,-14 -20,14 6,22" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <HDoubleBond x1={24} x2={48} y={0} color={ink.nitrogen} />
          <text x={52} y={6} fontSize={16.5} className="chem-text">
            <tspan fill={ink.nitrogen}>N</tspan>
            <tspan fill={ink.carbon}>—CH₃</tspan>
          </text>
        </g>
        <McqArrow x1={226} x2={346} y={76} top="SBH (NaBH₄)" bottom="EtOH" colored={colored || isSol} topRole="nucleophile" bottomRole="hydrogen" fontSize={12.5} />
        {isSol ? (
          <g transform="translate(402, 76)">
            <polygon points="24,0 6,-22 -20,-14 -20,14 6,22" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
            <line x1={24} y1={0} x2={48} y2={0} stroke={ink.nitrogen} strokeWidth={2.2} />
            <text x={52} y={6} fontSize={16.5} className="chem-text">
              <tspan fill={ink.nitrogen}>NH</tspan>
              <tspan fill={ink.carbon}>—CH₃</tspan>
            </text>
          </g>
        ) : (
          <text x={386} y={84} fill={ink.muted} fontSize={22} className="chem-text">?</text>
        )}
      </svg>
    );
  }

  if (visualKey.startsWith('q95-opt-')) {
    return (
      <svg viewBox="0 0 240 84" className="block w-full max-w-[240px] h-auto mx-auto select-none">
        <McqSurfaceBg width={240} height={84} />
        {visualKey === 'q95-opt-a' && (
          <g transform="translate(82, 44)">
            <polygon points="18,0 4,-16 -15,-10 -15,10 4,16" fill="none" stroke={ink.carbon} strokeWidth={1.9} />
            <line x1={18} y1={0} x2={36} y2={0} stroke={ink.nitrogen} strokeWidth={1.9} />
            <text x={40} y={5} fontSize={14} className="chem-text"><tspan fill={ink.nitrogen}>NH</tspan><tspan fill={ink.carbon}>—CH₃</tspan></text>
          </g>
        )}
        {visualKey === 'q95-opt-b' && (
          <g transform="translate(96, 44)">
            <polygon points="18,0 4,-16 -15,-10 -15,10 4,16" fill="none" stroke={ink.carbon} strokeWidth={1.9} />
            <line x1={18} y1={0} x2={36} y2={0} stroke={ink.oxygen} strokeWidth={1.9} />
            <text x={40} y={5} fontSize={14} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          </g>
        )}
        {visualKey === 'q95-opt-c' && (
          <g transform="translate(92, 44)">
            <polygon points="18,0 4,-16 -15,-10 -15,10 4,16" fill="none" stroke={ink.carbon} strokeWidth={1.9} />
            <line x1={18} y1={0} x2={36} y2={0} stroke={ink.nitrogen} strokeWidth={1.9} />
            <text x={40} y={5} fill={ink.nitrogen} fontSize={14} className="chem-text">NH₂</text>
          </g>
        )}
        {visualKey === 'q95-opt-d' && (
          <text x={120} y={48} textAnchor="middle" fill={ink.muted} fontSize={15} fontWeight={700}>No Reaction</text>
        )}
      </svg>
    );
  }

  /* ==================== Q99: Bicyclic Lactone-Aldehyde + DIBAL-H ==================== */
  if (visualKey === 'q99-prompt' || visualKey === 'q99-sol') {
    const isSol = visualKey === 'q99-sol';
    return (
      <svg viewBox="0 0 600 176" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={176} />
        {/* Exact slide 56 Q99 orientation */}
        <g transform="translate(88, 76)">
          <HexRing cx={0} cy={0} r={26} color={ink.carbon} strokeWidth={2.2} />
          {/* Fused 5-membered lactone on right edge (22.5,-13) to (22.5,13) */}
          <line x1={22.5} y1={-13} x2={40} y2={-20} stroke={ink.carbon} strokeWidth={2.2} />
          <text x={42} y={-15} fill={ink.oxygen} fontSize={15.5} className="chem-text">O</text>
          <polyline points="52,-11 60,2 44,22 22.5,13" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <HDoubleBond x1={60} x2={82} y={2} color={ink.oxygen} />
          <text x={86} y={8} fill={ink.oxygen} fontSize={16} className="chem-text">O</text>
          {/* —CHO straight down */}
          <line x1={0} y1={26} x2={0} y2={48} stroke={ink.electrons} strokeWidth={2.2} />
          <text x={-18} y={64} fill={ink.electrons} fontSize={16} className="chem-text">CHO</text>
        </g>
        <McqArrow x1={208} x2={342} y={80} top="(1) DIBAL-H (1 eq)" bottom="(2) H₂O" colored={colored || isSol} topRole="nucleophile" bottomRole="hydrogen" fontSize={12.5} />
        {isSol ? (
          <g transform="translate(414, 76)">
            <HexRing cx={0} cy={0} r={26} color={ink.carbon} strokeWidth={2.2} />
            <line x1={22.5} y1={-13} x2={40} y2={-20} stroke={ink.carbon} strokeWidth={2.2} />
            <text x={42} y={-15} fill={ink.oxygen} fontSize={15.5} className="chem-text">O</text>
            <polyline points="52,-11 60,2 44,22 22.5,13" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
            <line x1={60} y1={2} x2={82} y2={2} stroke={ink.oxygen} strokeWidth={2.2} />
            <text x={86} y={8} fontSize={15.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            <line x1={0} y1={26} x2={0} y2={48} stroke={ink.electrons} strokeWidth={2.2} />
            <text x={-18} y={64} fill={ink.electrons} fontSize={16} className="chem-text">CHO</text>
            <text x={52} y={46} fill={ink.nitrogen} fontSize={11.5} fontWeight={700}>Lactol (hemiacetal)</text>
            <text x={52} y={62} fill={ink.muted} fontSize={11} fontWeight={600}>—CHO preserved</text>
          </g>
        ) : (
          <text x={386} y={88} fill={ink.muted} fontSize={22} className="chem-text">?</text>
        )}
      </svg>
    );
  }

  if (visualKey.startsWith('q99-opt-')) {
    return (
      <svg viewBox="0 0 240 88" className="block w-full max-w-[240px] h-auto mx-auto select-none">
        <McqSurfaceBg width={240} height={88} />
        {visualKey === 'q99-opt-a' && (
          <g transform="translate(88, 38)">
            <HexRing cx={0} cy={0} r={17} color={ink.carbon} strokeWidth={1.8} />
            <polyline points="15,-8 28,-12 38,2 28,15 15,8" fill="none" stroke={ink.carbon} strokeWidth={1.8} />
            <line x1={38} y1={2} x2={52} y2={2} stroke={ink.oxygen} strokeWidth={1.8} />
            <text x={55} y={6} fontSize={12.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            <line x1={0} y1={17} x2={0} y2={30} stroke={ink.electrons} strokeWidth={1.8} />
            <text x={-14} y={42} fill={ink.electrons} fontSize={12} className="chem-text">CHO</text>
          </g>
        )}
        {visualKey === 'q99-opt-b' && (
          <g transform="translate(88, 38)">
            <HexRing cx={0} cy={0} r={17} color={ink.carbon} strokeWidth={1.8} />
            <polyline points="15,-8 28,-12 38,2 28,15 15,8" fill="none" stroke={ink.carbon} strokeWidth={1.8} />
            <HDoubleBond x1={38} x2={52} y={2} color={ink.oxygen} gap={3.4} />
            <text x={55} y={6} fill={ink.oxygen} fontSize={12.5} className="chem-text">O</text>
            <line x1={0} y1={17} x2={0} y2={30} stroke={ink.oxygen} strokeWidth={1.8} />
            <text x={-18} y={42} fill={ink.oxygen} fontSize={11.5} className="chem-text">CH₂OH</text>
          </g>
        )}
        {visualKey === 'q99-opt-c' && (
          <text x={120} y={48} textAnchor="middle" fill={ink.carbon} fontSize={13.5} className="chem-text">Open-chain Triol (3× —OH)</text>
        )}
        {visualKey === 'q99-opt-d' && (
          <text x={120} y={48} textAnchor="middle" fill={ink.muted} fontSize={14} fontWeight={700}>No Reaction</text>
        )}
      </svg>
    );
  }

  /* ==================== Q101: Isobutane 10-step synthesis P -> Q ==================== */
  if (visualKey === 'q101-prompt' || visualKey === 'q101-sol') {
    const isSol = visualKey === 'q101-sol';
    return (
      <svg viewBox="0 0 600 182" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={182} />
        {/* Exact slide 56 inverted-Y isobutane */}
        <g transform="translate(46, 92)">
          <line x1={0} y1={-22} x2={0} y2={4} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={0} y1={4} x2={-20} y2={18} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={0} y1={4} x2={20} y2={18} stroke={ink.carbon} strokeWidth={2.2} />
        </g>
        <McqArrow
          x1={78}
          x2={260}
          y={92}
          top2="(1) KMnO₄, Δ  (2) H₃PO₄, 85°C"
          top="(3) HBr / (PhCO)₂O₂"
          bottom="(4) Mg"
          bottom2="(5) CO₂ then H⁺"
          colored={colored || isSol}
          topRole="oxygen"
          bottomRole="nucleophile"
          fontSize={11}
        />
        <g transform="translate(284, 92)">
          <circle cx={0} cy={0} r={14} fill="none" stroke={ink.nitrogen} strokeWidth={2} />
          <text x={0} y={5} textAnchor="middle" fill={ink.nitrogen} fontSize={14} fontWeight={700}>P</text>
          {isSol && <text x={0} y={34} textAnchor="middle" fill={ink.nitrogen} fontSize={11} fontWeight={700}>i-BuCOOH</text>}
        </g>
        <McqArrow
          x1={308}
          x2={492}
          y={92}
          top2="(1) SOCl₂  (2) NaBH₄/MeOH"
          top="(3) HCl, Δ"
          bottom="(4) KCN"
          bottom2="(5) LAH then H₂O"
          colored={colored || isSol}
          topRole="nucleophile"
          bottomRole="nitrogen"
          fontSize={11}
        />
        <g transform="translate(528, 92)">
          <circle cx={0} cy={0} r={14} fill="none" stroke={ink.nitrogen} strokeWidth={2} />
          <text x={0} y={5} textAnchor="middle" fill={ink.nitrogen} fontSize={14} fontWeight={700}>Q</text>
          {isSol && <text x={0} y={34} textAnchor="middle" fill={ink.nitrogen} fontSize={10.5} fontWeight={700}>i-Bu(CH₂)₂NH₂</text>}
        </g>
      </svg>
    );
  }

  if (visualKey.startsWith('q101-opt-')) {
    const map: Record<string, [string, string]> = {
      'q101-opt-a': ['(CH₃)₂CHCH₂COOH', '(CH₃)₂CH(CH₂)₃NH₂'],
      'q101-opt-b': ['(CH₃)₃C—COOH', '(CH₃)₃C(CH₂)₂NH₂'],
      'q101-opt-c': ['(CH₃)₂CHCH₂COOH', '(CH₃)₂CH(CH₂)₂NH₂'],
      'q101-opt-d': ['(CH₃)₂CHCH₂CHO', '(CH₃)₂CH(CH₂)₃OH'],
    };
    const [p, q] = map[visualKey];
    return (
      <svg viewBox="0 0 240 66" className="block w-full max-w-[240px] h-auto mx-auto select-none">
        <McqSurfaceBg width={240} height={66} />
        <text x={120} y={28} textAnchor="middle" fill={ink.carbon} fontSize={12} className="chem-text">P: {p}</text>
        <text x={120} y={48} textAnchor="middle" fill={ink.nitrogen} fontSize={12} className="chem-text">Q: {q}</text>
      </svg>
    );
  }

  /* ==================== Q103: Retrosynthesis of 2-Methyl-1-phenylpropan-2-ol ==================== */
  if (visualKey === 'q103-prompt' || visualKey === 'q103-sol') {
    const isSol = visualKey === 'q103-sol';
    return (
      <svg viewBox="0 0 600 156" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={156} />
        <text x={44} y={84} fill={ink.carbon} fontSize={16.5} fontWeight={700}>Carbonyl + RMgX</text>
        <McqArrow x1={212} x2={316} y={78} bottom="then H₂O" colored={colored || isSol} bottomRole="hydrogen" fontSize={12} />
        {/* Exact slide 56 Q103 product orientation */}
        <g transform="translate(376, 86)">
          <line x1={0} y1={0} x2={-22} y2={14} stroke={ink.nitrogen} strokeWidth={2.2} />
          <line x1={0} y1={0} x2={-12} y2={24} stroke={ink.nitrogen} strokeWidth={2.2} />
          <line x1={0} y1={0} x2={0} y2={-26} stroke={ink.oxygen} strokeWidth={2.2} />
          <text x={-8} y={-31} fontSize={15.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <polyline points="0,0 24,14 48,0" fill="none" stroke={ink.nucleophile} strokeWidth={2.2} />
          <text x={52} y={4} fill={ink.nucleophile} fontSize={16} className="chem-text">Ph</text>
          {isSol && (
            <>
              <text x={88} y={-14} fill={ink.nucleophile} fontSize={12} fontWeight={700}>① Break —CH₂Ph (A)</text>
              <text x={88} y={8} fill={ink.nitrogen} fontSize={12} fontWeight={700}>② Break —CH₃ (B)</text>
            </>
          )}
        </g>
      </svg>
    );
  }

  if (visualKey.startsWith('q103-opt-')) {
    const map: Record<string, string> = {
      'q103-opt-a': 'CH₃COCH₃  +  PhCH₂MgX',
      'q103-opt-b': 'PhCH₂COCH₃  +  CH₃MgX',
      'q103-opt-c': 'CH₃CH₂CHO  +  PhMgX',
      'q103-opt-d': 'PhCOCH₃  +  i-PrMgX',
    };
    return (
      <svg viewBox="0 0 240 64" className="block w-full max-w-[240px] h-auto mx-auto select-none">
        <McqSurfaceBg width={240} height={64} />
        <text x={120} y={38} textAnchor="middle" fill={ink.carbon} fontSize={13.5} className="chem-text">{map[visualKey]}</text>
      </svg>
    );
  }

  /* ==================== Q104: Retrosynthesis of 1-Methylcyclohexan-1-ol ==================== */
  if (visualKey === 'q104-prompt' || visualKey === 'q104-sol') {
    const isSol = visualKey === 'q104-sol';
    return (
      <svg viewBox="0 0 650 166" className="block w-full max-w-[650px] h-auto mx-auto select-none">
        <McqSurfaceBg width={650} height={166} />
        <text x={44} y={88} fill={ink.carbon} fontSize={16.5} fontWeight={700}>Carbonyl + RMgX</text>
        <McqArrow x1={212} x2={316} y={82} bottom="then H₂O" colored={colored || isSol} bottomRole="hydrogen" fontSize={12} />
        {/* Exact slide 56 Q104 orientation: pointy-top cyclohexane, Me upper-left, OH upper-right */}
        <g transform="translate(382, 98)">
          <HexRing cx={0} cy={0} r={26} color={ink.carbon} strokeWidth={2.2} />
          <line x1={0} y1={-26} x2={-18} y2={-42} stroke={ink.nucleophile} strokeWidth={2.2} />
          <line x1={0} y1={-26} x2={18} y2={-42} stroke={ink.oxygen} strokeWidth={2.2} />
          <text x={22} y={-40} fontSize={15.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          {isSol && (
            <>
              <text x={58} y={-14} fill={ink.nucleophile} fontSize={12} fontWeight={700}>① Intermol: c-Hex=O + MeMgX</text>
              <text x={58} y={10} fill={ink.electrons} fontSize={12} fontWeight={700}>② Intramol: XMg—(CH₂)₅—COMe</text>
            </>
          )}
        </g>
      </svg>
    );
  }

  if (visualKey.startsWith('q104-opt-')) {
    const map: Record<string, string> = {
      'q104-opt-a': 'Cyclohexanone + CH₃MgX',
      'q104-opt-b': 'XMg—(CH₂)₅—CO—CH₃',
      'q104-opt-c': 'Cyclopentanone + EtMgX',
      'q104-opt-d': 'c-C₆H₁₁CHO + CH₃MgX',
    };
    return (
      <svg viewBox="0 0 240 64" className="block w-full max-w-[240px] h-auto mx-auto select-none">
        <McqSurfaceBg width={240} height={64} />
        <text x={120} y={38} textAnchor="middle" fill={ink.carbon} fontSize={13.5} className="chem-text">{map[visualKey]}</text>
      </svg>
    );
  }

  /* ==================== Q105: CH3-CHO + RMgX -> Butan-2-ol ==================== */
  if (visualKey === 'q105-prompt' || visualKey === 'q105-sol') {
    const isSol = visualKey === 'q105-sol';
    return (
      <svg viewBox="0 0 600 148" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={148} />
        <text x={44} y={84} fontSize={17.5} className="chem-text">
          <tspan fill={ink.carbon}>CH₃—CHO  +  </tspan>
          <tspan fill={ink.nucleophile}>{isSol ? 'EtMgX' : 'RMgX'}</tspan>
        </text>
        <McqArrow x1={254} x2={358} y={78} bottom="then H₂O" colored={colored || isSol} bottomRole="hydrogen" fontSize={12} />
        {/* Exact slide 56 Q105 orientation: zigzag butan-2-ol with OH straight UP */}
        <g transform="translate(394, 86)">
          <polyline points="0,12 24,-4 48,12 72,-4" fill="none" stroke={ink.carbon} strokeWidth={2.2} />
          {isSol && <polyline points="24,-4 48,12 72,-4" fill="none" stroke={ink.nucleophile} strokeWidth={2.4} />}
          <line x1={24} y1={-4} x2={24} y2={-30} stroke={ink.oxygen} strokeWidth={2.2} />
          <text x={16} y={-35} fontSize={16} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          {isSol && <text x={82} y={6} fill={ink.nucleophile} fontSize={12.5} fontWeight={700}>R = —CH₂CH₃</text>}
        </g>
      </svg>
    );
  }

  return null;
}
