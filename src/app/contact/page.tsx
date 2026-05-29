import type { Metadata } from "next";
import { EstimateForm } from "@/components/electrician/contact/EstimateForm";
import { BUSINESS } from "@/lib/electrician/business";
import { MapPin, Phone, Mail, Clock, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Free Estimate",
  description:
    "Contact IRK Electrical Services for a free electrical estimate in Orlando FL. We respond within 2 hours during business hours. Licensed, insured, upfront pricing.",
  openGraph: {
    title: `Contact & Free Estimate | ${BUSINESS.name}`,
    description:
      "Get a free electrical estimate from Orlando's trusted licensed electrician.",
  },
};

export default function ContactPage() {
  return (
    <main className="pt-18">
      <header className="bg-[#1C2B3A] py-16 md:py-20 text-center">
        <p className="section-label mb-3">Get in Touch</p>
        <h1 className="heading-lg text-white">Request a Free Estimate</h1>
        <p className="mt-3 text-white/60 max-w-md mx-auto">
          Tell us about your electrical project and we&apos;ll get back to you within
          2 hours during business hours — no obligation, no pressure.
        </p>
      </header>

      <div className="container-site py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-12 lg:gap-16 items-start">
          {/* Sidebar */}
          <aside className="flex flex-col gap-6">
            {/* Map placeholder */}
            <div className="rounded-md overflow-hidden h-56 bg-[#E0E4EA]">
              <iframe
                src={BUSINESS.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="IRK Electrical Services location"
              />
            </div>

            {/* Contact details */}
            <div className="bg-[#EEF2F7] rounded-md p-7 flex flex-col gap-4">
              <h3 className="font-display font-bold text-[#1C2B3A] text-lg mb-1">
                Contact Info
              </h3>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#08CA09] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#1C2B3A]">Address</p>
                  <p className="text-sm text-[#6B7280]">{BUSINESS.address.full}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-[#08CA09] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#1C2B3A]">Phone</p>
                  <a
                    href={`tel:${BUSINESS.phone}`}
                    className="text-sm text-[#6B7280] hover:text-[#08CA09] transition-colors"
                  >
                    {BUSINESS.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-[#08CA09] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#1C2B3A]">Email</p>
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="text-sm text-[#6B7280] hover:text-[#08CA09] transition-colors"
                  >
                    {BUSINESS.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-[#EEF2F7] rounded-md p-7">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="h-5 w-5 text-[#08CA09]" />
                <h3 className="font-display font-bold text-[#1C2B3A]">Business Hours</h3>
              </div>
              <div className="flex flex-col gap-2">
                {BUSINESS.hours.map((h) => (
                  <div key={h.day} className="flex items-center justify-between text-sm">
                    <span className="text-[#1C2B3A] font-medium">{h.day}</span>
                    {h.closed ? (
                      <span className="text-[#9CA3AF]">Closed</span>
                    ) : (
                      <span className="text-[#6B7280]">{h.open} – {h.close}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* License badge */}
            <div className="flex items-start gap-3 bg-[#1C2B3A] rounded-md p-5">
              <ShieldCheck className="h-5 w-5 text-[#08CA09] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-white">Licensed & Insured</p>
                <p className="text-xs text-white/60 mt-0.5">{BUSINESS.license}</p>
                <p className="text-xs text-white/40 mt-1">
                  Full liability & workers&apos; comp on every job
                </p>
              </div>
            </div>

            <p className="text-sm text-[#6B7280] italic border-l-2 border-[#08CA09] pl-4">
              24/7 emergency service available for immediate electrical safety hazards.
              Call us any time.
            </p>
          </aside>

          {/* Estimate form */}
          <div>
            <h2 className="heading-md text-[#1C2B3A] mb-8">Tell Us About Your Project</h2>
            <EstimateForm />
          </div>
        </div>
      </div>
    </main>
  );
}
