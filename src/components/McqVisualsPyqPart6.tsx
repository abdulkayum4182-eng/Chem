import React from 'react';
import {
  getMcqInk,
  HexRing,
  McqArrow,
  McqSurfaceBg,
  VDoubleBond,
} from './McqSvgPrimitives';

export function renderVisualPyqPart6(
  key: string,
  colored: boolean,
): React.ReactNode | null {
  const ink = getMcqInk(colored);
  const solInk = getMcqInk(true);

  /* ==================== PYQ-166: Phenol + KBr + KBrO3 ==================== */
  if (key === 'pyq166-prompt') {
    return (
      <svg viewBox="0 0 540 132" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={132} />
        <g transform="translate(120, 74)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
          <line x1={0} y1={-22} x2={0} y2={-40} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-44} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800}>OH</text>
        </g>
        <McqArrow x1={182} x2={346} y={70} top="KBr + KBrO₃ (aq)" bottom="Δ" colored={colored} fontSize={12} />
        <text x={436} y={75} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>Major Product?</text>
      </svg>
    );
  }
  if (key === 'pyq166-sol') {
    return (
      <svg viewBox="0 0 640 132" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={132} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nucleophile} fontSize={13.5} fontWeight={800} className="chem-text">
          5 Br⁻ + BrO₃⁻ + 6 H⁺ → 3 Br₂ (in situ aqueous Br₂)
        </text>
        <text x={320} y={84} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          Phenol + 3 Br₂ (H₂O) → 2,4,6-Tribromophenol (white precipitate)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-167: Lucas Test ==================== */
  if (key === 'pyq167-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          Lucas Rate (Sₙ1 carbocation stability): 3° &gt; 2° &gt; 1°
        </text>
        <text x={320} y={82} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          (CH₃)₃C—OH (2-methylpropan-2-ol, 3°) → instant turbidity with conc. HCl + anhyd. ZnCl₂
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-168: Kolbe-Schmidt ==================== */
  if (key === 'pyq168-prompt') {
    return (
      <svg viewBox="0 0 540 132" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={132} />
        <g transform="translate(120, 74)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
          <line x1={0} y1={-22} x2={0} y2={-40} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-44} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800}>OH</text>
        </g>
        <McqArrow x1={182} x2={346} y={70} top="(1) NaOH, CO₂" bottom="(2) H⁺" colored={colored} fontSize={12} />
        <text x={436} y={75} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>Major Product?</text>
      </svg>
    );
  }
  if (key === 'pyq168-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          Kolbe–Schmidt Carboxylation: PhO⁻Na⁺ + CO₂ → 2-Hydroxybenzoic acid (Salicylic acid)
        </text>
        <text x={320} y={82} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Na⁺ chelation directs weak electrophile CO₂ selectively to the ortho carbon
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-169: Phenol + conc. H2SO4 -> conc. HNO3 ==================== */
  if (key === 'pyq169-prompt') {
    return (
      <svg viewBox="0 0 560 132" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={132} />
        <g transform="translate(114, 74)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
          <line x1={0} y1={-22} x2={0} y2={-40} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-44} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800}>OH</text>
        </g>
        <McqArrow x1={174} x2={364} y={70} top="(1) conc. H₂SO₄" bottom="(2) conc. HNO₃" colored={colored} fontSize={12} />
        <text x={456} y={75} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>Major Product?</text>
      </svg>
    );
  }
  if (key === 'pyq169-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          Phenol → Phenol-2,4-disulfonic acid → 2,4,6-Trinitrophenol (Picric acid)
        </text>
        <text x={320} y={82} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Pre-sulfonation suppresses ring oxidation; conc. HNO₃ replaces —SO₃H by —NO₂
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-170: EtOH -> P+I2 -> Mg/ether -> HCHO -> H2O ==================== */
  if (key === 'pyq170-prompt') {
    return (
      <svg viewBox="0 0 620 116" className="block w-full max-w-[620px] h-auto mx-auto select-none">
        <McqSurfaceBg width={620} height={116} />
        <text x={66} y={62} textAnchor="middle" fill={ink.carbon} fontSize={13} fontWeight={800} className="chem-text">CH₃CH₂OH</text>
        <McqArrow x1={116} x2={192} y={58} top="P + I₂" colored={colored} fontSize={11.5} />
        <text x={208} y={62} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800}>A</text>
        <McqArrow x1={226} x2={312} y={58} top="Mg" bottom="ether" colored={colored} fontSize={11.5} />
        <text x={328} y={62} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800}>B</text>
        <McqArrow x1={346} x2={426} y={58} top="HCHO" colored={colored} fontSize={11.5} />
        <text x={442} y={62} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800}>C</text>
        <McqArrow x1={460} x2={534} y={58} top="H₂O" colored={colored} fontSize={11.5} />
        <text x={556} y={62} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>D = ?</text>
      </svg>
    );
  }
  if (key === 'pyq170-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800} className="chem-text">
          A = CH₃CH₂I → B = CH₃CH₂MgI → C = CH₃CH₂CH₂OMgI → D = CH₃CH₂CH₂OH
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Formaldehyde homologates a 2-carbon Grignard into a 3-carbon 1° alcohol (n-propyl alcohol)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-171: PhMgBr + MeOH ==================== */
  if (key === 'pyq171-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800} className="chem-text">
          C₆H₅MgBr + CH₃OH → C₆H₆ (benzene) + Mg(OMe)Br
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Fast acid–base protonolysis: phenyl carbanion abstracts the acidic O—H proton
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-172: HBr + CH2=CH-OCH3 ==================== */
  if (key === 'pyq172-prompt') {
    return (
      <svg viewBox="0 0 560 116" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={116} />
        <text x={126} y={62} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800} className="chem-text">
          CH₂=CH—OCH₃
        </text>
        <McqArrow x1={214} x2={370} y={58} top="anhydrous HBr" bottom="room temp" colored={colored} fontSize={12} />
        <text x={456} y={62} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>Product?</text>
      </svg>
    );
  }
  if (key === 'pyq172-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nucleophile} fontSize={13.5} fontWeight={800} className="chem-text">
          CH₂=CH—OCH₃ + H⁺ → [CH₃—CH⁺—OCH₃ ↔ CH₃—CH=O⁺CH₃]
        </text>
        <text x={320} y={82} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800} className="chem-text">
          Trapping by Br⁻ yields H₃C—CHBr—OCH₃ (1-bromo-1-methoxyethane)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-173: Iodoform Test ==================== */
  if (key === 'pyq173-opt-a') {
    return (
      <svg viewBox="0 0 220 96" className="block w-full max-w-[210px] h-auto mx-auto select-none">
        <McqSurfaceBg width={220} height={96} />
        <text x={110} y={30} textAnchor="middle" fill={ink.carbon} fontSize={13} fontWeight={800} className="chem-text">CH₃</text>
        <line x1={110} y1={35} x2={110} y2={52} stroke={ink.carbon} strokeWidth={2} />
        <text x={110} y={68} textAnchor="middle" fill={ink.carbon} fontSize={13} fontWeight={800} className="chem-text">
          CH₃—CH—CH₂OH
        </text>
      </svg>
    );
  }
  if (key === 'pyq173-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800} className="chem-text">
          Ph—CH(OH)—CH₃ + I₂ / NaOH → PhCOONa + CHI₃↓ (yellow ppt)
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Required motif for alcohols: CH₃—CH(OH)— (only 1-phenylethanol qualifies)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-174: Cresols + Br2 water ==================== */
  if (
    key === 'pyq174-opt-a' ||
    key === 'pyq174-opt-b' ||
    key === 'pyq174-opt-c' ||
    key === 'pyq174-opt-d'
  ) {
    return (
      <svg viewBox="0 0 200 132" className="block w-full max-w-[184px] h-auto mx-auto select-none">
        <McqSurfaceBg width={200} height={132} />
        <g transform="translate(96, 68)">
          <HexRing cx={0} cy={0} r={24} aromatic color={ink.carbon} />
          {key === 'pyq174-opt-d' ? (
            <>
              <line x1={0} y1={-24} x2={0} y2={-42} stroke={ink.carbon} strokeWidth={2} />
              <text x={0} y={-46} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>CH₂OH</text>
            </>
          ) : (
            <>
              <line x1={0} y1={-24} x2={0} y2={-42} stroke={ink.carbon} strokeWidth={2} />
              <text x={0} y={-46} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800}>CH₃</text>
            </>
          )}
          {key === 'pyq174-opt-a' && (
            <>
              <line x1={20.8} y1={-12} x2={36} y2={-20} stroke={ink.oxygen} strokeWidth={2} />
              <text x={39} y={-17} fill={ink.oxygen} fontSize={12.5} fontWeight={800}>OH</text>
            </>
          )}
          {key === 'pyq174-opt-b' && (
            <>
              <line x1={0} y1={24} x2={0} y2={42} stroke={ink.oxygen} strokeWidth={2} />
              <text x={0} y={55} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>OH</text>
            </>
          )}
          {key === 'pyq174-opt-c' && (
            <>
              <line x1={20.8} y1={12} x2={36} y2={20} stroke={ink.oxygen} strokeWidth={2} />
              <text x={39} y={25} fill={ink.oxygen} fontSize={12.5} fontWeight={800}>OH</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq174-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          m-Cresol (3-methylphenol): C2, C4, and C6 are all unsubstituted and doubly activated
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          o-Cresol &amp; p-cresol each have one ortho/para site blocked → dibromo max
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-175: Reimer-Tiemann Electrophile ==================== */
  if (key === 'pyq175-prompt') {
    return (
      <svg viewBox="0 0 580 144" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={144} />
        <g transform="translate(82, 74)">
          <HexRing cx={0} cy={0} r={24} aromatic color={ink.carbon} />
          <line x1={20.8} y1={-12} x2={36} y2={-20} stroke={ink.oxygen} strokeWidth={2} />
          <text x={40} y={-16} fill={ink.oxygen} fontSize={13} fontWeight={800}>OH</text>
        </g>
        <text x={224} y={78} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          + CHCl₃ + NaOH
        </text>
        <McqArrow x1={302} x2={382} y={74} colored={colored} />
        <g transform="translate(446, 74)">
          <HexRing cx={0} cy={0} r={24} aromatic color={ink.carbon} />
          <line x1={20.8} y1={-12} x2={36} y2={-20} stroke={ink.oxygen} strokeWidth={2} />
          <text x={40} y={-16} fill={ink.oxygen} fontSize={13} fontWeight={800}>O⁻Na⁺</text>
          <line x1={20.8} y1={12} x2={36} y2={20} stroke={ink.carbon} strokeWidth={2} />
          <text x={40} y={26} fill={ink.carbon} fontSize={13} fontWeight={800}>CHO</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq175-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nucleophile} fontSize={13.5} fontWeight={800} className="chem-text">
          CHCl₃ + OH⁻ ⇌ CCl₃⁻ + H₂O → :CCl₂ (dichlorocarbene) + Cl⁻
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.nitrogen} fontSize={12.5} fontWeight={700}>
          Neutral 6-electron singlet :CCl₂ is the active electrophile attacking phenoxide
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-176: Alkene Hydration ==================== */
  if (key === 'pyq176-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          Markovnikov H⁺ Addition: R—CH=CH₂ → R—C⁺H—CH₃ → 2° or 3° Alcohol
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Only ethene (CH₂=CH₂) forms a 1° alcohol directly by acid-catalyzed hydration
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-177: Pent-3-en-2-ol -> Pent-3-en-2-one ==================== */
  if (key === 'pyq177-prompt') {
    return (
      <svg viewBox="0 0 580 116" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={116} />
        <text x={128} y={62} textAnchor="middle" fill={ink.carbon} fontSize={13} fontWeight={800} className="chem-text">
          CH₃—CH=CH—CH(OH)—CH₃
        </text>
        <McqArrow x1={250} x2={346} y={58} top="Best reagent?" colored={colored} fontSize={11.5} />
        <text x={464} y={62} textAnchor="middle" fill={ink.carbon} fontSize={13} fontWeight={800} className="chem-text">
          CH₃—CH=CH—CO—CH₃
        </text>
      </svg>
    );
  }
  if (key === 'pyq177-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          PCC (Pyridinium chlorochromate in CH₂Cl₂) selectively oxidizes —CH(OH)— → C=O
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          C=C double bond remains completely unharmed unlike with acidic KMnO₄
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-178: CH3COBr + excess CH3MgI -> NH4Cl ==================== */
  if (key === 'pyq178-prompt') {
    return (
      <svg viewBox="0 0 560 116" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={116} />
        <text x={108} y={62} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800} className="chem-text">
          CH₃—CO—Br
        </text>
        <McqArrow x1={180} x2={370} y={58} top="(1) excess CH₃MgI" bottom="(2) sat. NH₄Cl" colored={colored} fontSize={12} />
        <text x={460} y={62} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>Product?</text>
      </svg>
    );
  }
  if (key === 'pyq178-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800} className="chem-text">
          CH₃COBr →(CH₃MgI) CH₃COCH₃ →(CH₃MgI; NH₄Cl) (CH₃)₃C—OH
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Two additions give 2-methylpropan-2-ol; sat. NH₄Cl provides mild acidic hydrolysis
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-179: Easiest Dehydration ==================== */
  if (key === 'pyq179-opt-a') {
    return (
      <svg viewBox="0 0 230 108" className="block w-full max-w-[220px] h-auto mx-auto select-none">
        <McqSurfaceBg width={230} height={108} />
        <text x={115} y={24} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800} className="chem-text">CH₃</text>
        <line x1={115} y1={28} x2={115} y2={44} stroke={ink.carbon} strokeWidth={2} />
        <text x={115} y={58} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800} className="chem-text">
          CH₃CH₂—C—CH₂CH₃
        </text>
        <line x1={115} y1={63} x2={115} y2={79} stroke={ink.oxygen} strokeWidth={2} />
        <text x={115} y={94} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">OH</text>
      </svg>
    );
  }
  if (key === 'pyq179-opt-b') {
    return (
      <svg viewBox="0 0 230 108" className="block w-full max-w-[220px] h-auto mx-auto select-none">
        <McqSurfaceBg width={230} height={108} />
        <text x={142} y={32} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">OH</text>
        <line x1={142} y1={37} x2={142} y2={53} stroke={ink.oxygen} strokeWidth={2} />
        <text x={115} y={68} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800} className="chem-text">
          CH₃CH₂CH₂—CH—CH₃
        </text>
      </svg>
    );
  }
  if (key === 'pyq179-opt-c') {
    return (
      <svg viewBox="0 0 230 108" className="block w-full max-w-[220px] h-auto mx-auto select-none">
        <McqSurfaceBg width={230} height={108} />
        <text x={115} y={60} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800} className="chem-text">
          CH₃CH₂CH₂CH₂CH₂OH
        </text>
      </svg>
    );
  }
  if (key === 'pyq179-opt-d') {
    return (
      <svg viewBox="0 0 230 108" className="block w-full max-w-[220px] h-auto mx-auto select-none">
        <McqSurfaceBg width={230} height={108} />
        <text x={115} y={50} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800} className="chem-text">
          CH₃CH₂CH—CH₂CH₂OH
        </text>
        <line x1={96} y1={55} x2={96} y2={71} stroke={ink.carbon} strokeWidth={2} />
        <text x={96} y={86} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800} className="chem-text">CH₃</text>
      </svg>
    );
  }
  if (key === 'pyq179-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          Acid Dehydration Rate: 3° (3-methylpentan-3-ol) &gt; 2° (pentan-2-ol) &gt; 1°
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Tertiary carbocation stability lowers the activation barrier for C—OH₂⁺ cleavage
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-180 & PYQ-181 ==================== */
  if (key === 'pyq180-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          R—O—H···O(R)—H (intermolecular H-bonds) raise alcohol boiling point
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Isomeric R—O—R lacks O—H donors → weaker forces → higher volatility
        </text>
      </svg>
    );
  }
  if (key === 'pyq181-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nucleophile} fontSize={13.5} fontWeight={800} className="chem-text">
          Step 1 (Initiation): R—OH + H⁺ ⇌ R—OH₂⁺ (protonation of alcohol)
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Step 2 (RDS): R—OH₂⁺ → R⁺ + H₂O; Step 3: β-H⁺ loss → alkene
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-182: Picric Acid ==================== */
  if (
    key === 'pyq182-opt-a' ||
    key === 'pyq182-opt-b' ||
    key === 'pyq182-opt-c' ||
    key === 'pyq182-opt-d'
  ) {
    return (
      <svg viewBox="0 0 210 144" className="block w-full max-w-[194px] h-auto mx-auto select-none">
        <McqSurfaceBg width={210} height={144} />
        <g transform="translate(105, 72)">
          <HexRing cx={0} cy={0} r={24} aromatic color={ink.carbon} />
          {key === 'pyq182-opt-c' ? (
            <>
              <line x1={0} y1={-24} x2={0} y2={-42} stroke={ink.oxygen} strokeWidth={2} />
              <text x={0} y={-46} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>OH</text>
              <line x1={-20.8} y1={-12} x2={-36} y2={-20} stroke={ink.nitrogen} strokeWidth={2} />
              <text x={-39} y={-16} textAnchor="end" fill={ink.nitrogen} fontSize={12} fontWeight={800}>O₂N</text>
              <line x1={20.8} y1={-12} x2={36} y2={-20} stroke={ink.nitrogen} strokeWidth={2} />
              <text x={39} y={-16} fill={ink.nitrogen} fontSize={12} fontWeight={800}>NO₂</text>
              <line x1={0} y1={24} x2={0} y2={42} stroke={ink.nitrogen} strokeWidth={2} />
              <text x={0} y={56} textAnchor="middle" fill={ink.nitrogen} fontSize={12} fontWeight={800}>NO₂</text>
            </>
          ) : (
            <>
              <line x1={0} y1={-24} x2={0} y2={-42} stroke={ink.carbon} strokeWidth={2} />
              <text x={0} y={-46} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>COOH</text>
              <line x1={20.8} y1={12} x2={36} y2={20} stroke={ink.carbon} strokeWidth={2} />
              <text x={39} y={26} fill={ink.nitrogen} fontSize={12.5} fontWeight={800}>
                {key === 'pyq182-opt-a' ? 'NO₂' : key === 'pyq182-opt-b' ? 'OH' : 'Br'}
              </text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq182-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          Picric Acid = 2,4,6-Trinitrophenol (pKₐ ≈ 0.38, zero —COOH groups)
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Three ortho/para —NO₂ groups strongly delocalize the phenoxide negative charge
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-183: 4.7g Phenol + Zn (60%) ==================== */
  if (key === 'pyq183-prompt') {
    return (
      <svg viewBox="0 0 540 124" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={124} />
        <g transform="translate(116, 68)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          <line x1={0} y1={-20} x2={0} y2={-36} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-40} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>OH</text>
          <text x={0} y={36} textAnchor="middle" fill={ink.muted} fontSize={11.5} fontWeight={700}>4.7 g</text>
        </g>
        <McqArrow x1={180} x2={342} y={64} top="Zn dust, Δ" bottom="60% completion" colored={colored} fontSize={12} />
        <text x={430} y={68} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800}>X (moles?)</text>
      </svg>
    );
  }
  if (key === 'pyq183-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800} className="chem-text">
          n(PhOH) = 4.7 / 94 = 0.05 mol → n(C₆H₆) = 0.05 × 0.60 = 0.03 mol
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.nucleophile} fontSize={13.5} fontWeight={800}>
          0.03 mol = 3 × 10⁻² mol → Numerical answer = 3
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-184: Phenol + dil. HNO3 -> %O increase ==================== */
  if (key === 'pyq184-prompt') {
    return (
      <svg viewBox="0 0 580 124" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={124} />
        <text x={96} y={66} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800}>Phenol (1 mol)</text>
        <McqArrow x1={164} x2={334} y={62} top="dil. HNO₃, 298 K" bottom="steam distillation" colored={colored} fontSize={11.5} />
        <text x={456} y={66} textAnchor="middle" fill={ink.carbon} fontSize={13} fontWeight={800}>Volatile X (Δ%O?)</text>
      </svg>
    );
  }
  if (key === 'pyq184-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={320} y={46} textAnchor="middle" fill={solInk.nucleophile} fontSize={13} fontWeight={800}>
          %O(phenol) = 16/94 = 17.02%   |   %O(o-nitrophenol, X) = 48/139 = 34.53%
        </text>
        <text x={320} y={82} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          Increase = 34.53 − 17.02 = 17.51% = 175 × 10⁻¹ % → Answer = 175
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-185: 2-(Hydroxymethyl)cyclopentan-1-ol sequence ==================== */
  if (key === 'pyq185-prompt') {
    return (
      <svg viewBox="0 0 620 184" className="block w-full max-w-[620px] h-auto mx-auto select-none">
        <McqSurfaceBg width={620} height={184} />
        {/* 2-(hydroxymethyl)cyclopentan-1-ol */}
        <g transform="translate(86, 86)">
          <polygon points="0,-24 23,-8 14,19 -14,19 -23,-8" fill="none" stroke={ink.carbon} strokeWidth={2} strokeLinejoin="round" />
          <line x1={0} y1={-24} x2={0} y2={-44} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-48} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>OH</text>
          <polyline points="23,-8 44,-20 62,-8" fill="none" stroke={ink.carbon} strokeWidth={2} />
          <text x={66} y={-4} fill={ink.oxygen} fontSize={12.5} fontWeight={800}>OH</text>
        </g>
        <McqArrow x1={182} x2={258} y={78} top="CrO₃" bottom="excess" colored={colored} fontSize={11.5} />
        <text x={274} y={82} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>P</text>
        <McqArrow x1={292} x2={418} y={78} top="1 mol (CH₂OH)₂" bottom="H⁺" colored={colored} fontSize={11} />
        <text x={436} y={82} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>Q</text>
        <McqArrow x1={454} x2={564} y={78} top="(1) CH₃MgI/Et₂O" bottom="(2) H₃O⁺" colored={colored} fontSize={10.5} />
        <text x={582} y={82} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>R</text>
        <McqArrow x1={264} x2={430} y={144} top="R → (1) NaBH₄ (2) H₂O" bottom="→ S (0.1 mol mass?)" colored={colored} fontSize={11.5} />
      </svg>
    );
  }
  if (key === 'pyq185-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={320} y={46} textAnchor="middle" fill={solInk.nucleophile} fontSize={13} fontWeight={800}>
          P (keto-aldehyde) → Q (acetal on —CHO) → R (3°-OH + —CHO) → S (diol C₇H₁₄O₂)
        </text>
        <text x={320} y={82} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          M(S) = 7(12) + 14(1) + 2(16) = 130 g mol⁻¹ → 0.1 mol = 13 g
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-186: Phenol -> conc. H2SO4 -> conc. HNO3 ==================== */
  if (key === 'pyq186-prompt') {
    return (
      <svg viewBox="0 0 600 132" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={132} />
        <g transform="translate(88, 74)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
          <line x1={0} y1={-22} x2={0} y2={-40} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-44} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>OH</text>
        </g>
        <McqArrow x1={142} x2={264} y={70} top="Conc. H₂SO₄" colored={colored} fontSize={11.5} />
        <text x={312} y={74} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800}>Product A</text>
        <McqArrow x1={364} x2={486} y={70} top="Conc. HNO₃" colored={colored} fontSize={11.5} />
        <text x={542} y={74} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800}>Product B</text>
      </svg>
    );
  }
  if (key === 'pyq186-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nucleophile} fontSize={13.5} fontWeight={800}>
          A = Phenol-2,4-disulfonic acid (7 O)   |   B = 2,4,6-Trinitrophenol (7 O)
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          Total sum of oxygen atoms in A + B = 7 + 7 = 14
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-187: Fused 6+5 Bicyclic Alcohol + HBr ==================== */
  if (key === 'pyq187-prompt') {
    return (
      <svg viewBox="0 0 560 154" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={154} />
        {/* Saturated 6-ring fused to 5-ring on right */}
        <g transform="translate(132, 88)">
          <HexRing cx={0} cy={0} r={26} aromatic={false} color={ink.carbon} />
          {/* 5-ring fused to right vertical edge (22.5,-13) to (22.5,13) */}
          <polyline
            points="22.5,-13 46,-20 62,0 46,20 22.5,13"
            fill="none"
            stroke={ink.carbon}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          {/* Angular Me at top fusion (22.5, -13) */}
          <line x1={22.5} y1={-13} x2={22.5} y2={-34} stroke={ink.carbon} strokeWidth={2} />
          <text x={22.5} y={-38} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800}>Me</text>
          {/* OH on 5-ring top carbon (46, -20) */}
          <line x1={46} y1={-20} x2={46} y2={-42} stroke={ink.oxygen} strokeWidth={2} />
          <text x={46} y={-46} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>OH</text>
        </g>
        <McqArrow x1={244} x2={376} y={84} top="HBr" colored={colored} fontSize={13} />
        <text x={454} y={80} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>‘A’</text>
        <text x={454} y={100} textAnchor="middle" fill={ink.muted} fontSize={12} fontWeight={700}>Major Product</text>
      </svg>
    );
  }
  if (key === 'pyq187-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={320} y={46} textAnchor="middle" fill={solInk.nucleophile} fontSize={13} fontWeight={800}>
          2° C⁺ (2 α-H) → 1,2-Me shift (3° bridgehead, 4 α-H) → 1,2-H shift (3° C⁺Me, 6 α-H)
        </text>
        <text x={320} y={82} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          6 α-H (3 + 2 + 1) + 1 parent cation = 7 hyperconjugative structures
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-188: HO(CH2)3CHO + x MeMgBr ==================== */
  if (key === 'pyq188-prompt') {
    return (
      <svg viewBox="0 0 620 132" className="block w-full max-w-[620px] h-auto mx-auto select-none">
        <McqSurfaceBg width={620} height={132} />
        <text x={118} y={62} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          HO—(CH₂)₃—CHO
        </text>
        <text x={118} y={84} textAnchor="middle" fill={ink.muted} fontSize={12} fontWeight={700}>(y mol)</text>
        <McqArrow x1={212} x2={372} y={64} top="x mol MeMgBr" bottom="H₃O⁺" colored={colored} fontSize={12} />
        <text x={496} y={68} textAnchor="middle" fill={ink.carbon} fontSize={13} fontWeight={800} className="chem-text">
          HO—(CH₂)₃—CH(OH)—CH₃
        </text>
      </svg>
    );
  }
  if (key === 'pyq188-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nucleophile} fontSize={13.5} fontWeight={800}>
          1 eq MeMgBr quenches —OH (CH₄↑)  +  1 eq MeMgBr adds to —CHO
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          Total = 2 mol MeMgBr per mol hydroxyaldehyde → x / y = 2
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-189: C10H12O2 Eugenol pi bonds ==================== */
  if (key === 'pyq189-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nucleophile} fontSize={13.5} fontWeight={800}>
          C₁₀H₁₂O₂ (eugenol): DU = (22 − 12)/2 = 5 = 1 benzene ring + 4 π-bonds
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          3 aromatic π-bonds + 1 allyl C=C π-bond = 4 π-bonds
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-190: Benzene -> PhSO3H -> Phenol yield ==================== */
  if (key === 'pyq190-prompt') {
    return (
      <svg viewBox="0 0 600 144" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={144} />
        <g transform="translate(76, 80)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
        </g>
        <McqArrow x1={120} x2={232} y={76} top="Oleum (I)" bottom="60% yield" colored={colored} fontSize={11.5} />
        <g transform="translate(284, 80)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
          <line x1={0} y1={-22} x2={0} y2={-40} stroke={ink.carbon} strokeWidth={2} />
          <text x={0} y={-44} textAnchor="middle" fill={ink.oxygen} fontSize={12} fontWeight={800}>SO₃H</text>
        </g>
        <McqArrow x1={332} x2={466} y={76} top="NaOH (excess), H⁺ (II)" bottom="50% yield" colored={colored} fontSize={11} />
        <g transform="translate(522, 80)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
          <line x1={0} y1={-22} x2={0} y2={-40} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-44} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>OH</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq190-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          Overall Yield = 0.60 × 0.50 = 0.30 → 30%
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Sequential step yields always multiply across a linear synthetic pathway
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-191: Chiral C4H10O ==================== */
  if (key === 'pyq191-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800} className="chem-text">
          Only CH₃—C*H(OH)—CH₂CH₃ (butan-2-ol) has a chiral centre → 1 chiral alcohol
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Butan-1-ol, 2-methylpropan-1-ol, and 2-methylpropan-2-ol are all achiral
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-192: Cyclohexanol -> 1-phenylcyclohexene ==================== */
  if (key === 'pyq192-prompt') {
    return (
      <svg viewBox="0 0 580 156" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={156} />
        <g transform="translate(116, 78)">
          <HexRing cx={0} cy={0} r={26} aromatic={false} color={ink.carbon} />
          <line x1={-22.5} y1={0} x2={-44} y2={0} stroke={ink.oxygen} strokeWidth={2} />
          <text x={-48} y={5} textAnchor="end" fill={ink.oxygen} fontSize={13} fontWeight={800}>HO</text>
        </g>
        <McqArrow
          x1={186}
          x2={394}
          y={78}
          top2="(i) K₂Cr₂O₇/H⁺"
          top="(ii) C₆H₅MgBr"
          bottom="(iii) H₂O"
          bottom2="(iv) H⁺, heat"
          colored={colored}
          fontSize={11.5}
        />
        <text x={480} y={74} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>‘X’</text>
        <text x={480} y={96} textAnchor="middle" fill={ink.muted} fontSize={12} fontWeight={700}>sp² carbons?</text>
      </svg>
    );
  }
  if (key === 'pyq192-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nucleophile} fontSize={13.5} fontWeight={800}>
          Cyclohexanol → Cyclohexanone → 1-Phenylcyclohexanol → 1-Phenylcyclohexene (X)
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          sp² carbons in X = 6 (phenyl ring) + 2 (ring C=C) = 8
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-193, PYQ-194, PYQ-195 ==================== */
  if (key === 'pyq193-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nucleophile} fontSize={13.5} fontWeight={800}>
          P = Phenol → conc. HNO₃ → C = 2,4,6-Trinitrophenol (C₆H₃N₃O₇)
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          Oxygen atoms in C = 1 (—OH) + 3 × 2 (three —NO₂) = 7
        </text>
      </svg>
    );
  }
  if (key === 'pyq194-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nucleophile} fontSize={13.5} fontWeight={800} className="chem-text">
          CH₃COOC₂H₅ + 2 CH₃MgBr → (CH₃)₃C—OMgBr + C₂H₅OMgBr
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          Requires exactly 2 equivalents of CH₃MgBr per mole of ethyl ethanoate
        </text>
      </svg>
    );
  }
  if (key === 'pyq195-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nucleophile} fontSize={13.5} fontWeight={800}>
          Reimer–Tiemann Product P = Salicylaldehyde (C₇H₆O₂, M = 122 g mol⁻¹)
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          Mass % C = (84 / 122) × 100 = 68.85% ≈ 69%
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-196: Multiple-Correct 3° Alcohol with Excess MeMgBr ==================== */
  if (key === 'pyq196-opt-a') {
    return (
      <svg viewBox="0 0 220 124" className="block w-full max-w-[208px] h-auto mx-auto select-none">
        <McqSurfaceBg width={220} height={124} />
        <g transform="translate(64, 66)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
          <line x1={19} y1={-11} x2={34} y2={-20} stroke={ink.carbon} strokeWidth={2} />
          <text x={44} y={-16} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800}>O</text>
          <polyline points="54,-18 72,-6 92,-18" fill="none" stroke={ink.carbon} strokeWidth={2} />
          <VDoubleBond x={72} y1={-4} y2={16} color={ink.oxygen} gap={3.2} />
          <text x={72} y={29} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>O</text>
          <text x={96} y={-14} fill={ink.carbon} fontSize={12.5} fontWeight={800}>CH₃</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq196-opt-b') {
    return (
      <svg viewBox="0 0 230 132" className="block w-full max-w-[218px] h-auto mx-auto select-none">
        <McqSurfaceBg width={230} height={132} />
        <g transform="translate(88, 56)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          {/* NC left */}
          <line x1={-17.3} y1={10} x2={-34} y2={18} stroke={ink.carbon} strokeWidth={2} />
          <text x={-37} y={23} textAnchor="end" fill={ink.nitrogen} fontSize={11.5} fontWeight={800}>NC</text>
          {/* C≡CH down */}
          <line x1={0} y1={20} x2={0} y2={34} stroke={ink.carbon} strokeWidth={2} />
          <text x={0} y={45} textAnchor="middle" fill={ink.carbon} fontSize={11} fontWeight={800}>C</text>
          <line x1={-3} y1={48} x2={-3} y2={58} stroke={ink.carbon} strokeWidth={1.5} />
          <line x1={0} y1={48} x2={0} y2={58} stroke={ink.carbon} strokeWidth={1.5} />
          <line x1={3} y1={48} x2={3} y2={58} stroke={ink.carbon} strokeWidth={1.5} />
          <text x={0} y={70} textAnchor="middle" fill={ink.carbon} fontSize={11} fontWeight={800}>CH</text>
          {/* CH2-OCH2CH3 upper-right */}
          <polyline points="17.3,-10 34,-20 50,-10" fill="none" stroke={ink.carbon} strokeWidth={2} />
          <text x={54} y={-6} fill={ink.oxygen} fontSize={11} fontWeight={800}>OCH₂CH₃</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq196-opt-c') {
    return (
      <svg viewBox="0 0 220 132" className="block w-full max-w-[208px] h-auto mx-auto select-none">
        <McqSurfaceBg width={220} height={132} />
        <g transform="translate(76, 66)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
          <line x1={0} y1={22} x2={0} y2={40} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={54} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>OH</text>
          <polyline points="19,-11 40,-23 62,-11" fill="none" stroke={ink.carbon} strokeWidth={2} />
          <VDoubleBond x={40} y1={-25} y2={-44} color={ink.oxygen} gap={3.2} />
          <text x={40} y={-48} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>O</text>
          <text x={66} y={-7} fill={ink.carbon} fontSize={12.5} fontWeight={800}>CH₃</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq196-opt-d') {
    return (
      <svg viewBox="0 0 220 132" className="block w-full max-w-[208px] h-auto mx-auto select-none">
        <McqSurfaceBg width={220} height={132} />
        <g transform="translate(92, 66)">
          {/* Left benzene ring */}
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
          {/* Right quinone ring (non-aromatic!) */}
          <HexRing cx={38.1} cy={0} r={22} aromatic={false} color={ink.carbon} />
          {/* Single C=C double bond on right vertical edge */}
          <line x1={53.5} y1={-9} x2={53.5} y2={9} stroke={ink.carbon} strokeWidth={2} />
          {/* Top =O and bottom =O */}
          <VDoubleBond x={38.1} y1={-22} y2={-40} color={ink.oxygen} gap={3.2} />
          <text x={38.1} y={-44} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>O</text>
          <VDoubleBond x={38.1} y1={22} y2={40} color={ink.oxygen} gap={3.2} />
          <text x={38.1} y={54} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>O</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq196-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={320} y={46} textAnchor="middle" fill={solInk.nitrogen} fontSize={12} fontWeight={800}>
          3° Alcohols: Phenyl acetate (ester), 3-Hydroxyacetophenone (ketone), 1,4-Naphthoquinone
        </text>
        <text x={320} y={82} textAnchor="middle" fill={solInk.muted} fontSize={12} fontWeight={700}>
          Nitrile + terminal alkyne + ether stops at methyl ketone (no 3° alcohol)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-197: Multiple-Correct EtMgBr + Br2/H2O ==================== */
  if (key === 'pyq197-opt-a') {
    return (
      <svg viewBox="0 0 210 132" className="block w-full max-w-[198px] h-auto mx-auto select-none">
        <McqSurfaceBg width={210} height={132} />
        <g transform="translate(82, 74)">
          <HexRing cx={0} cy={0} r={24} aromatic color={ink.carbon} />
          <line x1={0} y1={-24} x2={0} y2={-42} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-46} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>OCH₃</text>
          <line x1={20.8} y1={-12} x2={38} y2={-22} stroke={ink.carbon} strokeWidth={2} />
          <text x={46} y={-20} fill={ink.carbon} fontSize={12} fontWeight={800}>CH</text>
          <line x1={52} y1={-15} x2={64} y2={2} stroke={ink.carbon} strokeWidth={2} />
          <line x1={56} y1={-18} x2={68} y2={-1} stroke={ink.carbon} strokeWidth={2} />
          <text x={66} y={14} fill={ink.carbon} fontSize={12} fontWeight={800}>CH₂</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq197-opt-b') {
    return (
      <svg viewBox="0 0 230 132" className="block w-full max-w-[218px] h-auto mx-auto select-none">
        <McqSurfaceBg width={230} height={132} />
        <g transform="translate(74, 74)">
          {/* Non-aromatic cyclohexadiene ring (EXACTLY 2 double bonds!) */}
          <HexRing cx={0} cy={0} r={24} aromatic={false} color={ink.carbon} />
          {/* Double bond 1: top-left edge (-20.8,-12) to (0,-24) */}
          <line x1={-16} y1={-9.5} x2={-0.5} y2={-18.5} stroke={ink.carbon} strokeWidth={2} />
          {/* Double bond 2: right vertical edge (20.8,-12) to (20.8,12) */}
          <line x1={16} y1={-9.5} x2={16} y2={9.5} stroke={ink.carbon} strokeWidth={2} />
          {/* CN at top */}
          <line x1={0} y1={-24} x2={0} y2={-42} stroke={ink.carbon} strokeWidth={2} />
          <text x={0} y={-46} textAnchor="middle" fill={ink.nitrogen} fontSize={12.5} fontWeight={800}>CN</text>
          {/* —CH2—CO2CH3 upper-right */}
          <line x1={20.8} y1={-12} x2={38} y2={-22} stroke={ink.carbon} strokeWidth={2} />
          <text x={42} y={-18} fill={ink.carbon} fontSize={11.5} fontWeight={800}>CH₂CO₂CH₃</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq197-opt-c') {
    return (
      <svg viewBox="0 0 210 132" className="block w-full max-w-[198px] h-auto mx-auto select-none">
        <McqSurfaceBg width={210} height={132} />
        <g transform="translate(82, 74)">
          <HexRing cx={0} cy={0} r={24} aromatic color={ink.carbon} />
          <line x1={0} y1={-24} x2={0} y2={-42} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-46} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>OH</text>
          <polyline points="20.8,-12 42,-24 64,-12" fill="none" stroke={ink.carbon} strokeWidth={2} />
          <line x1={43} y1={-18} x2={61} y2={-8} stroke={ink.carbon} strokeWidth={2} />
        </g>
      </svg>
    );
  }
  if (key === 'pyq197-opt-d') {
    return (
      <svg viewBox="0 0 210 132" className="block w-full max-w-[198px] h-auto mx-auto select-none">
        <McqSurfaceBg width={210} height={132} />
        <g transform="translate(82, 74)">
          <HexRing cx={0} cy={0} r={24} aromatic color={ink.carbon} />
          <line x1={0} y1={-24} x2={0} y2={-42} stroke={ink.carbon} strokeWidth={2} />
          <text x={0} y={-46} textAnchor="middle" fill={ink.nitrogen} fontSize={12.5} fontWeight={800}>CN</text>
          <polyline points="20.8,-12 42,-24 64,-12" fill="none" stroke={ink.carbon} strokeWidth={2} />
          <VDoubleBond x={42} y1={-26} y2={-44} color={ink.oxygen} gap={3.2} />
          <text x={42} y={-48} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>O</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq197-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={320} y={46} textAnchor="middle" fill={solInk.nitrogen} fontSize={13} fontWeight={800}>
          Both tests positive: Cyclohexadiene nitrile-ester (CN/CO₂Me + diene) &amp; 2-Vinylphenol (OH + vinyl)
        </text>
        <text x={320} y={82} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          2-Methoxystyrene fails EtMgBr; 2-acetylbenzonitrile lacks a non-aromatic C=C for Br₂/H₂O
        </text>
      </svg>
    );
  }

  return null;
}
