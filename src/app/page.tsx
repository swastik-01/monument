import { MonumentHeroSection } from "@/components/sections/MonumentHeroSection";
import { ProductDemoSection } from "@/components/sections/ProductDemoSection";
import { CompoundingSimulatorSection } from "@/components/sections/CompoundingSimulatorSection";
import { PricingOnboardingSection } from "@/components/sections/PricingOnboardingSection";

export default function HomePage() {
  return (
    <>
      <MonumentHeroSection />
      <ProductDemoSection />
      <CompoundingSimulatorSection />
      <PricingOnboardingSection />
    </>
  );
}
