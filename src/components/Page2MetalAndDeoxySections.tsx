import React, { useState } from 'react';
import { Eye, EyeOff, Lightbulb } from 'lucide-react';
import { DECK_PALETTE as P } from '../data/reductionDeckData';
import {
  CLEMMENSEN_VS_WKR_ROWS,
  TRY_YOURSELF_DRILL,
  type MetalReductionTabId,
} from '../data/page2ReductionData';
import { HexRing, McqArrow, McqSurfaceBg, VDoubleBond } from './McqSvgPrimitives';

const MetalReductionDiagram: React.FC<{ tab: MetalReductionTabId }> = ({ tab }) => {
  if (tab === 'bouveault-blanc') {
    return (
      <svg
        viewBox="0 0 880 198"
        className="block w-full h-auto select-none"
        role="img"
        aria-label="Bouveault-Blanc reduction of ester to primary alcohols with Na and EtOH"
      >
        <McqSurfaceBg width={880} height={198} />
        {/* Ester substrate */}
        <g transform="translate(86, 102)">
          <text x={-48} y={6} fill={P.carbon} fontSize={20} className="chem-text">R—C</text>
          <VDoubleBond x={8} y1={-12} y2={-42} color={P.oxygen} />
          <text x={0} y={-50} fill={P.oxygen} fontSize={19} className="chem-text">O</text>
          <line x1={18} y1={10} x2={42} y2={30} stroke={P.oxygen} strokeWidth={2.2} />
          <text x={45} y={42} fill={P.oxygen} fontSize={19} className="chem-text">OR′</text>
          <text x={-26} y={68} fill={P.inkMuted} fontSize={12.5} fontWeight={600}>Ester</text>
        </g>

        <McqArrow
          x1={194}
          x2={336}
          y={102}
          top="Na / EtOH"
          top2="2e⁻ (SET)"
          bottom="− R′O⁻ → R′OH"
          colored={true}
          topRole="nucleophile"
          bottomRole="oxygen"
          fontSize={13.5}
        />

        {/* Aldehyde intermediate + R'OH */}
        <g transform="translate(414, 102)">
          <text x={-48} y={6} fill={P.carbon} fontSize={20} className="chem-text">R—C</text>
          <VDoubleBond x={8} y1={-12} y2={-42} color={P.oxygen} />
          <text x={0} y={-50} fill={P.oxygen} fontSize={19} className="chem-text">O</text>
          <line x1={18} y1={10} x2={40} y2={28} stroke={P.hydrogen} strokeWidth={2.2} />
          <text x={44} y={40} fill={P.hydrogen} fontSize={19} className="chem-text">H</text>
          <text x={-36} y={68} fill={P.electrons} fontSize={12.5} fontWeight={600}>
            Aldehyde (Int.)
          </text>
        </g>

        <McqArrow
          x1={492}
          x2={606}
          y={102}
          top="Na / EtOH"
          top2="2nd 2e⁻"
          bottom="H⁺ from EtOH"
          colored={true}
          topRole="nucleophile"
          bottomRole="hydrogen"
          fontSize={13.5}
        />

        {/* Final primary alcohols */}
        <g transform="translate(624, 102)">
          <text x={0} y={6} fontSize={20} className="chem-text">
            <tspan fill={P.carbon}>R—CH₂</tspan>
            <tspan fill={P.oxygen}>O</tspan>
            <tspan fill={P.hydrogen}>H</tspan>
            <tspan fill={P.inkMuted}>  +  </tspan>
            <tspan fill={P.oxygen}>R′O</tspan>
            <tspan fill={P.hydrogen}>H</tspan>
          </text>
          <text x={0} y={34} fill={P.nitrogen} fontSize={12.5} fontWeight={700}>
            1° Alcohol + R′OH (Total 4e⁻)
          </text>
        </g>
      </svg>
    );
  }

  if (tab === 'mendius') {
    return (
      <svg
        viewBox="0 0 880 198"
        className="block w-full h-auto select-none"
        role="img"
        aria-label="Mendius reaction reducing nitriles to primary amines with Na/EtOH or Sn/HCl"
      >
        <McqSurfaceBg width={880} height={198} />
        <g transform="translate(76, 102)">
          <text x={0} y={6} fontSize={21} className="chem-text">
            <tspan fill={P.carbon}>R—C</tspan>
            <tspan fill={P.nitrogen}>≡N</tspan>
          </text>
          <text x={12} y={38} fill={P.inkMuted} fontSize={12.5} fontWeight={600}>Nitrile</text>
        </g>

        <McqArrow
          x1={180}
          x2={366}
          y={102}
          top="Na / EtOH  or  Sn / HCl"
          top2="Metal / Acid (2e⁻)"
          bottom="Fe / HCl also works"
          colored={true}
          topRole="nucleophile"
          bottomRole="hydrogen"
          fontSize={13.5}
        />

        <g transform="translate(388, 102)">
          <text x={0} y={6} fontSize={21} className="chem-text">
            <tspan fill={P.carbon}>R—C</tspan>
            <tspan fill={P.hydrogen}>H</tspan>
            <tspan fill={P.nitrogen}>=N</tspan>
            <tspan fill={P.hydrogen}>H</tspan>
          </text>
          <text x={6} y={38} fill={P.electrons} fontSize={12.5} fontWeight={600}>
            Aldimine (Not isolated)
          </text>
        </g>

        <McqArrow
          x1={536}
          x2={648}
          y={102}
          top="2nd 2e⁻"
          bottom="2 H⁺"
          colored={true}
          topRole="nucleophile"
          bottomRole="hydrogen"
          fontSize={13}
        />

        <g transform="translate(668, 102)">
          <text x={0} y={6} fontSize={21} className="chem-text">
            <tspan fill={P.carbon}>R—C</tspan>
            <tspan fill={P.hydrogen}>H₂</tspan>
            <tspan fill={P.nitrogen}>—NH₂</tspan>
          </text>
          <text x={4} y={38} fill={P.nitrogen} fontSize={13} fontWeight={700}>
            1° Amine (Total 4e⁻)
          </text>
        </g>
      </svg>
    );
  }

  if (tab === 'stephen') {
    return (
      <svg
        viewBox="0 0 880 198"
        className="block w-full h-auto select-none"
        role="img"
        aria-label="Stephen reduction of nitriles to aldehydes using SnCl2/HCl followed by water hydrolysis"
      >
        <McqSurfaceBg width={880} height={198} />
        <g transform="translate(72, 102)">
          <text x={0} y={6} fontSize={21} className="chem-text">
            <tspan fill={P.carbon}>R—C</tspan>
            <tspan fill={P.nitrogen}>≡N</tspan>
          </text>
          <text x={12} y={38} fill={P.inkMuted} fontSize={12.5} fontWeight={600}>Nitrile</text>
        </g>

        <McqArrow
          x1={174}
          x2={352}
          y={102}
          top="SnCl₂ / HCl"
          top2="Sn²⁺ → Sn⁴⁺ (Only 2e⁻)"
          bottom="Stops cleanly at imine"
          colored={true}
          topRole="nucleophile"
          bottomRole="electrons"
          fontSize={13.5}
        />

        <g transform="translate(370, 102)">
          <text x={0} y={6} fontSize={20} className="chem-text">
            <tspan fill={P.carbon}>R—C</tspan>
            <tspan fill={P.hydrogen}>H</tspan>
            <tspan fill={P.nitrogen}>=NH·HCl</tspan>
          </text>
          <text x={12} y={38} fill={P.electrons} fontSize={12.5} fontWeight={600}>
            Aldimine Hydrochloride
          </text>
        </g>

        <McqArrow
          x1={556}
          x2={672}
          y={102}
          top="H₂O, Δ"
          bottom="Hydrolysis (−NH₄Cl)"
          colored={true}
          topRole="hydrogen"
          bottomRole="oxygen"
          fontSize={13.5}
        />

        <g transform="translate(692, 102)">
          <text x={0} y={6} fontSize={21} className="chem-text">
            <tspan fill={P.carbon}>R—CH</tspan>
            <tspan fill={P.oxygen}>=O</tspan>
          </text>
          <text x={0} y={38} fill={P.nitrogen} fontSize={13} fontWeight={700}>
            Aldehyde (Never Amine)
          </text>
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 880 198"
      className="block w-full h-auto select-none"
      role="img"
      aria-label="Alkyl halide reduction with Na/EtOH gives alkane R-H, not Wurtz dimer R-R"
    >
      <McqSurfaceBg width={880} height={198} />
      <g transform="translate(86, 102)">
        <text x={0} y={6} fontSize={21} className="chem-text">
          <tspan fill={P.carbon}>R—</tspan>
          <tspan fill={P.oxygen}>X</tspan>
        </text>
        <text x={-12} y={38} fill={P.inkMuted} fontSize={12.5} fontWeight={600}>Alkyl Halide</text>
      </g>

      <McqArrow
        x1={164}
        x2={342}
        y={102}
        top="Na / EtOH"
        top2="2e⁻ (SET)"
        bottom="Protic solvent quenches R⁻"
        colored={true}
        topRole="nucleophile"
        bottomRole="hydrogen"
        fontSize={13.5}
      />

      <g transform="translate(366, 102)">
        <text x={0} y={6} fontSize={20} className="chem-text">
          <tspan fill={P.carbon}>[ R</tspan>
          <tspan fill={P.nucleophile}>⊖</tspan>
          <tspan fill={P.carbon}> ]  </tspan>
          <tspan fill={P.hydrogen}>+ EtO—H</tspan>
        </text>
        <text x={4} y={38} fill={P.electrons} fontSize={12.5} fontWeight={600}>
          Immediate Acid–Base Quench
        </text>
      </g>

      <McqArrow
        x1={556}
        x2={640}
        y={102}
        top="fast"
        colored={true}
        topRole="hydrogen"
        fontSize={13}
      />

      <g transform="translate(658, 102)">
        <text x={0} y={6} fontSize={21} className="chem-text">
          <tspan fill={P.carbon}>R—</tspan>
          <tspan fill={P.hydrogen}>H</tspan>
          <tspan fill={P.oxygen} fontSize={15.5}>  (Not R—R!)</tspan>
        </text>
        <text x={0} y={38} fill={P.nitrogen} fontSize={12.5} fontWeight={700}>
          Alkane Reduction (Not Wurtz)
        </text>
      </g>
    </svg>
  );
};

export const Page2MetalAndDeoxySections: React.FC = () => {
  const [metalTab, setMetalTab] = useState<MetalReductionTabId>('bouveault-blanc');
  const [revealedTry, setRevealedTry] = useState<Record<string, boolean>>({});

  const toggleTry = (id: string) => {
    setRevealedTry((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const revealAllTry = () => {
    const allOpen = TRY_YOURSELF_DRILL.every((item) => revealedTry[item.id]);
    if (allOpen) {
      setRevealedTry({});
    } else {
      const next: Record<string, boolean> = {};
      for (const item of TRY_YOURSELF_DRILL) next[item.id] = true;
      setRevealedTry(next);
    }
  };

  const allTryOpen = TRY_YOURSELF_DRILL.every((item) => revealedTry[item.id]);

  return (
    <div className="space-y-12">
      {/* ==================== SECTION 1: SINGLE-ELECTRON METAL REDUCTIONS ==================== */}
      <section id="metal-reductions" className="scroll-mt-8">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-3 px-1">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0280C2]">
              Section 1 · Single-Electron Transfer (SET) &amp; Metal/Acid Reductions
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#1E2D45]">
              Bouveault–Blanc, Mendius &amp; Stephen&apos;s Reduction
            </h2>
            <p className="mt-1 max-w-[74ch] text-sm text-[#4A5E78]">
              Metals donate electrons directly into polarized C=O, C≡N, or C–X bonds; protic ethanol or HCl supplies the protons.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Select metal reduction reaction"
          >
            {(
              [
                { id: 'bouveault-blanc', label: 'Bouveault–Blanc' },
                { id: 'mendius', label: 'Mendius (Sn/HCl)' },
                { id: 'stephen', label: "Stephen's (SnCl₂/HCl)" },
                { id: 'alkyl-halide', label: 'R—X + Na/EtOH' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setMetalTab(opt.id)}
                aria-pressed={metalTab === opt.id}
                className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0280C2] ${
                  metalTab === opt.id
                    ? 'neu-btn-pressed text-[#0280C2]'
                    : 'neu-btn text-[#3E516B] hover:text-[#1E2D45]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="neu-card rounded-[28px] p-4 sm:p-6">
          <div className="overflow-hidden rounded-[20px]">
            <MetalReductionDiagram tab={metalTab} />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 px-1 sm:grid-cols-3">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0280C2]">
              Sn/HCl vs. SnCl₂/HCl
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#4A5E78]">
              Metallic Sn (0 → +4) donates 4 electrons and drives R—C≡N completely to 1° amine R—CH₂NH₂ (Mendius), whereas SnCl₂ (+2 → +4) donates only 2 electrons and stops at the aldimine → aldehyde (Stephen).
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0C8262]">
              Why Na/EtOH ≠ Wurtz
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#4A5E78]">
              Wurtz coupling uses Na in dry aprotic ether so R⁻ attacks a second R—X to form R—R. In protic EtOH, carbanion R⁻ is quenched instantly by EtOH to give R—H.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6D3FB5]">
              Bouveault–Blanc Scope
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#4A5E78]">
              Classical ester reduction (R—COOR′ + Na/EtOH → R—CH₂OH + R′OH) proceeds through an unisolated aldehyde intermediate and consumes 4 equivalents of Na.
            </p>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 2: RED P / HI & TRY YOURSELF DRILL ==================== */}
      <section id="red-p-hi" className="scroll-mt-8">
        <div className="mb-3 px-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C63646]">
            Section 2 · Exhaustive Deoxygenation
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#1E2D45]">
            Reduction by Red P / HI (Universal Oxygen Stripper)
          </h2>
          <p className="mt-1 max-w-[76ch] text-sm text-[#4A5E78]">
            Hot HI converts virtually any alcohol, aldehyde, ketone, or carboxylic acid all the way to the corresponding alkane—while Red Phosphorus consumes the I₂ byproduct to regenerate HI.
          </p>
        </div>

        <div className="neu-card rounded-[28px] p-4 sm:p-6 space-y-5">
          <div className="overflow-hidden rounded-[20px]">
            <svg
              viewBox="0 0 880 184"
              className="block w-full h-auto select-none"
              role="img"
              aria-label="Red P/HI complete deoxygenation of D-Glucose, D-Fructose, and 3,4-dihydroxycyclohexanone"
            >
              <McqSurfaceBg width={880} height={184} />
              {/* Left: D-Glucose -> n-hexane */}
              <g transform="translate(26, 94)">
                <text x={0} y={5} fill={P.carbon} fontSize={15} fontWeight={700}>D-Glucose</text>
                <McqArrow x1={82} x2={156} y={0} top="Red P" bottom="HI, Δ" colored={true} topRole="oxygen" bottomRole="hydrogen" fontSize={11.5} />
                <polyline points="168,6 184,-6 200,6 216,-6 232,6 248,-6" fill="none" stroke={P.carbon} strokeWidth={2.3} strokeLinecap="round" strokeLinejoin="round" />
                <text x={178} y={28} fill={P.nitrogen} fontSize={12} fontWeight={700}>n-Hexane</text>
              </g>

              {/* Center: D-Fructose -> n-hexane */}
              <g transform="translate(306, 94)">
                <text x={0} y={5} fill={P.carbon} fontSize={15} fontWeight={700}>D-Fructose</text>
                <McqArrow x1={86} x2={160} y={0} top="Red P" bottom="HI, Δ" colored={true} topRole="oxygen" bottomRole="hydrogen" fontSize={11.5} />
                <polyline points="172,6 188,-6 204,6 220,-6 236,6 252,-6" fill="none" stroke={P.carbon} strokeWidth={2.3} strokeLinecap="round" strokeLinejoin="round" />
                <text x={182} y={28} fill={P.nitrogen} fontSize={12} fontWeight={700}>n-Hexane</text>
              </g>

              {/* Right: Exact slide 62 3,4-dihydroxycyclohexanone -> cyclohexane */}
              <g transform="translate(636, 92)">
                <HexRing cx={0} cy={0} r={26} color={P.carbon} strokeWidth={2.1} />
                <VDoubleBond x={0} y1={-26} y2={-48} color={P.oxygen} />
                <text x={-6} y={-53} fill={P.oxygen} fontSize={15} className="chem-text">O</text>
                {/* Bottom-right OH */}
                <line x1={22.5} y1={13} x2={38} y2={23} stroke={P.oxygen} strokeWidth={2} />
                <text x={41} y={32} fill={P.oxygen} fontSize={14} className="chem-text">OH</text>
                {/* Bottom OH */}
                <line x1={0} y1={26} x2={0} y2={44} stroke={P.oxygen} strokeWidth={2} />
                <text x={-10} y={58} fill={P.oxygen} fontSize={14} className="chem-text">OH</text>

                <McqArrow x1={68} x2={136} y={0} top="Red P" bottom="HI" colored={true} topRole="oxygen" bottomRole="hydrogen" fontSize={11.5} />

                <HexRing cx={182} cy={0} r={26} color={P.carbon} strokeWidth={2.2} />
                <text x={144} y={48} fill={P.nitrogen} fontSize={12} fontWeight={700}>Cyclohexane</text>
              </g>
            </svg>
          </div>

          {/* Interactive 4-Question "Try Yourself" Drill from Slide 62 */}
          <div className="neu-inset-well rounded-2xl p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <Lightbulb className="h-4 w-4 text-[#B85D08]" />
                <h3 className="text-xs font-bold uppercase tracking-[0.11em] text-[#243B63]">
                  Quick Check · Try Yourself (4 Reactions)
                </h3>
              </div>
              <button
                type="button"
                onClick={revealAllTry}
                className="neu-btn inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold text-[#0280C2] focus-visible:outline-2 focus-visible:outline-[#0280C2]"
              >
                {allTryOpen ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" />
                    Hide All Answers
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" />
                    Reveal All Answers
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {TRY_YOURSELF_DRILL.map((item) => {
                const isOpen = !!revealedTry[item.id];
                return (
                  <div
                    key={item.id}
                    className="neu-card rounded-2xl p-3.5 flex flex-col justify-between gap-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="chem-text text-sm font-semibold text-[#1E2D45]">
                        <span className="font-bold text-[#0280C2] mr-1.5">{item.index}.</span>
                        {item.substrate}{' '}
                        <span className="text-[#53647D]">+</span>{' '}
                        <span className="text-[#6D3FB5]">{item.reagent}</span>{' '}
                        <span className="text-[#53647D]">→</span>{' '}
                        {!isOpen && <span className="text-[#94A3B8]">?</span>}
                      </p>
                      <button
                        type="button"
                        onClick={() => toggleTry(item.id)}
                        aria-expanded={isOpen}
                        className="neu-btn shrink-0 cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-semibold text-[#243B63] hover:text-[#0280C2] focus-visible:outline-2 focus-visible:outline-[#0280C2]"
                      >
                        {isOpen ? 'Hide' : 'Reveal'}
                      </button>
                    </div>

                    {isOpen && (
                      <div className="border-t border-[#D2DCE9] pt-2 text-xs">
                        <p className="chem-text font-bold text-[#0C8262]">{item.product}</p>
                        <p className="mt-1 text-[#475B75] leading-relaxed">
                          <span className="font-semibold text-[#1E2D45]">
                            {item.namedReaction}:
                          </span>{' '}
                          {item.explanation}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 3: CLEMMENSEN VS. WOLFF-KISHNER ==================== */}
      <section id="clemmensen-vs-wkr" className="scroll-mt-8">
        <div className="mb-3 px-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6D3FB5]">
            Section 3 · Complementary Carbonyl Deoxygenation
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#1E2D45]">
            Clemmensen vs. Wolff–Kishner Reduction
          </h2>
          <p className="mt-1 max-w-[76ch] text-sm text-[#4A5E78]">
            Both convert aldehydes and ketones into alkanes (C=O → CH₂), but opposite pH media dictate which sensitive functional groups survive.
          </p>
        </div>

        <div className="neu-card rounded-[28px] p-4 sm:p-6 space-y-5">
          {/* Clean Comparison Matrix */}
          <div className="overflow-x-auto rounded-2xl border border-[#CBD6E6] bg-[#EEF3F9]">
            <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-[13px]">
              <thead>
                <tr className="border-b border-[#CBD6E6] bg-[#E2EAF4]">
                  <th className="px-4 py-3 font-bold uppercase tracking-[0.08em] text-[#475B75] w-[19%]">
                    Feature
                  </th>
                  <th className="px-4 py-3 font-bold text-[#C63646] w-[40.5%]">
                    Clemmensen Reduction (Acidic)
                  </th>
                  <th className="px-4 py-3 font-bold text-[#0280C2] w-[40.5%]">
                    Wolff–Kishner Reduction (Basic)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D5DFEC]">
                {CLEMMENSEN_VS_WKR_ROWS.map((row) => (
                  <tr key={row.criterion} className="align-top">
                    <td className="px-4 py-3 font-bold text-[#1E2D45]">{row.criterion}</td>
                    <td className="px-4 py-3 text-[#3E516B] leading-relaxed">{row.clemmensen}</td>
                    <td className="px-4 py-3 text-[#3E516B] leading-relaxed">{row.wolffKishner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Exact-Orientation Slide 63 Side-by-Side Sensitivity Showcase */}
          <div className="overflow-hidden rounded-[20px]">
            <svg
              viewBox="0 0 880 194"
              className="block w-full h-auto select-none"
              role="img"
              aria-label="Clemmensen acid-sensitive hydroxy ketone vs Wolff-Kishner base-sensitive chloro ketone examples"
            >
              <McqSurfaceBg width={880} height={194} />
              <line x1={440} y1={18} x2={440} y2={176} stroke="#CBD6E6" strokeWidth={1.5} strokeDasharray="5 5" />

              {/* LEFT: Exact Slide 63 Clemmensen example (HO-cyclopentyl methyl ketone -> ethylcyclopentane) */}
              <g transform="translate(22, 16)">
                <text x={14} y={14} fill={P.oxygen} fontSize={12.5} fontWeight={700}>
                  Clemmensen Trap: Acid-Sensitive —OH Is Also Lost
                </text>
                {/* Exact pentagon orientation from Slide 63 (flat-left vertical edge, right vertex attached to COCH3, lower-left vertex to OH) */}
                <g transform="translate(86, 102)">
                  <polygon
                    points="-22,-18 4,-26 24,0 4,26 -22,18"
                    fill="none"
                    stroke={P.carbon}
                    strokeWidth={2.1}
                    strokeLinejoin="round"
                  />
                  {/* HO at lower-left */}
                  <line x1={-22} y1={18} x2={-38} y2={30} stroke={P.oxygen} strokeWidth={2.1} />
                  <text x={-64} y={40} fill={P.oxygen} fontSize={15} className="chem-text">HO</text>
                  {/* COCH3 at right vertex */}
                  <line x1={24} y1={0} x2={46} y2={-14} stroke={P.carbon} strokeWidth={2.1} />
                  <VDoubleBond x={46} y1={-14} y2={-38} color={P.oxygen} />
                  <text x={40} y={-44} fill={P.oxygen} fontSize={15} className="chem-text">O</text>
                  <line x1={46} y1={-14} x2={68} y2={0} stroke={P.carbon} strokeWidth={2.1} />
                </g>

                <McqArrow x1={174} x2={264} y={102} top="Zn–Hg" bottom="HCl" colored={true} topRole="nucleophile" bottomRole="oxygen" fontSize={12.5} />

                {/* Product: Ethylcyclopentane */}
                <g transform="translate(314, 102)">
                  <polygon
                    points="-22,-18 4,-26 24,0 4,26 -22,18"
                    fill="none"
                    stroke={P.carbon}
                    strokeWidth={2.1}
                    strokeLinejoin="round"
                  />
                  <polyline points="24,0 46,-14 68,0" fill="none" stroke={P.carbon} strokeWidth={2.1} strokeLinejoin="round" />
                  <text x={12} y={54} textAnchor="middle" fill={P.inkMuted} fontSize={11.5} fontWeight={600}>
                    —OH → —Cl → —H (OH lost!)
                  </text>
                </g>
              </g>

              {/* RIGHT: Exact Slide 63 WKR example (Cl-cyclopentyl methyl ketone -> 4-ethylcyclopentene) */}
              <g transform="translate(460, 16)">
                <text x={14} y={14} fill={P.electrons} fontSize={12.5} fontWeight={700}>
                  Wolff–Kishner Trap: Base-Sensitive —Cl Eliminates (E2)
                </text>
                <g transform="translate(86, 102)">
                  <polygon
                    points="-22,-18 4,-26 24,0 4,26 -22,18"
                    fill="none"
                    stroke={P.carbon}
                    strokeWidth={2.1}
                    strokeLinejoin="round"
                  />
                  {/* Cl at lower-left */}
                  <line x1={-22} y1={18} x2={-38} y2={30} stroke={P.oxygen} strokeWidth={2.1} />
                  <text x={-58} y={40} fill={P.oxygen} fontSize={15} className="chem-text">Cl</text>
                  {/* COCH3 at right vertex */}
                  <line x1={24} y1={0} x2={46} y2={-14} stroke={P.carbon} strokeWidth={2.1} />
                  <VDoubleBond x={46} y1={-14} y2={-38} color={P.oxygen} />
                  <text x={40} y={-44} fill={P.oxygen} fontSize={15} className="chem-text">O</text>
                  <line x1={46} y1={-14} x2={68} y2={0} stroke={P.carbon} strokeWidth={2.1} />
                </g>

                <McqArrow x1={174} x2={266} y={102} top="N₂H₄" bottom="KOH, Δ" colored={true} topRole="nitrogen" bottomRole="electrons" fontSize={12.5} />

                {/* Product: 4-Ethylcyclopentene (double bond on left vertical edge!) */}
                <g transform="translate(314, 102)">
                  <polygon
                    points="-22,-18 4,-26 24,0 4,26 -22,18"
                    fill="none"
                    stroke={P.carbon}
                    strokeWidth={2.1}
                    strokeLinejoin="round"
                  />
                  <line x1={-16} y1={-13} x2={-16} y2={13} stroke={P.electrons} strokeWidth={2.1} />
                  <polyline points="24,0 46,-14 68,0" fill="none" stroke={P.carbon} strokeWidth={2.1} strokeLinejoin="round" />
                  <text x={8} y={54} textAnchor="middle" fill={P.inkMuted} fontSize={11.5} fontWeight={600}>
                    E2 eliminates HCl → alkene!
                  </text>
                </g>
              </g>
            </svg>
          </div>
        </div>
      </section>
    </div>
  );
};
