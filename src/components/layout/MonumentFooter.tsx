import Link from "next/link";

export function MonumentFooter() {
  return (
    <footer className="border-t border-navy/12 bg-ledger px-4 py-14 text-navy sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 border-b border-navy/12 pb-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="text-xl font-semibold tracking-[-0.02em] text-navy">
            MONUMENT
          </div>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-blue">
            Financial clarity for a changing world. Built to give institutional
            finance teams calm, audited oversight across liquidity, settlements,
            and long-horizon capital allocation.
          </p>
          <p className="mt-4 border-l-2 border-steel-blue pl-3 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-blue">
            Portfolio Concept Showcase · Simulated balances, compounding rates,
            and custody architecture are illustrative design demonstrations.
          </p>
        </div>

        <div className="md:col-span-3">
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel-blue">
            Platform
          </div>
          <ul className="mt-3 space-y-2.5 text-sm text-slate-blue">
            <li>
              <Link href="/" className="hover:text-navy">
                Treasury Workbench
              </Link>
            </li>
            <li>
              <Link href="/platform" className="hover:text-navy">
                Architecture & 3D Vault
              </Link>
            </li>
            <li>
              <Link href="/pricing" className="hover:text-navy">
                Pricing & AUM Estimator
              </Link>
            </li>
            <li>
              <Link href="/security" className="hover:text-navy">
                Security & Controls
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel-blue">
            Operational Desks
          </div>
          <ul className="mt-3 space-y-2 font-mono text-xs text-slate-blue">
            <li>ZÜRICH · PARADEPLATZ 18 (CONCEPT)</li>
            <li>NEW YORK · HUDSON SQUARE (CONCEPT)</li>
            <li>SETTLEMENT RAILS · FEDWIRE / SEPA / SWIFT</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-6 flex max-w-[1440px] flex-col justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-blue sm:flex-row">
        <span>MONUMENT FINANCIAL TECHNOLOGIES · CONCEPT PORTFOLIO</span>
        <span>PRECISION LEDGER ARCHITECTURE</span>
      </div>
    </footer>
  );
}
