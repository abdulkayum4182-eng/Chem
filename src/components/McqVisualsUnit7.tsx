import React from 'react';
import {
  HexRing,
  McqArrow,
  McqSurfaceBg,
  VDoubleBond,
  getMcqInk,
} from './McqSvgPrimitives';

/**
 * Structure-first skeletal bond-line SVG renderer for Unit 7:
 * Reimer–Tiemann Formylation, Abnormal Ring Expansion & Kolbe/Aspirin.
 * Monochrome before Check (`colored=false`), conserved-unit colored after (`colored=true`).
 */
export function renderVisualUnit7(
  key: string,
  colored: boolean
): React.ReactElement | null {
  const ink = getMcqInk(colored);

  /* ==================== REUSABLE RING HELPERS ==================== */
  const renderSubstitutedPhenol = (
    topLabel: string | null,
    orthoLabel?: string,
    paraLabel?: string,
    metaLabel?: string,
    subRole: 'nucleophile' | 'oxygen' | 'carbon' = 'nucleophile',
    topRole: 'oxygen' | 'hydrogen' | 'carbon' | 'nucleophile' = 'oxygen'
  ) => (
    <svg viewBox="0 0 198 108" className="block w-full max-w-[198px] h-auto mx-auto select-none">
      <g transform="translate(88, 56)">
        <HexRing cx={0} cy={0} r={22} color={ink.carbon} aromatic />
        {topLabel && (
          <>
            <line x1={0} y1={-22} x2={0} y2={-36} stroke={ink[topRole]} strokeWidth={2.1} />
            <text x={0} y={-40} textAnchor="middle" fill={ink[topRole]} fontSize={12.5} fontWeight={700} className="chem-text">
              {topLabel}
            </text>
          </>
        )}
        {orthoLabel && (
          <>
            <line x1={19} y1={-11} x2={38} y2={-18} stroke={ink[subRole]} strokeWidth={2.1} />
            <text x={42} y={-14} fill={ink[subRole]} fontSize={12.5} fontWeight={800} className="chem-text">
              {orthoLabel}
            </text>
          </>
        )}
        {metaLabel && (
          <>
            <line x1={19} y1={11} x2={38} y2={18} stroke={ink[subRole]} strokeWidth={2.1} />
            <text x={42} y={24} fill={ink[subRole]} fontSize={12.5} fontWeight={800} className="chem-text">
              {metaLabel}
            </text>
          </>
        )}
        {paraLabel && (
          <>
            <line x1={0} y1={22} x2={0} y2={36} stroke={ink[subRole]} strokeWidth={2.1} />
            <text x={0} y={48} textAnchor="middle" fill={ink[subRole]} fontSize={12.5} fontWeight={800} className="chem-text">
              {paraLabel}
            </text>
          </>
        )}
      </g>
    </svg>
  );

  const renderPyridine = (
    clPos: 'none' | 2 | 3 | 4,
    groupLabel = 'Cl',
    c = ink
  ) => (
    <svg viewBox="0 0 186 102" className="block w-full max-w-[186px] h-auto mx-auto select-none">
      <g transform="translate(86, 54)">
        <polyline
          points="-9,20 -20,10 -20,-10 0,-22 20,-10 20,10 9,20"
          fill="none"
          stroke={c.carbon}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
        <circle cx={0} cy={0} r={11.5} fill="none" stroke={c.carbon} strokeWidth={1.6} />
        <text x={0} y={25} textAnchor="middle" fill={c.nitrogen} fontSize={13.5} fontWeight={800} className="chem-text">
          N
        </text>
        {clPos === 2 && (
          <>
            <line x1={20} y1={10} x2={40} y2={18} stroke={c.nucleophile} strokeWidth={2.2} />
            <text x={45} y={24} fill={c.nucleophile} fontSize={13} fontWeight={800} className="chem-text">
              {groupLabel}
            </text>
          </>
        )}
        {clPos === 3 && (
          <>
            <line x1={20} y1={-10} x2={40} y2={-20} stroke={c.nucleophile} strokeWidth={2.2} />
            <text x={45} y={-17} fill={c.nucleophile} fontSize={13} fontWeight={800} className="chem-text">
              {groupLabel}
            </text>
          </>
        )}
        {clPos === 4 && (
          <>
            <line x1={0} y1={-22} x2={0} y2={-38} stroke={c.nucleophile} strokeWidth={2.2} />
            <text x={0} y={-41} textAnchor="middle" fill={c.nucleophile} fontSize={13} fontWeight={800} className="chem-text">
              {groupLabel}
            </text>
          </>
        )}
      </g>
    </svg>
  );

  const renderPyrrole = (c2Sub?: string, c = ink) => (
    <svg viewBox="0 0 186 102" className="block w-full max-w-[186px] h-auto mx-auto select-none">
      <g transform="translate(82, 54)">
        <polyline
          points="-16,15 -22,-7 0,-22 22,-7 16,15"
          fill="none"
          stroke={c.carbon}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
        <line x1={-15} y1={-5} x2={-11} y2={9} stroke={c.carbon} strokeWidth={1.7} />
        <line x1={15} y1={-5} x2={11} y2={9} stroke={c.carbon} strokeWidth={1.7} />
        <line x1={-16} y1={15} x2={-7} y2={19} stroke={c.nitrogen} strokeWidth={2} />
        <line x1={16} y1={15} x2={7} y2={19} stroke={c.nitrogen} strokeWidth={2} />
        <text x={0} y={25} textAnchor="middle" fill={c.nitrogen} fontSize={13} fontWeight={800} className="chem-text">
          NH
        </text>
        {c2Sub && (
          <>
            <line x1={16} y1={15} x2={36} y2={22} stroke={c.nucleophile} strokeWidth={2.2} />
            <text x={41} y={27} fill={c.nucleophile} fontSize={13} fontWeight={800} className="chem-text">
              {c2Sub}
            </text>
          </>
        )}
      </g>
    </svg>
  );

  /* ==========================================================================
     LESSON 7.1 · REIMER–TIEMANN FORMYLATION (Q171, Q173, Q175, Q177, Q178)
     ========================================================================== */

  /* Q171: Phenol + CHCl3 / NaOH -> Salicylaldehyde */
  if (key === 'u71-q171-prompt') {
    return (
      <svg viewBox="0 0 490 124" className="block w-full max-w-[490px] h-auto mx-auto select-none">
        <McqSurfaceBg width={490} height={124} />
        <g transform="translate(82, 72)">
          <HexRing cx={0} cy={0} r={24} color={ink.carbon} aromatic />
          <line x1={0} y1={-24} x2={0} y2={-42} stroke={ink.oxygen} strokeWidth={2.2} />
          <text x={0} y={-46} textAnchor="middle" fill={ink.oxygen} fontSize={13.5} fontWeight={700} className="chem-text">OH</text>
        </g>
        <McqArrow x1={146} x2={342} y={66} top="(1) CHCl₃ / aq. NaOH, 340 K" bottom="(2) H₃O⁺" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={12} />
        <text x={414} y={72} textAnchor="middle" fill={ink.muted} fontSize={20} fontWeight={800} className="chem-text">Major ?</text>
      </svg>
    );
  }
  if (key === 'u71-q171-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 126" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={126} />
        <g transform="translate(74, 72)">
          <HexRing cx={0} cy={0} r={22} color={c.carbon} aromatic />
          <line x1={0} y1={-22} x2={0} y2={-38} stroke={c.oxygen} strokeWidth={2.2} />
          <text x={0} y={-43} textAnchor="middle" fill={c.oxygen} fontSize={13.5} fontWeight={800}>OH</text>
        </g>
        <McqArrow x1={126} x2={290} y={66} top="CHCl₃ / NaOH (:CCl₂)" bottom="ortho chelation → H₃O⁺" colored={true} topRole="nucleophile" bottomRole="nitrogen" fontSize={12} />
        <g transform="translate(360, 72)">
          <HexRing cx={0} cy={0} r={22} color={c.carbon} aromatic />
          <line x1={0} y1={-22} x2={0} y2={-38} stroke={c.oxygen} strokeWidth={2.2} />
          <text x={0} y={-43} textAnchor="middle" fill={c.oxygen} fontSize={13.5} fontWeight={800}>OH</text>
          <line x1={19} y1={-11} x2={40} y2={-18} stroke={c.nucleophile} strokeWidth={2.3} />
          <text x={46} y={-14} fill={c.nucleophile} fontSize={14} fontWeight={800} className="chem-text">CHO</text>
          <text x={46} y={14} fill={c.nitrogen} fontSize={12} fontWeight={700}>Salicylaldehyde (Major ✓)</text>
        </g>
      </svg>
    );
  }
  if (key === 'u71-q171-opt-a') return renderSubstitutedPhenol('OH', 'CHO');
  if (key === 'u71-q171-opt-b') return renderSubstitutedPhenol('OH', undefined, 'CHO');
  if (key === 'u71-q171-opt-c') return renderSubstitutedPhenol('OH', 'COOH');
  if (key === 'u71-q171-opt-d') return renderSubstitutedPhenol('OH', 'Cl');

  /* Q173: Phenol + CCl4 / NaOH -> Salicylic acid */
  if (key === 'u71-q173-prompt') {
    return (
      <svg viewBox="0 0 490 124" className="block w-full max-w-[490px] h-auto mx-auto select-none">
        <McqSurfaceBg width={490} height={124} />
        <g transform="translate(82, 72)">
          <HexRing cx={0} cy={0} r={24} color={ink.carbon} aromatic />
          <line x1={0} y1={-24} x2={0} y2={-42} stroke={ink.oxygen} strokeWidth={2.2} />
          <text x={0} y={-46} textAnchor="middle" fill={ink.oxygen} fontSize={13.5} fontWeight={700} className="chem-text">OH</text>
        </g>
        <McqArrow x1={146} x2={342} y={66} top="(1) CCl₄ / aq. NaOH, Δ" bottom="(2) H₃O⁺" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={12} />
        <text x={414} y={72} textAnchor="middle" fill={ink.muted} fontSize={20} fontWeight={800} className="chem-text">Major ?</text>
      </svg>
    );
  }
  if (key === 'u71-q173-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 126" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={126} />
        <g transform="translate(74, 72)">
          <HexRing cx={0} cy={0} r={22} color={c.carbon} aromatic />
          <line x1={0} y1={-22} x2={0} y2={-38} stroke={c.oxygen} strokeWidth={2.2} />
          <text x={0} y={-43} textAnchor="middle" fill={c.oxygen} fontSize={13.5} fontWeight={800}>OH</text>
        </g>
        <McqArrow x1={126} x2={290} y={66} top="CCl₄ / NaOH (→ —CCl₃)" bottom="hydrolysis → H₃O⁺" colored={true} topRole="nucleophile" bottomRole="nitrogen" fontSize={12} />
        <g transform="translate(360, 72)">
          <HexRing cx={0} cy={0} r={22} color={c.carbon} aromatic />
          <line x1={0} y1={-22} x2={0} y2={-38} stroke={c.oxygen} strokeWidth={2.2} />
          <text x={0} y={-43} textAnchor="middle" fill={c.oxygen} fontSize={13.5} fontWeight={800}>OH</text>
          <line x1={19} y1={-11} x2={40} y2={-18} stroke={c.nucleophile} strokeWidth={2.3} />
          <text x={46} y={-14} fill={c.nucleophile} fontSize={14} fontWeight={800} className="chem-text">COOH</text>
          <text x={46} y={14} fill={c.nitrogen} fontSize={12} fontWeight={700}>Salicylic Acid ✓</text>
        </g>
      </svg>
    );
  }
  if (key === 'u71-q173-opt-a') return renderSubstitutedPhenol('OH', 'COOH');
  if (key === 'u71-q173-opt-b') return renderSubstitutedPhenol('OH', 'CHO');
  if (key === 'u71-q173-opt-c') return renderSubstitutedPhenol('COOH', undefined, undefined, undefined, 'nucleophile', 'nucleophile');
  if (key === 'u71-q173-opt-d') return renderSubstitutedPhenol('OH', undefined, 'Cl');

  /* Q175: p-Cresol + CHCl3 / NaOH -> Blocked C4 cyclohexadienone */
  if (key === 'u71-q175-prompt') {
    return (
      <svg viewBox="0 0 500 132" className="block w-full max-w-[500px] h-auto mx-auto select-none">
        <McqSurfaceBg width={500} height={132} />
        <g transform="translate(82, 68)">
          <HexRing cx={0} cy={0} r={22} color={ink.carbon} aromatic />
          <line x1={0} y1={-22} x2={0} y2={-38} stroke={ink.oxygen} strokeWidth={2.2} />
          <text x={0} y={-42} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={700}>OH</text>
          <line x1={0} y1={22} x2={0} y2={38} stroke={ink.carbon} strokeWidth={2.2} />
          <text x={0} y={50} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={700}>CH₃</text>
        </g>
        <McqArrow x1={144} x2={336} y={66} top="(1) CHCl₃ / aq. NaOH" bottom="(2) H₃O⁺ (abnormal C4)" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={12} />
        <text x={418} y={72} textAnchor="middle" fill={ink.muted} fontSize={16} fontWeight={800}>Dienone ?</text>
      </svg>
    );
  }
  if (key === 'u71-q175-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 660 134" className="block w-full max-w-[660px] h-auto mx-auto select-none">
        <McqSurfaceBg width={660} height={134} />
        <g transform="translate(76, 68)">
          <HexRing cx={0} cy={0} r={21} color={c.carbon} aromatic />
          <line x1={0} y1={-21} x2={0} y2={-36} stroke={c.oxygen} strokeWidth={2.1} />
          <text x={0} y={-40} textAnchor="middle" fill={c.oxygen} fontSize={13} fontWeight={800}>OH</text>
          <line x1={0} y1={21} x2={0} y2={36} stroke={c.nitrogen} strokeWidth={2.1} />
          <text x={0} y={48} textAnchor="middle" fill={c.nitrogen} fontSize={12.5} fontWeight={800}>CH₃</text>
        </g>
        <McqArrow x1={126} x2={296} y={66} top=":CCl₂ hits blocked C4" bottom="NO H at C4 → trapped!" colored={true} topRole="nucleophile" bottomRole="oxygen" fontSize={12} />
        {/* Cyclohexadienone */}
        <g transform="translate(384, 68)">
          <HexRing cx={0} cy={0} r={22} color={c.carbon} />
          <line x1={-14} y1={-8} x2={-14} y2={8} stroke={c.carbon} strokeWidth={2} />
          <line x1={14} y1={-8} x2={14} y2={8} stroke={c.carbon} strokeWidth={2} />
          <VDoubleBond x={0} y1={-40} y2={-22} color={c.oxygen} gap={4} />
          <text x={0} y={-44} textAnchor="middle" fill={c.oxygen} fontSize={13.5} fontWeight={800}>O</text>
          <line x1={0} y1={22} x2={-22} y2={36} stroke={c.nitrogen} strokeWidth={2.2} />
          <text x={-36} y={45} textAnchor="middle" fill={c.nitrogen} fontSize={12.5} fontWeight={800}>CH₃</text>
          <line x1={0} y1={22} x2={24} y2={36} stroke={c.nucleophile} strokeWidth={2.2} />
          <text x={48} y={45} textAnchor="middle" fill={c.nucleophile} fontSize={12.5} fontWeight={800}>CHCl₂</text>
          <text x={122} y={4} fill={c.oxygen} fontSize={12} fontWeight={700}>Unhydrolyzed —CHCl₂ ✓</text>
        </g>
      </svg>
    );
  }
  const renderDienoneOpt = (rightGroup: string, orthoQuinone = false) => (
    <svg viewBox="0 0 198 112" className="block w-full max-w-[198px] h-auto mx-auto select-none">
      <g transform="translate(96, 56)">
        <HexRing cx={0} cy={0} r={21} color={ink.carbon} />
        <VDoubleBond x={0} y1={-37} y2={-21} color={ink.oxygen} gap={3.8} />
        <text x={0} y={-41} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>O</text>
        {orthoQuinone ? (
          <>
            <line x1={-14} y1={-7} x2={-14} y2={7} stroke={ink.carbon} strokeWidth={1.9} />
            <line x1={-6} y1={15} x2={9} y2={7} stroke={ink.carbon} strokeWidth={1.9} />
            <line x1={18.2} y1={-10.5} x2={38} y2={-20} stroke={ink.carbon} strokeWidth={2} />
            <line x1={18.2} y1={-10.5} x2={38} y2={2} stroke={ink.nucleophile} strokeWidth={2} />
            <text x={44} y={-18} fill={ink.carbon} fontSize={11.5} fontWeight={700}>CH₃</text>
            <text x={44} y={8} fill={ink.nucleophile} fontSize={11.5} fontWeight={800}>{rightGroup}</text>
          </>
        ) : (
          <>
            <line x1={-13.5} y1={-7} x2={-13.5} y2={7} stroke={ink.carbon} strokeWidth={1.9} />
            <line x1={13.5} y1={-7} x2={13.5} y2={7} stroke={ink.carbon} strokeWidth={1.9} />
            <line x1={0} y1={21} x2={-22} y2={34} stroke={ink.carbon} strokeWidth={2.1} />
            <text x={-36} y={42} textAnchor="middle" fill={ink.carbon} fontSize={12} fontWeight={700}>CH₃</text>
            <line x1={0} y1={21} x2={22} y2={34} stroke={ink.nucleophile} strokeWidth={2.1} />
            <text x={44} y={42} textAnchor="middle" fill={ink.nucleophile} fontSize={12} fontWeight={800}>{rightGroup}</text>
          </>
        )}
      </g>
    </svg>
  );
  if (key === 'u71-q175-opt-a') return renderDienoneOpt('CHCl₂');
  if (key === 'u71-q175-opt-b') return renderDienoneOpt('CHO');
  if (key === 'u71-q175-opt-c') return renderSubstitutedPhenol('OH', undefined, 'CHO');
  if (key === 'u71-q175-opt-d') return renderDienoneOpt('CHCl₂', true);

  /* Q177: 2,6-Dimethylphenol + CHCl3 / NaOH -> para-CHO */
  if (key === 'u71-q177-prompt') {
    return (
      <svg viewBox="0 0 490 126" className="block w-full max-w-[490px] h-auto mx-auto select-none">
        <McqSurfaceBg width={490} height={126} />
        <g transform="translate(88, 70)">
          <HexRing cx={0} cy={0} r={22} color={ink.carbon} aromatic />
          <line x1={0} y1={-22} x2={0} y2={-38} stroke={ink.oxygen} strokeWidth={2.2} />
          <text x={0} y={-42} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={700}>OH</text>
          <line x1={-19} y1={-11} x2={-36} y2={-18} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={19} y1={-11} x2={36} y2={-18} stroke={ink.carbon} strokeWidth={2.1} />
        </g>
        <McqArrow x1={154} x2={340} y={66} top="(1) CHCl₃ / aq. NaOH" bottom="(2) H₃O⁺" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={12} />
        <text x={416} y={72} textAnchor="middle" fill={ink.muted} fontSize={16} fontWeight={800}>Aldehyde ?</text>
      </svg>
    );
  }
  if (key === 'u71-q177-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 132" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={132} />
        <g transform="translate(80, 68)">
          <HexRing cx={0} cy={0} r={21} color={c.carbon} aromatic />
          <line x1={0} y1={-21} x2={0} y2={-36} stroke={c.oxygen} strokeWidth={2.1} />
          <text x={0} y={-40} textAnchor="middle" fill={c.oxygen} fontSize={13} fontWeight={800}>OH</text>
          <line x1={-18} y1={-10.5} x2={-34} y2={-17} stroke={c.nitrogen} strokeWidth={2.1} />
          <line x1={18} y1={-10.5} x2={34} y2={-17} stroke={c.nitrogen} strokeWidth={2.1} />
        </g>
        <McqArrow x1={144} x2={306} y={66} top="Both ortho blocked" bottom="→ para C4 formylation" colored={true} topRole="oxygen" bottomRole="nucleophile" fontSize={12} />
        <g transform="translate(382, 64)">
          <HexRing cx={0} cy={0} r={21} color={c.carbon} aromatic />
          <line x1={0} y1={-21} x2={0} y2={-36} stroke={c.oxygen} strokeWidth={2.1} />
          <text x={0} y={-40} textAnchor="middle" fill={c.oxygen} fontSize={13} fontWeight={800}>OH</text>
          <line x1={-18} y1={-10.5} x2={-34} y2={-17} stroke={c.nitrogen} strokeWidth={2.1} />
          <line x1={18} y1={-10.5} x2={34} y2={-17} stroke={c.nitrogen} strokeWidth={2.1} />
          <line x1={0} y1={21} x2={0} y2={38} stroke={c.nucleophile} strokeWidth={2.3} />
          <text x={0} y={51} textAnchor="middle" fill={c.nucleophile} fontSize={13.5} fontWeight={800}>CHO</text>
          <text x={108} y={6} fill={c.nitrogen} fontSize={12} fontWeight={700}>Para-CHO ✓</text>
        </g>
      </svg>
    );
  }
  if (key === 'u71-q177-opt-a') {
    return (
      <svg viewBox="0 0 198 112" className="block w-full max-w-[198px] h-auto mx-auto select-none">
        <g transform="translate(99, 54)">
          <HexRing cx={0} cy={0} r={21} color={ink.carbon} aromatic />
          <line x1={0} y1={-21} x2={0} y2={-34} stroke={ink.oxygen} strokeWidth={2.1} />
          <text x={0} y={-38} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={700}>OH</text>
          <line x1={-18} y1={-10.5} x2={-34} y2={-17} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={18} y1={-10.5} x2={34} y2={-17} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={0} y1={21} x2={0} y2={36} stroke={ink.nucleophile} strokeWidth={2.2} />
          <text x={0} y={48} textAnchor="middle" fill={ink.nucleophile} fontSize={13} fontWeight={800}>CHO</text>
        </g>
      </svg>
    );
  }
  if (key === 'u71-q177-opt-b') {
    return (
      <svg viewBox="0 0 198 112" className="block w-full max-w-[198px] h-auto mx-auto select-none">
        <g transform="translate(86, 56)">
          <HexRing cx={0} cy={0} r={21} color={ink.carbon} aromatic />
          <line x1={0} y1={-21} x2={0} y2={-34} stroke={ink.oxygen} strokeWidth={2.1} />
          <text x={0} y={-38} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={700}>OH</text>
          <line x1={-18} y1={-10.5} x2={-34} y2={-17} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={0} y1={21} x2={0} y2={36} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={18} y1={-10.5} x2={36} y2={-17} stroke={ink.nucleophile} strokeWidth={2.2} />
          <text x={42} y={-13} fill={ink.nucleophile} fontSize={12.5} fontWeight={800}>CHO</text>
        </g>
      </svg>
    );
  }
  if (key === 'u71-q177-opt-c') {
    return (
      <svg viewBox="0 0 198 112" className="block w-full max-w-[198px] h-auto mx-auto select-none">
        <g transform="translate(86, 56)">
          <HexRing cx={0} cy={0} r={21} color={ink.carbon} aromatic />
          <line x1={0} y1={-21} x2={0} y2={-34} stroke={ink.oxygen} strokeWidth={2.1} />
          <text x={0} y={-38} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={700}>OH</text>
          <line x1={-18} y1={-10.5} x2={-34} y2={-17} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={18} y1={-10.5} x2={34} y2={-17} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={18} y1={10.5} x2={36} y2={18} stroke={ink.nucleophile} strokeWidth={2.2} />
          <text x={42} y={24} fill={ink.nucleophile} fontSize={12.5} fontWeight={800}>CHO</text>
        </g>
      </svg>
    );
  }
  if (key === 'u71-q177-opt-d') {
    return (
      <svg viewBox="0 0 198 112" className="block w-full max-w-[198px] h-auto mx-auto select-none">
        <text x={99} y={60} textAnchor="middle" fill={ink.muted} fontSize={13.5} fontWeight={700}>No Aromatic Aldehyde</text>
      </svg>
    );
  }

  /* Q178: β-Naphthol + CHCl3 / NaOH -> 2-Hydroxy-1-naphthaldehyde */
  const renderNaphthol = (choAt: 'none' | 'c1' | 'c3' | 'c6', c = ink) => (
    <svg viewBox="0 0 212 108" className="block w-full max-w-[212px] h-auto mx-auto select-none">
      <g transform="translate(76, 58)">
        <HexRing cx={0} cy={0} r={21} color={c.carbon} aromatic />
        <HexRing cx={36.4} cy={0} r={21} color={c.carbon} aromatic />
        {/* C2-OH at upper-right of right ring: (36.4 + 18.2, -10.5) = (54.6, -10.5) */}
        <line x1={54.6} y1={-10.5} x2={72} y2={-20} stroke={c.oxygen} strokeWidth={2.1} />
        <text x={76} y={-17} fill={c.oxygen} fontSize={12.5} fontWeight={800}>OH</text>
        {choAt === 'c1' && (
          <>
            <line x1={36.4} y1={-21} x2={36.4} y2={-36} stroke={c.nucleophile} strokeWidth={2.2} />
            <text x={36.4} y={-40} textAnchor="middle" fill={c.nucleophile} fontSize={12.5} fontWeight={800}>CHO</text>
          </>
        )}
        {choAt === 'c3' && (
          <>
            <line x1={54.6} y1={10.5} x2={72} y2={20} stroke={c.nucleophile} strokeWidth={2.2} />
            <text x={76} y={26} fill={c.nucleophile} fontSize={12.5} fontWeight={800}>CHO</text>
          </>
        )}
        {choAt === 'c6' && (
          <>
            <line x1={-18.2} y1={-10.5} x2={-36} y2={-20} stroke={c.nucleophile} strokeWidth={2.2} />
            <text x={-52} y={-16} textAnchor="middle" fill={c.nucleophile} fontSize={12.5} fontWeight={800}>CHO</text>
          </>
        )}
      </g>
    </svg>
  );

  if (key === 'u71-q178-prompt') {
    return (
      <svg viewBox="0 0 510 124" className="block w-full max-w-[510px] h-auto mx-auto select-none">
        <McqSurfaceBg width={510} height={124} />
        <g transform="translate(68, 66)">
          <HexRing cx={0} cy={0} r={22} color={ink.carbon} aromatic />
          <HexRing cx={38.1} cy={0} r={22} color={ink.carbon} aromatic />
          <line x1={57.1} y1={-11} x2={76} y2={-20} stroke={ink.oxygen} strokeWidth={2.2} />
          <text x={80} y={-16} fill={ink.oxygen} fontSize={13.5} fontWeight={700}>OH</text>
          <text x={19} y={38} textAnchor="middle" fill={ink.muted} fontSize={11.5} fontWeight={700}>β-Naphthol</text>
        </g>
        <McqArrow x1={184} x2={364} y={62} top="(1) CHCl₃ / aq. NaOH" bottom="(2) H₃O⁺" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={12} />
        <text x={436} y={68} textAnchor="middle" fill={ink.muted} fontSize={19} fontWeight={800}>?</text>
      </svg>
    );
  }
  if (key === 'u71-q178-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 128" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={128} />
        <g transform="translate(56, 68)">
          <HexRing cx={0} cy={0} r={20} color={c.carbon} aromatic />
          <HexRing cx={34.6} cy={0} r={20} color={c.carbon} aromatic />
          <line x1={52} y1={-10} x2={68} y2={-18} stroke={c.oxygen} strokeWidth={2.1} />
          <text x={72} y={-14} fill={c.oxygen} fontSize={13} fontWeight={800}>OH</text>
        </g>
        <McqArrow x1={164} x2={322} y={66} top="C1 attack preserves" bottom="left benzene sextet ✓" colored={true} topRole="nucleophile" bottomRole="nitrogen" fontSize={11.5} />
        <g transform="translate(384, 72)">
          <HexRing cx={0} cy={0} r={20} color={c.carbon} aromatic />
          <HexRing cx={34.6} cy={0} r={20} color={c.carbon} aromatic />
          <line x1={52} y1={-10} x2={68} y2={-18} stroke={c.oxygen} strokeWidth={2.1} />
          <text x={72} y={-14} fill={c.oxygen} fontSize={13} fontWeight={800}>OH</text>
          <line x1={34.6} y1={-20} x2={34.6} y2={-36} stroke={c.nucleophile} strokeWidth={2.3} />
          <text x={34.6} y={-40} textAnchor="middle" fill={c.nucleophile} fontSize={13} fontWeight={800}>CHO</text>
          <text x={42} y={36} textAnchor="middle" fill={c.nitrogen} fontSize={11.5} fontWeight={800}>2-Hydroxy-1-naphthaldehyde</text>
        </g>
      </svg>
    );
  }
  if (key === 'u71-q178-opt-a') return renderNaphthol('c1');
  if (key === 'u71-q178-opt-b') return renderNaphthol('c3');
  if (key === 'u71-q178-opt-c') return renderNaphthol('c6');
  if (key === 'u71-q178-opt-d') {
    return (
      <svg viewBox="0 0 212 108" className="block w-full max-w-[212px] h-auto mx-auto select-none">
        <text x={106} y={58} textAnchor="middle" fill={ink.muted} fontSize={13} fontWeight={700}>50:50 C1 + C3 Mixture</text>
      </svg>
    );
  }

  /* ==========================================================================
     LESSON 7.2 · ABNORMAL RING EXPANSION (Q179, Q180, Q181, Q182)
     ========================================================================== */

  /* Q179: Pyrrole -> 3-Chloropyridine */
  if (key === 'u72-q179-prompt') {
    return (
      <svg viewBox="0 0 490 120" className="block w-full max-w-[490px] h-auto mx-auto select-none">
        <McqSurfaceBg width={490} height={120} />
        <g transform="translate(88, 60)">
          <polyline points="-18,16 -24,-8 0,-24 24,-8 18,16" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <line x1={-17} y1={-6} x2={-13} y2={10} stroke={ink.carbon} strokeWidth={1.8} />
          <line x1={17} y1={-6} x2={13} y2={10} stroke={ink.carbon} strokeWidth={1.8} />
          <line x1={-18} y1={16} x2={-7} y2={20} stroke={ink.nitrogen} strokeWidth={2.1} />
          <line x1={18} y1={16} x2={7} y2={20} stroke={ink.nitrogen} strokeWidth={2.1} />
          <text x={0} y={26} textAnchor="middle" fill={ink.nitrogen} fontSize={13.5} fontWeight={800}>NH</text>
        </g>
        <McqArrow x1={154} x2={336} y={60} top="CHCl₃ / NaOH (or KOtBu)" bottom="ring expansion" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={12} />
        <text x={412} y={66} textAnchor="middle" fill={ink.muted} fontSize={17} fontWeight={800}>6-Ring ?</text>
      </svg>
    );
  }
  if (key === 'u72-q179-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 122" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={122} />
        <g transform="translate(66, 62)">
          <polyline points="-16,14 -22,-7 0,-21 22,-7 16,14" fill="none" stroke={c.carbon} strokeWidth={2.1} />
          <line x1={-15} y1={-5} x2={-11} y2={9} stroke={c.carbon} strokeWidth={1.6} />
          <line x1={15} y1={-5} x2={11} y2={9} stroke={c.carbon} strokeWidth={1.6} />
          <text x={0} y={23} textAnchor="middle" fill={c.nitrogen} fontSize={13} fontWeight={800}>NH</text>
        </g>
        <McqArrow x1={116} x2={252} y={60} top=":CCl₂ on C2=C3" bottom="bicyclic unzip −HCl" colored={true} topRole="nucleophile" bottomRole="oxygen" fontSize={11.5} />
        <g transform="translate(324, 62)">
          <polyline points="-9,20 -20,10 -20,-10 0,-22 20,-10 20,10 9,20" fill="none" stroke={c.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <circle cx={0} cy={0} r={11.5} fill="none" stroke={c.carbon} strokeWidth={1.6} />
          <text x={0} y={25} textAnchor="middle" fill={c.nitrogen} fontSize={13.5} fontWeight={800}>N</text>
          <circle cx={20} cy={-10} r={3.8} fill={c.nucleophile} />
          <line x1={20} y1={-10} x2={42} y2={-20} stroke={c.nucleophile} strokeWidth={2.3} />
          <text x={52} y={-16} fill={c.nucleophile} fontSize={13.5} fontWeight={800}>Cl</text>
          <text x={122} y={6} fill={c.nucleophile} fontSize={13} fontWeight={800}>3-Chloropyridine ✓</text>
        </g>
      </svg>
    );
  }
  if (key === 'u72-q179-opt-a') return renderPyridine(3);
  if (key === 'u72-q179-opt-b') return renderPyridine(2);
  if (key === 'u72-q179-opt-c') return renderPyridine(4);
  if (key === 'u72-q179-opt-d') return renderPyridine('none');

  /* Q180: Indole -> 3-Chloroquinoline */
  const renderQuinoline = (
    variant: '3-cl-quin' | '2-cl-quin' | '4-cl-isoquin' | '1-cl-naph',
    c = ink
  ) => (
    <svg viewBox="0 0 212 104" className="block w-full max-w-[212px] h-auto mx-auto select-none">
      <g transform="translate(74, 54)">
        <HexRing cx={0} cy={0} r={21} color={c.carbon} aromatic />
        {variant === '1-cl-naph' ? (
          <>
            <HexRing cx={36.4} cy={0} r={21} color={c.carbon} aromatic />
            <line x1={36.4} y1={-21} x2={36.4} y2={-36} stroke={c.nucleophile} strokeWidth={2.1} />
            <text x={36.4} y={-40} textAnchor="middle" fill={c.nucleophile} fontSize={12.5} fontWeight={800}>Cl</text>
          </>
        ) : (
          <g transform="translate(36.4, 0)">
            <HexRing cx={0} cy={0} r={21} color={c.carbon} aromatic />
            {variant === '4-cl-isoquin' ? (
              <>
                {/* N at right-lower (C2 of isoquinoline) */}
                <circle cx={18.2} cy={10.5} r={8} fill="var(--mcq-plate-fill, #F8FAFD)" />
                <text x={18.2} y={15} textAnchor="middle" fill={c.nitrogen} fontSize={12.5} fontWeight={800}>N</text>
                <line x1={0} y1={-21} x2={0} y2={-36} stroke={c.nucleophile} strokeWidth={2.1} />
                <text x={0} y={-40} textAnchor="middle" fill={c.nucleophile} fontSize={12.5} fontWeight={800}>Cl</text>
              </>
            ) : (
              <>
                {/* N at bottom vertex of right ring (Quinoline position 1) */}
                <circle cx={0} cy={21} r={8} fill="var(--mcq-plate-fill, #F8FAFD)" />
                <text x={0} y={25.5} textAnchor="middle" fill={c.nitrogen} fontSize={12.5} fontWeight={800}>N</text>
                {variant === '3-cl-quin' && (
                  <>
                    <line x1={18.2} y1={-10.5} x2={38} y2={-18} stroke={c.nucleophile} strokeWidth={2.2} />
                    <text x={44} y={-14} fill={c.nucleophile} fontSize={12.5} fontWeight={800}>Cl</text>
                  </>
                )}
                {variant === '2-cl-quin' && (
                  <>
                    <line x1={18.2} y1={10.5} x2={38} y2={18} stroke={c.nucleophile} strokeWidth={2.2} />
                    <text x={44} y={24} fill={c.nucleophile} fontSize={12.5} fontWeight={800}>Cl</text>
                  </>
                )}
              </>
            )}
          </g>
        )}
      </g>
    </svg>
  );

  if (key === 'u72-q180-prompt') {
    return (
      <svg viewBox="0 0 500 120" className="block w-full max-w-[500px] h-auto mx-auto select-none">
        <McqSurfaceBg width={500} height={120} />
        <g transform="translate(72, 60)">
          <HexRing cx={0} cy={0} r={22} color={ink.carbon} aromatic />
          {/* Fused 5-membered pyrrole on right edge (19,-11) to (19,11) */}
          <polyline points="19,-11 40,-16 52,0 40,16 19,11" fill="none" stroke={ink.carbon} strokeWidth={2.1} strokeLinejoin="round" />
          <line x1={38} y1={-10} x2={46} y2={0} stroke={ink.carbon} strokeWidth={1.7} />
          <circle cx={38} cy={16} r={8.5} fill="var(--mcq-plate-fill, #F8FAFD)" />
          <text x={38} y={20} textAnchor="middle" fill={ink.nitrogen} fontSize={12} fontWeight={800}>NH</text>
          <text x={18} y={38} textAnchor="middle" fill={ink.muted} fontSize={11.5} fontWeight={700}>Indole</text>
        </g>
        <McqArrow x1={164} x2={342} y={58} top="CHCl₃ / aq. NaOH, Δ" bottom="abnormal RT expansion" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={12} />
        <text x={418} y={64} textAnchor="middle" fill={ink.muted} fontSize={17} fontWeight={800}>6,6-Ring ?</text>
      </svg>
    );
  }
  if (key === 'u72-q180-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={120} />
        <text x={58} y={64} textAnchor="middle" fill={c.carbon} fontSize={14} fontWeight={800}>Indole</text>
        <McqArrow x1={104} x2={260} y={58} top=":CCl₂ on pyrrole C2=C3" bottom="−HCl ring expansion" colored={true} topRole="nucleophile" bottomRole="oxygen" fontSize={11.5} />
        <g transform="translate(324, 60)">
          <HexRing cx={0} cy={0} r={21} color={c.carbon} aromatic />
          <g transform="translate(36.4, 0)">
            <HexRing cx={0} cy={0} r={21} color={c.carbon} aromatic />
            <circle cx={0} cy={21} r={8} fill="var(--mcq-plate-fill, #F8FAFD)" />
            <text x={0} y={25.5} textAnchor="middle" fill={c.nitrogen} fontSize={12.5} fontWeight={800}>N</text>
            <line x1={18.2} y1={-10.5} x2={38} y2={-18} stroke={c.nucleophile} strokeWidth={2.3} />
            <text x={44} y={-14} fill={c.nucleophile} fontSize={13} fontWeight={800}>Cl</text>
          </g>
          <text x={140} y={6} fill={c.nucleophile} fontSize={12.5} fontWeight={800}>3-Chloroquinoline ✓</text>
        </g>
      </svg>
    );
  }
  if (key === 'u72-q180-opt-a') return renderQuinoline('3-cl-quin');
  if (key === 'u72-q180-opt-b') return renderQuinoline('2-cl-quin');
  if (key === 'u72-q180-opt-c') return renderQuinoline('4-cl-isoquin');
  if (key === 'u72-q180-opt-d') return renderQuinoline('1-cl-naph');

  /* Q181: Cyclopentadiene + CHCl3 / base -> Chlorobenzene */
  if (key === 'u72-q181-prompt') {
    return (
      <svg viewBox="0 0 490 120" className="block w-full max-w-[490px] h-auto mx-auto select-none">
        <McqSurfaceBg width={490} height={120} />
        <g transform="translate(88, 60)">
          <polygon points="0,-24 23,-7 14,20 -14,20 -23,-7" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <line x1={-17} y1={-5} x2={-11} y2={14} stroke={ink.carbon} strokeWidth={1.8} />
          <line x1={17} y1={-5} x2={11} y2={14} stroke={ink.carbon} strokeWidth={1.8} />
          <text x={0} y={39} textAnchor="middle" fill={ink.muted} fontSize={11} fontWeight={700}>Cyclopentadiene</text>
        </g>
        <McqArrow x1={154} x2={336} y={58} top="CHCl₃ / NaOH (or EtONa)" bottom="5 → 6 expansion" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={12} />
        <text x={412} y={64} textAnchor="middle" fill={ink.muted} fontSize={19} fontWeight={800}>?</text>
      </svg>
    );
  }
  if (key === 'u72-q181-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={120} />
        <g transform="translate(74, 60)">
          <polygon points="0,-22 21,-6 13,18 -13,18 -21,-6" fill="none" stroke={c.carbon} strokeWidth={2.2} />
          <line x1={-15} y1={-4} x2={-10} y2={12} stroke={c.carbon} strokeWidth={1.7} />
          <line x1={15} y1={-4} x2={10} y2={12} stroke={c.carbon} strokeWidth={1.7} />
        </g>
        <McqArrow x1={126} x2={292} y={58} top="Base + :CCl₂" bottom="−Cl⁻ → 6π aromaticity!" colored={true} topRole="nucleophile" bottomRole="nitrogen" fontSize={12} />
        <g transform="translate(364, 62)">
          <HexRing cx={0} cy={0} r={22} color={c.carbon} aromatic />
          <line x1={22} y1={0} x2={44} y2={0} stroke={c.nucleophile} strokeWidth={2.3} />
          <text x={52} y={5} fill={c.nucleophile} fontSize={14} fontWeight={800}>Cl</text>
          <text x={118} y={5} fill={c.nitrogen} fontSize={12.5} fontWeight={800}>Chlorobenzene ✓</text>
        </g>
      </svg>
    );
  }
  if (key === 'u72-q181-opt-a') return renderSubstitutedPhenol('Cl', undefined, undefined, undefined, 'nucleophile', 'nucleophile');
  if (key === 'u72-q181-opt-b') return renderSubstitutedPhenol('CHO', undefined, undefined, undefined, 'nucleophile', 'nucleophile');
  if (key === 'u72-q181-opt-c') return renderSubstitutedPhenol('Cl', 'Cl', undefined, undefined, 'nucleophile', 'nucleophile');
  if (key === 'u72-q181-opt-d') {
    return (
      <svg viewBox="0 0 186 102" className="block w-full max-w-[186px] h-auto mx-auto select-none">
        <g transform="translate(93, 52)">
          <HexRing cx={0} cy={0} r={22} color={ink.carbon} />
          <line x1={-14} y1={-8} x2={-14} y2={8} stroke={ink.carbon} strokeWidth={1.9} />
          <line x1={14} y1={-8} x2={14} y2={8} stroke={ink.carbon} strokeWidth={1.9} />
        </g>
      </svg>
    );
  }

  /* Q182: Competing normal & abnormal products of Pyrrole + CHCl3 / NaOH */
  if (key === 'u72-q182-prompt') {
    return (
      <svg viewBox="0 0 490 116" className="block w-full max-w-[490px] h-auto mx-auto select-none">
        <McqSurfaceBg width={490} height={116} />
        <g transform="translate(86, 58)">
          <polyline points="-16,15 -22,-7 0,-22 22,-7 16,15" fill="none" stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={-15} y1={-5} x2={-11} y2={9} stroke={ink.carbon} strokeWidth={1.7} />
          <line x1={15} y1={-5} x2={11} y2={9} stroke={ink.carbon} strokeWidth={1.7} />
          <text x={0} y={24} textAnchor="middle" fill={ink.nitrogen} fontSize={13} fontWeight={800}>NH</text>
        </g>
        <McqArrow x1={148} x2={326} y={56} top="CHCl₃ / aq. NaOH, Δ" bottom="Normal + Abnormal" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={12} />
        <text x={408} y={62} textAnchor="middle" fill={ink.muted} fontSize={16} fontWeight={800}>Products ?</text>
      </svg>
    );
  }
  if (key === 'u72-q182-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={116} />
        <text x={290} y={44} textAnchor="middle" fill={c.nucleophile} fontSize={14} fontWeight={800}>
          Normal RT (C2 substitution): Pyrrole-2-carbaldehyde ✓
        </text>
        <text x={290} y={78} textAnchor="middle" fill={c.nitrogen} fontSize={14} fontWeight={800}>
          Abnormal RT (C2=C3 expansion): 3-Chloropyridine ✓
        </text>
      </svg>
    );
  }
  if (key === 'u72-q182-opt-a') return renderPyrrole('CHO');
  if (key === 'u72-q182-opt-b') return renderPyridine(3, 'Cl');
  if (key === 'u72-q182-opt-c') return renderPyridine(2, 'Cl');
  if (key === 'u72-q182-opt-d') return renderPyridine(3, 'CHO');

  /* ==========================================================================
     LESSON 7.3 · KOLBE'S REACTION & ASPIRIN (Q188, Q189, Q190, Q191)
     ========================================================================== */

  /* Q188: Phenol + NaOH + CO2 (400 K, 4-7 atm) -> H3O+ */
  if (key === 'u73-q188-prompt') {
    return (
      <svg viewBox="0 0 510 124" className="block w-full max-w-[510px] h-auto mx-auto select-none">
        <McqSurfaceBg width={510} height={124} />
        <g transform="translate(76, 70)">
          <HexRing cx={0} cy={0} r={23} color={ink.carbon} aromatic />
          <line x1={0} y1={-23} x2={0} y2={-40} stroke={ink.oxygen} strokeWidth={2.2} />
          <text x={0} y={-44} textAnchor="middle" fill={ink.oxygen} fontSize={13.5} fontWeight={700}>OH</text>
        </g>
        <McqArrow x1={134} x2={364} y={64} top="(1) NaOH   (2) CO₂, 400 K, 4–7 atm" bottom="(3) H₃O⁺ (Kolbe–Schmitt)" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={11.5} />
        <text x={436} y={70} textAnchor="middle" fill={ink.muted} fontSize={18} fontWeight={800}>Major ?</text>
      </svg>
    );
  }
  if (key === 'u73-q188-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 126" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={126} />
        <g transform="translate(72, 72)">
          <HexRing cx={0} cy={0} r={22} color={c.carbon} aromatic />
          <line x1={0} y1={-22} x2={0} y2={-38} stroke={c.oxygen} strokeWidth={2.2} />
          <text x={0} y={-42} textAnchor="middle" fill={c.oxygen} fontSize={13.5} fontWeight={800}>O⁻Na⁺</text>
        </g>
        <McqArrow x1={130} x2={296} y={66} top="CO₂ (Na⁺ ortho chelate)" bottom="400 K → H₃O⁺" colored={true} topRole="nucleophile" bottomRole="nitrogen" fontSize={11.5} />
        <g transform="translate(362, 72)">
          <HexRing cx={0} cy={0} r={22} color={c.carbon} aromatic />
          <line x1={0} y1={-22} x2={0} y2={-38} stroke={c.oxygen} strokeWidth={2.2} />
          <text x={0} y={-42} textAnchor="middle" fill={c.oxygen} fontSize={13.5} fontWeight={800}>OH</text>
          <line x1={19} y1={-11} x2={40} y2={-18} stroke={c.nucleophile} strokeWidth={2.3} />
          <text x={46} y={-14} fill={c.nucleophile} fontSize={14} fontWeight={800}>COOH</text>
          <text x={46} y={14} fill={c.nitrogen} fontSize={12} fontWeight={700}>Salicylic Acid ✓</text>
        </g>
      </svg>
    );
  }
  if (key === 'u73-q188-opt-a') return renderSubstitutedPhenol('OH', 'COOH');
  if (key === 'u73-q188-opt-b') return renderSubstitutedPhenol('OH', undefined, 'COOH');
  if (key === 'u73-q188-opt-c') return renderSubstitutedPhenol('OH', 'CHO');
  if (key === 'u73-q188-opt-d') {
    return (
      <svg viewBox="0 0 198 108" className="block w-full max-w-[198px] h-auto mx-auto select-none">
        <text x={99} y={58} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={700} className="chem-text">
          Ph—O—CO—O—Ph
        </text>
      </svg>
    );
  }

  /* Q189: PhO-K+ + CO2 at 200 °C -> para-hydroxybenzoic acid */
  if (key === 'u73-q189-prompt') {
    return (
      <svg viewBox="0 0 510 124" className="block w-full max-w-[510px] h-auto mx-auto select-none">
        <McqSurfaceBg width={510} height={124} />
        <g transform="translate(80, 72)">
          <HexRing cx={0} cy={0} r={23} color={ink.carbon} aromatic />
          <line x1={0} y1={-23} x2={0} y2={-40} stroke={ink.oxygen} strokeWidth={2.2} />
          <text x={0} y={-44} textAnchor="middle" fill={ink.oxygen} fontSize={13.5} fontWeight={800}>O⁻K⁺</text>
        </g>
        <McqArrow x1={142} x2={358} y={66} top="(1) CO₂, 200 °C (high Δ)" bottom="(2) H₃O⁺" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={12} />
        <text x={434} y={72} textAnchor="middle" fill={ink.muted} fontSize={18} fontWeight={800}>Major ?</text>
      </svg>
    );
  }
  if (key === 'u73-q189-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 132" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={132} />
        <g transform="translate(76, 68)">
          <HexRing cx={0} cy={0} r={21} color={c.carbon} aromatic />
          <line x1={0} y1={-21} x2={0} y2={-36} stroke={c.oxygen} strokeWidth={2.1} />
          <text x={0} y={-40} textAnchor="middle" fill={c.oxygen} fontSize={13.5} fontWeight={800}>O⁻K⁺</text>
        </g>
        <McqArrow x1={134} x2={308} y={66} top="Bulky K⁺ + 200 °C" bottom="weak ortho chelation → PARA" colored={true} topRole="oxygen" bottomRole="nucleophile" fontSize={11.5} />
        <g transform="translate(384, 62)">
          <HexRing cx={0} cy={0} r={21} color={c.carbon} aromatic />
          <line x1={0} y1={-21} x2={0} y2={-36} stroke={c.oxygen} strokeWidth={2.1} />
          <text x={0} y={-40} textAnchor="middle" fill={c.oxygen} fontSize={13} fontWeight={800}>OH</text>
          <line x1={0} y1={21} x2={0} y2={38} stroke={c.nucleophile} strokeWidth={2.3} />
          <text x={0} y={51} textAnchor="middle" fill={c.nucleophile} fontSize={13.5} fontWeight={800}>COOH</text>
          <text x={102} y={6} fill={c.nitrogen} fontSize={12} fontWeight={800}>Para Major ✓</text>
        </g>
      </svg>
    );
  }
  if (key === 'u73-q189-opt-a') return renderSubstitutedPhenol('OH', undefined, 'COOH');
  if (key === 'u73-q189-opt-b') return renderSubstitutedPhenol('OH', 'COOH');
  if (key === 'u73-q189-opt-c') return renderSubstitutedPhenol('OH', undefined, undefined, 'COOH');
  if (key === 'u73-q189-opt-d') return renderSubstitutedPhenol('OH');

  /* Q190: Salicylic acid + Ac2O / H+ -> Aspirin */
  if (key === 'u73-q190-prompt') {
    return (
      <svg viewBox="0 0 510 124" className="block w-full max-w-[510px] h-auto mx-auto select-none">
        <McqSurfaceBg width={510} height={124} />
        <g transform="translate(76, 72)">
          <HexRing cx={0} cy={0} r={22} color={ink.carbon} aromatic />
          <line x1={0} y1={-22} x2={0} y2={-38} stroke={ink.oxygen} strokeWidth={2.2} />
          <text x={0} y={-42} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={700}>OH</text>
          <line x1={19} y1={-11} x2={38} y2={-18} stroke={ink.nucleophile} strokeWidth={2.1} />
          <text x={42} y={-14} fill={ink.nucleophile} fontSize={13} fontWeight={700}>COOH</text>
        </g>
        <McqArrow x1={180} x2={358} y={66} top="(CH₃CO)₂O / cat. H₂SO₄" bottom="warm" colored={colored} topRole="hydrogen" bottomRole="muted" fontSize={12} />
        <text x={432} y={72} textAnchor="middle" fill={ink.muted} fontSize={18} fontWeight={800}>Product ?</text>
      </svg>
    );
  }
  if (key === 'u73-q190-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 580 128" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={128} />
        <g transform="translate(66, 72)">
          <HexRing cx={0} cy={0} r={21} color={c.carbon} aromatic />
          <line x1={0} y1={-21} x2={0} y2={-36} stroke={c.oxygen} strokeWidth={2.1} />
          <text x={0} y={-40} textAnchor="middle" fill={c.oxygen} fontSize={13} fontWeight={800}>OH</text>
          <line x1={18} y1={-10.5} x2={34} y2={-16} stroke={c.nucleophile} strokeWidth={2.1} />
          <text x={38} y={-12} fill={c.nucleophile} fontSize={12.5} fontWeight={800}>COOH</text>
        </g>
        <McqArrow x1={154} x2={294} y={66} top="Ac₂O / H⁺" bottom="acetylates —OH only" colored={true} topRole="hydrogen" bottomRole="oxygen" fontSize={12} />
        <g transform="translate(362, 74)">
          <HexRing cx={0} cy={0} r={21} color={c.carbon} aromatic />
          <line x1={0} y1={-21} x2={0} y2={-36} stroke={c.oxygen} strokeWidth={2.2} />
          <text x={0} y={-40} textAnchor="middle" fontSize={13} fontWeight={800}>
            <tspan fill={c.oxygen}>O</tspan>
            <tspan fill={c.hydrogen}>COCH₃</tspan>
          </text>
          <line x1={18} y1={-10.5} x2={38} y2={-16} stroke={c.nucleophile} strokeWidth={2.2} />
          <text x={42} y={-12} fill={c.nucleophile} fontSize={13} fontWeight={800}>COOH</text>
          <text x={52} y={18} fill={c.nitrogen} fontSize={12.5} fontWeight={800}>Aspirin ✓</text>
        </g>
      </svg>
    );
  }
  if (key === 'u73-q190-opt-a') return renderSubstitutedPhenol('OCOCH₃', 'COOH', undefined, undefined, 'nucleophile', 'hydrogen');
  if (key === 'u73-q190-opt-b') return renderSubstitutedPhenol('OH', 'COOCH₃');
  if (key === 'u73-q190-opt-c') return renderSubstitutedPhenol('OH', 'COCH₃');
  if (key === 'u73-q190-opt-d') return renderSubstitutedPhenol('OH', 'CO—OAc');

  /* Q191: Phenol, Salicylic acid & Aspirin with NaHCO3 & FeCl3 */
  if (key === 'u73-q191-prompt') {
    return (
      <svg viewBox="0 0 530 132" className="block w-full max-w-[530px] h-auto mx-auto select-none">
        <McqSurfaceBg width={530} height={132} />
        <g transform="translate(86, 74)">
          <HexRing cx={0} cy={0} r={22} color={ink.carbon} aromatic />
          <line x1={0} y1={-22} x2={0} y2={-38} stroke={ink.hydrogen} strokeWidth={2.2} />
          <text x={0} y={-42} textAnchor="middle" fill={ink.hydrogen} fontSize={12.5} fontWeight={800}>OCOCH₃</text>
          <line x1={19} y1={-11} x2={38} y2={-18} stroke={ink.nucleophile} strokeWidth={2.2} />
          <text x={42} y={-14} fill={ink.nucleophile} fontSize={13} fontWeight={800}>COOH</text>
          <text x={14} y={38} textAnchor="middle" fill={ink.muted} fontSize={11.5} fontWeight={700}>Pure Aspirin</text>
        </g>
        <McqArrow x1={192} x2={346} y={48} top="aq. NaHCO₃" bottom="CO₂↑ test?" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={12} />
        <text x={422} y={53} textAnchor="middle" fill={ink.muted} fontSize={15} fontWeight={700}>Test 1 ?</text>
        <McqArrow x1={192} x2={346} y={100} top="neutral FeCl₃" bottom="violet complex?" colored={colored} topRole="oxygen" bottomRole="muted" fontSize={12} />
        <text x={422} y={105} textAnchor="middle" fill={ink.muted} fontSize={15} fontWeight={700}>Test 2 ?</text>
      </svg>
    );
  }
  if (key === 'u73-q191-sol') {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 620 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={620} height={120} />
        <text x={310} y={36} textAnchor="middle" fill={c.nucleophile} fontSize={13.5} fontWeight={800}>
          Pure Aspirin (o-AcO—C₆H₄—COOH): NaHCO₃ (+) CO₂↑ · FeCl₃ (−) ✓
        </text>
        <text x={310} y={68} textAnchor="middle" fill={c.nitrogen} fontSize={13} fontWeight={700}>
          Salicylic Acid (o-HO—C₆H₄—COOH): NaHCO₃ (+) · FeCl₃ (+) Violet
        </text>
        <text x={310} y={96} textAnchor="middle" fill={c.oxygen} fontSize={13} fontWeight={700}>
          Phenol (Ph—OH): NaHCO₃ (−) · FeCl₃ (+) Violet
        </text>
      </svg>
    );
  }

  return null;
}
