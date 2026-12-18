"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { PRICING_TIERS } from "@/data/monument";

export function PricingOnboardingSection() {
  const [annualBilling, setAnnualBilling] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState(PRICING_TIERS[1].name);
  const [entityName, setEntityName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [dossierId, setDossierId] = useState<string | null>(null);

  const handleRequestDemo = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!entityName.trim() || entityName.trim().length < 2) {
      setErrorMsg("Enter your organization or family office name.");
      return;
    }
    if (!workEmail.includes("@") || !workEmail.includes(".")) {
      setErrorMsg("Enter a valid corporate email address.");
      return;
    }
    setDossierId(
      `MNT-${300 + ((entityName.length * 37 + selectedPlan.length * 11) % 699)}`
    );
  };

  return (
    <section
      id="pricing"
      className="scroll-mt-16 bg-ledger px-4 py-20 text-navy sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header + Billing Cadence Switch */}
        <div className="flex flex-col justify-between gap-6 border-b border-navy/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-steel-blue">
              Chapter 04 · Transparent Platform Tiers
            </div>
            <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.02em] text-navy sm:text-5xl">
              Aligned institutional pricing,{" "}
              <span className="text-steel-blue">zero hidden spreads.</span>
            </h2>
          </div>

          <div className="inline-flex rounded-sm border border-navy/15 bg-parchment p-1">
            <button
              type="button"
              onClick={() => setAnnualBilling(true)}
              aria-pressed={annualBilling}
              className={`rounded-sm px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] ${
                annualBilling
                  ? "bg-navy font-semibold text-parchment"
                  : "text-slate-blue hover:text-navy"
              }`}
            >
              Annual (-20%)
            </button>
            <button
              type="button"
              onClick={() => setAnnualBilling(false)}
              aria-pressed={!annualBilling}
              className={`rounded-sm px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] ${
                !annualBilling
                  ? "bg-navy font-semibold text-parchment"
                  : "text-slate-blue hover:text-navy"
              }`}
            >
              Monthly
            </button>
          </div>
        </div>

        {/* Pricing Tiers Matrix */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => {
            const price = annualBilling ? tier.annualUsd : tier.monthlyUsd;
            const active = selectedPlan === tier.name;
            return (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-sm border p-7 transition-colors ${
                  tier.highlighted || active
                    ? "border-navy bg-parchment"
                    : "border-navy/15 bg-parchment/70"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
                    <span className="text-steel-blue">{tier.code}</span>
                    {tier.highlighted && (
                      <span className="rounded-sm bg-navy px-2 py-0.5 text-[9px] text-parchment">
                        RECOMMENDED
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-2xl font-semibold text-navy">
                    {tier.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-blue">
                    {tier.idealFor}
                  </p>

                  <div className="mt-6 border-y border-navy/12 py-4">
                    <span className="text-4xl font-semibold tracking-tight text-navy tabular-nums">
                      ${price.toLocaleString("en-US")}
                    </span>
                    <span className="ml-1.5 font-mono text-xs text-slate-blue">
                      / month
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-navy"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-botanical" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedPlan(tier.name)}
                  className={`mt-8 w-full rounded-sm border py-3 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                    active
                      ? "border-navy bg-navy text-parchment"
                      : "border-navy/25 text-navy hover:border-navy hover:bg-ledger"
                  }`}
                >
                  {active ? "Selected in Brief" : `Select ${tier.name}`}
                </button>
              </div>
            );
          })}
        </div>

        {/* Institutional Demo / Onboarding Request Panel */}
        <div
          id="onboarding"
          className="mt-14 grid grid-cols-1 gap-8 rounded-sm border border-navy/15 bg-parchment p-6 sm:p-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-steel-blue">
              Direct Institutional Onboarding
            </div>
            <h3 className="mt-3 text-3xl font-semibold tracking-tight text-navy">
              Schedule a private ledger walkthrough.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-blue">
              Connect with a treasury implementation architect to configure
              custody workflows and multi-signature approval matrices.
            </p>
          </div>

          <div className="lg:col-span-7">
            {dossierId ? (
              <div className="space-y-4 rounded-sm border border-botanical/30 bg-ledger p-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-botanical text-parchment">
                    <Check className="h-4 w-4" />
                  </span>
                  <div className="text-2xl font-semibold text-navy">
                    Brief {dossierId} Confirmed
                  </div>
                </div>
                <p className="text-sm text-slate-blue">
                  Thank you, <strong className="text-navy">{entityName}</strong>{" "}
                  ({workEmail}). Your illustrative demo brief for{" "}
                  <strong className="text-navy">{selectedPlan}</strong> has been
                  recorded.
                </p>
                <button
                  type="button"
                  onClick={() => setDossierId(null)}
                  className="rounded-sm border border-navy px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-navy hover:bg-navy hover:text-parchment"
                >
                  Update Onboarding Inquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleRequestDemo}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2"
              >
                <div>
                  <label
                    htmlFor="mn-entity"
                    className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-blue"
                  >
                    Entity / Organization Name
                  </label>
                  <input
                    id="mn-entity"
                    type="text"
                    value={entityName}
                    onChange={(e) => setEntityName(e.target.value)}
                    placeholder="Kestrel Industrial Holdings"
                    className="mt-1.5 w-full rounded-sm border border-navy/20 bg-ledger px-3.5 py-2.5 text-sm text-navy focus:border-steel-blue focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="mn-email"
                    className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-blue"
                  >
                    Work Email
                  </label>
                  <input
                    id="mn-email"
                    type="email"
                    value={workEmail}
                    onChange={(e) => setWorkEmail(e.target.value)}
                    placeholder="treasury@kestrel.org"
                    className="mt-1.5 w-full rounded-sm border border-navy/20 bg-ledger px-3.5 py-2.5 text-sm text-navy focus:border-steel-blue focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-blue">
                    SELECTED MANDATE: <strong className="text-navy">{selectedPlan}</strong> ·{" "}
                    {annualBilling ? "ANNUAL BILLING" : "MONTHLY BILLING"}
                  </div>
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="sm:col-span-2 rounded-sm border border-navy/30 bg-ledger px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-navy"
                  >
                    {errorMsg}
                  </p>
                )}

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="rounded-sm bg-navy px-6 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-parchment transition-colors hover:bg-steel-blue"
                  >
                    Submit Demo Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
