import React from 'react';
import {
  HexRing,
  McqArrow,
  McqSurfaceBg,
  VDoubleBond,
  getMcqInk,
  type McqInkPalette,
} from './McqSvgPrimitives';

/**
 * Structure-first skeletal bond-line SVG renderer for Unit 8:
 * Cumene Process (1,2-Aryl Shift) & Baeyer–Villiger Oxidation (Migratory Aptitude).
 * Monochrome before Check (`colored=false`), conserved-unit colored after (`colored=true`).
 */
export function renderVisualUnit8(
  key: string,
  colored: boolean
): React.ReactElement | null {
  const ink = getMcqInk(colored);

  const renderPhenolPlusAcetone = (
    phenolOh: string,
    acetoneO: string,
    ohRole: keyof McqInkPalette = 'oxygen',
    coRole: keyof McqInkPalette = 'nucleophile',
    subNote?: string
  ) => (
    <svg viewBox="0 0 250 104" className="block w-full max-w-[250px] h-auto mx-auto select-none">
      <g transform="translate(52, 56)">
        <HexRing cx={0} cy={0} r={19} color={ink.carbon} aromatic />
        <line x1={0} y1={-19} x2={0} y2={-32} stroke={ink[ohRole]} strokeWidth={2.1} />
        <text x={0} y={-36} textAnchor="middle" fill={ink[ohRole]} fontSize={12} fontWeight={800} className="chem-text">
          {phenolOh}
        </text>
      </g>
      <text x={102} y={58} textAnchor="middle" fill={ink.muted} fontSize={15} fontWeight={800}>+</text>
      <g transform="translate(174, 62)">
        <line x1={-32} y1={10} x2={0} y2={-4} stroke={ink.carbon} strokeWidth={2.1} />
        <line x1={0} y1={-4} x2={32} y2={10} stroke={ink.carbon} strokeWidth={2.1} />
        <VDoubleBond x={0} y1={-4} y2={-24} color={ink[coRole]} />
        <text x={0} y={-28} textAnchor="middle" fill={ink[coRole]} fontSize={12} fontWeight={800} className="chem-text">
          {acetoneO}
        </text>
        <text x={-38} y={22} textAnchor="middle" fill={ink.carbon} fontSize={11} fontWeight={700} className="chem-text">
          Me
        </text>
        <text x={38} y={22} textAnchor="middle" fill={ink.carbon} fontSize={11} fontWeight={700} className="chem-text">
          Me
        </text>
      </g>
      {subNote && (
        <text x={125} y={97} textAnchor="middle" fill={ink.muted} fontSize={10.5} fontWeight={700} className="chem-text">
          {subNote}
        </text>
      )}
    </svg>
  );

  const renderEster = (
    leftGroup: string,
    rightGroup: string,
    leftRole: keyof McqInkPalette = 'carbon',
    rightRole: keyof McqInkPalette = 'nucleophile',
    coLabel = 'O',
    coRole: keyof McqInkPalette = 'oxygen'
  ) => {
    const hasCarbonyl = coLabel !== '—';
    return (
      <svg viewBox="0 0 320 92" className="block w-full max-w-[320px] h-auto mx-auto select-none">
        <g transform="translate(150, 56)">
          <text x={-42} y={4} textAnchor="end" fill={ink[leftRole]} fontSize={12} fontWeight={800} className="chem-text">
            {leftGroup}
          </text>
          <line x1={-38} y1={0} x2={-16} y2={0} stroke={ink[leftRole]} strokeWidth={2.1} />
          {hasCarbonyl ? (
            <>
              <text x={-8} y={4} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800} className="chem-text">
                C
              </text>
              <VDoubleBond x={-8} y1={-8} y2={-27} color={ink[coRole]} />
              <text x={-8} y={-31} textAnchor="middle" fill={ink[coRole]} fontSize={12} fontWeight={800} className="chem-text">
                {coLabel}
              </text>
              <line x1={1} y1={0} x2={20} y2={0} stroke={ink.oxygen} strokeWidth={2.1} />
              <text x={28} y={4} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">
                O
              </text>
              <line x1={36} y1={0} x2={52} y2={0} stroke={ink[rightRole]} strokeWidth={2.1} />
              <text x={56} y={4} textAnchor="start" fill={ink[rightRole]} fontSize={12} fontWeight={800} className="chem-text">
                {rightGroup}
              </text>
            </>
          ) : (
            <>
              <line x1={-16} y1={0} x2={20} y2={0} stroke={ink[rightRole]} strokeWidth={2.1} />
              <text x={26} y={4} textAnchor="start" fill={ink[rightRole]} fontSize={12} fontWeight={800} className="chem-text">
                {rightGroup}
              </text>
            </>
          )}
        </g>
      </svg>
    );
  };

  const renderHeptalactone = (
    oInsertedNextToMe: boolean,
    c = ink
  ) => (
    <svg viewBox="0 0 198 106" className="block w-full max-w-[198px] h-auto mx-auto select-none">
      <g transform="translate(96, 56)">
        {/* Heptagon ring vertices */}
        <polyline
          points="0,-28 24,-16 30,10 14,30 -14,30 -30,10 -24,-16 0,-28"
          fill="none"
          stroke={c.carbon}
          strokeWidth={2.1}
          strokeLinejoin="round"
        />
        {/* Carbonyl C=O at top vertex */}
        <VDoubleBond x={0} y1={-28} y2={-44} color={c.oxygen} />
        <text x={0} y={-46} textAnchor="middle" fill={c.oxygen} fontSize={11.5} fontWeight={800}>O</text>

        {oInsertedNextToMe ? (
          <>
            {/* Ring O at right-top edge (24, -16), with CH3 right next to it at (30, 10) */}
            <circle cx={22} cy={-14} r={9.5} fill="var(--mcq-plate-fill, #FBF8F3)" />
            <text x={22} y={-10} textAnchor="middle" fill={c.nucleophile} fontSize={13} fontWeight={800}>O</text>
            <line x1={30} y1={10} x2={48} y2={16} stroke={c.hydrogen} strokeWidth={2.2} />
            <text x={52} y={20} fill={c.hydrogen} fontSize={12} fontWeight={800}>CH₃</text>
          </>
        ) : (
          <>
            {/* Ring O at left-top edge (-24, -16), CH3 stays on C3 next to C=O at (24, -16) */}
            <circle cx={-22} cy={-14} r={9.5} fill="var(--mcq-plate-fill, #FBF8F3)" />
            <text x={-22} y={-10} textAnchor="middle" fill={c.nucleophile} fontSize={13} fontWeight={800}>O</text>
            <line x1={24} y1={-16} x2={44} y2={-24} stroke={c.hydrogen} strokeWidth={2.2} />
            <text x={48} y={-20} fill={c.hydrogen} fontSize={12} fontWeight={800}>CH₃</text>
          </>
        )}
      </g>
    </svg>
  );

  /* ==================== Q192: CUMENE INDUSTRIAL ROUTE ==================== */
  if (key === 'u81-q192-prompt') {
    return (
      <svg viewBox="0 0 510 124" className="block w-full max-w-[510px] h-auto mx-auto select-none">
        <McqSurfaceBg width={510} height={124} />
        <g transform="translate(66, 66)">
          <HexRing cx={0} cy={0} r={22} color={ink.carbon} aromatic />
          <text x={0} y={36} textAnchor="middle" fill={ink.muted} fontSize={11} fontWeight={700}>Benzene</text>
        </g>
        <McqArrow x1={110} x2={228} y={62} top="CH₃CH=CH₂" bottom="H₃PO₄, Δ" colored={colored} fontSize={11.5} />
        <rect x={238} y={42} width={54} height={40} rx={10} fill="none" stroke={ink.nucleophile} strokeWidth={2} />
        <text x={265} y={67} textAnchor="middle" fill={ink.nucleophile} fontSize={13} fontWeight={800}>Cumene</text>
        <McqArrow x1={300} x2={420} y={62} top="(1) O₂, Δ → X" bottom="(2) H₃O⁺" colored={colored} topRole="oxygen" bottomRole="nitrogen" fontSize={11.5} />
        <text x={464} y={68} textAnchor="middle" fill={ink.muted} fontSize={18} fontWeight={800}>? + ?</text>
      </svg>
    );
  }
  if (key === 'u81-q192-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 126" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={126} />
        <g transform="translate(88, 66)">
          <HexRing cx={0} cy={0} r={20} color={c.carbon} aromatic />
          <line x1={20} y1={0} x2={44} y2={0} stroke={c.nucleophile} strokeWidth={2.2} />
          <text x={48} y={4} fill={c.nucleophile} fontSize={12.5} fontWeight={800}>C(Me)₂—</text>
          <text x={110} y={4} fill={c.oxygen} fontSize={12.5} fontWeight={800}>OOH (X)</text>
        </g>
        <McqArrow x1={264} x2={370} y={64} top="H₃O⁺ (1,2-Ph shift)" bottom="−H₂O → Hemiacetal" colored={true} topRole="nucleophile" bottomRole="nitrogen" fontSize={11.5} />
        <g transform="translate(422, 68)">
          <HexRing cx={0} cy={0} r={18} color={c.carbon} aromatic />
          <line x1={0} y1={-18} x2={0} y2={-32} stroke={c.oxygen} strokeWidth={2.2} />
          <text x={0} y={-36} textAnchor="middle" fill={c.oxygen} fontSize={13} fontWeight={800}>OH</text>
          <text x={32} y={4} fill={c.muted} fontSize={15} fontWeight={800}>+</text>
          <text x={52} y={4} fill={c.nucleophile} fontSize={13} fontWeight={800}>(CH₃)₂C=O</text>
        </g>
      </svg>
    );
  }
  if (key === 'u81-q192-opt-a') return renderPhenolPlusAcetone('OH', 'O', 'oxygen', 'nucleophile', 'Cumene OOH → Phenol + Acetone');
  if (key === 'u81-q192-opt-b') return renderPhenolPlusAcetone('OH', 'O', 'oxygen', 'hydrogen', 'n-Propyl route → Propanal');
  if (key === 'u81-q192-opt-c') return renderEster('Ph—C(Me)₂', 'H (+ H₂O₂)', 'carbon', 'hydrogen', '—');
  if (key === 'u81-q192-opt-d') return renderEster('Ph', 'H₃ (+ MeOH)', 'carbon', 'nucleophile', 'O');

  /* ==================== Q193: 18O2 LABELING IN CUMENE PROCESS ==================== */
  if (key === 'u81-q193-prompt') {
    return (
      <svg viewBox="0 0 510 124" className="block w-full max-w-[510px] h-auto mx-auto select-none">
        <McqSurfaceBg width={510} height={124} />
        <g transform="translate(76, 68)">
          <HexRing cx={0} cy={0} r={22} color={ink.carbon} aromatic />
          <line x1={22} y1={0} x2={46} y2={0} stroke={ink.carbon} strokeWidth={2.2} />
          <text x={50} y={4} fill={ink.carbon} fontSize={13} fontWeight={800}>CH(CH₃)₂</text>
        </g>
        <McqArrow x1={206} x2={364} y={64} top="(1) ¹⁸O₂ (labeled air)" bottom="(2) H₂¹⁶O / H⁺ (normal water)" colored={colored} topRole="oxygen" bottomRole="nucleophile" fontSize={12} />
        <text x={442} y={68} textAnchor="middle" fill={ink.muted} fontSize={14} fontWeight={800}>Where is ¹⁸O?</text>
      </svg>
    );
  }
  if (key === 'u81-q193-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 126" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={126} />
        <text x={118} y={66} textAnchor="middle" fill={c.carbon} fontSize={12.5} fontWeight={800}>
          Ph—C(Me)₂—
          <tspan fill={c.oxygen}>¹⁸O</tspan>
          —¹⁸OH
        </text>
        <McqArrow x1={216} x2={342} y={64} top="1,2-Ph shift onto ¹⁸O" bottom="H₂¹⁶O attacks C⁺(Me)₂" colored={true} topRole="oxygen" bottomRole="nucleophile" fontSize={11.5} />
        <g transform="translate(402, 70)">
          <HexRing cx={0} cy={0} r={18} color={c.carbon} aromatic />
          <line x1={0} y1={-18} x2={0} y2={-32} stroke={c.oxygen} strokeWidth={2.3} />
          <text x={0} y={-36} textAnchor="middle" fill={c.oxygen} fontSize={13} fontWeight={800}>¹⁸OH ✓</text>
          <text x={42} y={4} fill={c.muted} fontSize={14} fontWeight={800}>+</text>
          <text x={96} y={4} textAnchor="middle" fill={c.nucleophile} fontSize={12.5} fontWeight={800}>Me₂C=¹⁶O</text>
        </g>
      </svg>
    );
  }
  if (key === 'u81-q193-opt-a') return renderPhenolPlusAcetone('¹⁸OH', '¹⁶O', 'oxygen', 'nucleophile', '¹⁸O strictly on Phenol —OH');
  if (key === 'u81-q193-opt-b') return renderPhenolPlusAcetone('¹⁶OH', '¹⁸O', 'nucleophile', 'oxygen', '¹⁸O on Acetone C=O');
  if (key === 'u81-q193-opt-c') return renderPhenolPlusAcetone('50% ¹⁸OH', '50% ¹⁸O', 'hydrogen', 'hydrogen', 'Scrambled 50 : 50');
  if (key === 'u81-q193-opt-d') return renderPhenolPlusAcetone('¹⁶OH', '¹⁶O', 'hydrogen', 'hydrogen', 'All ¹⁸O lost in H₂¹⁸O');

  /* ==================== Q194: PARA SUBSTITUENT EFFECT ON ARYL SHIFT ==================== */
  if (key === 'u81-q194-prompt') {
    return (
      <svg viewBox="0 0 510 124" className="block w-full max-w-[510px] h-auto mx-auto select-none">
        <McqSurfaceBg width={510} height={124} />
        <g transform="translate(116, 64)">
          <text x={-48} y={5} textAnchor="end" fill={ink.nucleophile} fontSize={13.5} fontWeight={800}>p-X</text>
          <line x1={-42} y1={0} x2={-22} y2={0} stroke={ink.nucleophile} strokeWidth={2.2} />
          <HexRing cx={0} cy={0} r={22} color={ink.carbon} aromatic />
          <line x1={22} y1={0} x2={46} y2={0} stroke={ink.oxygen} strokeWidth={2.2} />
          <text x={52} y={5} fill={ink.oxygen} fontSize={13} fontWeight={800}>C(Me)₂—OOH</text>
        </g>
        <McqArrow x1={296} x2={412} y={64} top="dil. H₂SO₄" bottom="Fastest shift?" colored={colored} topRole="nucleophile" bottomRole="oxygen" fontSize={12} />
        <text x={456} y={68} textAnchor="middle" fill={ink.muted} fontSize={15} fontWeight={800}>X = ?</text>
      </svg>
    );
  }
  if (key === 'u81-q194-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={124} />
        <text x={290} y={48} textAnchor="middle" fill={c.nucleophile} fontSize={13.5} fontWeight={800}>
          +M Donor (p-OCH₃) stabilizes δ⁺ in bridged phenonium TS
        </text>
        <text x={290} y={76} textAnchor="middle" fill={c.carbon} fontSize={13} fontWeight={700}>
          Rate Order:  p-OCH₃  &gt;&gt;  p-H  &gt;  p-Cl  &gt;  p-CF₃  &gt;  p-NO₂
        </text>
      </svg>
    );
  }
  if (key === 'u81-q194-opt-a') return renderEster('p-MeO—C₆H₄', 'OH (+ Me₂CO)', 'nucleophile', 'oxygen', '—');
  if (key === 'u81-q194-opt-b') return renderEster('p-O₂N—C₆H₄', 'OH (−M pull)', 'hydrogen', 'oxygen', '—');
  if (key === 'u81-q194-opt-c') return renderEster('p-Cl—C₆H₄', 'OH (−I pull)', 'hydrogen', 'oxygen', '—');
  if (key === 'u81-q194-opt-d') return renderEster('p-CF₃—C₆H₄', 'OH (deactivated)', 'hydrogen', 'oxygen', '—');

  /* ==================== Q194b: 14C LABEL ON PROPENE C2 ==================== */
  if (key === 'u81-q194b-prompt') {
    return (
      <svg viewBox="0 0 510 124" className="block w-full max-w-[510px] h-auto mx-auto select-none">
        <McqSurfaceBg width={510} height={124} />
        <g transform="translate(64, 64)">
          <HexRing cx={0} cy={0} r={20} color={ink.carbon} aromatic />
        </g>
        <McqArrow x1={108} x2={252} y={62} top="CH₃—*CH=CH₂" bottom="H₃PO₄, Δ" colored={colored} topRole="hydrogen" bottomRole="muted" fontSize={12} />
        <McqArrow x1={276} x2={402} y={62} top="(1) O₂  (2) H₃O⁺" bottom="Trace *C (¹⁴C)" colored={colored} topRole="oxygen" bottomRole="hydrogen" fontSize={11.5} />
        <text x={454} y={67} textAnchor="middle" fill={ink.hydrogen} fontSize={14} fontWeight={800}>*C locus?</text>
      </svg>
    );
  }
  if (key === 'u81-q194b-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={124} />
        <text x={152} y={64} textAnchor="middle" fill={c.carbon} fontSize={13} fontWeight={800}>
          Ph—<tspan fill={c.hydrogen}>*C</tspan>(CH₃)₂—OOH
        </text>
        <McqArrow x1={250} x2={364} y={60} top="Ph shifts off *C" bottom="H₂O → C=O" colored={true} fontSize={12} />
        <text x={470} y={64} textAnchor="middle" fill={c.carbon} fontSize={13} fontWeight={800}>
          PhOH + Me—<tspan fill={c.hydrogen}>*C(=O)</tspan>—Me ✓
        </text>
      </svg>
    );
  }
  if (key === 'u81-q194b-opt-a') return renderPhenolPlusAcetone('OH', '*C=O', 'oxygen', 'hydrogen', 'Carbonyl carbon of acetone');
  if (key === 'u81-q194b-opt-b') return renderPhenolPlusAcetone('*C1—OH', 'C=O', 'hydrogen', 'carbon', 'Ipso C1 of phenol');
  if (key === 'u81-q194b-opt-c') return renderPhenolPlusAcetone('OH', '*CH₃—CO', 'oxygen', 'hydrogen', 'Methyl carbon of acetone');
  if (key === 'u81-q194b-opt-d') return renderPhenolPlusAcetone('ortho-*C', 'C=O', 'hydrogen', 'carbon', 'Ortho carbon of phenol');

  /* ==================== Q195: CRIEGEE STEREOCHEMISTRY & 18O RETENTION ==================== */
  if (key === 'u81-q195-prompt') {
    return (
      <svg viewBox="0 0 510 124" className="block w-full max-w-[510px] h-auto mx-auto select-none">
        <McqSurfaceBg width={510} height={124} />
        <text x={148} y={66} textAnchor="middle" fill={ink.carbon} fontSize={13} fontWeight={800} className="chem-text">
          (R)-Ph—C(=<tspan fill={ink.oxygen}>¹⁸O</tspan>)—CH(Me)Et
        </text>
        <McqArrow x1={274} x2={394} y={62} top="m-CPBA" bottom="CH₂Cl₂" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={12} />
        <text x={452} y={66} textAnchor="middle" fill={ink.muted} fontSize={14} fontWeight={800}>Product?</text>
      </svg>
    );
  }
  if (key === 'u81-q195-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 126" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={126} />
        <text x={290} y={48} textAnchor="middle" fill={c.carbon} fontSize={13.5} fontWeight={800}>
          Ph—C(=<tspan fill={c.oxygen}>¹⁸O</tspan>)—<tspan fill={c.nucleophile}>O</tspan>—<tspan fill={c.nitrogen}>(R)-CH(Me)Et</tspan>
        </text>
        <text x={290} y={76} textAnchor="middle" fill={c.nitrogen} fontSize={12.5} fontWeight={700}>
          2° alkyl &gt; Ph  |  100% Retention of (R)  |  C=¹⁸O intact ✓
        </text>
      </svg>
    );
  }
  if (key === 'u81-q195-opt-a') return renderEster('Ph', '(2° Alkyl)', 'carbon', 'nucleophile', '¹⁸O', 'oxygen');
  if (key === 'u81-q195-opt-b') return renderEster('Ph', '100% Retention', 'carbon', 'nitrogen', '¹⁸O', 'oxygen');
  if (key === 'u81-q195-opt-c') return renderEster('Ph', 'C=¹⁸O kept', 'carbon', 'oxygen', '¹⁸O', 'oxygen');
  if (key === 'u81-q195-opt-d') return renderEster('Ph', 'Inversion (S)?', 'carbon', 'hydrogen', 'O', 'nucleophile');

  /* ==================== Q197: Ph-CO-Me vs Ph-CO-tBu ==================== */
  if (key === 'u81-q197-prompt') {
    return (
      <svg viewBox="0 0 510 124" className="block w-full max-w-[510px] h-auto mx-auto select-none">
        <McqSurfaceBg width={510} height={124} />
        <text x={118} y={46} textAnchor="middle" fill={ink.carbon} fontSize={13} fontWeight={800}>1) Ph—CO—CH₃</text>
        <text x={118} y={84} textAnchor="middle" fill={ink.carbon} fontSize={13} fontWeight={800}>2) Ph—CO—C(CH₃)₃</text>
        <McqArrow x1={220} x2={356} y={64} top="excess m-CPBA" bottom="CH₂Cl₂" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={12} />
        <text x={436} y={66} textAnchor="middle" fill={ink.muted} fontSize={14} fontWeight={800}>2 Esters?</text>
      </svg>
    );
  }
  if (key === 'u81-q197-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 126" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={126} />
        <text x={290} y={46} textAnchor="middle" fill={c.carbon} fontSize={13.5} fontWeight={800}>
          1) Ph &gt; Me  →  <tspan fill={c.nucleophile}>Me—CO—OPh</tspan> (Phenyl acetate)
        </text>
        <text x={290} y={82} textAnchor="middle" fill={c.carbon} fontSize={13.5} fontWeight={800}>
          2) 3° t-Bu &gt; Ph  →  <tspan fill={c.nitrogen}>Ph—CO—OtBu</tspan> (tert-Butyl benzoate)
        </text>
      </svg>
    );
  }
  if (key === 'u81-q197-opt-a') return renderEster('Me/Ph', 'OPh / OtBu', 'carbon', 'nitrogen', 'O');
  if (key === 'u81-q197-opt-b') return renderEster('Ph', 'OMe / OtBu', 'carbon', 'hydrogen', 'O');
  if (key === 'u81-q197-opt-c') return renderEster('Me/tBu', 'OPh / OPh', 'hydrogen', 'nucleophile', 'O');
  if (key === 'u81-q197-opt-d') return renderEster('Ph/tBu', 'OMe / OPh', 'hydrogen', 'hydrogen', 'O');

  /* ==================== Q199: ALDEHYDES -> CARBOXYLIC ACIDS ==================== */
  if (key === 'u81-q199-prompt') {
    return (
      <svg viewBox="0 0 510 124" className="block w-full max-w-[510px] h-auto mx-auto select-none">
        <McqSurfaceBg width={510} height={124} />
        <text x={114} y={48} textAnchor="middle" fill={ink.carbon} fontSize={13} fontWeight={800}>1) Ph—CHO</text>
        <text x={114} y={84} textAnchor="middle" fill={ink.carbon} fontSize={13} fontWeight={800}>2) Cy—CHO</text>
        <McqArrow x1={206} x2={346} y={64} top="m-CPBA (1 eq)" bottom="Migratory group?" colored={colored} topRole="nucleophile" bottomRole="hydrogen" fontSize={12} />
        <text x={428} y={68} textAnchor="middle" fill={ink.muted} fontSize={14} fontWeight={800}>Major?</text>
      </svg>
    );
  }
  if (key === 'u81-q199-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={124} />
        <text x={290} y={48} textAnchor="middle" fill={c.oxygen} fontSize={13.5} fontWeight={800}>
          H &gt; 3° &gt; 2° &gt; Ph &gt; 1°  ⇒  Hydride migrates first!
        </text>
        <text x={290} y={80} textAnchor="middle" fill={c.nitrogen} fontSize={13} fontWeight={800}>
          Ph—COOH  +  Cy—COOH  (Carboxylic acids ✓)
        </text>
      </svg>
    );
  }
  if (key === 'u81-q199-opt-a') return renderEster('Ph / Cy', 'H (Acids)', 'carbon', 'nitrogen', 'O');
  if (key === 'u81-q199-opt-b') return renderEster('H', 'OPh / OCy', 'hydrogen', 'carbon', 'O');
  if (key === 'u81-q199-opt-c') return renderEster('Ph / H', 'H / OCy', 'carbon', 'hydrogen', 'O');
  if (key === 'u81-q199-opt-d') return renderEster('H / Cy', 'OPh / H', 'hydrogen', 'carbon', 'O');

  /* ==================== Q201: 2-METHYLCYCLOHEXANONE -> LACTONE ==================== */
  if (key === 'u81-q201-prompt') {
    return (
      <svg viewBox="0 0 510 124" className="block w-full max-w-[510px] h-auto mx-auto select-none">
        <McqSurfaceBg width={510} height={124} />
        <g transform="translate(88, 68)">
          <HexRing cx={0} cy={0} r={24} color={ink.carbon} />
          <VDoubleBond x={0} y1={-24} y2={-42} color={ink.oxygen} />
          <text x={0} y={-46} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800}>O</text>
          <line x1={21} y1={-12} x2={42} y2={-22} stroke={ink.hydrogen} strokeWidth={2.2} />
          <text x={47} y={-18} fill={ink.hydrogen} fontSize={12.5} fontWeight={800}>CH₃</text>
        </g>
        <McqArrow x1={186} x2={342} y={64} top="CF₃CO₃H / m-CPBA" bottom="Site of O-insertion?" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={11.5} />
        <text x={428} y={68} textAnchor="middle" fill={ink.muted} fontSize={14} fontWeight={800}>7-ring Lactone?</text>
      </svg>
    );
  }
  if (key === 'u81-q201-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={124} />
        <text x={156} y={64} textAnchor="middle" fill={c.carbon} fontSize={12.5} fontWeight={800}>
          C2 (<tspan fill={c.hydrogen}>2° CHMe</tspan>) &gt; C6 (CH₂)
        </text>
        <McqArrow x1={246} x2={346} y={60} top="O inserts at C2" colored={true} fontSize={11.5} />
        <g transform="translate(454, 66)">
          <polyline points="0,-24 22,-14 27,8 12,24 -12,24 -27,8 -22,-14 0,-24" fill="none" stroke={c.carbon} strokeWidth={2} />
          <VDoubleBond x={0} y1={-24} y2={-38} color={c.oxygen} />
          <text x={0} y={-40} textAnchor="middle" fill={c.oxygen} fontSize={11.5} fontWeight={800}>O</text>
          <circle cx={20} cy={-12} r={8.5} fill="var(--mcq-plate-fill, #FBF8F3)" />
          <text x={20} y={-8} textAnchor="middle" fill={c.nucleophile} fontSize={12} fontWeight={800}>O</text>
          <line x1={27} y1={8} x2={44} y2={14} stroke={c.hydrogen} strokeWidth={2} />
          <text x={48} y={18} fill={c.hydrogen} fontSize={11} fontWeight={800}>CH₃</text>
        </g>
      </svg>
    );
  }
  if (key === 'u81-q201-opt-a') return renderHeptalactone(true);
  if (key === 'u81-q201-opt-b') return renderHeptalactone(false);
  if (key === 'u81-q201-opt-c') {
    return (
      <svg viewBox="0 0 216 102" className="block w-full max-w-[216px] h-auto mx-auto select-none">
        <g transform="translate(80, 56)">
          <polygon points="0,-22 22,-7 14,18 -14,18 -22,-7" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <VDoubleBond x={0} y1={-22} y2={-38} color={ink.oxygen} />
          <text x={0} y={-41} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>O</text>
          <text x={32} y={0} fill={ink.hydrogen} fontSize={11.5} fontWeight={800}>Me (5-ring)</text>
        </g>
      </svg>
    );
  }
  if (key === 'u81-q201-opt-d') {
    return (
      <svg viewBox="0 0 216 102" className="block w-full max-w-[216px] h-auto mx-auto select-none">
        <g transform="translate(80, 56)">
          <HexRing cx={0} cy={0} r={21} color={ink.carbon} />
          <VDoubleBond x={0} y1={-21} y2={-37} color={ink.oxygen} />
          <text x={0} y={-40} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>O</text>
          <text x={32} y={-8} fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OH, Me</text>
        </g>
      </svg>
    );
  }

  /* ==================== Q203: p-MeO vs p-NO2 DIARYL KETONE ==================== */
  if (key === 'u81-q203-prompt') {
    return (
      <svg viewBox="0 0 510 124" className="block w-full max-w-[510px] h-auto mx-auto select-none">
        <McqSurfaceBg width={510} height={124} />
        <text x={156} y={66} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800}>
          p-<tspan fill={ink.nucleophile}>MeO</tspan>—C₆H₄—C(=O)—C₆H₄—<tspan fill={ink.hydrogen}>NO₂</tspan>-p
        </text>
        <McqArrow x1={296} x2={402} y={62} top="CF₃CO₃H" bottom="Which ring shifts?" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={12} />
        <text x={456} y={66} textAnchor="middle" fill={ink.muted} fontSize={14} fontWeight={800}>Ester?</text>
      </svg>
    );
  }
  if (key === 'u81-q203-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={124} />
        <text x={290} y={48} textAnchor="middle" fill={c.nucleophile} fontSize={13.5} fontWeight={800}>
          Electron-rich p-MeO—C₆H₄ shifts onto O  (&gt;&gt; p-O₂N—C₆H₄)
        </text>
        <text x={290} y={80} textAnchor="middle" fill={c.carbon} fontSize={13} fontWeight={800}>
          (p-O₂N—C₆H₄)—C(=O)—<tspan fill={c.oxygen}>O</tspan>—(<tspan fill={c.nucleophile}>C₆H₄—OMe-p</tspan>) ✓
        </text>
      </svg>
    );
  }
  if (key === 'u81-q203-opt-a') return renderEster('O₂N—Ar', 'Ar—OMe', 'hydrogen', 'nucleophile', 'O');
  if (key === 'u81-q203-opt-b') return renderEster('MeO—Ar', 'Ar—NO₂', 'nucleophile', 'hydrogen', 'O');
  if (key === 'u81-q203-opt-c') return renderEster('50 : 50', 'Mixture', 'muted', 'muted', 'O');
  if (key === 'u81-q203-opt-d') return renderEster('Quinone', 'No ester', 'hydrogen', 'muted', 'O');

  /* ==================== Q205: NORCAMPHOR BRIDGEHEAD MIGRATION & PERACID ORDER ==================== */
  if (key === 'u81-q205-prompt') {
    return (
      <svg viewBox="0 0 510 124" className="block w-full max-w-[510px] h-auto mx-auto select-none">
        <McqSurfaceBg width={510} height={124} />
        <g transform="translate(96, 68)">
          <polygon points="-24,14 -24,-14 0,-26 24,-14 24,14 0,26" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <polyline points="-24,-14 0,0 24,-14" fill="none" stroke={ink.carbon} strokeWidth={2} />
          <VDoubleBond x={24} y1={-14} y2={-34} color={ink.oxygen} />
          <text x={24} y={-38} textAnchor="middle" fill={ink.oxygen} fontSize={12} fontWeight={800}>O</text>
          <text x={-36} y={-10} fill={ink.nucleophile} fontSize={11} fontWeight={800}>C1</text>
          <text x={36} y={18} fill={ink.muted} fontSize={11} fontWeight={800}>C3</text>
        </g>
        <McqArrow x1={186} x2={342} y={64} top="CF₃CO₃H (fast)" bottom="vs CH₃CO₃H (slow)" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={12} />
        <text x={428} y={68} textAnchor="middle" fill={ink.muted} fontSize={13.5} fontWeight={800}>Shift + Rate?</text>
      </svg>
    );
  }
  if (key === 'u81-q205-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={124} />
        <text x={290} y={48} textAnchor="middle" fill={c.nucleophile} fontSize={13.5} fontWeight={800}>
          Bridgehead C1 (2° CH) migrates onto O — NO bridgehead C=C formed!
        </text>
        <text x={290} y={78} textAnchor="middle" fill={c.nitrogen} fontSize={12.5} fontWeight={800}>
          Peracid rate: CF₃CO₃H &gt;&gt; m-CPBA &gt; CH₃CO₃H (best RCOO⁻ leaving group)
        </text>
      </svg>
    );
  }
  if (key === 'u81-q205-opt-a') return renderEster('C1 shifts', 'CF₃COO⁻ LG', 'nucleophile', 'nitrogen', 'O');
  if (key === 'u81-q205-opt-b') return renderEster('C3 shifts', 'CH₃COO⁻ LG', 'hydrogen', 'hydrogen', 'O');
  if (key === 'u81-q205-opt-c') return renderEster('C1 shifts', 'Base attack?', 'nucleophile', 'hydrogen', 'O');
  if (key === 'u81-q205-opt-d') return renderEster('Blocked', 'No reaction', 'muted', 'hydrogen', 'O');

  return null;
}
