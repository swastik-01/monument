"use client";

import { useState } from "react";
import { Compass, Eye } from "lucide-react";
import { ALLOCATION_PROFILES } from "@/data/monument";
import { usePrefersReducedMotion } from "@/hooks/useDeviceCapabilities";
import { VaultAllocationStage } from "@/components/three/VaultAllocationStage";

export function ProductDemoSection() {
  const reducedMotion = usePrefersReducedMotion();
  const [profileId, setProfileId] = useState(ALLOCATION_PROFILES[1].id);
  const [orbitEnabled, setOrbitEnabled] = useState(false);
  const [force2DChart, setForce2DChart] = useState(false);

  const profile =
    ALLOCATION_PROFILES.find((p) => p.id === profileId) ??
    ALLOCATION_PROFILES[1];

  return (
    <section
      id="allocation"
      className="scroll-mt-16 border-b border-navy/12 bg-ledger px-4 py-20 text-navy sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-6 border-b border-navy/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-steel-blue">
              Chapter 02 · Interactive Product Demonstration
            </div>
            <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.02em] text-navy sm:text-5xl">
              Reserve allocation engineered{" "}
              <span className="text-steel-blue">for shifting rate regimes.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-slate-blue">
            Switch between treasury mandates to reconfigure the 3D asset pillar
            sculpture across sovereign bills, corporate notes, liquid cash, and
            infrastructure sleeves.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Interactive 3D Metallic Pillar Viewport (7 cols) */}
          <div className="lg:col-span-7">
            <div className="relative h-[400px] w-full overflow-hidden rounded-sm border border-navy/15 bg-parchment sm:h-[460px] lg:h-[490px]">
              <VaultAllocationStage
                profile={profile}
                orbitEnabled={orbitEnabled}
                force2DChart={force2DChart}
                reducedMotion={reducedMotion}
              />

              {!force2DChart && (
                <div className="pointer-events-none absolute left-4 top-4 rounded-sm border border-navy/15 bg-parchment/92 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-navy">
                  {profile.name} ·{" "}
                  <span className="text-steel-blue tabular-nums">
                    {profile.indicativeAnnualYieldPct.toFixed(1)}% INDICATIVE
                  </span>
                </div>
              )}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-sm border border-navy/15 bg-parchment p-2.5 sm:px-4">
              <button
                type="button"
                onClick={() => setOrbitEnabled((v) => !v)}
                aria-pressed={orbitEnabled}
                className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                  orbitEnabled
                    ? "border-navy bg-navy text-parchment"
                    : "border-navy/20 bg-ledger text-navy hover:border-navy"
                }`}
              >
                <Compass className="h-3.5 w-3.5" />
                <span>{orbitEnabled ? "360° Orbit On" : "360° Vault Orbit"}</span>
              </button>

              <button
                type="button"
                onClick={() => setForce2DChart((v) => !v)}
                aria-pressed={force2DChart}
                className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                  force2DChart
                    ? "border-steel-blue bg-steel-blue text-parchment"
                    : "border-navy/20 bg-ledger text-slate-blue hover:text-navy"
                }`}
              >
                <Eye className="h-3.5 w-3.5" />
                <span>
                  {force2DChart ? "3D Vault View" : "2D Balance Sheet Chart"}
                </span>
              </button>
            </div>
          </div>

          {/* Right Mandate Selector & Sleeve Schedule (5 cols) */}
          <div className="flex flex-col justify-between rounded-sm border border-navy/15 bg-parchment p-6 lg:col-span-5">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel-blue">
                TREASURY MANDATE PRESETS
              </div>

              <div className="mt-4 space-y-2.5">
                {ALLOCATION_PROFILES.map((item) => {
                  const selected = item.id === profile.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setProfileId(item.id)}
                      aria-pressed={selected}
                      className={`block w-full rounded-sm border px-4 py-3.5 text-left transition-colors ${
                        selected
                          ? "border-navy bg-navy text-parchment"
                          : "border-navy/15 bg-ledger text-navy hover:border-navy/40"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{item.name}</span>
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            selected ? "text-parchment" : "text-steel-blue"
                          }`}
                        >
                          {item.indicativeAnnualYieldPct.toFixed(1)}%
                        </span>
                      </div>
                      <div
                        className={`mt-1 font-mono text-[9px] uppercase tracking-[0.16em] ${
                          selected ? "text-parchment/75" : "text-slate-blue"
                        }`}
                      >
                        {item.tag}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t border-navy/12 pt-5">
              <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                <div className="rounded-sm bg-ledger p-3">
                  <span className="text-[10px] uppercase text-slate-blue">
                    Sovereign T-Bills
                  </span>
                  <div className="mt-1 font-semibold text-navy tabular-nums">
                    {profile.treasuryBillsPct}%
                  </div>
                </div>
                <div className="rounded-sm bg-ledger p-3">
                  <span className="text-[10px] uppercase text-slate-blue">
                    Short Bonds
                  </span>
                  <div className="mt-1 font-semibold text-navy tabular-nums">
                    {profile.shortDurationBondsPct}%
                  </div>
                </div>
                <div className="rounded-sm bg-ledger p-3">
                  <span className="text-[10px] uppercase text-slate-blue">
                    Liquid Operating
                  </span>
                  <div className="mt-1 font-semibold text-navy tabular-nums">
                    {profile.moneyMarketUsdPct}%
                  </div>
                </div>
                <div className="rounded-sm bg-ledger p-3">
                  <span className="text-[10px] uppercase text-slate-blue">
                    Infra Credit
                  </span>
                  <div className="mt-1 font-semibold text-botanical tabular-nums">
                    {profile.infrastructureCreditPct}%
                  </div>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-slate-blue">
                {profile.summary}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
