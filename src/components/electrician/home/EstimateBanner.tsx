import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import { BUSINESS } from "@/lib/electrician/business";

export function EstimateBanner() {
  return (
    <section className="bg-[#08CA09] py-16 md:py-20">
      <div className="container-site text-center">
        <p className="text-white/70 text-sm font-bold tracking-widest uppercase mb-4">
          Ready to Get Started?
        </p>
        <h2 className="heading-lg text-white mb-4">
          Your Free Estimate is One Call Away
        </h2>
        <p className="text-white/80 text-lg max-w-md mx-auto mb-10">
          No obligation. No pressure. Just an honest assessment from a licensed
          Orlando electrician — typically within 24 hours.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 bg-[#1C2B3A] text-white font-bold text-sm tracking-wider rounded-md hover:bg-[#243447] transition-colors"
          >
            Schedule Online <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={`tel:${BUSINESS.phone}`}
            className="inline-flex items-center gap-2 px-8 py-3 border-2 border-white/40 text-white font-semibold text-sm tracking-wide rounded-md hover:bg-white/10 transition-colors"
          >
            <Phone className="h-4 w-4" />
            Call {BUSINESS.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
