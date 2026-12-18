"use client";

import type { AllocationProfile } from "@/types/finance";

interface VaultAllocationFallbackProps {
  profile: AllocationProfile;
}

export function VaultAllocationFallback({ profile }: VaultAllocationFallbackProps) {
  const tranches = [
    { label: "Sovereign T-Bills", pct: profile.treasuryBillsPct, color: "#0B1A2F" },
    { label: "Short Duration Notes", pct: profile.shortDurationBondsPct, color: "#1F4E8C" },
    { label: "Operating Cash (USD/EUR)", pct: profile.moneyMarketUsdPct, color: "#4B647D" },
    { label: "Infrastructure Credit", pct: profile.infrastructureCreditPct, color: "#1B6B50" },
  ];

  return (
    <div className="flex h-full w-full flex-col justify-between bg-ledger p-6 sm:p-8">
      <div className="flex items-center justify-between border-b border-navy/15 pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-blue">
        <span>2D CAPITAL LEDGER VIEW // ILLUSTRATIVE ALLOCATION</span>
        <span className="text-navy tabular-nums">
          {profile.indicativeAnnualYieldPct.toFixed(1)}% YIELD TARGET
        </span>
      </div>

      <svg
        viewBox="0 0 600 280"
        className="my-auto w-full"
        aria-label="2D Treasury Capital Allocation Chart"
      >
        <line x1="40" y1="230" x2="560" y2="230" stroke="#0B1A2F" strokeOpacity="0.25" />
        {tranches.map((t, idx) => {
          const barW = 92;
          const x = 68 + idx * 124;
          const barH = Math.max(12, (t.pct / 60) * 165);
          const y = 230 - barH;
          return (
            <g key={t.label}>
              <rect x={x} y={y} width={barW} height={barH} fill={t.color} />
              <text
                x={x + barW / 2}
                y={y - 10}
                textAnchor="middle"
                fontSize="12"
                fontFamily="monospace"
                fontWeight="700"
                fill="#0B1A2F"
              >
                {t.pct}%
              </text>
              <text
                x={x + barW / 2}
                y="252"
                textAnchor="middle"
                fontSize="9"
                fontFamily="sans-serif"
                fill="#4B647D"
              >
                {t.label.split(" ")[0]}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-blue">
        {profile.name} · {profile.tag}
      </div>
    </div>
  );
}
