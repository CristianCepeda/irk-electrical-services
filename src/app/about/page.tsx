import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Tag, Clock, Award } from "lucide-react";
import { BUSINESS } from "@/lib/electrician/business";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about IRK Electrical Services — Orlando's trusted licensed electrician since 2005. Meet our team of licensed electricians serving the Greater Orlando Area.",
  openGraph: {
    title: `About Us | ${BUSINESS.name}`,
    description: "20+ years of electrical excellence across the greater Orlando area.",
  },
};

const STATS = [
  { value: "20+", label: "Years in Business" },
  { value: "3,500+", label: "Jobs Completed" },
  { value: "99%", label: "Customer Satisfaction" },
  { value: "5 Yrs", label: "Workmanship Warranty" },
];

const VALUES = [
  {
    icon: <ShieldCheck className="h-6 w-6" />,
    title: "Licensed & Insured",
    description:
      "Our team holds Florida Electrical Contractor licenses and every technician carries a valid Florida journeyman or apprentice license. Full liability and workers' comp insurance on every job.",
  },
  {
    icon: <Tag className="h-6 w-6" />,
    title: "Upfront Flat-Rate Pricing",
    description:
      "We quote you the full price before touching a wire. No hourly billing surprises, no after-the-fact add-ons. What we quote is what you pay.",
  },
  {
    icon: <Clock className="h-6 w-6" />,
    title: "Same-Day Availability",
    description:
      "Electrical issues don't keep a 9-to-5 schedule. We offer same-day appointments for urgent work and 24/7 emergency response for true safety hazards.",
  },
  {
    icon: <Award className="h-6 w-6" />,
    title: "5-Year Workmanship Warranty",
    description:
      "Every installation, every circuit, every panel — backed by our 5-year workmanship warranty. If something we installed fails due to our workmanship, we fix it free.",
  },
];

export default function AboutPage() {
  return (
    <main className="pt-18">
      <header className="bg-[#1C2B3A] py-16 md:py-20 text-center">
        <p className="section-label mb-3">Our Story</p>
        <h1 className="heading-lg text-white">About IRK Electrical Services</h1>
        <p className="mt-3 text-white/60 max-w-md mx-auto">
          Family-owned. Orlando-rooted. Powered by integrity since 2005.
        </p>
      </header>

      {/* Story section */}
      <section className="container-site py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <p className="section-label mb-4">Est. {BUSINESS.founded}</p>
            <h2 className="heading-md text-[#1C2B3A] mb-6">
              Decades of Experience, Modern Standards
            </h2>
            <div className="flex flex-col gap-4 text-[#6B7280] leading-relaxed">
              <p>
                IRK Electrical Services was founded in {BUSINESS.founded} with a simple
                mission: deliver safe, reliable electrical work with honest pricing and
                exceptional customer service. Based in Windermere, FL, we serve homeowners
                and businesses throughout the Greater Orlando Area.
              </p>
              <p>
                Over 20 years, IRK Electrical Services has completed more than 3,500 jobs
                across Orange, Seminole, and Osceola counties — from simple outlet
                replacements in residential neighborhoods to full commercial electrical
                fit-outs for businesses across Central Florida.
              </p>
              <p>
                Our business grows through referrals. More than 70% of our new clients
                come from existing customer recommendations — a number we&apos;re proud
                of and work hard every day to maintain. When you call IRK, you get our
                personal standard of work on every job, no exceptions.
              </p>
            </div>
          </div>
          <div className="relative h-[400px] md:h-[500px] rounded-md overflow-hidden">
            <Image
              src="/about_hero.jpg"
              alt="IRK Electrical Services team in Orlando"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-[#08CA09] py-12 md:py-16">
        <div className="container-site">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-display font-bold text-4xl md:text-5xl text-white mb-1">
                  {stat.value}
                </p>
                <p className="text-white/70 text-sm font-semibold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="bg-[#EEF2F7] py-16 md:py-20">
        <div className="container-site">
          <div className="text-center mb-12">
            <p className="section-label mb-3">Why IRK</p>
            <h2 className="heading-md text-[#1C2B3A]">Why Choose IRK Electrical Services?</h2>
            <p className="mt-4 text-[#6B7280] leading-relaxed max-w-2xl mx-auto">
              In the dynamic world of electrical services, where expertise, reliability, and customer satisfaction intersect, IRK Electrical Services stands as a beacon of excellence. Nestled in the heart of Orlando area, FL, our licensed and insured company brings light, power, and innovation to homes and businesses. With over a decade of experience, we&apos;ve built a reputation rooted in quality, trust, and unwavering commitment to our clients.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v) => (
              <div key={v.title} className="bg-white rounded-md p-7 flex flex-col gap-3 border border-[#E0E4EA]">
                <div className="text-[#08CA09]">{v.icon}</div>
                <h3 className="font-display font-bold text-[#1C2B3A] text-lg">{v.title}</h3>
                <p className="text-[#6B7280] text-sm leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="container-site py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative h-[400px] md:h-[500px] rounded-md overflow-hidden">
            <Image
              src="/about_team.jpg"
              alt="IRK Electrical Services team"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="section-label mb-4">The People Behind the Work</p>
            <h2 className="heading-md text-[#1C2B3A] mb-6">
              Ensuring Exceptional Service and Lasting Connections
            </h2>
            <p className="text-[#6B7280] leading-relaxed">
              At IRK Electrical Services, we pride ourselves on delivering top-notch service
              for any electrical need. Our family-oriented approach guarantees satisfaction
              from start to end, using premium materials and ensuring we meet your financial
              plans. Experience the IRK difference for dedicated, quality electrical solutions
              in Central Florida.
            </p>
          </div>
        </div>
      </section>

      <aside className="container-site py-12 text-center border-t border-[#E0E4EA]">
        <p className="text-[#6B7280] mb-4">
          Ready to work with a licensed team you can trust?
        </p>
        <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-[#08CA09] hover:bg-[#07A907] text-white font-bold rounded-md transition-colors">
          Get a Free Estimate
        </Link>
      </aside>
    </main>
  );
}
