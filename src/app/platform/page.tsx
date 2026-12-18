import type { Metadata } from "next";
import { ProductDemoSection } from "@/components/sections/ProductDemoSection";

export const metadata: Metadata = {
  title: "Platform & Reserve Vault",
  description:
    "Interactive 3D treasury mandate sculpture, sovereign liquidity rails, and multi-entity ledger architecture.",
};

export default function PlatformPage() {
  return (
    <div className="bg-parchment pt-20 text-navy">
      <section className="mx-auto max-w-[1440px] border-b border-navy/12 px-4 pb-14 pt-10 sm:px-8 lg:px-10">
        <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-steel-blue">
          Platform Architecture
        </div>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.03em] text-navy sm:text-6xl">
          Unified liquidity oversight across every currency and custodian.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-blue sm:text-base">
          Explore how MONUMENT structures operating accounts, T-Bill maturity
          ladders, and executive quorum workflows in one cohesive model.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              code: "MOD-01",
              title: "Dual-Rail Cash Sweeps",
              desc: "Automated end-of-day liquidity routing between operating settlement accounts and treasury sleeves.",
            },
            {
              code: "MOD-02",
              title: "Multi-Entity Consolidated GL",
              desc: "Clean ERP reconciliation hooks across subsidiaries, currencies, and intercompany transfers.",
            },
            {
              code: "MOD-03",
              title: "Policy Quorum Approvals",
              desc: "Configurable threshold rules requiring dual executive sign-off before settlement release.",
            },
          ].map((mod) => (
            <div
              key={mod.code}
              className="rounded-sm border border-navy/15 bg-ledger p-6"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel-blue">
                {mod.code}
              </div>
              <h2 className="mt-2 text-lg font-semibold text-navy">
                {mod.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-blue">
                {mod.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <ProductDemoSection />
    </div>
  );
}
