import { ShieldCheck, Tag, Clock, Award } from "lucide-react";

const BADGES = [
  {
    icon: <ShieldCheck className="h-8 w-8" />,
    title: "Licensed & Insured",
    description:
      "FL Electrical Lic. #EC13005123. Full general liability and workers' compensation insurance on every job.",
  },
  {
    icon: <Tag className="h-8 w-8" />,
    title: "Upfront Pricing",
    description:
      "You'll know the full cost before any work begins. No surprise fees, no hourly billing games — just a clear, flat-rate estimate.",
  },
  {
    icon: <Clock className="h-8 w-8" />,
    title: "Same-Day Availability",
    description:
      "For urgent electrical issues, we offer same-day and next-day appointments. Emergency service available 24/7 for safety hazards.",
  },
  {
    icon: <Award className="h-8 w-8" />,
    title: "5-Year Workmanship Warranty",
    description:
      "All IRK Electrical Services installations are backed by our industry-leading 5-year workmanship warranty — no fine print.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-[#1C2B3A] py-20 md:py-24">
      <div className="container-site">
        <div className="text-center mb-12">
          <p className="section-label mb-3">Why IRK</p>
          <h2 className="heading-md text-white">The IRK Difference</h2>
          <p className="text-white/60 mt-3 max-w-lg mx-auto">
            Orlando has plenty of electricians. Here&apos;s why homeowners and businesses
            keep calling us back.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BADGES.map((badge) => (
            <div
              key={badge.title}
              className="bg-white/5 border border-white/10 rounded-md p-7 flex flex-col gap-4 hover:border-[#08CA09]/40 transition-colors"
            >
              <div className="text-[#08CA09]">{badge.icon}</div>
              <div>
                <h3 className="font-display font-bold text-white text-lg mb-2">{badge.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{badge.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
