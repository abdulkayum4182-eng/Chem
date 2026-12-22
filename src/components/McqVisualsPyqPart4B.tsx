import React from 'react';
import {
  getMcqInk,
  HexRing,
  McqArrow,
  McqSurfaceBg,
} from './McqSvgPrimitives';

export function renderVisualPyqPart4B(
  key: string,
  colored: boolean,
): React.ReactNode | null {
  const ink = getMcqInk(colored);
  const solInk = getMcqInk(true);

  /* ==================== PYQ-119: Nitro-substituted alkoxide stability ==================== */
  if (key === 'pyq119-prompt') {
    return (
      <svg viewBox="0 0 600 124" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={124} />
        <text x={112} y={52} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          CH₃—CH(NO₂)—O⁻
        </text>
        <text x={112} y={84} textAnchor="middle" fill={ink.muted} fontSize={13} fontWeight={800}>(A) sp³ —I only</text>
        <text x={300} y={52} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          CH₂=C(NO₂)—O⁻
        </text>
        <text x={300} y={84} textAnchor="middle" fill={ink.muted} fontSize={13} fontWeight={800}>(B) cross-enol</text>
        <text x={488} y={52} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          O₂N—CH=CH—O⁻
        </text>
        <text x={488} y={84} textAnchor="middle" fill={ink.muted} fontSize={13} fontWeight={800}>(C) direct —M</text>
      </svg>
    );
  }
  if (key === 'pyq119-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={46} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800} className="chem-text">
          O₂N—CH=CH—O⁻ (direct —M) &gt; CH₂=C(NO₂)—O⁻ (enolate) &gt; CH₃CH(NO₂)—O⁻ (—I only)
        </text>
        <text x={320} y={78} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Delocalization onto the electronegative nitro oxygens stabilizes anion C most strongly
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-120: m-Cresol + propargyl bromide + K2CO3/acetone ==================== */
  if (
    key === 'pyq120-opt-a' ||
    key === 'pyq120-opt-b' ||
    key === 'pyq120-opt-c' ||
    key === 'pyq120-opt-d'
  ) {
    return (
      <svg viewBox="0 0 260 132" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={132} />
        <g transform="translate(106, 66)">
          <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} />
          <line x1={-16.5} y1={9.5} x2={-28} y2={16} stroke={ink.carbon} strokeWidth={2} />
          <text x={-31} y={20} textAnchor="end" fill={ink.carbon} fontSize={11} fontWeight={800}>CH₃</text>
          {key === 'pyq120-opt-a' && (
            <>
              <line x1={16.5} y1={-9.5} x2={34} y2={-18} stroke={ink.oxygen} strokeWidth={2} />
              <text x={37} y={-14} fill={ink.oxygen} fontSize={11.5} fontWeight={800} className="chem-text">
                O—CH₂C≡CH
              </text>
            </>
          )}
          {key !== 'pyq120-opt-a' && (
            <>
              <line x1={0} y1={-19} x2={0} y2={-33} stroke={ink.oxygen} strokeWidth={2} />
              <text x={0} y={-37} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OH</text>
            </>
          )}
          {key === 'pyq120-opt-b' && (
            <>
              <line x1={16.5} y1={-9.5} x2={34} y2={-18} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={37} y={-14} fill={ink.nucleophile} fontSize={11} fontWeight={800} className="chem-text">CH₂C≡CH</text>
            </>
          )}
          {key === 'pyq120-opt-c' && (
            <>
              <line x1={16.5} y1={9.5} x2={34} y2={18} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={37} y={22} fill={ink.nucleophile} fontSize={11} fontWeight={800} className="chem-text">CH₂C≡CH</text>
            </>
          )}
          {key === 'pyq120-opt-d' && (
            <>
              <line x1={0} y1={19} x2={0} y2={33} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={6} y={44} textAnchor="middle" fill={ink.nucleophile} fontSize={11} fontWeight={800} className="chem-text">CH₂C≡CH</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq120-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={122} y={62} textAnchor="middle" fill={solInk.oxygen} fontSize={13.5} fontWeight={800}>m-CH₃C₆H₄O⁻</text>
        <McqArrow x1={194} x2={336} y={58} top="BrCH₂C≡CH" bottom="K₂CO₃ / acetone" colored topRole="nucleophile" fontSize={12} />
        <text x={486} y={62} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800} className="chem-text">
          m-CH₃C₆H₄—O—CH₂C≡CH (O-alkylation)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-121: 3-(3-hydroxyphenyl)propan-1-ol -> CrO3 -> SOCl2 -> Delta ==================== */
  if (key === 'pyq121-prompt') {
    return (
      <svg viewBox="0 0 560 138" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={138} />
        <g transform="translate(106, 74)">
          <HexRing cx={0} cy={0} r={21} aromatic color={ink.carbon} />
          <line x1={-18.2} y1={10.5} x2={-34} y2={19} stroke={ink.oxygen} strokeWidth={2} />
          <text x={-37} y={24} textAnchor="end" fill={ink.oxygen} fontSize={12} fontWeight={800}>HO</text>
          <line x1={0} y1={-21} x2={0} y2={-38} stroke={ink.carbon} strokeWidth={2} />
          <line x1={0} y1={-38} x2={22} y2={-48} stroke={ink.carbon} strokeWidth={2} />
          <line x1={22} y1={-48} x2={44} y2={-36} stroke={ink.carbon} strokeWidth={2} />
          <text x={47} y={-32} fill={ink.oxygen} fontSize={12} fontWeight={800}>OH</text>
        </g>
        <McqArrow x1={222} x2={364} y={74} top2="(1) CrO₃" top="(2) SOCl₂ / Δ" bottom="(3) Δ" colored={colored} fontSize={11.5} />
        <text x={442} y={78} textAnchor="middle" fill={ink.nitrogen} fontSize={14} fontWeight={800}>Major Indanone</text>
      </svg>
    );
  }
  if (
    key === 'pyq121-opt-a' ||
    key === 'pyq121-opt-b' ||
    key === 'pyq121-opt-c' ||
    key === 'pyq121-opt-d'
  ) {
    const grp = key === 'pyq121-opt-a' || key === 'pyq121-opt-b' ? 'HO' : 'Cl';
    const isPara = key === 'pyq121-opt-b' || key === 'pyq121-opt-d';
    return (
      <svg viewBox="0 0 260 124" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={124} />
        <g transform="translate(114, 64)">
          <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} />
          {/* 5-membered fused ketone ring on top-right / 12-2 edge */}
          <polyline
            points="0,-19 10,-35 28,-27 16.5,-9.5"
            fill="none"
            stroke={ink.carbon}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <line x1={28} y1={-27} x2={42} y2={-33} stroke={ink.oxygen} strokeWidth={3} />
          <text x={45} y={-30} fill={ink.oxygen} fontSize={11.5} fontWeight={800}>O</text>
          {isPara ? (
            <>
              <line x1={-16.5} y1={9.5} x2={-30} y2={17} stroke={grp === 'HO' ? ink.oxygen : ink.nucleophile} strokeWidth={2} />
              <text x={-33} y={21} textAnchor="end" fill={grp === 'HO' ? ink.oxygen : ink.nucleophile} fontSize={11.5} fontWeight={800}>{grp}</text>
            </>
          ) : (
            <>
              <line x1={0} y1={19} x2={0} y2={33} stroke={grp === 'HO' ? ink.oxygen : ink.nucleophile} strokeWidth={2} />
              <text x={0} y={44} textAnchor="middle" fill={grp === 'HO' ? ink.oxygen : ink.nucleophile} fontSize={11.5} fontWeight={800}>{grp}</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq121-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          5-Hydroxyindan-1-one (acylation para to phenolic —OH)
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          CrO₃ oxidizes 1° —OH → —COOH; SOCl₂ converts —COOH → —COCl only; cyclization avoids steric crowding
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-122: Aryl-OMe + benzylic -CH(CN)-OiPr + excess HI ==================== */
  if (key === 'pyq122-prompt') {
    return (
      <svg viewBox="0 0 560 144" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={144} />
        <g transform="translate(128, 66)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          <line x1={17.3} y1={-10} x2={34} y2={-19} stroke={ink.oxygen} strokeWidth={2} />
          <text x={37} y={-15} fill={ink.oxygen} fontSize={12} fontWeight={800}>OCH₃</text>
          <line x1={0} y1={20} x2={0} y2={36} stroke={ink.carbon} strokeWidth={2} />
          <line x1={0} y1={36} x2={-20} y2={46} stroke={ink.nitrogen} strokeWidth={2} />
          <text x={-23} y={50} textAnchor="end" fill={ink.nitrogen} fontSize={11.5} fontWeight={800}>CN</text>
          <line x1={0} y1={36} x2={20} y2={46} stroke={ink.oxygen} strokeWidth={2} />
          <text x={23} y={50} fill={ink.oxygen} fontSize={11.5} fontWeight={800} className="chem-text">OCHMe₂</text>
        </g>
        <McqArrow x1={256} x2={376} y={70} top="HI (excess)" bottom="Δ" colored={colored} />
        <text x={442} y={74} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>Major Product</text>
      </svg>
    );
  }
  if (
    key === 'pyq122-opt-a' ||
    key === 'pyq122-opt-b' ||
    key === 'pyq122-opt-c' ||
    key === 'pyq122-opt-d'
  ) {
    const ringGrp = key === 'pyq122-opt-a' || key === 'pyq122-opt-c' ? 'OH' : 'I';
    const sideGrp = key === 'pyq122-opt-c' || key === 'pyq122-opt-d' ? 'I' : 'OH';
    return (
      <svg viewBox="0 0 260 132" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={132} />
        <g transform="translate(124, 56)">
          <HexRing cx={0} cy={0} r={18} aromatic color={ink.carbon} />
          <line x1={15.6} y1={-9} x2={30} y2={-17} stroke={ringGrp === 'OH' ? ink.oxygen : ink.nucleophile} strokeWidth={2} />
          <text x={33} y={-13} fill={ringGrp === 'OH' ? ink.oxygen : ink.nucleophile} fontSize={11.5} fontWeight={800}>
            {ringGrp}
          </text>
          <line x1={0} y1={18} x2={0} y2={33} stroke={ink.carbon} strokeWidth={2} />
          <line x1={0} y1={33} x2={-18} y2={42} stroke={ink.nitrogen} strokeWidth={2} />
          <text x={-21} y={46} textAnchor="end" fill={ink.nitrogen} fontSize={11} fontWeight={800}>CN</text>
          <line x1={0} y1={33} x2={18} y2={42} stroke={sideGrp === 'I' ? ink.nucleophile : ink.oxygen} strokeWidth={2} />
          <text x={21} y={46} fill={sideGrp === 'I' ? ink.nucleophile : ink.oxygen} fontSize={11.5} fontWeight={800}>
            {sideGrp}
          </text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq122-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          3-HO—C₆H₄—CH(I)—CN (+ CH₃I + (CH₃)₂CHI)
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Aryl C(sp²)—O stays as phenol —OH; benzylic C(sp³)—O cleaves toward ring-stabilized benzylic iodide
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-123: 3-hydroxycyclohexanone -> PBr3 -> alc. KOH ==================== */
  if (key === 'pyq123-prompt') {
    return (
      <svg viewBox="0 0 560 132" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={132} />
        <g transform="translate(132, 66)">
          <HexRing cx={0} cy={0} r={21} aromatic={false} color={ink.carbon} />
          <line x1={-18.2} y1={10.5} x2={-32} y2={19} stroke={ink.oxygen} strokeWidth={3.2} />
          <text x={-36} y={24} textAnchor="end" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>O</text>
          <line x1={18.2} y1={-10.5} x2={34} y2={-19} stroke={ink.oxygen} strokeWidth={2} />
          <text x={37} y={-15} fill={ink.oxygen} fontSize={12} fontWeight={800}>OH</text>
        </g>
        <McqArrow x1={232} x2={376} y={66} top="1. PBr₃" bottom="2. alc. KOH" colored={colored} />
        <text x={442} y={70} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>Major Product</text>
      </svg>
    );
  }
  if (
    key === 'pyq123-opt-a' ||
    key === 'pyq123-opt-b' ||
    key === 'pyq123-opt-c' ||
    key === 'pyq123-opt-d'
  ) {
    return (
      <svg viewBox="0 0 260 120" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={120} />
        <g transform="translate(124, 62)">
          <HexRing cx={0} cy={0} r={20} aromatic={key === 'pyq123-opt-b'} color={ink.carbon} />
          {key === 'pyq123-opt-b' ? (
            <>
              <line x1={-17.3} y1={10} x2={-30} y2={18} stroke={ink.oxygen} strokeWidth={2} />
              <text x={-33} y={22} textAnchor="end" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>HO</text>
            </>
          ) : (
            <>
              <line x1={-17.3} y1={10} x2={-30} y2={18} stroke={ink.oxygen} strokeWidth={3} />
              <text x={-33} y={22} textAnchor="end" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>O</text>
            </>
          )}
          {key === 'pyq123-opt-a' && (
            <>
              <line x1={-14} y1={-8} x2={0} y2={-16} stroke={ink.carbon} strokeWidth={2} />
              <line x1={17.3} y1={-10} x2={32} y2={-18} stroke={ink.oxygen} strokeWidth={2} />
              <text x={35} y={-14} fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OH</text>
            </>
          )}
          {key === 'pyq123-opt-c' && (
            <line x1={1} y1={14.5} x2={14.5} y2={6.8} stroke={ink.carbon} strokeWidth={2.2} />
          )}
          {key === 'pyq123-opt-d' && (
            <line x1={14.5} y1={-7.5} x2={14.5} y2={7.5} stroke={ink.carbon} strokeWidth={2.2} />
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq123-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={118} y={64} textAnchor="middle" fill={solInk.oxygen} fontSize={13} fontWeight={800}>3-OH-cyclohexanone</text>
        <McqArrow x1={202} x2={290} y={60} top="PBr₃" colored topRole="nucleophile" />
        <text x={370} y={64} textAnchor="middle" fill={solInk.nucleophile} fontSize={13} fontWeight={800}>3-Br-cyclohexanone</text>
        <McqArrow x1={452} x2={534} y={60} top="alc. KOH" bottom="α-H₂ loss" colored topRole="hydrogen" />
        <text x={590} y={64} textAnchor="middle" fill={solInk.nitrogen} fontSize={13} fontWeight={800}>Enone</text>
      </svg>
    );
  }

  /* ==================== PYQ-124: LiAlH4 chemoselective ester reduction ==================== */
  if (key === 'pyq124-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={162} y={62} textAnchor="middle" fill={solInk.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          CH₃—CH=CH—CO₂CH₃
        </text>
        <McqArrow x1={284} x2={382} y={58} top="LiAlH₄" bottom="ester only" colored topRole="nucleophile" />
        <text x={508} y={62} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800} className="chem-text">
          CH₃—CH=CH—CH₂OH + CH₃OH
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-125: 3-methoxystyrene + excess conc. HBr ==================== */
  if (key === 'pyq125-prompt') {
    return (
      <svg viewBox="0 0 560 138" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={138} />
        <g transform="translate(132, 62)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          <line x1={17.3} y1={-10} x2={33} y2={-18} stroke={ink.oxygen} strokeWidth={2} />
          <text x={36} y={-14} fill={ink.oxygen} fontSize={12} fontWeight={800}>OCH₃</text>
          <line x1={0} y1={20} x2={0} y2={35} stroke={ink.carbon} strokeWidth={2} />
          <text x={6} y={48} textAnchor="middle" fill={ink.carbon} fontSize={12} fontWeight={800} className="chem-text">CH=CH₂</text>
        </g>
        <McqArrow x1={236} x2={376} y={66} top="conc. HBr (excess)" bottom="heat" colored={colored} fontSize={11.5} />
        <text x={446} y={70} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>Major Product</text>
      </svg>
    );
  }
  if (
    key === 'pyq125-opt-a' ||
    key === 'pyq125-opt-b' ||
    key === 'pyq125-opt-c' ||
    key === 'pyq125-opt-d'
  ) {
    const topGrp = key === 'pyq125-opt-a' || key === 'pyq125-opt-c' ? 'Br' : 'OH';
    const sideStr = key === 'pyq125-opt-a' || key === 'pyq125-opt-b' ? 'CH(Br)CH₃' : 'CH₂CH₂Br';
    return (
      <svg viewBox="0 0 260 124" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={124} />
        <g transform="translate(116, 56)">
          <HexRing cx={0} cy={0} r={18} aromatic color={ink.carbon} />
          <line x1={15.6} y1={-9} x2={30} y2={-17} stroke={topGrp === 'OH' ? ink.oxygen : ink.nucleophile} strokeWidth={2} />
          <text x={33} y={-13} fill={topGrp === 'OH' ? ink.oxygen : ink.nucleophile} fontSize={11.5} fontWeight={800}>
            {topGrp}
          </text>
          <line x1={0} y1={18} x2={0} y2={32} stroke={ink.carbon} strokeWidth={2} />
          <text x={6} y={45} textAnchor="middle" fill={ink.nucleophile} fontSize={11.5} fontWeight={800} className="chem-text">
            {sideStr}
          </text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq125-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          3-(1-Bromoethyl)phenol (+ CH₃Br)
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Vinyl adds HBr Markovnikov (benzylic cation → CHBrCH₃); Ar—OCH₃ cleaves by Sₙ2 to Ar—OH + CH₃Br
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-126: 2-phenylbutan-2-ol Grignard disconnection ==================== */
  if (key === 'pyq126-prompt' || key === 'pyq126-sol') {
    const pInk = key === 'pyq126-sol' ? solInk : ink;
    return (
      <svg viewBox="0 0 600 120" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={120} />
        <text x={200} y={46} textAnchor="middle" fill={pInk.carbon} fontSize={14} fontWeight={800} className="chem-text">
          CH₃—CH₂—C(OH)(Ph)—CH₃
        </text>
        <text x={200} y={78} textAnchor="middle" fill={pInk.muted} fontSize={12} fontWeight={700}>
          Tertiary alcohol = ketone + RMgX
        </text>
        <line x1={358} y1={18} x2={358} y2={102} stroke={pInk.muted} strokeOpacity={0.35} strokeWidth={1.3} />
        <text x={478} y={46} textAnchor="middle" fill={pInk.oxygen} fontSize={13.5} fontWeight={800}>
          HCHO + RMgX → R—CH₂OH
        </text>
        <text x={478} y={78} textAnchor="middle" fill={pInk.muted} fontSize={12} fontWeight={700}>
          Always forms 1° alcohol, not 3°!
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-127: 3-(but-3-en-1-yl)phenol + HCl + AlCl3 ==================== */
  if (key === 'pyq127-prompt') {
    return (
      <svg viewBox="0 0 560 134" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={134} />
        <g transform="translate(106, 68)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          <line x1={-17.3} y1={-10} x2={-32} y2={-18} stroke={ink.oxygen} strokeWidth={2} />
          <text x={-35} y={-15} textAnchor="end" fill={ink.oxygen} fontSize={12} fontWeight={800}>HO</text>
          <line x1={17.3} y1={-10} x2={38} y2={-22} stroke={ink.carbon} strokeWidth={2} />
          <line x1={38} y1={-22} x2={58} y2={-10} stroke={ink.carbon} strokeWidth={2} />
          <line x1={58} y1={-10} x2={80} y2={-22} stroke={ink.carbon} strokeWidth={2} />
          <text x={83} y={-18} fill={ink.carbon} fontSize={11.5} fontWeight={800}>=CH₂</text>
        </g>
        <McqArrow x1={256} x2={384} y={68} top="(i) HCl" bottom="(ii) AlCl₃ (anhyd.)" colored={colored} fontSize={11.5} />
        <text x={450} y={72} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>Major Product</text>
      </svg>
    );
  }
  if (
    key === 'pyq127-opt-a' ||
    key === 'pyq127-opt-b' ||
    key === 'pyq127-opt-c' ||
    key === 'pyq127-opt-d'
  ) {
    const grp = key === 'pyq127-opt-a' || key === 'pyq127-opt-c' ? 'Cl' : 'HO';
    const isPara = key === 'pyq127-opt-a' || key === 'pyq127-opt-b';
    return (
      <svg viewBox="0 0 260 120" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={120} />
        <g transform="translate(116, 62)">
          <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} />
          <polyline
            points="16.5,-9.5 34,-12 40,4 28,16 16.5,9.5"
            fill="none"
            stroke={ink.carbon}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <line x1={28} y1={16} x2={36} y2={30} stroke={ink.carbon} strokeWidth={2} />
          <text x={40} y={35} fill={ink.carbon} fontSize={11} fontWeight={800}>CH₃</text>
          {isPara ? (
            <>
              <line x1={-16.5} y1={-9.5} x2={-30} y2={-17} stroke={grp === 'HO' ? ink.oxygen : ink.nucleophile} strokeWidth={2} />
              <text x={-33} y={-14} textAnchor="end" fill={grp === 'HO' ? ink.oxygen : ink.nucleophile} fontSize={11.5} fontWeight={800}>{grp}</text>
            </>
          ) : (
            <>
              <line x1={0} y1={-19} x2={0} y2={-33} stroke={grp === 'HO' ? ink.oxygen : ink.nucleophile} strokeWidth={2} />
              <text x={0} y={-37} textAnchor="middle" fill={grp === 'HO' ? ink.oxygen : ink.nucleophile} fontSize={11.5} fontWeight={800}>{grp}</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq127-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          1-Methyl-2,3-dihydro-1H-inden-5-ol (ring closure para to —OH)
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Markovnikov HCl gives 3-chlorobutyl; AlCl₃ alkylates at unhindered position para to intact phenolic —OH
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-128: 4-hydroxybenzenesulfonic acid + Br2 excess ==================== */
  if (key === 'pyq128-prompt') {
    return (
      <svg viewBox="0 0 560 136" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={136} />
        <g transform="translate(148, 68)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          <line x1={0} y1={-20} x2={0} y2={-34} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-38} textAnchor="middle" fill={ink.oxygen} fontSize={12} fontWeight={800}>OH</text>
          <line x1={0} y1={20} x2={0} y2={34} stroke={ink.nucleophile} strokeWidth={2} />
          <text x={0} y={47} textAnchor="middle" fill={ink.nucleophile} fontSize={12} fontWeight={800}>SO₃H</text>
        </g>
        <McqArrow x1={226} x2={364} y={68} top="Br₂ (excess)" bottom="aq." colored={colored} />
        <text x={432} y={72} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>Major Product</text>
      </svg>
    );
  }
  if (
    key === 'pyq128-opt-a' ||
    key === 'pyq128-opt-b' ||
    key === 'pyq128-opt-c' ||
    key === 'pyq128-opt-d'
  ) {
    return (
      <svg viewBox="0 0 260 128" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={128} />
        <g transform="translate(130, 62)">
          <HexRing cx={0} cy={0} r={18} aromatic color={ink.carbon} />
          <line x1={0} y1={-18} x2={0} y2={-30} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-34} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OH</text>
          {key === 'pyq128-opt-a' && (
            <>
              <line x1={15.6} y1={9} x2={28} y2={16} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={31} y={20} fill={ink.nucleophile} fontSize={11} fontWeight={800}>Br</text>
              <line x1={-15.6} y1={9} x2={-28} y2={16} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={-31} y={20} textAnchor="end" fill={ink.nucleophile} fontSize={11} fontWeight={800}>Br</text>
              <line x1={0} y1={18} x2={0} y2={30} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={0} y={42} textAnchor="middle" fill={ink.nucleophile} fontSize={11} fontWeight={800}>Br</text>
            </>
          )}
          {key === 'pyq128-opt-b' && (
            <>
              <line x1={15.6} y1={-9} x2={28} y2={-16} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={31} y={-12} fill={ink.nucleophile} fontSize={11} fontWeight={800}>Br</text>
              <line x1={-15.6} y1={-9} x2={-28} y2={-16} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={-31} y={-12} textAnchor="end" fill={ink.nucleophile} fontSize={11} fontWeight={800}>Br</text>
              <line x1={0} y1={18} x2={0} y2={30} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={0} y={42} textAnchor="middle" fill={ink.nucleophile} fontSize={11} fontWeight={800}>Br</text>
            </>
          )}
          {key === 'pyq128-opt-c' && (
            <>
              <line x1={15.6} y1={-9} x2={28} y2={-16} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={31} y={-12} fill={ink.nucleophile} fontSize={11} fontWeight={800}>Br</text>
              <line x1={0} y1={18} x2={0} y2={30} stroke={ink.carbon} strokeWidth={2} />
              <text x={0} y={42} textAnchor="middle" fill={ink.carbon} fontSize={11} fontWeight={800}>SO₃H</text>
            </>
          )}
          {key === 'pyq128-opt-d' && (
            <>
              <line x1={15.6} y1={-9} x2={28} y2={-16} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={31} y={-12} fill={ink.nucleophile} fontSize={11} fontWeight={800}>Br</text>
              <line x1={-15.6} y1={-9} x2={-28} y2={-16} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={-31} y={-12} textAnchor="end" fill={ink.nucleophile} fontSize={11} fontWeight={800}>Br</text>
              <line x1={0} y1={18} x2={0} y2={30} stroke={ink.carbon} strokeWidth={2} />
              <text x={0} y={42} textAnchor="middle" fill={ink.carbon} fontSize={11} fontWeight={800}>SO₃H</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq128-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          2,4,6-Tribromophenol (ortho bromination + ipso desulfonation at C4)
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Br⁺ replaces —SO₃H at the activated para carbon alongside both ortho sites
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-129: o-Cresol + NaOH / CH3I ==================== */
  if (key === 'pyq129-prompt') {
    return (
      <svg viewBox="0 0 560 132" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={132} />
        <g transform="translate(148, 70)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          <line x1={0} y1={-20} x2={0} y2={-34} stroke={ink.carbon} strokeWidth={2} />
          <text x={0} y={-38} textAnchor="middle" fill={ink.carbon} fontSize={12} fontWeight={800}>CH₃</text>
          <line x1={17.3} y1={-10} x2={32} y2={-18} stroke={ink.oxygen} strokeWidth={2} />
          <text x={35} y={-14} fill={ink.oxygen} fontSize={12} fontWeight={800}>OH</text>
        </g>
        <McqArrow x1={232} x2={364} y={70} top="(i) aq. NaOH" bottom="(ii) CH₃I" colored={colored} fontSize={11.5} />
        <text x={432} y={74} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>Major Product</text>
      </svg>
    );
  }
  if (
    key === 'pyq129-opt-a' ||
    key === 'pyq129-opt-b' ||
    key === 'pyq129-opt-c' ||
    key === 'pyq129-opt-d'
  ) {
    return (
      <svg viewBox="0 0 260 124" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={124} />
        <g transform="translate(124, 66)">
          <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} />
          <line x1={0} y1={-19} x2={0} y2={-32} stroke={ink.carbon} strokeWidth={2} />
          <text x={0} y={-36} textAnchor="middle" fill={ink.carbon} fontSize={11.5} fontWeight={800}>CH₃</text>
          <line x1={16.5} y1={-9.5} x2={30} y2={-17} stroke={ink.oxygen} strokeWidth={2} />
          <text x={33} y={-13} fill={ink.oxygen} fontSize={11.5} fontWeight={800}>
            {key === 'pyq129-opt-a' ? 'OCH₃' : 'OH'}
          </text>
          {key === 'pyq129-opt-b' && (
            <>
              <line x1={-16.5} y1={9.5} x2={-28} y2={16} stroke={ink.carbon} strokeWidth={2} />
              <text x={-31} y={20} textAnchor="end" fill={ink.carbon} fontSize={11} fontWeight={800}>CH₃</text>
            </>
          )}
          {key === 'pyq129-opt-c' && (
            <>
              <line x1={0} y1={19} x2={0} y2={32} stroke={ink.carbon} strokeWidth={2} />
              <text x={0} y={44} textAnchor="middle" fill={ink.carbon} fontSize={11} fontWeight={800}>CH₃</text>
            </>
          )}
          {key === 'pyq129-opt-d' && (
            <>
              <line x1={16.5} y1={9.5} x2={28} y2={16} stroke={ink.carbon} strokeWidth={2} />
              <text x={31} y={20} fill={ink.carbon} fontSize={11} fontWeight={800}>CH₃</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq129-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          2-Methylanisole (Williamson O-methylation of o-methylphenoxide)
        </text>
        <text x={320} y={78} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Deprotonation by aq. NaOH gives ArO⁻, which reacts with CH₃I by Sₙ2 on oxygen without C-alkylation
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-130: pKa order of substituted phenols ==================== */
  if (key === 'pyq130-prompt') {
    return (
      <svg viewBox="0 0 600 136" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={136} />
        {[
          { x: 96, lbl: 'A', sub: '', pos: '' },
          { x: 232, lbl: 'B', sub: 'NO₂', pos: 'p' },
          { x: 368, lbl: 'C', sub: 'NO₂', pos: 'm' },
          { x: 504, lbl: 'D', sub: 'OMe', pos: 'p' },
        ].map((item) => (
          <g key={item.lbl} transform={`translate(${item.x}, 58)`}>
            <HexRing cx={0} cy={0} r={18} aromatic color={ink.carbon} />
            <line x1={0} y1={-18} x2={0} y2={-30} stroke={ink.oxygen} strokeWidth={1.9} />
            <text x={0} y={-34} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OH</text>
            {item.pos === 'p' && (
              <>
                <line x1={0} y1={18} x2={0} y2={30} stroke={item.sub === 'NO₂' ? ink.nitrogen : ink.nucleophile} strokeWidth={1.9} />
                <text x={0} y={42} textAnchor="middle" fill={item.sub === 'NO₂' ? ink.nitrogen : ink.nucleophile} fontSize={11.5} fontWeight={800}>{item.sub}</text>
              </>
            )}
            {item.pos === 'm' && (
              <>
                <line x1={15.6} y1={9} x2={26} y2={15} stroke={ink.nitrogen} strokeWidth={1.9} />
                <text x={29} y={19} fill={ink.nitrogen} fontSize={11} fontWeight={800}>{item.sub}</text>
              </>
            )}
            <text x={0} y={62} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800}>{item.lbl}</text>
          </g>
        ))}
      </svg>
    );
  }
  if (key === 'pyq130-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          pKₐ: B (4-NO₂ ≈ 7.1) &lt; C (3-NO₂ ≈ 8.3) &lt; A (H ≈ 10.0) &lt; D (4-OMe ≈ 10.2)
        </text>
        <text x={320} y={78} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Stronger acid → lower pKₐ; para —OMe donates (+R &gt; —I), weakening phenol below parent phenol
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-131: Methyl 2-(6-oxocyclohex-2-en-1-yl)acetate + NaBH4 ==================== */
  if (key === 'pyq131-prompt') {
    return (
      <svg viewBox="0 0 600 134" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={134} />
        <g transform="translate(106, 74)">
          <HexRing cx={0} cy={0} r={20} aromatic={false} color={ink.carbon} />
          <line x1={0} y1={-20} x2={0} y2={-35} stroke={ink.oxygen} strokeWidth={3.2} />
          <text x={0} y={-39} textAnchor="middle" fill={ink.oxygen} fontSize={12} fontWeight={800}>O</text>
          <line x1={14.5} y1={8} x2={1} y2={15.5} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={17.3} y1={-10} x2={34} y2={-18} stroke={ink.carbon} strokeWidth={2} />
          <text x={37} y={-14} fill={ink.carbon} fontSize={12} fontWeight={800} className="chem-text">CH₂—CO₂CH₃</text>
        </g>
        <McqArrow x1={266} x2={382} y={74} top="NaBH₄" bottom="MeOH" colored={colored} />
        <text x={442} y={78} textAnchor="middle" fill={ink.carbon} fontSize={15} fontWeight={800}>X</text>
      </svg>
    );
  }
  if (
    key === 'pyq131-opt-a' ||
    key === 'pyq131-opt-b' ||
    key === 'pyq131-opt-c' ||
    key === 'pyq131-opt-d'
  ) {
    const sideStr =
      key === 'pyq131-opt-c'
        ? 'CH₂CO₂CH₃'
        : key === 'pyq131-opt-d'
          ? 'CH₂CHO'
          : 'CH₂CH₂OH';
    return (
      <svg viewBox="0 0 260 124" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={124} />
        <g transform="translate(88, 68)">
          <HexRing cx={0} cy={0} r={19} aromatic={false} color={ink.carbon} />
          <line x1={0} y1={-19} x2={0} y2={-33} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-37} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OH</text>
          {key !== 'pyq131-opt-a' && (
            <line x1={13.5} y1={7.5} x2={1} y2={15} stroke={ink.carbon} strokeWidth={2.2} />
          )}
          <line x1={16.5} y1={-9.5} x2={30} y2={-16} stroke={ink.carbon} strokeWidth={2} />
          <text x={33} y={-12} fill={ink.nucleophile} fontSize={11} fontWeight={800} className="chem-text">{sideStr}</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq131-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          NaBH₄ reduces only the ketone C=O → —OH (ester &amp; isolated C=C stay untouched)
        </text>
        <text x={320} y={78} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Resulting product: methyl 2-(6-hydroxycyclohex-2-en-1-yl)acetate
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-132: Cumene + O2 -> dil. HCl ==================== */
  if (
    key === 'pyq132-opt-a' ||
    key === 'pyq132-opt-b' ||
    key === 'pyq132-opt-c' ||
    key === 'pyq132-opt-d'
  ) {
    return (
      <svg viewBox="0 0 260 118" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={118} />
        <g transform="translate(56, 62)">
          <HexRing cx={0} cy={0} r={17} aromatic color={ink.carbon} />
          {key === 'pyq132-opt-b' && (
            <>
              <line x1={0} y1={-17} x2={0} y2={-29} stroke={ink.carbon} strokeWidth={2} />
              <text x={6} y={-32} textAnchor="middle" fill={ink.oxygen} fontSize={11} fontWeight={800}>COCH₃</text>
            </>
          )}
          {(key === 'pyq132-opt-c' || key === 'pyq132-opt-d') && (
            <>
              <line x1={0} y1={-17} x2={0} y2={-29} stroke={ink.oxygen} strokeWidth={2} />
              <text x={0} y={-33} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OH</text>
            </>
          )}
        </g>
        <text x={156} y={66} textAnchor="middle" fill={ink.carbon} fontSize={12} fontWeight={800} className="chem-text">
          {key === 'pyq132-opt-a' || key === 'pyq132-opt-c'
            ? 'and Me₂C=O'
            : key === 'pyq132-opt-b'
              ? 'and CH₃OH'
              : 'and Me₂CHOH'}
        </text>
      </svg>
    );
  }
  if (key === 'pyq132-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={118} y={64} textAnchor="middle" fill={solInk.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          Ph—CH(CH₃)₂
        </text>
        <McqArrow x1={194} x2={278} y={60} top="O₂" colored topRole="oxygen" />
        <text x={358} y={64} textAnchor="middle" fill={solInk.oxygen} fontSize={13} fontWeight={800} className="chem-text">
          PhC(Me)₂OOH
        </text>
        <McqArrow x1={432} x2={504} y={60} top="dil. HCl" colored topRole="nucleophile" fontSize={11.5} />
        <text x={576} y={64} textAnchor="middle" fill={solInk.nitrogen} fontSize={13} fontWeight={800}>PhOH + Me₂CO</text>
      </svg>
    );
  }

  /* ==================== PYQ-133: Kolbe + Acetylation (Aspirin) ==================== */
  if (
    key === 'pyq133-opt-a' ||
    key === 'pyq133-opt-b' ||
    key === 'pyq133-opt-c' ||
    key === 'pyq133-opt-d'
  ) {
    return (
      <svg viewBox="0 0 260 124" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={124} />
        <g transform="translate(106, 62)">
          <HexRing cx={0} cy={0} r={18} aromatic color={ink.carbon} />
          {key === 'pyq133-opt-a' && (
            <>
              <line x1={0} y1={-18} x2={0} y2={-30} stroke={ink.carbon} strokeWidth={2} />
              <text x={0} y={-34} textAnchor="middle" fill={ink.carbon} fontSize={11} fontWeight={800}>CO₂H</text>
              <line x1={15.6} y1={-9} x2={28} y2={-16} stroke={ink.carbon} strokeWidth={2} />
              <text x={31} y={-12} fill={ink.carbon} fontSize={11} fontWeight={800}>CO₂H</text>
              <line x1={0} y1={18} x2={0} y2={30} stroke={ink.oxygen} strokeWidth={2} />
              <text x={0} y={42} textAnchor="middle" fill={ink.oxygen} fontSize={11} fontWeight={800}>OCOCH₃</text>
            </>
          )}
          {key === 'pyq133-opt-b' && (
            <>
              <line x1={15.6} y1={-9} x2={30} y2={-17} stroke={ink.oxygen} strokeWidth={2} />
              <text x={33} y={-13} fill={ink.oxygen} fontSize={11} fontWeight={800}>OCOCH₃</text>
              <line x1={15.6} y1={9} x2={30} y2={17} stroke={ink.carbon} strokeWidth={2} />
              <text x={33} y={21} fill={ink.carbon} fontSize={11} fontWeight={800}>CO₂H</text>
            </>
          )}
          {key === 'pyq133-opt-c' && (
            <>
              <line x1={0} y1={-18} x2={0} y2={-30} stroke={ink.oxygen} strokeWidth={2} />
              <text x={0} y={-34} textAnchor="middle" fill={ink.oxygen} fontSize={11} fontWeight={800}>OCOCH₃</text>
              <line x1={0} y1={18} x2={0} y2={30} stroke={ink.carbon} strokeWidth={2} />
              <text x={0} y={42} textAnchor="middle" fill={ink.carbon} fontSize={11} fontWeight={800}>CO₂H</text>
            </>
          )}
          {key === 'pyq133-opt-d' && (
            <>
              <line x1={15.6} y1={-9} x2={30} y2={-17} stroke={ink.carbon} strokeWidth={2} />
              <text x={33} y={-13} fill={ink.carbon} fontSize={10.5} fontWeight={800} className="chem-text">C(=O)OCOCH₃</text>
              <line x1={15.6} y1={9} x2={30} y2={17} stroke={ink.oxygen} strokeWidth={2} />
              <text x={33} y={21} fill={ink.oxygen} fontSize={11} fontWeight={800}>OH</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq133-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={96} y={64} textAnchor="middle" fill={solInk.oxygen} fontSize={14} fontWeight={800}>Phenol</text>
        <McqArrow x1={142} x2={256} y={60} top="1. CO₂, NaOH" bottom="2. H₃O⁺" colored topRole="nucleophile" fontSize={11.5} />
        <text x={334} y={64} textAnchor="middle" fill={solInk.carbon} fontSize={13.5} fontWeight={800}>Salicylic acid (X)</text>
        <McqArrow x1={414} x2={520} y={60} top="(CH₃CO)₂O" bottom="cat. H₂SO₄" colored topRole="oxygen" fontSize={11.5} />
        <text x={582} y={64} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>Aspirin</text>
      </svg>
    );
  }

  /* ==================== PYQ-134: Phenol + ClCO2Me -> A -> Br2 -> B ==================== */
  if (
    key === 'pyq134-opt-a' ||
    key === 'pyq134-opt-b' ||
    key === 'pyq134-opt-c' ||
    key === 'pyq134-opt-d'
  ) {
    const isCarbonate = key === 'pyq134-opt-c' || key === 'pyq134-opt-d';
    const bPos =
      key === 'pyq134-opt-a'
        ? 'ortho-Br salicylate'
        : key === 'pyq134-opt-b'
          ? '5-Br salicylate'
          : key === 'pyq134-opt-c'
            ? '3-Br carbonate (meta)'
            : '4-Br carbonate (para)';
    return (
      <svg viewBox="0 0 260 112" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={112} />
        <text x={130} y={44} textAnchor="middle" fill={ink.carbon} fontSize={11.5} fontWeight={800} className="chem-text">
          A = {isCarbonate ? 'Ph—O—CO₂CH₃' : 'Methyl salicylate'}
        </text>
        <text x={130} y={76} textAnchor="middle" fill={ink.nucleophile} fontSize={11.5} fontWeight={800} className="chem-text">
          B = {bPos}
        </text>
      </svg>
    );
  }
  if (key === 'pyq134-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={108} y={62} textAnchor="middle" fill={solInk.oxygen} fontSize={13.5} fontWeight={800}>PhOH + NaOH</text>
        <McqArrow x1={180} x2={284} y={58} top="ClCO₂CH₃" colored topRole="nucleophile" />
        <text x={368} y={62} textAnchor="middle" fill={solInk.carbon} fontSize={13} fontWeight={800} className="chem-text">PhOCO₂CH₃ (A)</text>
        <McqArrow x1={444} x2={508} y={58} top="Br₂" bottom="o/p-dir." colored topRole="hydrogen" fontSize={11.5} />
        <text x={580} y={62} textAnchor="middle" fill={solInk.nitrogen} fontSize={12.5} fontWeight={800} className="chem-text">4-BrC₆H₄OCO₂Me</text>
      </svg>
    );
  }

  /* ==================== PYQ-135: o-(1-methoxyethyl)ethoxybenzene + HI ==================== */
  if (key === 'pyq135-prompt') {
    return (
      <svg viewBox="0 0 560 136" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={136} />
        <g transform="translate(128, 70)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          <line x1={17.3} y1={-10} x2={34} y2={-18} stroke={ink.carbon} strokeWidth={2} />
          <line x1={34} y1={-18} x2={34} y2={-34} stroke={ink.carbon} strokeWidth={2} />
          <text x={34} y={-38} textAnchor="middle" fill={ink.carbon} fontSize={11} fontWeight={800}>CH₃</text>
          <line x1={34} y1={-18} x2={52} y2={-18} stroke={ink.oxygen} strokeWidth={2} />
          <text x={55} y={-14} fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OCH₃</text>
          <line x1={17.3} y1={10} x2={34} y2={19} stroke={ink.oxygen} strokeWidth={2} />
          <text x={37} y={24} fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OCH₂CH₃</text>
        </g>
        <McqArrow x1={264} x2={382} y={70} top="HI" bottom="Heat" colored={colored} />
        <text x={450} y={74} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>Major Product</text>
      </svg>
    );
  }
  if (
    key === 'pyq135-opt-a' ||
    key === 'pyq135-opt-b' ||
    key === 'pyq135-opt-c' ||
    key === 'pyq135-opt-d'
  ) {
    const sideGrp = key === 'pyq135-opt-a' || key === 'pyq135-opt-c' ? 'I' : 'OH';
    const ringGrp = key === 'pyq135-opt-a' || key === 'pyq135-opt-b' ? 'OH' : 'I';
    return (
      <svg viewBox="0 0 260 124" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={124} />
        <g transform="translate(110, 68)">
          <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} />
          <line x1={16.5} y1={-9.5} x2={32} y2={-18} stroke={ink.carbon} strokeWidth={2} />
          <line x1={32} y1={-18} x2={32} y2={-32} stroke={ink.carbon} strokeWidth={2} />
          <text x={32} y={-36} textAnchor="middle" fill={ink.carbon} fontSize={10.5} fontWeight={800}>CH₃</text>
          <line x1={32} y1={-18} x2={48} y2={-18} stroke={sideGrp === 'I' ? ink.nucleophile : ink.oxygen} strokeWidth={2} />
          <text x={51} y={-14} fill={sideGrp === 'I' ? ink.nucleophile : ink.oxygen} fontSize={11.5} fontWeight={800}>{sideGrp}</text>
          <line x1={16.5} y1={9.5} x2={32} y2={18} stroke={ringGrp === 'OH' ? ink.oxygen : ink.nucleophile} strokeWidth={2} />
          <text x={35} y={22} fill={ringGrp === 'OH' ? ink.oxygen : ink.nucleophile} fontSize={11.5} fontWeight={800}>{ringGrp}</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq135-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          2-(1-Iodoethyl)phenol (+ C₂H₅I + CH₃OH)
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Aryl —OEt stays phenolic —OH; benzylic —CH(Me)OMe forms ArCH⁺Me → captures I⁻
        </text>
      </svg>
    );
  }

  return null;
}
