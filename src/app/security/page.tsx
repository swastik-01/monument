import type { Metadata } from "next";
import Link from "next/link";
import { Lock, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Security & Custody Architecture",
  description:
    "Segregated treasury ledger design patterns, cryptographic signing policies, and conceptual portfolio disclosure.",
};

export default function SecurityPage() {
  return (
    <div className="ledger-grid min-h-screen bg-parchment px-4 pb-24 pt-28 text-navy sm:px-8 lg:px-10">
      <div className="mx-auto max-w-[1440px]">
        <div className="border-b border-navy/12 pb-10">
          <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-steel-blue">
            Control Framework & Custody Model
          </div>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.03em] text-navy sm:text-6xl">
            Engineered around cryptographic separation of duties.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-blue sm:text-base">
            MONUMENT separates ledger visibility, payment initiation, and final
            multi-signature execution into distinct role boundaries.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {[
            {
              title: "Threshold Policy Quorums",
              body: "Wire releases above configured capital thresholds require hardware-key confirmation from two independent officers.",
            },
            {
              title: "Immutable Ledger Audit Logs",
              body: "Every policy edit, FX quote snapshot, and approval event writes a timestamped hash trail exportable to external auditors.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-sm border border-navy/15 bg-ledger p-7"
            >
              <ShieldCheck className="h-5 w-5 text-botanical" />
              <h2 className="mt-3 text-xl font-semibold text-navy">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-blue">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-sm border border-navy/20 bg-ledger p-6 sm:p-8">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-steel-blue">
            <Lock className="h-3.5 w-3.5" />
            <span>Portfolio Concept Disclosure</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-blue">
            MONUMENT is an original design and creative technology portfolio
            project (Project 08). Sample treasury entities, transactions,
            compounding yield calculations, and pricing schedules are
            illustrative product demonstrations without live financial custody.
          </p>
          <div className="mt-5">
            <Link
              href="/#onboarding"
              className="inline-flex rounded-sm bg-navy px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-parchment hover:bg-steel-blue"
            >
              Return to Treasury Demo
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
