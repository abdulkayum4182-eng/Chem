import React from 'react';
import {
  getMcqInk,
  HexRing,
  McqArrow,
  McqSurfaceBg,
} from './McqSvgPrimitives';

export function renderVisualPyqPart5(
  key: string,
  colored: boolean,
): React.ReactNode | null {
  const ink = getMcqInk(colored);
  const solInk = getMcqInk(true);

  /* ==================== PYQ-136: Enol ether + HBr stereocentres ==================== */
  if (key === 'pyq136-prompt') {
    return (
      <svg viewBox="0 0 600 124" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={124} />
        <text x={176} y={64} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          CH₃CH₂C(CH₃)=CH—O—CH(CH₃)₂
        </text>
        <McqArrow x1={328} x2={436} y={60} top="HBr" colored={colored} />
        <text x={508} y={64} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800}>
          Optically active isomers?
        </text>
      </svg>
    );
  }
  if (key === 'pyq136-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800} className="chem-text">
          CH₃CH₂—C*H(CH₃)—C*H(Br)—O—CH(CH₃)₂ (oxocarbenium Markovnikov path)
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          2 dissimilar chiral centres + zero symmetry → 2² = 4 optically active stereoisomers
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-137: 3-Methoxyphenol + ClCH2CH2COCl -> AlCl3 ==================== */
  if (key === 'pyq137-prompt') {
    return (
      <svg viewBox="0 0 560 132" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={132} />
        <g transform="translate(132, 68)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          <line x1={-17.3} y1={10} x2={-32} y2={18} stroke={ink.oxygen} strokeWidth={2} />
          <text x={-35} y={22} textAnchor="end" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>MeO</text>
          <line x1={17.3} y1={10} x2={32} y2={18} stroke={ink.oxygen} strokeWidth={2} />
          <text x={35} y={22} fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OH</text>
        </g>
        <McqArrow x1={226} x2={382} y={68} top="(i) ClCH₂CH₂COCl" bottom="(ii) AlCl₃ (anhyd.)" colored={colored} fontSize={11.5} />
        <text x={450} y={72} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>Major Product</text>
      </svg>
    );
  }
  if (
    key === 'pyq137-opt-a' ||
    key === 'pyq137-opt-b' ||
    key === 'pyq137-opt-c' ||
    key === 'pyq137-opt-d'
  ) {
    const is7MeO = key === 'pyq137-opt-a' || key === 'pyq137-opt-b';
    const isLactone = key === 'pyq137-opt-a' || key === 'pyq137-opt-c';
    return (
      <svg viewBox="0 0 260 124" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={124} />
        <g transform="translate(120, 62)">
          <HexRing cx={-16.45} cy={0} r={19} aromatic color={ink.carbon} />
          {/* right fused dihydropyran ring with O at bottom (16.45, 19) */}
          <polyline
            points="0,-9.5 16.45,-19 32.9,-9.5 32.9,9.5 23,15"
            fill="none"
            stroke={ink.carbon}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <line x1={0} y1={9.5} x2={10} y2={15} stroke={ink.oxygen} strokeWidth={2} />
          <text x={16.5} y={22} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>O</text>
          {isLactone ? (
            <>
              <line x1={32.9} y1={9.5} x2={46} y2={18} stroke={ink.oxygen} strokeWidth={3} />
              <text x={49} y={22} fill={ink.oxygen} fontSize={11.5} fontWeight={800}>O</text>
            </>
          ) : (
            <>
              <line x1={16.45} y1={-19} x2={16.45} y2={-33} stroke={ink.oxygen} strokeWidth={3} />
              <text x={16.45} y={-37} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>O</text>
            </>
          )}
          {is7MeO ? (
            <>
              <line x1={-33.8} y1={9.5} x2={-47} y2={17} stroke={ink.oxygen} strokeWidth={2} />
              <text x={-50} y={21} textAnchor="end" fill={ink.oxygen} fontSize={11} fontWeight={800}>MeO</text>
            </>
          ) : (
            <>
              <line x1={-16.45} y1={-19} x2={-16.45} y2={-33} stroke={ink.oxygen} strokeWidth={2} />
              <text x={-16.45} y={-37} textAnchor="middle" fill={ink.oxygen} fontSize={11} fontWeight={800}>OMe</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq137-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          7-Methoxy-3,4-dihydrocoumarin (O-acylation → para-OMe cyclization)
        </text>
        <text x={320} y={78} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          No Lewis acid in step (i) gives the phenolic ester; AlCl₃ then alkylates para to —OMe
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-138: Boiling point order ==================== */
  if (key === 'pyq138-prompt' || key === 'pyq138-sol') {
    const pInk = key === 'pyq138-sol' ? solInk : ink;
    return (
      <svg viewBox="0 0 600 118" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={118} />
        <text x={82} y={50} textAnchor="middle" fill={pInk.oxygen} fontSize={14} fontWeight={800} className="chem-text">(I) C₂H₅OH</text>
        <text x={82} y={76} textAnchor="middle" fill={pInk.muted} fontSize={11.5} fontWeight={700}>H-bonded</text>
        <text x={228} y={50} textAnchor="middle" fill={pInk.nucleophile} fontSize={14} fontWeight={800} className="chem-text">(II) C₂H₅Cl</text>
        <text x={228} y={76} textAnchor="middle" fill={pInk.muted} fontSize={11.5} fontWeight={700}>μ ≈ 2.0 D</text>
        <text x={372} y={50} textAnchor="middle" fill={pInk.carbon} fontSize={14} fontWeight={800} className="chem-text">(III) C₂H₅CH₃</text>
        <text x={372} y={76} textAnchor="middle" fill={pInk.muted} fontSize={11.5} fontWeight={700}>Nonpolar alkane</text>
        <text x={516} y={50} textAnchor="middle" fill={pInk.nitrogen} fontSize={14} fontWeight={800} className="chem-text">(IV) C₂H₅OCH₃</text>
        <text x={516} y={76} textAnchor="middle" fill={pInk.muted} fontSize={11.5} fontWeight={700}>μ ≈ 1.2 D ether</text>
      </svg>
    );
  }

  /* ==================== PYQ-139: 2-(2-hydroxyphenyl)ethanol + K2CO3 + MeI ==================== */
  if (key === 'pyq139-prompt') {
    return (
      <svg viewBox="0 0 560 132" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={132} />
        <g transform="translate(116, 66)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          <line x1={17.3} y1={-10} x2={34} y2={-19} stroke={ink.oxygen} strokeWidth={2} />
          <text x={37} y={-15} fill={ink.oxygen} fontSize={12} fontWeight={800}>OH</text>
          <line x1={17.3} y1={10} x2={40} y2={22} stroke={ink.carbon} strokeWidth={2} />
          <line x1={40} y1={22} x2={60} y2={12} stroke={ink.carbon} strokeWidth={2} />
          <line x1={60} y1={12} x2={76} y2={22} stroke={ink.oxygen} strokeWidth={2} />
          <text x={79} y={26} fill={ink.oxygen} fontSize={12} fontWeight={800}>OH</text>
        </g>
        <McqArrow x1={250} x2={376} y={66} top="1. K₂CO₃" bottom="2. CH₃I (1 eq)" colored={colored} fontSize={11.5} />
        <text x={442} y={70} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>Major Product</text>
      </svg>
    );
  }
  if (
    key === 'pyq139-opt-a' ||
    key === 'pyq139-opt-b' ||
    key === 'pyq139-opt-c' ||
    key === 'pyq139-opt-d'
  ) {
    return (
      <svg viewBox="0 0 260 120" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={120} />
        <g transform="translate(104, 62)">
          <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} />
          {key === 'pyq139-opt-b' ? (
            <>
              <polyline points="16.5,-9.5 34,-12 42,4 28,16 16.5,9.5" fill="none" stroke={ink.carbon} strokeWidth={2} strokeLinejoin="round" />
              <text x={33} y={-13} fill={ink.oxygen} fontSize={12} fontWeight={800}>O</text>
            </>
          ) : (
            <>
              <line x1={16.5} y1={-9.5} x2={31} y2={-17} stroke={ink.oxygen} strokeWidth={2} />
              <text x={34} y={-13} fill={ink.oxygen} fontSize={11.5} fontWeight={800}>
                {key === 'pyq139-opt-c' ? 'OH' : 'OCH₃'}
              </text>
              <line x1={16.5} y1={9.5} x2={34} y2={19} stroke={ink.carbon} strokeWidth={2} />
              <text x={37} y={24} fill={ink.carbon} fontSize={11} fontWeight={800} className="chem-text">
                {key === 'pyq139-opt-a' ? 'CH₂CH₂OH' : key === 'pyq139-opt-c' ? 'CH₂CH₂OCH₃' : 'CH=CH₂'}
              </text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq139-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          2-(2-Methoxyphenyl)ethan-1-ol (selective phenolic deprotonation)
        </text>
        <text x={320} y={78} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          K₂CO₃ deprotonates phenolic —OH (pKₐ ≈ 10) selectively over alcoholic —OH (pKₐ ≈ 16)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-140 & PYQ-141 ==================== */
  if (key === 'pyq140-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={60} textAnchor="middle" fill={solInk.nitrogen} fontSize={14.5} fontWeight={800} className="chem-text">
          CH₃MgBr + CH₃—OH → CH₄↑ (Methane) + Mg(OCH₃)Br
        </text>
      </svg>
    );
  }
  if (key === 'pyq141-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800} className="chem-text">
          Bouveault–Blanc: R—COOR′ + 4 Na + 4 C₂H₅OH → R—CH₂OH + R′—OH
        </text>
        <text x={320} y={78} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Dissolving-metal ester reduction to 1° alcohols
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-142: 2-chloro-2-methylpentane + NaOMe ==================== */
  if (key === 'pyq142-prompt' || key === 'pyq142-sol') {
    const pInk = key === 'pyq142-sol' ? solInk : ink;
    return (
      <svg viewBox="0 0 600 124" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={124} />
        <text x={112} y={46} textAnchor="middle" fill={pInk.nucleophile} fontSize={12.5} fontWeight={800} className="chem-text">
          (a) Pr—C(Me)₂—OMe
        </text>
        <text x={112} y={78} textAnchor="middle" fill={pInk.muted} fontSize={11.5} fontWeight={700}>Minor Sₙ1 ether</text>
        <text x={306} y={46} textAnchor="middle" fill={pInk.carbon} fontSize={12.5} fontWeight={800} className="chem-text">
          (b) Pr—C(Me)=CH₂
        </text>
        <text x={306} y={78} textAnchor="middle" fill={pInk.muted} fontSize={11.5} fontWeight={700}>Minor alkene</text>
        <text x={498} y={46} textAnchor="middle" fill={pInk.nitrogen} fontSize={12.5} fontWeight={800} className="chem-text">
          (c) Et—CH=C(Me)₂
        </text>
        <text x={498} y={78} textAnchor="middle" fill={pInk.muted} fontSize={11.5} fontWeight={700}>Major E2 alkene</text>
      </svg>
    );
  }

  /* ==================== PYQ-143: 4-tBu-cyclohexene + NBS + H2O/K2CO3 ==================== */
  if (key === 'pyq143-prompt') {
    return (
      <svg viewBox="0 0 560 136" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={136} />
        <g transform="translate(148, 62)">
          <HexRing cx={0} cy={0} r={20} aromatic={false} color={ink.carbon} />
          <line x1={-13.5} y1={-8} x2={-1} y2={-15.5} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={0} y1={20} x2={0} y2={38} stroke={ink.carbon} strokeWidth={2} />
          <line x1={-12} y1={32} x2={12} y2={32} stroke={ink.carbon} strokeWidth={2} />
        </g>
        <McqArrow x1={226} x2={376} y={66} top="1. NBS / hν" bottom="2. H₂O / K₂CO₃" colored={colored} fontSize={11.5} />
        <text x={442} y={70} textAnchor="middle" fill={ink.carbon} fontSize={15} fontWeight={800}>X</text>
      </svg>
    );
  }
  if (
    key === 'pyq143-opt-a' ||
    key === 'pyq143-opt-b' ||
    key === 'pyq143-opt-c' ||
    key === 'pyq143-opt-d'
  ) {
    return (
      <svg viewBox="0 0 260 128" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={128} />
        <g transform="translate(124, 62)">
          <HexRing cx={0} cy={0} r={19} aromatic={false} color={ink.carbon} />
          <line x1={-13} y1={-7.5} x2={-1} y2={-14.5} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={0} y1={19} x2={0} y2={36} stroke={ink.carbon} strokeWidth={2} />
          <line x1={-11} y1={30} x2={11} y2={30} stroke={ink.carbon} strokeWidth={2} />
          {key === 'pyq143-opt-a' && (
            <>
              <line x1={16.5} y1={-9.5} x2={30} y2={-17} stroke={ink.oxygen} strokeWidth={3} />
              <text x={33} y={-13} fill={ink.oxygen} fontSize={11.5} fontWeight={800}>O</text>
            </>
          )}
          {key === 'pyq143-opt-b' && (
            <>
              <line x1={16.5} y1={-9.5} x2={30} y2={-17} stroke={ink.carbon} strokeWidth={2} />
              <text x={33} y={-13} fill={ink.carbon} fontSize={11} fontWeight={800}>CO₂H</text>
            </>
          )}
          {key === 'pyq143-opt-d' && (
            <>
              <line x1={16.5} y1={-9.5} x2={30} y2={-17} stroke={ink.oxygen} strokeWidth={2} />
              <text x={33} y={-13} fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OH</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq143-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          5-tert-Butylcyclohex-2-en-1-ol (allylic Br → allylic OH)
        </text>
        <text x={320} y={78} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          NBS brominates unhindered allylic C6; aqueous K₂CO₃ hydrolyzes Br to —OH without oxidation
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-144 ==================== */
  if (key === 'pyq144-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={60} textAnchor="middle" fill={solInk.nitrogen} fontSize={14.5} fontWeight={800} className="chem-text">
          Williamson Synthesis: R′O⁻ + R—X → R′—O—R + X⁻ (Sₙ2 Nucleophilic Substitution)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-145: Allylbenzene + Hg(OAc)2 / NaBH4 ==================== */
  if (key === 'pyq145-prompt') {
    return (
      <svg viewBox="0 0 600 120" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={120} />
        <g transform="translate(88, 60)">
          <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} />
          <line x1={19} y1={0} x2={34} y2={0} stroke={ink.carbon} strokeWidth={2} />
          <text x={38} y={4} fill={ink.carbon} fontSize={13} fontWeight={800} className="chem-text">CH₂—CH=CH₂</text>
        </g>
        <McqArrow x1={264} x2={414} y={60} top="1. Hg(OAc)₂, H₂O" bottom="2. NaBH₄" colored={colored} fontSize={11.5} />
        <text x={492} y={64} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800}>Major Product</text>
      </svg>
    );
  }
  if (
    key === 'pyq145-opt-a' ||
    key === 'pyq145-opt-b' ||
    key === 'pyq145-opt-c' ||
    key === 'pyq145-opt-d'
  ) {
    const chainMap: Record<string, string> = {
      'pyq145-opt-a': 'CH₂—CH(OH)—CH₃',
      'pyq145-opt-b': 'CH₂—CH₂—CH₂OH',
      'pyq145-opt-c': 'CH₂—CH(OH)—CH₂OH',
      'pyq145-opt-d': 'CH₂—COOH',
    };
    return (
      <svg viewBox="0 0 260 108" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={108} />
        <g transform="translate(46, 54)">
          <HexRing cx={0} cy={0} r={17} aromatic color={ink.carbon} />
          <line x1={17} y1={0} x2={30} y2={0} stroke={ink.carbon} strokeWidth={2} />
          <text x={33} y={4} fill={ink.carbon} fontSize={11.5} fontWeight={800} className="chem-text">{chainMap[key]}</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq145-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800} className="chem-text">
          PhCH₂—CH=CH₂ → PhCH₂—CH(OH)—CH₃ (Markovnikov, zero rearrangement)
        </text>
        <text x={320} y={78} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Cyclic mercurinium ion ensures H₂O attacks internal C2 cleanly
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-146 to PYQ-151 ==================== */
  if (key === 'pyq146-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={50} textAnchor="middle" fill={solInk.oxygen} fontSize={14} fontWeight={800}>
          Victor–Meyer (R–OH → R–I → R–NO₂ + HNO₂/KOH): 1° Red · 2° Blue · 3° Colourless
        </text>
        <text x={320} y={78} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Nitrolic acid (red), pseudonitrole (blue), no α-H on 3° (no colour)
        </text>
      </svg>
    );
  }
  if (key === 'pyq147-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          Phthalic Acid + 2 Resorcinol (conc. H₂SO₄) → Fluorescein
        </text>
        <text x={320} y={78} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Resorcinol closes an extra xanthene ether ring, whereas phenol gives phenolphthalein
        </text>
      </svg>
    );
  }
  if (key === 'pyq148-opt-d') {
    return (
      <svg viewBox="0 0 260 100" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={100} />
        <text x={130} y={44} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800}>
          C—O—H bond angle in CH₃OH
        </text>
        <text x={130} y={72} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800}>
          = 108.9°
        </text>
      </svg>
    );
  }
  if (key === 'pyq148-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.oxygen} fontSize={14} fontWeight={800}>
          Phenol C—O (136 pm, partial C=O, sp²) &lt; Methanol C—O (142 pm, single sp³)
        </text>
        <text x={320} y={78} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Therefore claiming methanol C—O is shorter than phenol C—O is false
        </text>
      </svg>
    );
  }
  if (key === 'pyq149-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={56} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800} className="chem-text">
          CH₃—CH=CH₂ + B₂H₆ → (CH₃CH₂CH₂)₃B →(H₂O₂/OH⁻) CH₃CH₂CH₂OH (anti-Markovnikov)
        </text>
      </svg>
    );
  }
  if (key === 'pyq150-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800} className="chem-text">
          C₆H₅O⁻Na⁺ + CH₂=CH—CH₂—Br → C₆H₅—O—CH₂—CH=CH₂ + NaBr
        </text>
        <text x={320} y={78} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Sₙ2 requires sp³ allyl bromide; sp² PhBr or CH₂=CHBr do not react
        </text>
      </svg>
    );
  }
  if (key === 'pyq151-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={56} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800} className="chem-text">
          R—CH₂OH + PCC (in CH₂Cl₂) → R—CHO (stops cleanly without over-oxidation to RCOOH)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-152: PhONa + CO2 (125°C, 5 atm) -> H+/Ac2O -> Aspirin ==================== */
  if (key === 'pyq152-prompt') {
    return (
      <svg viewBox="0 0 600 124" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={124} />
        <g transform="translate(88, 62)">
          <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} />
          <line x1={16.5} y1={-9.5} x2={30} y2={-17} stroke={ink.oxygen} strokeWidth={2} />
          <text x={33} y={-13} fill={ink.oxygen} fontSize={12} fontWeight={800}>ONa</text>
        </g>
        <text x={182} y={66} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>+ CO₂</text>
        <McqArrow x1={216} x2={326} y={62} top="125 °C" bottom="5 atm" colored={colored} />
        <text x={346} y={66} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>B</text>
        <McqArrow x1={368} x2={474} y={62} top="H⁺" bottom="Ac₂O" colored={colored} />
        <text x={500} y={66} textAnchor="middle" fill={ink.nitrogen} fontSize={14} fontWeight={800}>C</text>
      </svg>
    );
  }
  if (
    key === 'pyq152-opt-a' ||
    key === 'pyq152-opt-b' ||
    key === 'pyq152-opt-c' ||
    key === 'pyq152-opt-d'
  ) {
    return (
      <svg viewBox="0 0 260 124" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={124} />
        <g transform="translate(106, 62)">
          <HexRing cx={0} cy={0} r={18} aromatic color={ink.carbon} />
          {key === 'pyq152-opt-a' && (
            <>
              <line x1={0} y1={-18} x2={0} y2={-30} stroke={ink.oxygen} strokeWidth={2} />
              <text x={8} y={-33} textAnchor="middle" fill={ink.oxygen} fontSize={11} fontWeight={800}>OCOCH₃</text>
              <line x1={15.6} y1={-9} x2={29} y2={-16} stroke={ink.carbon} strokeWidth={2} />
              <text x={32} y={-12} fill={ink.carbon} fontSize={11} fontWeight={800}>COOH</text>
            </>
          )}
          {key === 'pyq152-opt-b' && (
            <>
              <line x1={0} y1={-18} x2={0} y2={-30} stroke={ink.oxygen} strokeWidth={2} />
              <text x={0} y={-34} textAnchor="middle" fill={ink.oxygen} fontSize={11} fontWeight={800}>OH</text>
              <line x1={15.6} y1={-9} x2={29} y2={-16} stroke={ink.carbon} strokeWidth={2} />
              <text x={32} y={-12} fill={ink.carbon} fontSize={11} fontWeight={800}>COCH₃</text>
              <line x1={0} y1={18} x2={0} y2={30} stroke={ink.carbon} strokeWidth={2} />
              <text x={0} y={42} textAnchor="middle" fill={ink.carbon} fontSize={11} fontWeight={800}>COCH₃</text>
            </>
          )}
          {key === 'pyq152-opt-c' && (
            <>
              <line x1={0} y1={-18} x2={0} y2={-30} stroke={ink.oxygen} strokeWidth={2} />
              <text x={0} y={-34} textAnchor="middle" fill={ink.oxygen} fontSize={11} fontWeight={800}>OH</text>
              <line x1={15.6} y1={-9} x2={29} y2={-16} stroke={ink.carbon} strokeWidth={2} />
              <text x={32} y={-12} fill={ink.carbon} fontSize={11} fontWeight={800}>COOCH₃</text>
            </>
          )}
          {key === 'pyq152-opt-d' && (
            <>
              <line x1={0} y1={-18} x2={0} y2={-30} stroke={ink.oxygen} strokeWidth={2} />
              <text x={8} y={-33} textAnchor="middle" fill={ink.oxygen} fontSize={11} fontWeight={800}>OCOCH₃</text>
              <line x1={15.6} y1={9} x2={29} y2={16} stroke={ink.carbon} strokeWidth={2} />
              <text x={32} y={20} fill={ink.carbon} fontSize={11} fontWeight={800}>COOH</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq152-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={56} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          PhONa + CO₂ (125 °C) → Sodium Salicylate → H⁺/Ac₂O → 2-Acetoxybenzoic acid (Aspirin)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-153: 4-(hydroxymethyl)phenol + HCl ==================== */
  if (key === 'pyq153-prompt') {
    return (
      <svg viewBox="0 0 560 132" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={132} />
        <g transform="translate(148, 66)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          <line x1={0} y1={-20} x2={0} y2={-34} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-38} textAnchor="middle" fill={ink.oxygen} fontSize={12} fontWeight={800}>CH₂OH</text>
          <line x1={0} y1={20} x2={0} y2={34} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={47} textAnchor="middle" fill={ink.oxygen} fontSize={12} fontWeight={800}>OH</text>
        </g>
        <text x={228} y={70} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>+ HCl</text>
        <McqArrow x1={270} x2={376} y={66} top="Heat" colored={colored} />
        <text x={442} y={70} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>Major Product</text>
      </svg>
    );
  }
  if (
    key === 'pyq153-opt-a' ||
    key === 'pyq153-opt-b' ||
    key === 'pyq153-opt-c' ||
    key === 'pyq153-opt-d'
  ) {
    const topStr = key === 'pyq153-opt-a' || key === 'pyq153-opt-b' ? 'CH₂OH' : 'CH₂Cl';
    const botStr = key === 'pyq153-opt-b' || key === 'pyq153-opt-c' ? 'Cl' : 'OH';
    return (
      <svg viewBox="0 0 260 124" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={124} />
        <g transform="translate(124, 62)">
          <HexRing cx={0} cy={0} r={18} aromatic color={ink.carbon} />
          <line x1={0} y1={-18} x2={0} y2={-30} stroke={topStr === 'CH₂OH' ? ink.oxygen : ink.nucleophile} strokeWidth={2} />
          <text x={0} y={-34} textAnchor="middle" fill={topStr === 'CH₂OH' ? ink.oxygen : ink.nucleophile} fontSize={11.5} fontWeight={800}>{topStr}</text>
          <line x1={0} y1={18} x2={0} y2={30} stroke={botStr === 'OH' ? ink.oxygen : ink.nucleophile} strokeWidth={2} />
          <text x={0} y={42} textAnchor="middle" fill={botStr === 'OH' ? ink.oxygen : ink.nucleophile} fontSize={11.5} fontWeight={800}>{botStr}</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq153-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={56} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          4-(Chloromethyl)phenol (benzylic sp³ C—OH → C—Cl; phenolic sp² C—OH stays intact)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-154, 155, 156 ==================== */
  if (key === 'pyq154-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={56} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          Reimer–Tiemann Reaction: Phenol + CHCl₃ / NaOH → Salicylaldehyde (via :CCl₂)
        </text>
      </svg>
    );
  }
  if (key === 'pyq155-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={56} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          Schotten–Baumann Reaction: PhOH + PhCOCl + aq. NaOH → PhCOOPh + NaCl
        </text>
      </svg>
    );
  }
  if (
    key === 'pyq156-opt-a' ||
    key === 'pyq156-opt-b' ||
    key === 'pyq156-opt-c' ||
    key === 'pyq156-opt-d'
  ) {
    return (
      <svg viewBox="0 0 260 124" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={124} />
        <g transform="translate(130, 62)">
          <HexRing cx={0} cy={0} r={18} aromatic={key !== 'pyq156-opt-b'} color={ink.carbon} />
          {key === 'pyq156-opt-b' ? (
            <>
              <line x1={0} y1={-18} x2={0} y2={-30} stroke={ink.oxygen} strokeWidth={3} />
              <text x={0} y={-34} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>O</text>
              <line x1={-12} y1={-6} x2={-12} y2={6} stroke={ink.carbon} strokeWidth={2} />
              <line x1={12} y1={-6} x2={12} y2={6} stroke={ink.carbon} strokeWidth={2} />
              <line x1={15.6} y1={-9} x2={27} y2={-15} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={30} y={-11} fill={ink.nucleophile} fontSize={11} fontWeight={800}>Br</text>
              <line x1={-15.6} y1={-9} x2={-27} y2={-15} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={-30} y={-11} textAnchor="end" fill={ink.nucleophile} fontSize={11} fontWeight={800}>Br</text>
              <line x1={0} y1={18} x2={12} y2={28} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={15} y={34} fill={ink.nucleophile} fontSize={11} fontWeight={800}>Br</text>
              <line x1={0} y1={18} x2={-12} y2={28} stroke={ink.carbon} strokeWidth={2} />
              <text x={-15} y={34} textAnchor="end" fill={ink.carbon} fontSize={11} fontWeight={800}>H</text>
            </>
          ) : (
            <>
              <line x1={0} y1={-18} x2={0} y2={-30} stroke={ink.oxygen} strokeWidth={2} />
              <text x={0} y={-34} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OH</text>
              {(key === 'pyq156-opt-a' || key === 'pyq156-opt-d') && (
                <>
                  <line x1={15.6} y1={-9} x2={27} y2={-15} stroke={ink.nucleophile} strokeWidth={2} />
                  <text x={30} y={-11} fill={ink.nucleophile} fontSize={11} fontWeight={800}>Br</text>
                </>
              )}
              {key === 'pyq156-opt-a' && (
                <>
                  <line x1={-15.6} y1={-9} x2={-27} y2={-15} stroke={ink.nucleophile} strokeWidth={2} />
                  <text x={-30} y={-11} textAnchor="end" fill={ink.nucleophile} fontSize={11} fontWeight={800}>Br</text>
                </>
              )}
              {(key === 'pyq156-opt-a' || key === 'pyq156-opt-c') && (
                <>
                  <line x1={0} y1={18} x2={0} y2={30} stroke={ink.nucleophile} strokeWidth={2} />
                  <text x={0} y={42} textAnchor="middle" fill={ink.nucleophile} fontSize={11} fontWeight={800}>Br</text>
                </>
              )}
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq156-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={56} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          Phenol + 3 Br₂ (aq.) → 2,4,6-Tribromophenol (white precipitate) + 3 HBr
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-157 to PYQ-161 ==================== */
  if (key === 'pyq157-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={56} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          Lucas Reactivity: 3° (2-methylbutan-2-ol) reacts fastest (instant turbidity)
        </text>
      </svg>
    );
  }
  if (key === 'pyq158-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={56} textAnchor="middle" fill={solInk.oxygen} fontSize={14} fontWeight={800} className="chem-text">
          t-BuBr + CH₃O⁻ → CH₂=C(CH₃)₂ (Alkene major via E2) + CH₃OH + Br⁻
        </text>
      </svg>
    );
  }
  if (key === 'pyq159-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={56} textAnchor="middle" fill={solInk.nitrogen} fontSize={14.5} fontWeight={800}>
          Alcohol Dehydration Rate: 3° &gt; 2° &gt; 1° &gt; CH₃OH (follows carbocation stability)
        </text>
      </svg>
    );
  }
  if (key === 'pyq160-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={56} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800} className="chem-text">
          (CH₃)₂CH—O—CH₂CH₃ → i-PrOH (→ propanone) + EtOH (→ ethanoic acid)
        </text>
      </svg>
    );
  }
  if (key === 'pyq161-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={56} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          Lucas Reagent: Tertiary alcohol fastest via Sₙ1 carbocation intermediate
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-162: Phenol acidity order ==================== */
  if (key === 'pyq162-prompt') {
    return (
      <svg viewBox="0 0 600 134" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={134} />
        {[
          { x: 96, grp: 'Cl', lbl: '(I)' },
          { x: 232, grp: 'CH₃', lbl: '(II)' },
          { x: 368, grp: 'NO₂', lbl: '(III)' },
          { x: 504, grp: 'OCH₃', lbl: '(IV)' },
        ].map((item) => (
          <g key={item.lbl} transform={`translate(${item.x}, 56)`}>
            <HexRing cx={0} cy={0} r={18} aromatic color={ink.carbon} />
            <line x1={0} y1={-18} x2={0} y2={-30} stroke={ink.oxygen} strokeWidth={2} />
            <text x={0} y={-34} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OH</text>
            <line x1={0} y1={18} x2={0} y2={30} stroke={ink.nucleophile} strokeWidth={2} />
            <text x={0} y={42} textAnchor="middle" fill={ink.nucleophile} fontSize={11} fontWeight={800}>{item.grp}</text>
            <text x={0} y={62} textAnchor="middle" fill={ink.carbon} fontSize={12} fontWeight={800}>{item.lbl}</text>
          </g>
        ))}
      </svg>
    );
  }
  if (key === 'pyq162-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          Decreasing Acidity: (III) 4-NO₂ &gt; (I) 4-Cl &gt; (II) 4-CH₃ &gt; (IV) 4-OCH₃
        </text>
        <text x={320} y={78} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          −NO₂ (−R, −I) &gt; −Cl (−I &gt; +R) &gt; −CH₃ (+I/+H) &gt; −OCH₃ (strong +R &gt; −I)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-163, 164, 165 ==================== */
  if (key === 'pyq163-prompt') {
    return (
      <svg viewBox="0 0 600 124" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={124} />
        <text x={78} y={64} textAnchor="middle" fill={ink.carbon} fontSize={13} fontWeight={800} className="chem-text">CH₃CH=CH₂</text>
        <McqArrow x1={134} x2={228} y={60} top="Cl₂" bottom="700 K" colored={colored} fontSize={11.5} />
        <text x={246} y={64} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>A</text>
        <McqArrow x1={264} x2={376} y={60} top="Na₂CO₃" bottom="420 K, 12 atm" colored={colored} fontSize={11} />
        <text x={394} y={64} textAnchor="middle" fill={ink.oxygen} fontSize={14} fontWeight={800}>B</text>
        <McqArrow x1={412} x2={528} y={60} top="(i) HOCl" bottom="(ii) NaOH" colored={colored} fontSize={11} />
        <text x={552} y={64} textAnchor="middle" fill={ink.nitrogen} fontSize={14} fontWeight={800}>C</text>
      </svg>
    );
  }
  if (key === 'pyq163-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={56} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800} className="chem-text">
          CH₂=CH—CH₂Cl (A) → CH₂=CH—CH₂OH (B) → HOCH₂—CH(OH)—CH₂OH (Glycerol, C)
        </text>
      </svg>
    );
  }
  if (key === 'pyq164-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={56} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800} className="chem-text">
          Salicylic acid + (CH₃CO)₂O + H₂SO₄ → Aspirin + CH₃COOH
        </text>
      </svg>
    );
  }
  if (key === 'pyq165-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          o-Nitrophenol has internal chelation (—OH···O=N) → poor H-bonding with H₂O
        </text>
        <text x={320} y={78} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          m- and p-nitrophenols bind solvent H₂O via intermolecular H-bonds → higher solubility
        </text>
      </svg>
    );
  }

  return null;
}
