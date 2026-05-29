import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { membershipPlans } from "@/lib/electrician/memberships-data";

export function MembershipsTeaser() {
  return (
    <section className="bg-[#1C2B3A] py-20 md:py-24">
      <div className="container-site">
        <div className="text-center mb-12">
          <p className="section-label mb-3">Membership Plans</p>
          <h2 className="heading-md text-white">Protect Your Home Year-Round</h2>
          <p className="text-white/60 mt-3 max-w-lg mx-auto">
            Join an IRK Electrical membership and get annual inspections, priority
            scheduling, and real savings on every service call.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {membershipPlans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-xl bg-white/5 border transition-all duration-200 overflow-hidden ${
                plan.featured
                  ? "border-[#08CA09] ring-1 ring-[#08CA09]/30"
                  : "border-white/10 hover:border-white/25"
              }`}
            >
              <div className="h-1 w-full" style={{ backgroundColor: plan.tierColor }} />

              {plan.badge && (
                <span
                  className="absolute top-4 right-4 text-xs font-bold px-2.5 py-1 rounded-full text-white"
                  style={{ backgroundColor: plan.tierColor }}
                >
                  {plan.badge}
                </span>
              )}

              <div className="p-6 flex flex-col gap-4">
                <div>
                  <h3 className="font-display font-bold text-white text-lg">{plan.name}</h3>
                  <p className="text-white/50 text-sm mt-0.5">{plan.tagline}</p>
                </div>

                <div className="flex items-end gap-1">
                  <span className="font-display font-bold text-white text-3xl">
                    ${plan.monthlyPrice}
                  </span>
                  <span className="text-white/50 text-sm mb-1">/mo</span>
                </div>

                <ul className="flex flex-col gap-2">
                  {plan.includes.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-white/70">
                      <Check
                        className="h-4 w-4 shrink-0 mt-0.5"
                        style={{ color: plan.tierColor }}
                      />
                      {item}
                    </li>
                  ))}
                  {plan.includes.length > 3 && (
                    <li className="text-xs text-white/40 pl-6">
                      +{plan.includes.length - 3} more included
                    </li>
                  )}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/memberships" className="inline-flex items-center gap-2 px-6 py-3 bg-[#08CA09] hover:bg-[#07A907] text-white font-bold rounded-md transition-colors">
            View All Plans <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
