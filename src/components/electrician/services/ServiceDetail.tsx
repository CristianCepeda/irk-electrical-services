import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight, Zap, Home, Building2, Car, Lightbulb, ShieldCheck, CircuitBoard } from "lucide-react";
import type { Service } from "@/lib/electrician/services-data";

const ICON_MAP: Record<string, React.ReactNode> = {
  Zap: <Zap className="h-7 w-7" />,
  Home: <Home className="h-7 w-7" />,
  Building2: <Building2 className="h-7 w-7" />,
  Car: <Car className="h-7 w-7" />,
  Lightbulb: <Lightbulb className="h-7 w-7" />,
  ShieldCheck: <ShieldCheck className="h-7 w-7" />,
  CircuitBoard: <CircuitBoard className="h-7 w-7" />,
};

interface ServiceDetailProps {
  service: Service;
  reversed?: boolean;
}

export function ServiceDetail({ service, reversed = false }: ServiceDetailProps) {
  return (
    <div
      id={service.slug}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
        reversed ? "lg:[&>*:first-child]:order-last" : ""
      }`}
    >
      {/* Image */}
      <div className="relative h-[320px] md:h-[420px] rounded-md overflow-hidden">
        <Image
          src={service.imageUrl}
          alt={service.title}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-[#1C2B3A]/10" />
      </div>

      {/* Content */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-[#08CA09] rounded-md flex items-center justify-center text-white shrink-0">
            {ICON_MAP[service.icon]}
          </div>
          <p className="section-label">{service.shortDescription}</p>
        </div>
        <h2 className="heading-md text-[#1C2B3A] mb-4">{service.title}</h2>
        <p className="text-[#6B7280] leading-relaxed mb-6">{service.longDescription}</p>

        <ul className="flex flex-col gap-2.5 mb-6">
          {service.offerings.map((offering) => (
            <li key={offering} className="flex items-start gap-2.5 text-sm text-[#6B7280]">
              <Check className="h-4 w-4 text-[#08CA09] shrink-0 mt-0.5" />
              {offering}
            </li>
          ))}
        </ul>

        <p className="text-xs text-[#6B7280] italic border-l-2 border-[#08CA09] pl-3 mb-8 leading-relaxed">
          {service.priceNote}
        </p>

        <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-[#08CA09] hover:bg-[#07A907] text-white font-bold rounded-md transition-colors">
          Get a Free Estimate <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
