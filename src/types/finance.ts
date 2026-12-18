export type CurrencyCode = "USD" | "EUR" | "CHF";
export type DashboardTabId = "overview" | "liquidity" | "approvals";

export interface LedgerTransaction {
  id: string;
  reference: string;
  counterparty: string;
  rail: string;
  amountUsd: number;
  status: "Cleared" | "Pending Approval" | "Scheduled";
  timestamp: string;
}

export interface AllocationProfile {
  id: string;
  name: string;
  tag: string;
  treasuryBillsPct: number;
  shortDurationBondsPct: number;
  moneyMarketUsdPct: number;
  infrastructureCreditPct: number;
  indicativeAnnualYieldPct: number;
  summary: string;
}

export interface PricingTier {
  id: string;
  code: string;
  name: string;
  monthlyUsd: number;
  annualUsd: number;
  idealFor: string;
  features: string[];
  highlighted?: boolean;
}
