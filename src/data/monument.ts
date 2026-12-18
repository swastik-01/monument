import type {
  AllocationProfile,
  CurrencyCode,
  LedgerTransaction,
  PricingTier,
} from "@/types/finance";

export const FX_RATES: Record<
  CurrencyCode,
  { symbol: string; mult: number; code: CurrencyCode }
> = {
  USD: { symbol: "$", mult: 1.0, code: "USD" },
  EUR: { symbol: "€", mult: 0.92, code: "EUR" },
  CHF: { symbol: "CHF ", mult: 0.88, code: "CHF" },
};

export const SAMPLE_TRANSACTIONS: LedgerTransaction[] = [
  {
    id: "tx-1",
    reference: "MN-8842",
    counterparty: "Sovereign T-Bill Ladder Tranche IV",
    rail: "Fedwire Sweep",
    amountUsd: -450000,
    status: "Cleared",
    timestamp: "09:14 EST",
  },
  {
    id: "tx-2",
    reference: "MN-8843",
    counterparty: "Nordic Logistics BV Settlement",
    rail: "SEPA Instant FX",
    amountUsd: 184250,
    status: "Cleared",
    timestamp: "10:02 EST",
  },
  {
    id: "tx-3",
    reference: "MN-8844",
    counterparty: "Helvetia Data Infrastructure tranche",
    rail: "SWIFT Institutional",
    amountUsd: -142800,
    status: "Pending Approval",
    timestamp: "11:28 EST",
  },
  {
    id: "tx-4",
    reference: "MN-8845",
    counterparty: "Quarterly Coupon Interest Accrual",
    rail: "Automated Sweep",
    amountUsd: 29480,
    status: "Cleared",
    timestamp: "12:05 EST",
  },
  {
    id: "tx-5",
    reference: "MN-8846",
    counterparty: "Munich Engineering Payroll FX Hedge",
    rail: "FX Forward Reserve",
    amountUsd: -96500,
    status: "Pending Approval",
    timestamp: "13:40 EST",
  },
];

export const CASHFLOW_SERIES = [
  { month: "MAY", netUsd: 3820000 },
  { month: "JUN", netUsd: 4090000 },
  { month: "JUL", netUsd: 4180000 },
  { month: "AUG", netUsd: 4410000 },
  { month: "SEP", netUsd: 4650000 },
  { month: "OCT", netUsd: 4924500 },
];

export const ALLOCATION_PROFILES: AllocationProfile[] = [
  {
    id: "conservative",
    name: "Sovereign Liquidity Shield",
    tag: "Illustrative Conservative Structure",
    treasuryBillsPct: 55,
    shortDurationBondsPct: 20,
    moneyMarketUsdPct: 20,
    infrastructureCreditPct: 5,
    indicativeAnnualYieldPct: 4.1,
    summary:
      "Maximizes daily cash availability via rolling short-duration sovereign instruments with minimal interest-rate sensitivity.",
  },
  {
    id: "balanced",
    name: "Balanced Treasury Endowment",
    tag: "Illustrative Balanced Structure",
    treasuryBillsPct: 35,
    shortDurationBondsPct: 30,
    moneyMarketUsdPct: 15,
    infrastructureCreditPct: 20,
    indicativeAnnualYieldPct: 5.4,
    summary:
      "Balances operational working-capital sweeps alongside investment-grade corporate notes and infrastructure yield sleeves.",
  },
  {
    id: "growth",
    name: "Capital Endurance Mandate",
    tag: "Illustrative Long-Horizon Model",
    treasuryBillsPct: 20,
    shortDurationBondsPct: 30,
    moneyMarketUsdPct: 12,
    infrastructureCreditPct: 38,
    indicativeAnnualYieldPct: 6.8,
    summary:
      "Long-horizon capital allocation emphasizing infrastructure debt and diversified fixed-income ladder maturities.",
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "core",
    code: "PLAN 01",
    name: "Monument Core",
    monthlyUsd: 0,
    annualUsd: 0,
    idealFor: "Early treasuries & seed-stage operating entities",
    features: [
      "Unified multi-currency operating ledger (USD / EUR)",
      "Up to 3 programmatic approval policies",
      "Real-time cashflow & balance sheet exports",
    ],
  },
  {
    id: "institutional",
    code: "PLAN 02",
    name: "Institutional Treasury",
    monthlyUsd: 490,
    annualUsd: 390,
    idealFor: "Multi-entity companies optimizing idle reserve liquidity",
    highlighted: true,
    features: [
      "Unlimited sub-entities, FX sweeps & automated T-Bill ladders",
      "Dual-key executive signature queue with ERP webhook sync",
      "Illustrative stress-testing & liquidity runway simulator",
      "Dedicated institutional onboarding & custody routing",
    ],
  },
  {
    id: "family-office",
    code: "PLAN 03",
    name: "Endowment & Family Office",
    monthlyUsd: 1450,
    annualUsd: 1180,
    idealFor: "Bespoke capital reporting & consolidated multi-custodian oversight",
    features: [
      "Custom fixed-income ladder sleeves & tax-lot ledger feeds",
      "Cross-custodian read/reconcile pipeline across 40+ institutions",
      "Quarantined audit trail exports for external auditors",
    ],
  },
];
