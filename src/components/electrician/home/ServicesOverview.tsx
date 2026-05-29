import Link from "next/link";
import {
  ArrowRight,
  Zap,
  Home,
  Building2,
  Car,
  Lightbulb,
  ShieldCheck,
  CircuitBoard,
} from "lucide-react";
import { services } from "@/lib/electrician/services-data";

const ICON_MAP: Record<string, React.ReactNode> = {
  Zap: <Zap className="h-6 w-6" />,
  Home: <Home className="h-6 w-6" />,
  Building2: <Building2 className="h-6 w-6" />,
  Car: <Car className="h-6 w-6" />,
  Lightbulb: <Lightbulb className="h-6 w-6" />,
  ShieldCheck: <ShieldCheck className="h-6 w-6" />,
  CircuitBoard: <CircuitBoard className="h-6 w-6" />,
};

export function ServicesOverview() {
  return (
    <section className="bg-[#EEF2F7] py-20 md:py-24">
      <div className="container-site">
        <div className="text-center mb-12">
          <p className="section-label mb-3">What We Do</p>
          <h2 className="heading-md text-[#1C2B3A]">Electrical Services</h2>
          <p className="text-[#6B7280] mt-3 max-w-lg mx-auto">
            From safety inspections to full commercial fit-outs, our licensed
            electricians handle every job with precision and care.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services#${service.slug}`}
              className="group bg-white rounded-md p-7 flex flex-col gap-4 border border-[#E0E4EA] hover:border-[#08CA09] shadow-sm hover:shadow-md transition-all duration-200"
            >
              <div className="w-12 h-12 bg-[#08CA09]/15 rounded-md flex items-center justify-center text-[#1C2B3A] group-hover:bg-[#08CA09] group-hover:text-white transition-colors">
                {ICON_MAP[service.icon]}
              </div>
              <div>
                <h3 className="font-display font-bold text-[#1C2B3A] text-lg mb-1.5">
                  {service.title}
                </h3>
                <p className="text-[#6B7280] text-sm leading-relaxed">
                  {service.shortDescription}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#08CA09] group-hover:gap-2 transition-all mt-auto">
                Learn more <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#08CA09] hover:bg-[#07A907] text-white font-bold rounded-md transition-colors"
          >
            View All Services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
