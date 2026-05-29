"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, ArrowRight, ShieldCheck, Clock, Briefcase } from "lucide-react";
import { BUSINESS } from "@/lib/electrician/business";

const HERO_IMAGES = ["/hero_1.jpg", "/hero_2.jpg"];

const STATS = [
  { icon: <Clock className="h-5 w-5" />, value: "20+", label: "Years in Business" },
  { icon: <Briefcase className="h-5 w-5" />, value: "3,500+", label: "Jobs Completed" },
  { icon: <ShieldCheck className="h-5 w-5" />, value: "100%", label: "Licensed & Insured" },
];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((i) => (i + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        {HERO_IMAGES.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt="IRK Electrical Services electrician at work in Orlando"
            fill
            className={`object-cover transition-opacity duration-1000 ${i === activeIndex ? "opacity-100" : "opacity-0"}`}
            priority={i === 0}
            sizes="100vw"
          />
        ))}
        <div className="absolute inset-0 bg-[#1C2B3A]/80" />
        {/* Green accent bar at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#08CA09]" />
      </div>

      <div className="relative z-10 container-site w-full pt-28 pb-20">
        <div className="max-w-3xl">
          <p className="section-label mb-5">Orlando&apos;s Trusted Electricians</p>
          <h1 className="heading-xl text-white mb-6">
            Powering Homes &amp;
            <br />
            <span className="text-[#08CA09]">Businesses</span> Since 2005
          </h1>
          <p className="text-white/75 text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
            From panel upgrades to EV charger installations, IRK Electrical Services delivers
            safe, code-compliant electrical work across the Greater Orlando Area — backed by
            a 5-year workmanship warranty.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-14">
            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-[#08CA09] hover:bg-[#07A907] text-white font-bold rounded-md transition-colors">
              Get a Free Estimate
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={`tel:${BUSINESS.phone}`} className="btn-outline-light">
              <Phone className="h-4 w-4" />
              {BUSINESS.phone}
            </a>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#08CA09]/20 border border-[#08CA09]/30 rounded-md flex items-center justify-center text-[#08CA09]">
                  {stat.icon}
                </div>
                <div>
                  <p className="text-white font-display font-bold text-xl leading-none">{stat.value}</p>
                  <p className="text-white/60 text-xs mt-0.5">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 animate-bounce">
        <div className="w-px h-8 bg-white/30" />
        <div className="w-1.5 h-1.5 rounded-full bg-[#08CA09]" />
      </div>
    </section>
  );
}
