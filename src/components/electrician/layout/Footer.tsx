import Link from "next/link";
import { Zap, Phone, Mail, MapPin, Instagram, Facebook, Star } from "lucide-react";
import { BUSINESS } from "@/lib/electrician/business";
import { services } from "@/lib/electrician/services-data";

export function Footer() {
  return (
    <footer className="bg-[#1C2B3A] text-white">
      <div className="container-site py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-[#08CA09] rounded-sm flex items-center justify-center shrink-0">
                <Zap className="h-4 w-4 text-white" strokeWidth={2.5} />
              </div>
              <span className="font-display font-bold text-lg">{BUSINESS.name}</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-2 max-w-xs">
              {BUSINESS.tagline}
            </p>
            <p className="text-white/40 text-xs mb-5">{BUSINESS.license}</p>
            <div className="flex gap-3">
              <a
                href={BUSINESS.social.instagram}
                aria-label="Instagram"
                className="text-white/50 hover:text-[#08CA09] transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={BUSINESS.social.facebook}
                aria-label="Facebook"
                className="text-white/50 hover:text-[#08CA09] transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={BUSINESS.social.yelp}
                aria-label="Yelp"
                className="text-white/50 hover:text-[#08CA09] transition-colors"
              >
                <Star className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-bold tracking-widest uppercase text-[#08CA09] mb-5">
              Our Services
            </h3>
            <ul className="flex flex-col gap-2.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h3 className="text-sm font-bold tracking-widest uppercase text-[#08CA09] mb-5">
              Contact
            </h3>
            <div className="flex flex-col gap-3 mb-6">
              <a
                href={`tel:${BUSINESS.phone}`}
                className="flex items-center gap-2.5 text-sm text-white/60 hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4 shrink-0" />
                {BUSINESS.phone}
              </a>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="flex items-center gap-2.5 text-sm text-white/60 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4 shrink-0" />
                {BUSINESS.email}
              </a>
              <div className="flex items-start gap-2.5 text-sm text-white/60">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{BUSINESS.address.full}</span>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              {BUSINESS.hours.map((h) => (
                <div key={h.day} className="flex items-center justify-between text-xs">
                  <span className="text-white/50">{h.day}</span>
                  {h.closed ? (
                    <span className="text-white/30">Closed</span>
                  ) : (
                    <span className="text-white/50">{h.open} – {h.close}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
          <p>{BUSINESS.license} · Licensed & Insured</p>
        </div>
      </div>
    </footer>
  );
}
