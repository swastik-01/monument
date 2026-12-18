"use client";

import { useMemo, useState } from "react";

const RATES = [
  { id: "safe", label: "4.1% · Sovereign Liquid", annualRate: 0.041 },
  { id: "ladder", label: "5.4% · Balanced Treasury", annualRate: 0.054 },
  { id: "endowment", label: "6.8% · Endowment Sleeve", annualRate: 0.068 },
];

export function CompoundingSimulatorSection() {
  const [principalUsd, setPrincipalUsd] = useState(2500000);
  const [monthlyUsd, setMonthlyUsd] = useState(25000);
  const [years, setYears] = useState(8);
  const [rateId, setRateId] = useState(RATES[1].id);

  const selectedRate = RATES.find((r) => r.id === rateId) ?? RATES[1];

  const projection = useMemo(() => {
    const pts: { year: number; monumentUsd: number; uninvestedUsd: number }[] =
      [];
    const monthlyRate = selectedRate.annualRate / 12;

    for (let y = 0; y <= years; y++) {
      const n = y * 12;
      const compoundPrincipal = principalUsd * Math.pow(1 + monthlyRate, n);
      const compoundContrib =
        monthlyRate > 0
          ? monthlyUsd * ((Math.pow(1 + monthlyRate, n) - 1) / monthlyRate)
          : monthlyUsd * n;
      const monumentUsd = Math.round(compoundPrincipal + compoundContrib);
      const uninvestedUsd = Math.round(principalUsd + monthlyUsd * n);
      pts.push({ year: y, monumentUsd, uninvestedUsd });
    }
    return pts;
  }, [principalUsd, monthlyUsd, years, selectedRate]);

  const finalPoint = projection[projection.length - 1];
  const yieldGainUsd = finalPoint.monumentUsd - finalPoint.uninvestedUsd;
  const maxY = Math.max(1, finalPoint.monumentUsd * 1.08);

  const monumentPoly = projection
    .map((p, i) => {
      const x = 55 + (i / Math.max(1, years)) * 525;
      const y = 240 - (p.monumentUsd / maxY) * 195;
      return `${x},${y}`;
    })
    .join(" ");

  const cashPoly = projection
    .map((p, i) => {
      const x = 55 + (i / Math.max(1, years)) * 525;
      const y = 240 - (p.uninvestedUsd / maxY) * 195;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <section
      id="simulator"
      className="ledger-grid scroll-mt-16 border-b border-navy/12 bg-parchment px-4 py-20 text-navy sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-6 border-b border-navy/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-steel-blue">
              Chapter 03 · Treasury Compounding Calculator
            </div>
            <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.02em] text-navy sm:text-5xl">
              Model reserve longevity{" "}
              <span className="text-botanical">with precision.</span>
            </h2>
          </div>

          <div className="rounded-sm border border-navy/15 bg-ledger px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-blue">
            Mathematical Compounding Demonstration · Not Financial Advice
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Interactive Calculator Controls (5 cols) */}
          <div className="space-y-6 rounded-sm border border-navy/15 bg-ledger p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-slate-blue">
                <label htmlFor="sim-principal">Initial Capital Allocation</label>
                <span className="font-semibold text-navy tabular-nums">
                  ${(principalUsd / 1000000).toFixed(2)}M
                </span>
              </div>
              <input
                id="sim-principal"
                type="range"
                min={250000}
                max={10000000}
                step={250000}
                value={principalUsd}
                onChange={(e) => setPrincipalUsd(Number(e.target.value))}
                className="mt-2.5 w-full accent-[#0B1A2F]"
              />
            </div>

            <div>
              <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-slate-blue">
                <label htmlFor="sim-monthly">Recurring Monthly Addition</label>
                <span className="font-semibold text-navy tabular-nums">
                  ${monthlyUsd.toLocaleString("en-US")}/mo
                </span>
              </div>
              <input
                id="sim-monthly"
                type="range"
                min={0}
                max={150000}
                step={5000}
                value={monthlyUsd}
                onChange={(e) => setMonthlyUsd(Number(e.target.value))}
                className="mt-2.5 w-full accent-[#1F4E8C]"
              />
            </div>

            <div>
              <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-slate-blue">
                <label htmlFor="sim-years">Compounding Horizon</label>
                <span className="font-semibold text-navy tabular-nums">
                  {years} Years
                </span>
              </div>
              <input
                id="sim-years"
                type="range"
                min={3}
                max={15}
                step={1}
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="mt-2.5 w-full accent-[#1B6B50]"
              />
            </div>

            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-blue">
                ILLUSTRATIVE ANNUALIZED RATE ASSUMPTION
              </div>
              <div className="mt-2.5 space-y-2">
                {RATES.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRateId(r.id)}
                    aria-pressed={rateId === r.id}
                    className={`block w-full rounded-sm border px-3.5 py-2.5 text-left font-mono text-xs transition-colors ${
                      rateId === r.id
                        ? "border-navy bg-navy text-parchment"
                        : "border-navy/15 bg-parchment text-navy hover:border-navy/40"
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Live SVG Trajectory & Summary Outputs (7 cols) */}
          <div className="flex flex-col justify-between rounded-sm border border-navy/15 bg-parchment p-6 sm:p-8 lg:col-span-7">
            <div className="grid grid-cols-1 gap-6 border-b border-navy/12 pb-6 sm:grid-cols-3">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-blue">
                  YEAR {years} PROJECTED RESERVE
                </div>
                <div className="mt-1.5 text-2xl font-semibold text-navy tabular-nums sm:text-3xl">
                  ${finalPoint.monumentUsd.toLocaleString("en-US")}
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-blue">
                  UNINVESTED PRINCIPAL
                </div>
                <div className="mt-1.5 text-xl font-medium text-slate-blue tabular-nums sm:text-2xl">
                  ${finalPoint.uninvestedUsd.toLocaleString("en-US")}
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-botanical">
                  COMPOUND YIELD SPREAD
                </div>
                <div className="mt-1.5 text-xl font-semibold text-botanical tabular-nums sm:text-2xl">
                  +${yieldGainUsd.toLocaleString("en-US")}
                </div>
              </div>
            </div>

            <svg
              viewBox="0 0 620 275"
              className="mt-6 w-full"
              aria-label="Projected Compounding Reserve Comparison Chart"
            >
              {[0.25, 0.5, 0.75, 1.0].map((frac) => {
                const y = 240 - frac * 195;
                const valM = ((maxY * frac) / 1000000).toFixed(1);
                return (
                  <g key={frac}>
                    <line
                      x1="55"
                      y1={y}
                      x2="585"
                      y2={y}
                      stroke="#0B1A2F"
                      strokeOpacity="0.1"
                    />
                    <text
                      x="8"
                      y={y + 4}
                      fontSize="10"
                      fontFamily="monospace"
                      fill="#4B647D"
                    >
                      ${valM}M
                    </text>
                  </g>
                );
              })}

              <polygon
                points={`55,240 ${monumentPoly} 580,240`}
                fill="#1F4E8C"
                fillOpacity="0.12"
              />
              <polyline
                points={cashPoly}
                fill="none"
                stroke="#4B647D"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              <polyline
                points={monumentPoly}
                fill="none"
                stroke="#0B1A2F"
                strokeWidth="3"
              />

              <text x="55" y="264" fontSize="10" fontFamily="monospace" fill="#4B647D">
                YR 0
              </text>
              <text x="555" y="264" fontSize="10" fontFamily="monospace" fill="#0B1A2F" fontWeight="700">
                YR {years}
              </text>
            </svg>

            <div className="mt-4 flex flex-wrap gap-6 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-blue">
              <span className="flex items-center gap-2">
                <span className="inline-block h-0.5 w-5 bg-navy" /> MONUMENT Compounding Curve
              </span>
              <span className="flex items-center gap-2">
                <span className="inline-block h-0.5 w-5 border-b-2 border-dashed border-slate-blue" />{" "}
                Uninvested Cash Principal
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
