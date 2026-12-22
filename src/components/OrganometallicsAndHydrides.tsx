import React, { useState } from 'react';
import {
  DECK_PALETTE as P,
  GRIGNARD_RECAP_ROWS,
  HYDRIDE_AGENTS,
  HYDRIDE_FILTER_OPTIONS,
  ORGANOMETALLIC_EN_SCALE,
  ORGANOMETALLIC_PREPS,
  SCHLENK_EQUILIBRIUM_TEXT,
  type HydrideFilterId,
} from '../data/reductionDeckData';

/* Crisp vector Grignard THF-solvated bridged dimer (PDF Page 16) */
const GrignardDimerSvg: React.FC = () => (
  <svg
    viewBox="0 0 360 170"
    className="block w-full h-auto select-none"
    role="img"
    aria-label="THF-solvated bridged Grignard reagent dimer"
  >
    <rect width={360} height={170} rx={14} fill="#E1E8F3" />
    {/* Left THF oxygen coordinating to left Mg */}
    <polygon
      points="34,126 56,114 78,126 70,150 42,150"
      fill="none"
      stroke={P.oxygen}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
    <text x={76} y={120} fill={P.oxygen} fontSize={14} fontWeight={700} className="chem-text">
      O
    </text>
    <line
      x1={89}
      y1={110}
      x2={114}
      y2={96}
      stroke={P.arrow}
      strokeWidth={1.8}
      strokeDasharray="3 2"
    />

    {/* Right THF oxygen coordinating to right Mg */}
    <polygon
      points="282,42 304,30 326,42 318,66 290,66"
      fill="none"
      stroke={P.oxygen}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
    <text x={273} y={56} fill={P.oxygen} fontSize={14} fontWeight={700} className="chem-text">
      O
    </text>
    <line
      x1={270}
      y1={62}
      x2={244}
      y2={76}
      stroke={P.arrow}
      strokeWidth={1.8}
      strokeDasharray="3 2"
    />

    {/* Central Mg—(μ-X)2—Mg bridge */}
    <text x={115} y={92} fill={P.nucleophile} fontSize={19} fontWeight={700} className="chem-text">
      Mg
    </text>
    <text x={218} y={92} fill={P.nucleophile} fontSize={19} fontWeight={700} className="chem-text">
      Mg
    </text>
    <text x={174} y={48} fill={P.oxygen} fontSize={17} fontWeight={700} className="chem-text">
      X
    </text>
    <text x={174} y={136} fill={P.oxygen} fontSize={17} fontWeight={700} className="chem-text">
      X
    </text>

    {/* Bridge bonds */}
    <g stroke={P.electrons} strokeWidth={1.9} strokeLinecap="round">
      <line x1={142} y1={74} x2={170} y2={50} />
      <line x1={216} y1={74} x2={189} y2={50} />
      <line x1={142} y1={98} x2={170} y2={122} />
      <line x1={216} y1={98} x2={189} y2={122} />
    </g>

    {/* Terminal R groups */}
    <line x1={82} y1={52} x2={114} y2={76} stroke={P.carbon} strokeWidth={2.1} strokeLinecap="round" />
    <text x={66} y={50} fill={P.carbon} fontSize={18} className="chem-text">
      R
    </text>
    <line x1={246} y1={94} x2={278} y2={118} stroke={P.carbon} strokeWidth={2.1} strokeLinecap="round" />
    <text x={282} y={130} fill={P.carbon} fontSize={18} className="chem-text">
      R
    </text>

    <text
      x={180}
      y={160}
      textAnchor="middle"
      fill={P.inkMuted}
      fontSize={11}
      fontWeight={600}
      style={{ fontFamily: 'var(--font-ui)' }}
    >
      Bridged RMgX Dimer in Ether / THF
    </text>
  </svg>
);

/* Individual Hydride Structure SVGs (PDF Pages 18 & 19) */
const HydrideStructureSvg: React.FC<{ id: 'lah' | 'sbh' | 'b2h6' | 'dibal' }> = ({
  id,
}) => {
  if (id === 'lah' || id === 'sbh') {
    const center = id === 'lah' ? 'Al' : 'B';
    const counter = id === 'lah' ? 'Li⁺' : 'Na⁺';
    return (
      <svg viewBox="0 0 180 110" className="h-24 w-40 shrink-0 select-none" aria-hidden="true">
        <line x1={76} y1={24} x2={76} y2={46} stroke={P.hydrogen} strokeWidth={2} />
        <line x1={76} y1={66} x2={76} y2={88} stroke={P.hydrogen} strokeWidth={2} />
        <line x1={42} y1={72} x2={64} y2={58} stroke={P.hydrogen} strokeWidth={2} />
        <line x1={110} y1={72} x2={88} y2={58} stroke={P.hydrogen} strokeWidth={2} />
        <text x={76} y={62} textAnchor="middle" fill={P.nucleophile} fontSize={19} fontWeight={700} className="chem-text">
          {center}
        </text>
        <text x={92} y={48} fill={P.electrons} fontSize={13} fontWeight={700}>
          ⊖
        </text>
        <text x={76} y={20} textAnchor="middle" fill={P.hydrogen} fontSize={16} className="chem-text">
          H
        </text>
        <text x={76} y={104} textAnchor="middle" fill={P.hydrogen} fontSize={16} className="chem-text">
          H
        </text>
        <text x={32} y={82} textAnchor="middle" fill={P.hydrogen} fontSize={16} className="chem-text">
          H
        </text>
        <text x={118} y={82} textAnchor="middle" fill={P.hydrogen} fontSize={16} className="chem-text">
          H
        </text>
        <text x={148} y={56} textAnchor="middle" fill={P.carbon} fontSize={17} fontWeight={700} className="chem-text">
          {counter}
        </text>
      </svg>
    );
  }

  if (id === 'b2h6') {
    return (
      <svg viewBox="0 0 180 110" className="h-24 w-40 shrink-0 select-none" aria-hidden="true">
        {/* Bridged diborane */}
        <g stroke={P.hydrogen} strokeWidth={1.9} strokeLinecap="round">
          <line x1={38} y1={28} x2={56} y2={50} />
          <line x1={38} y1={84} x2={56} y2={62} />
          <line x1={142} y1={28} x2={124} y2={50} />
          <line x1={142} y1={84} x2={124} y2={62} />
          <line x1={68} y1={48} x2={88} y2={32} strokeDasharray="3 2" />
          <line x1={112} y1={48} x2={92} y2={32} strokeDasharray="3 2" />
          <line x1={68} y1={64} x2={88} y2={80} strokeDasharray="3 2" />
          <line x1={112} y1={64} x2={92} y2={80} strokeDasharray="3 2" />
        </g>
        <text x={60} y={62} textAnchor="middle" fill={P.nitrogen} fontSize={19} fontWeight={700} className="chem-text">
          B
        </text>
        <text x={120} y={62} textAnchor="middle" fill={P.nitrogen} fontSize={19} fontWeight={700} className="chem-text">
          B
        </text>
        <text x={32} y={24} textAnchor="middle" fill={P.hydrogen} fontSize={15} className="chem-text">
          H
        </text>
        <text x={32} y={96} textAnchor="middle" fill={P.hydrogen} fontSize={15} className="chem-text">
          H
        </text>
        <text x={90} y={26} textAnchor="middle" fill={P.hydrogen} fontSize={15} className="chem-text">
          H
        </text>
        <text x={90} y={96} textAnchor="middle" fill={P.hydrogen} fontSize={15} className="chem-text">
          H
        </text>
        <text x={148} y={24} textAnchor="middle" fill={P.hydrogen} fontSize={15} className="chem-text">
          H
        </text>
        <text x={148} y={96} textAnchor="middle" fill={P.hydrogen} fontSize={15} className="chem-text">
          H
        </text>
      </svg>
    );
  }

  /* DIBAL-H: AlH(i-Bu)2 */
  return (
    <svg viewBox="0 0 180 110" className="h-24 w-40 shrink-0 select-none" aria-hidden="true">
      {/* Left isobutyl */}
      <g stroke={P.carbon} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <polyline points="20,30 38,44 58,34 78,48" />
        <line x1={38} y1={44} x2={26} y2={64} />
        {/* Right isobutyl */}
        <polyline points="160,30 142,44 122,34 102,48" />
        <line x1={142} y1={44} x2={154} y2={64} />
      </g>
      {/* Central Al—H */}
      <line x1={90} y1={62} x2={90} y2={84} stroke={P.hydrogen} strokeWidth={2.2} strokeLinecap="round" />
      <text x={90} y={56} textAnchor="middle" fill={P.nitrogen} fontSize={19} fontWeight={700} className="chem-text">
        Al
      </text>
      <text x={90} y={100} textAnchor="middle" fill={P.hydrogen} fontSize={16} className="chem-text">
        H
      </text>
    </svg>
  );
};

/* ==========================================================================
   SECTION 4: ORGANOMETALLIC COMPOUNDS & GRIGNARD REAGENT (PDF p. 13–17)
   ========================================================================== */
export const OrganometallicsSection: React.FC = () => {
  const directPreps = ORGANOMETALLIC_PREPS.filter((p) => p.category === 'direct');
  const transPreps = ORGANOMETALLIC_PREPS.filter(
    (p) => p.category === 'transmetallation'
  );

  return (
    <section id="organometallics" className="scroll-mt-8">
      <div className="mb-3 px-1">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6D3FB5]">
          Section 4 · Organometallic Reagents
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#1E2D45]">
          Organometallic Compounds &amp; Grignard Reagent (RMgX)
        </h2>
        <p className="mt-1 text-sm text-[#4A5E78]">
          Carbon–metal bonds polarize as Cᵟ⁻–Mᵟ⁺: larger electronegativity difference (ΔEN) yields a more ionic, harder, more reactive carbanion source.
        </p>
      </div>

      <div className="neu-card rounded-[28px] p-5 sm:p-7 space-y-6">
        {/* 4A. Electronegativity & Hard/Soft Nucleophile Scale (PDF p. 14) */}
        <div className="neu-inset-well rounded-2xl p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[#243B63]">
              Electronegativity &amp; Reactivity Scale (ΔEN with C = 2.5)
            </h3>
            <div className="flex items-center gap-3 text-xs font-medium">
              <span className="text-[#C63646] font-semibold">Hard / Highly Reactive</span>
              <span className="text-[#94A3B8]">→</span>
              <span className="text-[#0C8262] font-semibold">Soft / Milder</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
            {ORGANOMETALLIC_EN_SCALE.map((item) => {
              const accent =
                item.tier === 'carbon'
                  ? 'border-[#243B63]/30 text-[#243B63]'
                  : item.tier === 'hard'
                    ? 'border-[#C63646]/30 text-[#C63646]'
                    : 'border-[#0C8262]/30 text-[#0C8262]';
              return (
                <div
                  key={item.symbol}
                  className={`rounded-xl border bg-[#EFF4FA] px-3 py-2.5 text-center ${accent}`}
                >
                  <div className="chem-text text-lg font-bold">{item.symbol}</div>
                  <div className="text-xs font-bold tabular-nums text-[#1E2D45]">
                    EN {item.value.toFixed(1)}
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-[#53647D]">
                    {item.reagent}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4B. Preparation, Transmetallation & THF Dimer Structure (PDF p. 15–16) */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            <div className="neu-inset-well rounded-2xl p-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[#243B63]">
                Direct Metal Insertion
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm">
                {directPreps.map((item) => (
                  <li
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#EFF4FA]/85 px-3 py-2"
                  >
                    <span className="chem-text text-base text-[#1E2D45]">
                      <span className="text-[#243B63]">{item.reactants}</span>
                      <span className="mx-2 text-[#B83988]">
                        —{item.conditions ? `[${item.conditions}]` : ''}→
                      </span>
                      <span className="text-[#6D3FB5] font-semibold">
                        {item.products}
                      </span>
                    </span>
                    {item.label && (
                      <span className="text-[11px] font-semibold text-[#53647D]">
                        {item.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="neu-inset-well rounded-2xl p-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[#0C8262]">
                Transmetallation (Tuning Reactivity)
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm">
                {transPreps.map((item) => (
                  <li
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#EFF4FA]/85 px-3 py-2"
                  >
                    <span className="chem-text text-base text-[#1E2D45]">
                      <span className="text-[#243B63]">{item.reactants}</span>
                      <span className="mx-2 text-[#B83988]">→</span>
                      <span className="text-[#0C8262] font-semibold">
                        {item.products}
                      </span>
                    </span>
                    {item.label && (
                      <span className="text-[11px] font-semibold text-[#53647D]">
                        {item.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="neu-inset-well rounded-2xl p-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[#6D3FB5]">
                Grignard Solution Structure &amp; Schlenk Equilibrium
              </h3>
              <div className="mt-3">
                <GrignardDimerSvg />
              </div>
              <p className="mt-3 rounded-xl bg-[#EFF4FA]/85 px-3 py-2 text-center chem-text text-sm font-semibold text-[#243B63]">
                {SCHLENK_EQUILIBRIUM_TEXT}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#4A5E78]">
                In dry ether or THF, RMgX exists as a solvated dimer in equilibrium with dialkylmagnesium (R₂Mg) and MgX₂. Common examples: alkyl MgX, vinyl MgI, and PhMgBr.
              </p>
            </div>
          </div>
        </div>

        {/* 4C. Three Reaction Modes of Grignard Reagent (PDF p. 17) */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="neu-inset-well rounded-2xl p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#C63646]">
              1. Acid–Base (Fastest)
            </p>
            <p className="mt-1 text-xs text-[#4A5E78]">
              Quenched immediately by any protic H to give alkane R—H:
            </p>
            <ul className="mt-2.5 space-y-1 chem-text text-sm text-[#1E2D45]">
              <li>• R—COOH (carboxylic acids)</li>
              <li>• R—OH (alcohols &amp; water)</li>
              <li>• R₂N—H / R—CONH₂ (amines, amides)</li>
            </ul>
          </div>

          <div className="neu-inset-well rounded-2xl p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#0280C2]">
              2. π* Nucleophilic Addition
            </p>
            <p className="mt-1 text-xs text-[#4A5E78]">
              Attacks polarized π* orbitals (repeated if leaving groups exit):
            </p>
            <ul className="mt-2.5 space-y-1 chem-text text-sm text-[#1E2D45]">
              <li>• R—CHO, R₂C=O (1 × π*)</li>
              <li>• R—COCl, R—COOR′ (2 × π* via SₙAE)</li>
              <li>• Cl—CO—OR′ (3 × π* equivalents)</li>
              <li>• R—C≡N (1 × π* → ketone)</li>
            </ul>
          </div>

          <div className="neu-inset-well rounded-2xl p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#0C8262]">
              3. σ* Nucleophilic Substitution
            </p>
            <p className="mt-1 text-xs text-[#4A5E78]">
              Displaces good leaving groups on sp³ carbon:
            </p>
            <ul className="mt-2.5 space-y-1 chem-text text-sm text-[#1E2D45]">
              <li>• R—X (alkyl halides, epoxides)</li>
              <li className="text-[#53647D] text-xs font-sans pt-1">
                Note: Acyclic ethers (R—O—R′) do not react—making dry Et₂O and THF ideal inert solvents.
              </li>
            </ul>
          </div>
        </div>

        {/* 4D. Corrected Grignard Recap Table (PDF p. 13) */}
        <div className="overflow-x-auto rounded-2xl border border-white/80 bg-[#EFF4FA]/75">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#D2DCE9] bg-[#E3EAF4] text-[11px] font-bold uppercase tracking-[0.09em] text-[#243B63]">
                <th className="px-4 py-3">Substrate</th>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Mechanism</th>
                <th className="px-4 py-3">Key Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE4F0]">
              {GRIGNARD_RECAP_ROWS.map((row) => (
                <tr key={row.substrate} className="hover:bg-white/45 transition-colors">
                  <td className="px-4 py-2.5 font-semibold text-[#1E2D45]">
                    {row.substrate}{' '}
                    <span className="chem-text font-normal text-[#53647D]">
                      ({row.formula})
                    </span>
                  </td>
                  <td className="px-4 py-2.5 font-semibold text-[#0C8262]">
                    {row.product}
                  </td>
                  <td className="px-4 py-2.5 font-medium text-[#0280C2]">
                    {row.mechanism}
                  </td>
                  <td className="px-4 py-2.5 text-[#4A5E78]">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

/* ==========================================================================
   SECTION 5: METALLIC HYDRIDE REDUCING AGENTS (PDF p. 11, 18, 19, 20)
   ========================================================================== */
export const MetallicHydridesSection: React.FC = () => {
  const [filter, setFilter] = useState<HydrideFilterId>('all');

  const substrateColumns: {
    key: Exclude<HydrideFilterId, 'all'>;
    label: string;
  }[] = [
    { key: 'aldehyde-ketone', label: 'Aldehyde / Ketone' },
    { key: 'acid-halide', label: 'Acid Halide' },
    { key: 'ester', label: 'Ester' },
    { key: 'carboxylic-acid', label: 'Carboxylic Acid' },
    { key: 'amide-nitrile', label: 'Amide / Nitrile' },
  ];

  const visibleCols =
    filter === 'all'
      ? substrateColumns
      : substrateColumns.filter((c) => c.key === filter);

  return (
    <section id="metallic-hydrides" className="scroll-mt-8">
      <div className="mb-3 px-1">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0C8262]">
          Section 5 · Chemoselective Reduction
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#1E2D45]">
          Metallic Hydride Reducing Agents
        </h2>
        <p className="mt-1 text-sm text-[#4A5E78]">
          Match reagent character (nucleophilic vs. electrophilic) and solvent to reduce one functional group selectively without touching others.
        </p>
      </div>

      <div className="neu-card rounded-[28px] p-5 sm:p-7 space-y-6">
        {/* 2x2 Reagent Profiles with Vector Structures */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {HYDRIDE_AGENTS.map((agent) => (
            <div
              key={agent.id}
              className="neu-inset-well flex flex-col justify-between rounded-2xl p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-[#1E2D45]">
                    {agent.shortName}
                  </h3>
                  <p className="text-xs font-medium text-[#53647D]">
                    {agent.name}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] font-semibold">
                    <span className="rounded-lg bg-[#EFF4FA] px-2 py-0.5 text-[#0280C2]">
                      {agent.character}
                    </span>
                    <span className="rounded-lg bg-[#EFF4FA] px-2 py-0.5 text-[#6D3FB5]">
                      {agent.solvent}
                    </span>
                  </div>
                </div>
                <HydrideStructureSvg id={agent.id} />
              </div>

              <div className="mt-3 border-t border-[#D2DCE9] pt-2.5 space-y-1">
                <p className="text-xs font-semibold text-[#1E2D45]">
                  {agent.scopeSummary}
                </p>
                <p className="text-xs text-[#4A5E78]">{agent.specialNote}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Aligned Master Selectivity Matrix (PDF p. 20, expanded & corrected with B2H6 + full NaBH4 scope) */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[#243B63]">
              Master Hydride Selectivity Matrix
            </h3>
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="group"
              aria-label="Filter hydride matrix by functional group"
            >
              {HYDRIDE_FILTER_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFilter(opt.id)}
                  aria-pressed={filter === opt.id}
                  className={`cursor-pointer rounded-xl px-2.5 py-1 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-[#0280C2] ${
                    filter === opt.id
                      ? 'neu-btn-pressed text-[#0C8262]'
                      : 'neu-btn text-[#53647D] hover:text-[#1E2D45]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/80 bg-[#EFF4FA]/75">
            <table className="w-full min-w-[580px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#D2DCE9] bg-[#E3EAF4] text-[11px] font-bold uppercase tracking-[0.09em] text-[#243B63]">
                  <th className="px-4 py-3">Reagent</th>
                  <th className="px-4 py-3">Solvent</th>
                  {visibleCols.map((col) => (
                    <th key={col.key} className="px-4 py-3">
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE4F0]">
                {HYDRIDE_AGENTS.map((agent) => (
                  <tr
                    key={agent.id}
                    className="hover:bg-white/45 transition-colors"
                  >
                    <td className="px-4 py-2.5 font-bold text-[#1E2D45] whitespace-nowrap">
                      {agent.shortName}
                    </td>
                    <td className="px-4 py-2.5 text-[#53647D] whitespace-nowrap">
                      {agent.solvent.split(' (')[0]}
                    </td>
                    {visibleCols.map((col) => {
                      const val = agent.reduces[col.key];
                      const isNoRxn = val.startsWith('No reaction');
                      return (
                        <td
                          key={col.key}
                          className={`px-4 py-2.5 font-medium ${
                            isNoRxn ? 'text-[#8C9AAF]' : 'text-[#0C8262]'
                          }`}
                        >
                          {val}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
