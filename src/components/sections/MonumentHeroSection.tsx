"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import {
  CASHFLOW_SERIES,
  FX_RATES,
  SAMPLE_TRANSACTIONS,
} from "@/data/monument";
import type {
  CurrencyCode,
  DashboardTabId,
  LedgerTransaction,
} from "@/types/finance";
import { usePrefersReducedMotion } from "@/hooks/useDeviceCapabilities";

export function MonumentHeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const [tab, setTab] = useState<DashboardTabId>("overview");
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [transactions, setTransactions] =
    useState<LedgerTransaction[]>(SAMPLE_TRANSACTIONS);
  const [hoverMonthIdx, setHoverMonthIdx] = useState<number>(5);

  const fx = FX_RATES[currency];
  const baseTotalUsd = 4924500;
  const formattedTotal = `${fx.symbol}${Math.round(
    baseTotalUsd * fx.mult
  ).toLocaleString("en-US")}.00`;

  const pendingCount = transactions.filter(
    (t) => t.status === "Pending Approval"
  ).length;

  const handleApproveTx = (id: string) => {
    setTransactions((prev) =>
      prev.map((tx) => (tx.id === id ? { ...tx, status: "Cleared" } : tx))
    );
  };

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".mn-reveal", {
        y: 18,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const activePoint = CASHFLOW_SERIES[hoverMonthIdx] ?? CASHFLOW_SERIES[5];

  return (
    <section
      id="workbench"
      ref={sectionRef}
      className="ledger-grid scroll-mt-16 border-b border-navy/12 bg-parchment px-4 pb-16 pt-24 text-navy sm:px-8 lg:px-10 lg:pt-28"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Editorial Asymmetric Headline Header */}
        <div className="grid grid-cols-1 gap-8 border-b border-navy/12 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mn-reveal font-mono text-[10px] uppercase tracking-[0.24em] text-steel-blue">
              Institutional Treasury & Capital Architecture
            </div>
            <h1 className="mn-reveal mt-3 text-4xl font-semibold leading-[1.04] tracking-[-0.03em] text-navy sm:text-6xl lg:text-[4.15rem]">
              Financial clarity for{" "}
              <span className="text-steel-blue">a changing world.</span>
            </h1>
          </div>

          <div className="mn-reveal lg:col-span-5">
            <p className="text-sm leading-relaxed text-slate-blue sm:text-base">
              Unify operating balances, sovereign reserve ladders, FX hedges,
              and executive payment approvals in one calm institutional ledger.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="#simulator"
                className="inline-flex items-center gap-2 rounded-sm bg-navy px-5 py-2.5 text-xs font-medium text-parchment transition-colors hover:bg-steel-blue"
              >
                <span>Open Compounding Simulator</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="#allocation"
                className="inline-flex items-center rounded-sm border border-navy/25 px-5 py-2.5 text-xs font-medium text-navy transition-colors hover:border-navy"
              >
                <span>Inspect 3D Reserve Vault</span>
              </a>
            </div>
          </div>
        </div>

        {/* High-End Interactive Treasury Dashboard Shell */}
        <div className="mt-10 overflow-hidden rounded-sm border border-navy/15 bg-parchment">
          {/* Top App Chrome + Tabs + Currency Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-navy/12 bg-ledger px-4 py-3 sm:px-6">
            <div
              role="tablist"
              aria-label="Treasury Dashboard Views"
              className="flex flex-wrap gap-1.5"
            >
              {[
                { id: "overview" as DashboardTabId, label: "Overview" },
                { id: "liquidity" as DashboardTabId, label: "Liquidity & Sweeps" },
                {
                  id: "approvals" as DashboardTabId,
                  label: `Approval Queue (${pendingCount})`,
                },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.id}
                  onClick={() => setTab(t.id)}
                  className={`rounded-sm px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                    tab === t.id
                      ? "bg-navy font-semibold text-parchment"
                      : "text-slate-blue hover:bg-parchment hover:text-navy"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="hidden font-mono text-[9px] uppercase tracking-[0.18em] text-slate-blue sm:inline">
                INTERACTIVE PREVIEW · CURRENCY:
              </span>
              {(["USD", "EUR", "CHF"] as CurrencyCode[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCurrency(c)}
                  aria-pressed={currency === c}
                  className={`rounded-sm border px-2.5 py-1 font-mono text-[10px] font-medium ${
                    currency === c
                      ? "border-steel-blue bg-steel-blue text-parchment"
                      : "border-navy/15 bg-parchment text-navy hover:border-navy/40"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Dashboard Body */}
          <div className="grid grid-cols-1 divide-y divide-navy/12 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left Consolidated Balance & Visualization (7 cols) */}
            <div className="p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-blue">
                    CONSOLIDATED TREASURY LIQUIDITY (DEMO LEDGER)
                  </div>
                  <div className="mt-2 text-3xl font-semibold tracking-tight text-navy tabular-nums sm:text-4xl">
                    {formattedTotal}
                  </div>
                </div>

                <div className="rounded-sm border border-botanical/25 bg-botanical/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-botanical tabular-nums">
                  +12.4% vs Q2 Illustrative Baseline
                </div>
              </div>

              {tab === "liquidity" ? (
                <div className="mt-8 space-y-5">
                  {[
                    { label: "Sovereign T-Bill Ladder (90D)", pct: 54, amt: 2659230 },
                    { label: "FDIC / European Custody Checking", pct: 28, amt: 1378860 },
                    { label: "EUR / CHF Settlement Reserve", pct: 18, amt: 886410 },
                  ].map((sleeve) => (
                    <div key={sleeve.label}>
                      <div className="flex justify-between text-xs font-medium text-navy">
                        <span>{sleeve.label}</span>
                        <span className="font-mono tabular-nums text-slate-blue">
                          {fx.symbol}
                          {Math.round(sleeve.amt * fx.mult).toLocaleString("en-US")}{" "}
                          ({sleeve.pct}%)
                        </span>
                      </div>
                      <div className="mt-2 h-2 w-full bg-ledger">
                        <div
                          className="h-full bg-steel-blue transition-all duration-300"
                          style={{ width: `${sleeve.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-7">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-slate-blue">
                    <span>NET OPERATING LIQUIDITY CURVE (MAY–OCT)</span>
                    <span className="text-steel-blue tabular-nums">
                      {activePoint.month}: {fx.symbol}
                      {Math.round(activePoint.netUsd * fx.mult).toLocaleString(
                        "en-US"
                      )}
                    </span>
                  </div>

                  <svg
                    viewBox="0 0 600 180"
                    className="mt-4 w-full"
                    aria-label="Treasury Liquidity Growth Sparkline"
                  >
                    <defs>
                      <linearGradient id="mn-fill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#1F4E8C" stopOpacity="0.18" />
                        <stop offset="100%" stopColor="#1F4E8C" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    <polygon
                      points="40,150 40,115 144,98 248,92 352,72 456,52 560,28 560,150"
                      fill="url(#mn-fill)"
                    />
                    <polyline
                      points="40,115 144,98 248,92 352,72 456,52 560,28"
                      fill="none"
                      stroke="#1F4E8C"
                      strokeWidth="2.5"
                    />

                    {CASHFLOW_SERIES.map((pt, idx) => {
                      const cx = 40 + idx * 104;
                      const cy = [115, 98, 92, 72, 52, 28][idx];
                      const active = hoverMonthIdx === idx;
                      return (
                        <g
                          key={pt.month}
                          onMouseEnter={() => setHoverMonthIdx(idx)}
                          onClick={() => setHoverMonthIdx(idx)}
                          style={{ cursor: "pointer" }}
                        >
                          <circle
                            cx={cx}
                            cy={cy}
                            r={active ? 6.5 : 4}
                            fill={active ? "#0B1A2F" : "#1F4E8C"}
                          />
                          <text
                            x={cx}
                            y="172"
                            textAnchor="middle"
                            fontSize="10"
                            fontFamily="monospace"
                            fill="#4B647D"
                          >
                            {pt.month}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              )}
            </div>

            {/* Right Stateful Approval / Settlement Ledger (5 cols) */}
            <div className="flex flex-col justify-between bg-ledger/45 p-6 sm:p-7 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between border-b border-navy/12 pb-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel-blue">
                    {tab === "approvals"
                      ? "EXECUTIVE SETTLEMENT QUEUE"
                      : "AUDITED LEDGER FEED"}
                  </span>
                  <span className="font-mono text-[10px] uppercase text-slate-blue tabular-nums">
                    {pendingCount} PENDING
                  </span>
                </div>

                <ul className="divide-y divide-navy/10">
                  {transactions
                    .filter((tx) =>
                      tab === "approvals"
                        ? tx.status === "Pending Approval" || tx.status === "Cleared"
                        : true
                    )
                    .map((tx) => {
                      const isPending = tx.status === "Pending Approval";
                      const converted = Math.round(
                        Math.abs(tx.amountUsd) * fx.mult
                      ).toLocaleString("en-US");
                      const sign = tx.amountUsd >= 0 ? "+" : "-";
                      return (
                        <li
                          key={tx.id}
                          className="flex flex-wrap items-center justify-between gap-2 py-3.5"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[10px] text-slate-blue">
                                {tx.reference}
                              </span>
                              <span className="text-xs font-medium text-navy">
                                {tx.counterparty}
                              </span>
                            </div>
                            <div className="mt-1 flex items-center gap-2 font-mono text-[10px] text-slate-blue">
                              <span>{tx.rail}</span>
                              <span>·</span>
                              <span
                                className={`inline-flex items-center gap-1 ${
                                  isPending ? "text-steel-blue" : "text-botanical"
                                }`}
                              >
                                {isPending ? (
                                  <Clock className="h-3 w-3" />
                                ) : (
                                  <CheckCircle2 className="h-3 w-3" />
                                )}
                                {tx.status}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2.5">
                            <span
                              className={`font-mono text-xs font-semibold tabular-nums ${
                                tx.amountUsd >= 0 ? "text-botanical" : "text-navy"
                              }`}
                            >
                              {sign}
                              {fx.symbol}
                              {converted}
                            </span>

                            {isPending && (
                              <button
                                type="button"
                                onClick={() => handleApproveTx(tx.id)}
                                className="rounded-sm bg-navy px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-parchment hover:bg-botanical"
                              >
                                Approve
                              </button>
                            )}
                          </div>
                        </li>
                      );
                    })}
                </ul>
              </div>

              <div className="mt-4 border-t border-navy/12 pt-3 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-blue">
                CLICK &ldquo;APPROVE&rdquo; OR SWITCH CURRENCY TO TEST STATEFUL
                SETTLEMENT SYNC
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
