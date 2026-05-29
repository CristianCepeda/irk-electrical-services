import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import type { MembershipPlan } from "@/lib/electrician/memberships-data";

interface MembershipCardProps {
  plan: MembershipPlan;
  billingCycle: "monthly" | "annual";
}

export function MembershipCard({ plan, billingCycle }: MembershipCardProps) {
  const price = billingCycle === "monthly" ? plan.monthlyPrice : plan.annualPrice;
  const perLabel = billingCycle === "monthly" ? "/mo" : "/yr";
  const annualSavings = plan.monthlyPrice * 12 - plan.annualPrice;

  return (
    <div
      className={`relative flex flex-col rounded-xl border-2 transition-all duration-200 overflow-hidden ${
        plan.featured
          ? "border-[#08CA09] shadow-xl shadow-[#08CA09]/10 scale-[1.02]"
          : "border-[#E0E4EA] hover:border-[#08CA09]/40 shadow-sm hover:shadow-md"
      } bg-white`}
    >
      {/* Tier color top bar */}
      <div className="h-1.5 w-full" style={{ backgroundColor: plan.tierColor }} />

      {/* Badge */}
      {plan.badge && (
        <div
          className="absolute top-5 right-5 text-xs font-bold px-3 py-1 rounded-full text-white"
          style={{ backgroundColor: plan.tierColor }}
        >
          {plan.badge}
        </div>
      )}

      <div className="p-7 flex flex-col gap-6 flex-1">
        {/* Header */}
        <div>
          <h3 className="font-display font-bold text-[#1C2B3A] text-xl mb-1">
            {plan.name}
          </h3>
          <p className="text-[#6B7280] text-sm">{plan.tagline}</p>
        </div>

        {/* Price */}
        <div>
          <div className="flex items-end gap-1">
            <span className="font-display font-bold text-[#1C2B3A] text-4xl">
              ${price}
            </span>
            <span className="text-[#6B7280] text-sm mb-1.5">{perLabel}</span>
          </div>
          {billingCycle === "annual" && annualSavings > 0 && (
            <p className="text-xs font-semibold mt-1" style={{ color: plan.tierColor }}>
              Save ${annualSavings}/year vs monthly
            </p>
          )}
          {billingCycle === "monthly" && (
            <p className="text-xs text-[#6B7280] mt-1">
              or ${plan.annualPrice}/yr — save ${annualSavings}
            </p>
          )}
        </div>

        {/* Features */}
        <ul className="flex flex-col gap-3 flex-1">
          {plan.includes.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-[#374151]">
              <span
                className="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${plan.tierColor}18` }}
              >
                <Check className="h-3 w-3" style={{ color: plan.tierColor }} />
              </span>
              {item}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Link
          href="/contact"
          className={`mt-auto inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-bold transition-all duration-200 ${
            plan.featured
              ? "bg-[#08CA09] text-white hover:bg-[#07A907]"
              : "bg-[#1C2B3A] text-white hover:bg-[#08CA09]"
          }`}
        >
          Get Started <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
