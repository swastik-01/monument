import type { Metadata } from "next";
import { PricingOnboardingSection } from "@/components/sections/PricingOnboardingSection";

export const metadata: Metadata = {
  title: "Pricing & Onboarding",
  description:
    "Transparent institutional plans and treasury implementation request dossier.",
};

export default function PricingPage() {
  return (
    <div className="bg-ledger pt-16 text-navy">
      <PricingOnboardingSection />
    </div>
  );
}
