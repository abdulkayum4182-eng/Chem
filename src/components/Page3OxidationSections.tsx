import React, { useState } from 'react';
import { DECK_PALETTE as P } from '../data/reductionDeckData';
import {
  CHROMIUM_BASIC_STRENGTH_ORDER,
  OXIDIZING_AGENTS_1_TO_10,
  type OxidationPatternTabId,
  type OxidizerFilterId,
} from '../data/page3OxidationData';
import { HexRing, McqArrow, McqSurfaceBg, VDoubleBond } from './McqSvgPrimitives';

const OxidationPatternDiagram: React.FC<{ tab: OxidationPatternTabId }> = ({ tab }) => {
  if (tab === 'pattern-ladder') {
    return (
      <svg
        viewBox="0 0 880 326"
        className="block w-full h-auto select-none"
        role="img"
        aria-label="Oxidation ladder of 1 degree, 2 degree, 3 degree alcohols and methanol"
      >
        <McqSurfaceBg width={880} height={326} />

        {/* Row 1: 1° alcohol -> aldehyde -> carboxylic acid */}
        <g transform="translate(36, 54)">
          <text x={0} y={5} fill={P.electrons} fontSize={15} fontWeight={700}>1.</text>
          <text x={28} y={5} fontSize={18} className="chem-text">
            <tspan fill={P.carbon}>CH₃—CH₂—</tspan>
            <tspan fill={P.oxygen}>O</tspan>
            <tspan fill={P.hydrogen}>H</tspan>
          </text>
          <text x={82} y={-16} fill={P.electrons} fontSize={12.5} fontWeight={700}>−1</text>

          <McqArrow
            x1={182}
            x2={342}
            y={0}
            top="−2e⁻ / −H₂"
            bottom="dehydrogenation"
            colored={true}
            topRole="electrons"
            bottomRole="nitrogen"
            fontSize={12.5}
          />

          <text x={360} y={5} fontSize={18} className="chem-text">
            <tspan fill={P.carbon}>CH₃—CH</tspan>
            <tspan fill={P.oxygen}>=O</tspan>
          </text>
          <text x={412} y={-16} fill={P.electrons} fontSize={12.5} fontWeight={700}>+1</text>

          <McqArrow
            x1={496}
            x2={598}
            y={0}
            top="[O]"
            bottom="strong"
            colored={true}
            topRole="oxygen"
            bottomRole="muted"
            fontSize={12.5}
          />

          <text x={616} y={5} fontSize={18} className="chem-text">
            <tspan fill={P.carbon}>CH₃—</tspan>
            <tspan fill={P.oxygen}>COO</tspan>
            <tspan fill={P.hydrogen}>H</tspan>
          </text>
          <text x={684} y={-16} fill={P.electrons} fontSize={12.5} fontWeight={700}>+3</text>
        </g>

        {/* Row 2: 2° alcohol -> ketone -> No Oxidn (mild) */}
        <g transform="translate(36, 140)">
          <text x={0} y={5} fill={P.electrons} fontSize={15} fontWeight={700}>2.</text>
          {/* Exact Slide 72 orientation: inverted V with OH straight UP */}
          <g transform="translate(68, 4)">
            <polyline points="-22,12 0,-2 22,12" fill="none" stroke={P.carbon} strokeWidth={2.2} strokeLinejoin="round" />
            <line x1={0} y1={-2} x2={0} y2={-24} stroke={P.oxygen} strokeWidth={2.2} />
            <text x={-10} y={-28} fontSize={15.5} className="chem-text">
              <tspan fill={P.oxygen}>O</tspan>
              <tspan fill={P.hydrogen}>H</tspan>
            </text>
          </g>

          <McqArrow
            x1={124}
            x2={278}
            y={0}
            top="dehydrogenation"
            bottom="−H₂"
            colored={true}
            topRole="nitrogen"
            bottomRole="hydrogen"
            fontSize={12.5}
          />

          {/* Acetone: inverted V with =O straight UP */}
          <g transform="translate(332, 4)">
            <polyline points="-22,12 0,-2 22,12" fill="none" stroke={P.carbon} strokeWidth={2.2} strokeLinejoin="round" />
            <VDoubleBond x={0} y1={-4} y2={-26} color={P.oxygen} gap={3.8} />
            <text x={-6} y={-30} fill={P.oxygen} fontSize={15.5} className="chem-text">O</text>
          </g>

          <McqArrow x1={384} x2={472} y={0} top="mild" colored={true} topRole="muted" fontSize={12} />

          <text x={490} y={5} fill={P.oxygen} fontSize={15.5} fontWeight={700}>
            No Oxidⁿ (unless vigorous Popoff cleavage)
          </text>
        </g>

        {/* Row 3: 3° alcohol -> No Oxidn */}
        <g transform="translate(36, 218)">
          <text x={0} y={5} fill={P.electrons} fontSize={15} fontWeight={700}>3.</text>
          {/* Exact Slide 72 orientation: 3° alcohol OH up, 3 methyl sticks below */}
          <g transform="translate(68, 2)">
            <line x1={0} y1={0} x2={-22} y2={12} stroke={P.carbon} strokeWidth={2.2} />
            <line x1={0} y1={0} x2={22} y2={12} stroke={P.carbon} strokeWidth={2.2} />
            <line x1={0} y1={0} x2={0} y2={24} stroke={P.carbon} strokeWidth={2.2} />
            <line x1={0} y1={0} x2={0} y2={-22} stroke={P.oxygen} strokeWidth={2.2} />
            <text x={-10} y={-26} fontSize={15.5} className="chem-text">
              <tspan fill={P.oxygen}>O</tspan>
              <tspan fill={P.hydrogen}>H</tspan>
            </text>
          </g>

          <McqArrow x1={124} x2={220} y={4} colored={true} />

          <text x={240} y={9} fill={P.oxygen} fontSize={15.5} fontWeight={700}>
            No Oxidⁿ (no α-H on carbinol carbon; acid/heat forces dehydration)
          </text>
        </g>

        {/* Row 4: Methanol special 4-stage ladder */}
        <g transform="translate(36, 286)">
          <text x={0} y={5} fill={P.electrons} fontSize={15} fontWeight={700}>4.</text>
          <text x={28} y={5} fontSize={18} className="chem-text">
            <tspan fill={P.carbon}>CH₃—</tspan>
            <tspan fill={P.oxygen}>O</tspan>
            <tspan fill={P.hydrogen}>H</tspan>
          </text>
          <McqArrow x1={130} x2={204} y={0} top="mild" colored={true} topRole="nitrogen" fontSize={11.5} />
          <text x={222} y={5} fontSize={18} className="chem-text">
            <tspan fill={P.hydrogen}>H</tspan>
            <tspan fill={P.carbon}>—C</tspan>
            <tspan fill={P.oxygen}>(=O)</tspan>
            <tspan fill={P.hydrogen}>—H</tspan>
          </text>
          <McqArrow x1={356} x2={428} y={0} top="[O]" colored={true} topRole="oxygen" fontSize={11.5} />
          <text x={446} y={5} fontSize={18} className="chem-text">
            <tspan fill={P.hydrogen}>H</tspan>
            <tspan fill={P.oxygen}>COOH</tspan>
          </text>
          <McqArrow x1={536} x2={618} y={0} top="strong" colored={true} topRole="oxygen" fontSize={11.5} />
          <text x={636} y={5} fontSize={18} className="chem-text">
            <tspan fill={P.carbon}>C</tspan>
            <tspan fill={P.oxygen}>O₂</tspan>
            <tspan fill={P.inkMuted} fontSize={13.5}>  (+ H₂O)</tspan>
          </text>
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 880 286"
      className="block w-full h-auto select-none"
      role="img"
      aria-label="Popoff rule oxidation of 1-phenylbutan-2-one via conjugated major enol vs unconjugated minor enol"
    >
      <McqSurfaceBg width={880} height={286} />

      {/* Top Overall Reaction (Exact Slide 75 orientation: Ph left, =O pointing DOWN, Et right) */}
      <g transform="translate(76, 62)">
        <HexRing cx={0} cy={0} r={24} aromatic color={P.carbon} />
        <polyline
          points="20.8,-12 44,-24 68,-10 92,-24 114,-10"
          fill="none"
          stroke={P.carbon}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
        <VDoubleBond x={68} y1={-8} y2={16} color={P.oxygen} gap={3.8} />
        <text x={62} y={32} fill={P.oxygen} fontSize={16} className="chem-text">O</text>
      </g>

      <McqArrow
        x1={212}
        x2={352}
        y={62}
        top="Hot KMnO₄"
        bottom="or K₂Cr₂O₇ / H₂CrO₄"
        colored={true}
        topRole="oxygen"
        bottomRole="nucleophile"
        fontSize={12}
      />

      {/* Minor + Major Products */}
      <g transform="translate(370, 58)">
        <text x={0} y={0} fontSize={16.5} className="chem-text">
          <tspan fill={P.inkMuted}>PhCH₂COOH + CH₃COOH</tspan>
          <tspan fill={P.inkMuted}>   +   </tspan>
          <tspan fill={P.nitrogen} fontWeight={700}>PhCOOH + CH₃CH₂COOH</tspan>
        </text>
        {/* Minor bracket */}
        <path d="M 4 12 L 4 20 L 210 20 L 210 12" fill="none" stroke={P.inkMuted} strokeWidth={1.6} />
        <text x={107} y={36} textAnchor="middle" fill={P.inkMuted} fontSize={12} fontWeight={700}>
          Minor (unconjugated enol)
        </text>
        {/* Major bracket */}
        <path d="M 244 12 L 244 20 L 468 20 L 468 12" fill="none" stroke={P.nitrogen} strokeWidth={2} />
        <text x={356} y={36} textAnchor="middle" fill={P.nitrogen} fontSize={12.5} fontWeight={700}>
          Major (Popoff + Conjugation)
        </text>
      </g>

      <line x1={32} y1={118} x2={848} y2={118} stroke="#CBD6E6" strokeWidth={1.4} strokeDasharray="5 5" />

      {/* Bottom Mechanism: Two competing enols */}
      <g transform="translate(44, 146)">
        <text x={0} y={0} fill={P.electrons} fontSize={12.5} fontWeight={700}>
          Why Major vs. Minor? Enol Stability Drives Oxidative C=C Cleavage:
        </text>

        {/* Left box: Major phenyl-conjugated enol */}
        <g transform="translate(18, 46)">
          <text x={0} y={4} fill={P.carbon} fontSize={16.5} className="chem-text">Ph</text>
          <polyline points="26,0 50,-14 76,0 100,-14 124,0" fill="none" stroke={P.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          {/* Double bond C1=C2 (conjugated with Ph!) */}
          <line x1={52} y1={-8} x2={74} y2={4} stroke={P.nitrogen} strokeWidth={2.2} />
          {/* Cleavage dashed line */}
          <line x1={62} y1={-22} x2={62} y2={18} stroke={P.oxygen} strokeWidth={1.8} strokeDasharray="3 3" />
          <line x1={76} y1={0} x2={76} y2={22} stroke={P.oxygen} strokeWidth={2} />
          <text x={66} y={38} fontSize={14.5} className="chem-text">
            <tspan fill={P.oxygen}>O</tspan>
            <tspan fill={P.hydrogen}>H</tspan>
          </text>
          <text x={144} y={4} fill={P.nitrogen} fontSize={13} fontWeight={700}>
            Major Enol (Ph-conjugated)
          </text>
          <text x={144} y={24} fill={P.carbon} fontSize={13.5} className="chem-text">
            → PhCOOH + CH₃CH₂COOH
          </text>
        </g>

        {/* Right box: Minor enol */}
        <g transform="translate(432, 46)">
          <text x={0} y={4} fill={P.carbon} fontSize={16.5} className="chem-text">Ph</text>
          <polyline points="26,0 50,-14 76,0 100,-14 124,0" fill="none" stroke={P.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          {/* Double bond C2=C3 (not conjugated with Ph) */}
          <line x1={78} y1={4} x2={99} y2={-8} stroke={P.inkMuted} strokeWidth={2.2} />
          {/* Cleavage dashed line */}
          <line x1={88} y1={-22} x2={88} y2={18} stroke={P.inkMuted} strokeWidth={1.6} strokeDasharray="3 3" />
          <line x1={76} y1={0} x2={76} y2={22} stroke={P.oxygen} strokeWidth={2} />
          <text x={66} y={38} fontSize={14.5} className="chem-text">
            <tspan fill={P.oxygen}>O</tspan>
            <tspan fill={P.hydrogen}>H</tspan>
          </text>
          <text x={144} y={4} fill={P.inkMuted} fontSize={13} fontWeight={700}>
            Minor Enol (no Ph resonance)
          </text>
          <text x={144} y={24} fill={P.inkMuted} fontSize={13.5} className="chem-text">
            → PhCH₂COOH + CH₃COOH
          </text>
        </g>

        {/* Rule reminder */}
        <text x={0} y={116} fill={P.oxygen} fontSize={12.5} fontWeight={700}>
          No α-Hydrogen Rule: Ketones lacking any α-H (e.g., Ph—CO—Ph or t-Bu—CO—t-Bu) cannot enolize → No reaction with KMnO₄!
        </text>
      </g>
    </svg>
  );
};

export const Page3OxidationSections: React.FC = () => {
  const [patternTab, setPatternTab] = useState<OxidationPatternTabId>('pattern-ladder');
  const [reagentFilter, setReagentFilter] = useState<OxidizerFilterId>('all');

  const visibleReagents =
    reagentFilter === 'all'
      ? OXIDIZING_AGENTS_1_TO_10
      : OXIDIZING_AGENTS_1_TO_10.filter((item) => item.category === reagentFilter);

  return (
    <div className="space-y-12">
      {/* ==================== SECTION 1: OXIDATION PATTERNS & POPOFF'S RULE ==================== */}
      <section id="oxidation-patterns" className="scroll-mt-8">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-3 px-1">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C63646]">
              Section 1 · Oxidation States &amp; Carbonyl Cleavage
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#1E2D45]">
              Alcohol Oxidation Ladder &amp; Popoff&apos;s Rule for Ketones
            </h2>
            <p className="mt-1 max-w-[74ch] text-sm text-[#4A5E78]">
              Dehydrogenation raises carbon oxidation state by +2 per step; unsymmetrical ketones cleave through their more stable enol so C=O stays with the smaller alkyl group.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Select oxidation pattern view"
          >
            {(
              [
                { id: 'pattern-ladder', label: '1° / 2° / 3° Ladder' },
                { id: 'popoff-ketones', label: "Popoff's Rule (Ketones)" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPatternTab(opt.id)}
                aria-pressed={patternTab === opt.id}
                className={`cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0280C2] ${
                  patternTab === opt.id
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
            <OxidationPatternDiagram tab={patternTab} />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 px-1 sm:grid-cols-3">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0280C2]">
              α-Hydrogen Requirement
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#4A5E78]">
              Standard alcohol oxidation removes H from —OH and an α-H from the carbinol carbon. Because 3° alcohols lack an α-H, mild reagents cannot oxidize them.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0C8262]">
              Popoff&apos;s Rule Mechanism
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#4A5E78]">
              Hot KMnO₄ or K₂Cr₂O₇ oxidizes ketones via their enol tautomer. The more substituted or phenyl-conjugated enol forms faster and cleaves across its C=C bond.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#C63646]">
              Methanol &amp; Formic Acid
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#4A5E78]">
              CH₃OH is the only alcohol that can oxidize all the way to CO₂ under strong reagents (CH₃OH → HCHO → HCOOH → CO₂), because HCOOH still holds an oxidizable C—H bond.
            </p>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 2: THE 10 OXIDIZING AGENTS (1–10) ==================== */}
      <section id="oxidizing-agents-1-10" className="scroll-mt-8">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-3 px-1">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6D3FB5]">
              Section 2 · Complete Reagent Map (Referenced as 1–10 in Problems)
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#1E2D45]">
              Strong (1–3) vs. Mild (4–10) Oxidizing Agents
            </h2>
            <p className="mt-1 max-w-[74ch] text-sm text-[#4A5E78]">
              Strong aqueous oxidizers push 1° alcohols to carboxylic acids; mild anhydrous reagents stop cleanly at aldehydes; hot Copper (300 °C) uniquely dehydrates 3° alcohols to alkenes.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter oxidizing agents"
          >
            {(
              [
                { id: 'all', label: 'All 10 Reagents' },
                { id: 'strong', label: 'Strong (1–3)' },
                { id: 'mild-cr', label: 'Mild Cr(VI) (4–7)' },
                { id: 'special-cu', label: 'NBS / Kornblum / Cu (8–10)' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setReagentFilter(opt.id)}
                aria-pressed={reagentFilter === opt.id}
                className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0280C2] ${
                  reagentFilter === opt.id
                    ? 'neu-btn-pressed text-[#0280C2]'
                    : 'neu-btn text-[#3E516B] hover:text-[#1E2D45]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="neu-card rounded-[28px] p-4 sm:p-6 space-y-5">
          {/* Interactive 1-10 Table */}
          <div className="overflow-x-auto rounded-2xl border border-[#CBD6E6] bg-[#EEF3F9]">
            <table className="w-full min-w-[720px] border-collapse text-left text-xs sm:text-[13px]">
              <thead>
                <tr className="border-b border-[#CBD6E6] bg-[#E2EAF4]">
                  <th className="px-3.5 py-3 font-bold uppercase tracking-[0.07em] text-[#475B75] w-[6%]">#</th>
                  <th className="px-3.5 py-3 font-bold uppercase tracking-[0.07em] text-[#475B75] w-[26%]">Reagent</th>
                  <th className="px-3.5 py-3 font-bold uppercase tracking-[0.07em] text-[#475B75] w-[10%]">Strength</th>
                  <th className="px-3.5 py-3 font-bold text-[#0280C2] w-[15%]">1° —OH</th>
                  <th className="px-3.5 py-3 font-bold text-[#0C8262] w-[15%]">2° —OH</th>
                  <th className="px-3.5 py-3 font-bold text-[#C63646] w-[18%]">3° —OH</th>
                  <th className="px-3.5 py-3 font-bold text-[#6D3FB5] w-[10%]">R—CHO</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D5DFEC]">
                {visibleReagents.map((r) => (
                  <tr key={r.index} className="align-top">
                    <td className="px-3.5 py-2.5 font-bold text-[#1E2D45]">{r.index}</td>
                    <td className="px-3.5 py-2.5">
                      <p className="font-bold text-[#1E2D45]">{r.name}</p>
                      <p className="chem-text text-xs text-[#4A5E78]">{r.formula}</p>
                    </td>
                    <td className="px-3.5 py-2.5">
                      <span
                        className={`font-bold uppercase tracking-[0.06em] text-[11px] ${
                          r.tier === 'strong' ? 'text-[#C63646]' : 'text-[#0C8262]'
                        }`}
                      >
                        {r.tier}
                      </span>
                    </td>
                    <td className="px-3.5 py-2.5 font-medium text-[#1E2D45]">{r.primaryAlcohol}</td>
                    <td className="px-3.5 py-2.5 text-[#3E516B]">{r.secondaryAlcohol}</td>
                    <td className="px-3.5 py-2.5 text-[#3E516B]">{r.tertiaryAlcohol}</td>
                    <td className="px-3.5 py-2.5 text-[#3E516B]">{r.aldehyde}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Visual Showcase: Cr(VI) Basic Strength Order + Hot Copper 300 °C Trap */}
          <div className="overflow-hidden rounded-[20px]">
            <svg
              viewBox="0 0 880 214"
              className="block w-full h-auto select-none"
              role="img"
              aria-label="Chromium reagent basic strength order and hot copper 300 degree Celsius dehydration of tertiary alcohols"
            >
              <McqSurfaceBg width={880} height={214} />
              <line x1={446} y1={18} x2={446} y2={196} stroke="#CBD6E6" strokeWidth={1.5} strokeDasharray="5 5" />

              {/* LEFT PANEL: Chromium(VI) Basic Strength Order + Strong 3° Cleavage */}
              <g transform="translate(26, 20)">
                <text x={4} y={14} fill={P.nucleophile} fontSize={12.5} fontWeight={700}>
                  Cr(VI) Basic Strength Order (Critical for Acid-Labile Groups)
                </text>

                <rect x={4} y={28} width={396} height={46} rx={12} fill="#E0E8F3" stroke="#CBD6E6" strokeWidth={1.2} />
                <text x={202} y={56} textAnchor="middle" fill={P.carbon} fontSize={15.5} fontWeight={700}>
                  {CHROMIUM_BASIC_STRENGTH_ORDER}
                </text>

                <text x={202} y={96} textAnchor="middle" fill={P.inkMuted} fontSize={10.8} fontWeight={600}>
                  Collins: 2 Py + CrO₃ (most basic) · Jones: CrO₃/H₂SO₄ (acidic)
                </text>

                {/* Strong Oxidizer on 3° Alcohol (Slide 77 handwritten visual) */}
                <text x={4} y={124} fill={P.oxygen} fontSize={12} fontWeight={700}>
                  Strong Acidic Oxidizers (1–3) on 3° Alcohol:
                </text>
                <g transform="translate(36, 162)">
                  <line x1={0} y1={0} x2={-18} y2={10} stroke={P.carbon} strokeWidth={2} />
                  <line x1={0} y1={0} x2={18} y2={10} stroke={P.carbon} strokeWidth={2} />
                  <line x1={0} y1={0} x2={0} y2={20} stroke={P.carbon} strokeWidth={2} />
                  <line x1={0} y1={0} x2={0} y2={-18} stroke={P.oxygen} strokeWidth={2} />
                  <text x={-9} y={-22} fontSize={13} className="chem-text">
                    <tspan fill={P.oxygen}>O</tspan>
                    <tspan fill={P.hydrogen}>H</tspan>
                  </text>
                </g>

                <McqArrow x1={68} x2={136} y={162} top="−H₂O" colored={true} topRole="oxygen" fontSize={11} />

                {/* Isobutylene */}
                <g transform="translate(166, 164)">
                  <polyline points="-16,10 0,-2 16,10" fill="none" stroke={P.carbon} strokeWidth={2} />
                  <VDoubleBond x={0} y1={-3} y2={-22} color={P.electrons} gap={3.4} />
                </g>

                <McqArrow x1={196} x2={268} y={162} top="cleave" colored={true} topRole="oxygen" fontSize={11} />

                {/* Acetone + CO2 */}
                <g transform="translate(298, 164)">
                  <polyline points="-16,10 0,-2 16,10" fill="none" stroke={P.carbon} strokeWidth={2} />
                  <VDoubleBond x={0} y1={-3} y2={-22} color={P.oxygen} gap={3.4} />
                  <text x={-5} y={-26} fill={P.oxygen} fontSize={13} className="chem-text">O</text>
                  <text x={28} y={6} fontSize={14} className="chem-text">
                    <tspan fill={P.inkMuted}>+ </tspan>
                    <tspan fill={P.oxygen}>CO₂</tspan>
                  </text>
                </g>
              </g>

              {/* RIGHT PANEL: Reagent 10 — Hot Copper (Cu, 300 °C / 573 K) */}
              <g transform="translate(468, 20)">
                <text x={6} y={14} fill={P.oxygen} fontSize={12.5} fontWeight={700}>
                  Reagent 10 · Hot Copper (Cu, 300 °C / 573 K)
                </text>

                <g transform="translate(10, 48)" fontSize={14} className="chem-text">
                  <text x={0} y={4} fill={P.carbon}>1° —OH</text>
                  <McqArrow x1={80} x2={176} y={0} top="−H₂" colored={true} topRole="nitrogen" fontSize={11.5} />
                  <text x={192} y={4} fill={P.electrons} fontWeight={700}>Aldehyde</text>
                </g>

                <g transform="translate(10, 92)" fontSize={14} className="chem-text">
                  <text x={0} y={4} fill={P.carbon}>2° —OH</text>
                  <McqArrow x1={80} x2={176} y={0} top="−H₂" colored={true} topRole="nitrogen" fontSize={11.5} />
                  <text x={192} y={4} fill={P.electrons} fontWeight={700}>Ketone</text>
                </g>

                <g transform="translate(10, 148)">
                  {/* Exact Slide 79 tert-butanol (OH straight DOWN!) -> Isobutylene (=CH2 straight UP) */}
                  <g transform="translate(36, 4)">
                    <line x1={0} y1={0} x2={0} y2={-22} stroke={P.carbon} strokeWidth={2.1} />
                    <line x1={0} y1={0} x2={-20} y2={12} stroke={P.carbon} strokeWidth={2.1} />
                    <line x1={0} y1={0} x2={20} y2={12} stroke={P.carbon} strokeWidth={2.1} />
                    <line x1={0} y1={0} x2={0} y2={20} stroke={P.oxygen} strokeWidth={2.1} />
                    <text x={-10} y={35} fontSize={13.5} className="chem-text">
                      <tspan fill={P.oxygen}>O</tspan>
                      <tspan fill={P.hydrogen}>H</tspan>
                    </text>
                  </g>

                  <McqArrow x1={80} x2={176} y={4} top="−H₂O" bottom="dehydration!" colored={true} topRole="oxygen" bottomRole="oxygen" fontSize={11.5} />

                  <g transform="translate(222, 8)">
                    <polyline points="-20,12 0,-2 20,12" fill="none" stroke={P.carbon} strokeWidth={2.2} strokeLinejoin="round" />
                    <VDoubleBond x={0} y1={-4} y2={-26} color={P.nitrogen} gap={3.8} />
                    <text x={32} y={6} fill={P.nitrogen} fontSize={13} fontWeight={700}>
                      Alkene (3° Trap!)
                    </text>
                  </g>
                </g>
              </g>
            </svg>
          </div>
        </div>
      </section>
    </div>
  );
};
