"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Home,
  Building2,
  ArrowRight,
  Zap,
  ShieldCheck,
  Lightbulb,
  HardHat,
  Phone,
  Wifi,
  BatteryCharging,
  Shield,
  Cable,
  Plug,
  ClipboardList,
  Wrench,
  Activity,
  TrendingDown,
  CalendarClock,
  Network,
} from "lucide-react";
import { IrkLogo } from "@/components/electrician/ui/IrkLogo";
import { BUSINESS } from "@/lib/electrician/business";

type ServiceItem = {
  title: string;
  description: string;
  href: string;
  featured: boolean;
  icon?: React.ComponentType<{ className?: string }>;
};

const RESIDENTIAL_SERVICES: ServiceItem[] = [
  {
    icon: Zap,
    title: "EV Charger Installation",
    description:
      "Level 2 home chargers installed by certified electricians. Charge overnight, drive daily.",
    href: "/services/residential",
    featured: true,
  },
  {
    icon: ShieldCheck,
    title: "Electrical Panel Upgrade",
    description:
      "Replace outdated panels to safely power modern appliances and prevent hazards.",
    href: "/services/residential",
    featured: true,
  },
  {
    icon: Wifi,
    title: "Smart Home Electrical",
    description:
      "Smart switches, dimmers, and home automation wiring for a fully connected home.",
    href: "/services/residential",
    featured: true,
  },
  {
    icon: Lightbulb,
    title: "Lighting Installation & Design",
    description:
      "Recessed, landscape, and decorative lighting installed to transform any space.",
    href: "/services/residential",
    featured: true,
  },
  {
    icon: BatteryCharging,
    title: "Backup Generators",
    description:
      "Keep your home powered during outages with a professionally installed standby generator.",
    href: "/services/residential",
    featured: false,
  },
  {
    icon: Shield,
    title: "Full House Surge Protector",
    description:
      "Protect every outlet and appliance from voltage spikes with whole-home surge protection.",
    href: "/services/residential",
    featured: false,
  },
  {
    icon: Cable,
    title: "Wiring & Rewiring",
    description:
      "Full and partial rewiring to bring aging systems up to modern safety standards.",
    href: "/services/residential",
    featured: false,
  },
  {
    icon: Plug,
    title: "Outlet & Switch Services",
    description:
      "Install, repair, or replace outlets and switches throughout your home.",
    href: "/services/residential",
    featured: false,
  },
  {
    icon: ClipboardList,
    title: "Electrical Safety Inspections",
    description:
      "Comprehensive inspections to identify hazards before they become emergencies.",
    href: "/services/residential",
    featured: false,
  },
  {
    icon: Wrench,
    title: "Electrical Troubleshooting & Repair",
    description:
      "Fast diagnosis and repair of tripped breakers, flickering lights, and faults.",
    href: "/services/residential",
    featured: false,
  },
];

const COMMERCIAL_SERVICES: ServiceItem[] = [
  {
    icon: Lightbulb,
    title: "Commercial Lighting Solutions",
    description:
      "LED retrofits and smart controls that slash energy costs by up to 60%.",
    href: "/services/commercial",
    featured: true,
  },
  {
    icon: HardHat,
    title: "New Construction & Tenant Build-Outs",
    description:
      "Full electrical design and installation for new commercial spaces from the ground up.",
    href: "/services/commercial",
    featured: true,
  },
  {
    icon: Zap,
    title: "Commercial EV Charging Stations",
    description:
      "Fleet-ready Level 2 and DC fast chargers for offices, lots, and retail locations.",
    href: "/services/commercial",
    featured: true,
  },
  {
    icon: ShieldCheck,
    title: "Electrical Panel & Switchgear Upgrades",
    description:
      "Upgrade aging panels and switchgear to meet growing commercial power demands.",
    href: "/services/commercial",
    featured: true,
  },
  {
    icon: BatteryCharging,
    title: "Commercial Backup Generators",
    description:
      "Keep operations running during outages with industrial-grade standby generators.",
    href: "/services/commercial",
    featured: false,
  },
  {
    icon: Activity,
    title: "3-Phase Power & High Voltage Installation",
    description:
      "Reliable three-phase systems for heavy equipment and manufacturing facilities.",
    href: "/services/commercial",
    featured: false,
  },
  {
    icon: TrendingDown,
    title: "Energy Audits & Efficiency Consulting",
    description:
      "Identify waste and cut utility bills with a thorough commercial energy audit.",
    href: "/services/commercial",
    featured: false,
  },
  {
    icon: CalendarClock,
    title: "Electrical Maintenance Programs",
    description:
      "Scheduled preventive maintenance to minimize downtime and extend equipment life.",
    href: "/services/commercial",
    featured: false,
  },
  {
    icon: Network,
    title: "Low Voltage & Data Cabling",
    description:
      "Structured cabling, data runs, and low-voltage systems for modern workplaces.",
    href: "/services/commercial",
    featured: false,
  },
  {
    icon: Wrench,
    title: "Commercial Electrical Troubleshooting & Repair",
    description:
      "Rapid diagnosis and repair of electrical faults to minimize business downtime.",
    href: "/services/commercial",
    featured: false,
  },
];

const NAV_LINKS = [
  { href: "/memberships", label: "Memberships" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"residential" | "commercial">(
    "residential",
  );
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/electrician";
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function openServices() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setServicesOpen(true);
  }

  function scheduleClose() {
    closeTimer.current = setTimeout(() => {
      setServicesOpen(false);
      setActiveTab("residential");
    }, 150);
  }

  const transparent = isHome && !scrolled && !menuOpen;
  const isServicesActive = pathname.startsWith("/services");
  const activeServices =
    activeTab === "residential" ? RESIDENTIAL_SERVICES : COMMERCIAL_SERVICES;
  const activeFeatured = activeServices.filter((s) => s.featured);
  const activeRegular = activeServices.filter((s) => !s.featured);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        transparent
          ? "bg-transparent"
          : "bg-[#1C2B3A]/98 backdrop-blur-sm shadow-md"
      }`}
    >
      {/* ── Nav bar ── */}
      <div className="container-site">
        <div className="flex items-center justify-between h-18 py-4">
          {/* Logo */}
          <Link href="/electrician" className="flex items-center">
            <IrkLogo variant="light" className="h-9 w-auto" />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7">
            {/* Services trigger */}
            <button
              onMouseEnter={openServices}
              onMouseLeave={scheduleClose}
              className={`flex items-center gap-1 text-sm font-semibold tracking-wide transition-colors ${
                isServicesActive || servicesOpen
                  ? "text-[#08CA09]"
                  : "text-white/80 hover:text-white"
              }`}
            >
              Services
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
              />
            </button>

            {/* Other nav links */}
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold tracking-wide transition-colors ${
                  pathname === link.href
                    ? "text-[#08CA09]"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={`tel:${BUSINESS.phone}`}
              className="text-sm text-white/70 hover:text-white transition-colors font-medium"
            >
              {BUSINESS.phone}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs bg-[#08CA09] hover:bg-[#07A907] text-white font-bold rounded-md transition-colors"
            >
              Free Estimate
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* ── Full-width services dropdown ── */}
      {servicesOpen && (
        <div
          onMouseEnter={openServices}
          onMouseLeave={scheduleClose}
          className="hidden md:block absolute top-full left-0 right-0 bg-[#1C2B3A]/98 backdrop-blur-sm border-t border-white/10 shadow-2xl"
        >
          <div className="container-site py-6">
            {/* Tab switcher */}
            <div className="flex gap-2 mb-6">
              <button
                onClick={() => setActiveTab("residential")}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  activeTab === "residential"
                    ? "bg-[#08CA09]/10 text-[#08CA09] border border-[#08CA09]/25"
                    : "text-white/50 hover:text-white border border-transparent hover:border-white/10 hover:bg-white/5"
                }`}
              >
                <Home className="h-4 w-4" />
                Residential
              </button>
              <button
                onClick={() => setActiveTab("commercial")}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  activeTab === "commercial"
                    ? "bg-[#08CA09]/10 text-[#08CA09] border border-[#08CA09]/25"
                    : "text-white/50 hover:text-white border border-transparent hover:border-white/10 hover:bg-white/5"
                }`}
              >
                <Building2 className="h-4 w-4" />
                Commercial
              </button>
            </div>

            {/* Rows 1–2 — Featured cards */}
            <div className="grid grid-cols-3 gap-4 mb-5">
              {activeFeatured.map((card, index) => {
                const Icon = card.icon;
                const isHero = index === 0;
                return (
                  <Link
                    key={card.title}
                    href={card.href}
                    onClick={() => setServicesOpen(false)}
                    className={`flex items-start gap-4 p-4 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] hover:border-[#08CA09]/30 transition-all duration-200 group/card ${
                      isHero ? "col-span-3" : ""
                    }`}
                  >
                    {Icon && (
                      <div className={`flex items-center justify-center rounded-lg bg-[#08CA09]/10 shrink-0 mt-0.5 ${isHero ? "w-11 h-11" : "w-9 h-9"}`}>
                        <Icon className={`text-[#08CA09] ${isHero ? "h-5 w-5" : "h-4 w-4"}`} />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className={`text-white font-semibold leading-snug ${isHero ? "text-base" : "text-sm"}`}>
                          {card.title}
                        </p>
                        <ArrowRight className="h-3.5 w-3.5 text-white/20 group-hover/card:text-[#08CA09] group-hover/card:translate-x-0.5 transition-all shrink-0 mt-0.5" />
                      </div>
                      <p className={`text-white/45 leading-relaxed mt-1 ${isHero ? "text-sm" : "text-xs"}`}>
                        {card.description}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Row 2 — Service list (non-featured) */}
            <ul className="grid grid-cols-2 gap-2">
              {activeRegular.map((service) => {
                const Icon = service.icon;
                return (
                  <li key={service.title}>
                    <Link
                      href={service.href}
                      onClick={() => setServicesOpen(false)}
                      className="flex items-center justify-between gap-3 px-4 py-3 rounded-lg border border-white/[0.07] bg-white/[0.03] hover:bg-white/[0.09] hover:border-white/20 text-white/70 hover:text-white text-sm transition-all duration-200 hover:-translate-y-0.5 group/item"
                    >
                      <span className="flex items-center gap-2.5">
                        {Icon && <Icon className="h-4 w-4 text-white/30 group-hover/item:text-[#08CA09] transition-colors shrink-0" />}
                        {service.title}
                      </span>
                      <ChevronRight className="h-3.5 w-3.5 text-white/25 group-hover/item:text-[#08CA09] transition-colors shrink-0" />
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Bottom bar: view-all + emergency CTA */}
            <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
              <Link
                href={`/services/${activeTab}`}
                onClick={() => setServicesOpen(false)}
                className="inline-flex items-center gap-1.5 text-[#08CA09] text-sm font-semibold hover:gap-3 transition-all duration-200"
              >
                View all {activeTab} services
                <ArrowRight className="h-4 w-4" />
              </Link>

              {/* Emergency CTA */}
              <a
                href={`tel:${BUSINESS.phone}`}
                onClick={() => setServicesOpen(false)}
                className="flex items-center gap-3 px-5 py-2.5 rounded-lg bg-red-500/10 border border-red-500/25 hover:bg-red-500/20 hover:border-red-500/40 transition-all duration-200 group/emer"
              >
                <div className="flex items-center justify-center w-7 h-7 rounded-full bg-red-500/20">
                  <Phone className="h-3.5 w-3.5 text-red-400" />
                </div>
                <div className="text-left">
                  <p className="text-red-400 font-bold text-xs leading-none">
                    24/7 Emergency Service
                  </p>
                  <p className="text-white/60 text-xs mt-0.5">
                    {BUSINESS.phone}
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ── Mobile menu ── */}
      {menuOpen && (
        <div className="md:hidden bg-[#1C2B3A] border-t border-white/10 px-4 py-6 flex flex-col gap-4">
          <div>
            <button
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              className={`flex items-center justify-between w-full text-sm font-semibold py-1 transition-colors ${
                isServicesActive ? "text-[#08CA09]" : "text-white/80"
              }`}
            >
              Services
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${mobileServicesOpen ? "rotate-180" : ""}`}
              />
            </button>
            {mobileServicesOpen && (
              <div className="mt-3 pl-3 border-l border-white/10 flex flex-col gap-2">
                <Link
                  href="/services/residential"
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-semibold text-white/80 hover:text-white py-1 transition-colors"
                >
                  Residential Services
                </Link>
                <Link
                  href="/services/commercial"
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-semibold text-white/80 hover:text-white py-1 transition-colors"
                >
                  Commercial Services
                </Link>
              </div>
            )}
          </div>

          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`text-sm font-semibold py-1 transition-colors ${
                pathname === link.href ? "text-[#08CA09]" : "text-white/80"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-white/10 flex flex-col gap-3">
            <a
              href={`tel:${BUSINESS.phone}`}
              className="text-sm text-white/70 font-medium"
            >
              {BUSINESS.phone}
            </a>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs bg-[#08CA09] hover:bg-[#07A907] text-white font-bold rounded-md transition-colors"
            >
              Get a Free Estimate
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
