import type { Metadata } from "next";
import { HeroSection } from "@/components/electrician/home/HeroSection";
import { ServicesOverview } from "@/components/electrician/home/ServicesOverview";
import { WhyChooseUs } from "@/components/electrician/home/WhyChooseUs";
import { MembershipsTeaser } from "@/components/electrician/home/MembershipsTeaser";
import { TestimonialsSection } from "@/components/electrician/home/TestimonialsSection";
import { EstimateBanner } from "@/components/electrician/home/EstimateBanner";
import { BUSINESS } from "@/lib/electrician/business";

export const metadata: Metadata = {
  title: `${BUSINESS.name} | Licensed Electrician Orlando FL`,
  description:
    "IRK Electrical Services is Orlando's trusted licensed electrician for panel upgrades, residential wiring, commercial electrical, EV charger installation, and safety inspections. Free estimates. 5-year warranty.",
  openGraph: {
    title: `${BUSINESS.name} | Licensed Electrician Orlando FL`,
    description:
      "Orlando's trusted electrician — panel upgrades, EV chargers, residential & commercial wiring. 20+ years, licensed & insured, 5-year warranty.",
  },
};

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <ServicesOverview />
      <WhyChooseUs />
      <MembershipsTeaser />
      <TestimonialsSection />
      <EstimateBanner />
    </main>
  );
}
