import type { Metadata } from "next";
import Link from "next/link";
import { ServiceDetail } from "@/components/electrician/services/ServiceDetail";
import { services } from "@/lib/electrician/services-data";
import { BUSINESS } from "@/lib/electrician/business";

export const metadata: Metadata = {
  title: "Electrical Services",
  description:
    "IRK Electrical Services offers comprehensive electrical services in Orlando — panel upgrades, residential wiring, commercial electrical, EV charger installation, lighting, and safety inspections. Licensed & insured.",
  openGraph: {
    title: `Electrical Services | ${BUSINESS.name}`,
    description:
      "Panel upgrades, EV chargers, residential & commercial wiring, lighting, and safety inspections in Orlando FL.",
  },
};

export default function ServicesPage() {
  return (
    <main className="pt-18">
      <header className="bg-[#1C2B3A] py-16 md:py-20 text-center">
        <p className="section-label mb-3">What We Offer</p>
        <h1 className="heading-lg text-white">Our Electrical Services</h1>
        <p className="mt-3 text-white/60 max-w-md mx-auto">
          Licensed electrical services for homes and businesses across greater Orlando.
          Every job backed by our 5-year workmanship warranty.
        </p>
      </header>

      <div className="container-site py-16 md:py-20">
        <div className="flex flex-col gap-24">
          {services.map((service, index) => (
            <ServiceDetail
              key={service.slug}
              service={service}
              reversed={index % 2 === 1}
            />
          ))}
        </div>
      </div>

      <aside className="bg-[#EEF2F7] py-14 text-center">
        <div className="container-site">
          <h2 className="heading-md text-[#1C2B3A] mb-3">
            Don&apos;t See What You Need?
          </h2>
          <p className="text-[#6B7280] mb-6 max-w-md mx-auto">
            We handle a wide range of residential and commercial electrical work.
            Contact us and we&apos;ll discuss your project.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-[#08CA09] hover:bg-[#07A907] text-white font-bold rounded-md transition-colors">
            Contact Us
          </Link>
        </div>
      </aside>
    </main>
  );
}
