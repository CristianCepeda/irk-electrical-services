"use client";

import { useState } from "react";
import Link from "next/link";
import { ShieldCheck, Phone, ArrowRight } from "lucide-react";
import { membershipPlans } from "@/lib/electrician/memberships-data";
import { MembershipCard } from "@/components/electrician/memberships/MembershipCard";
import { BUSINESS } from "@/lib/electrician/business";

const FAQS = [
  {
    q: "Can I cancel my membership anytime?",
    a: "Yes. Monthly plans can be cancelled at any time with no penalty. Annual plans are non-refundable but remain active through the end of the paid year.",
  },
  {
    q: "When does my first inspection get scheduled?",
    a: "We'll reach out within 5 business days of signing up to schedule your first inspection at a time that works for you.",
  },
  {
    q: "Do discounts apply to parts and materials?",
    a: "Discounts apply to labor. Parts and materials are billed at cost with no markup — we never inflate material prices.",
  },
  {
    q: "What counts as an emergency service visit?",
    a: "Any electrical issue that poses an immediate safety risk — loss of power to critical circuits, sparking outlets, tripped breakers that won't reset, or suspected wiring hazards. VIP members jump to the front of our emergency dispatch queue.",
  },
  {
    q: "Can I upgrade my plan later?",
    a: "Absolutely. You can upgrade at any time and we'll prorate the difference. Downgrades take effect at your next billing cycle.",
  },
];

export default function MembershipsPage() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");

  return (
    <main className="pt-18">
      {/* Hero */}
      <header className="bg-[#1C2B3A] py-16 md:py-20 text-center">
        <p className="section-label mb-3">Membership Plans</p>
        <h1 className="heading-lg text-white">Protect Your Home Year-Round</h1>
        <p className="mt-3 text-white/60 max-w-lg mx-auto">
          Save on electrical services, skip dispatch fees, and get priority scheduling
          with an IRK Electrical membership plan.
        </p>

        {/* Billing toggle */}
        <div className="mt-8 inline-flex items-center bg-white/10 rounded-full p-1 gap-1">
          <button
            onClick={() => setBilling("monthly")}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
              billing === "monthly"
                ? "bg-[#08CA09] text-white"
                : "text-white/70 hover:text-white"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBilling("annual")}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
              billing === "annual"
                ? "bg-[#08CA09] text-white"
                : "text-white/70 hover:text-white"
            }`}
          >
            Annual
            <span className="ml-1.5 text-xs bg-white/20 rounded-full px-2 py-0.5">
              Save up to $209
            </span>
          </button>
        </div>
      </header>

      {/* Plans */}
      <section className="container-site py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {membershipPlans.map((plan) => (
            <MembershipCard key={plan.id} plan={plan} billingCycle={billing} />
          ))}
        </div>

        <p className="text-center text-[#6B7280] text-sm mt-8">
          All plans include a satisfaction guarantee. Questions?{" "}
          <a href={`tel:${BUSINESS.phone}`} className="text-[#08CA09] font-semibold hover:underline">
            Call us at {BUSINESS.phone}
          </a>
        </p>
      </section>

      {/* What's included summary */}
      <section className="bg-[#EEF2F7] py-16 md:py-20">
        <div className="container-site">
          <div className="text-center mb-12">
            <p className="section-label mb-3">Why Join</p>
            <h2 className="heading-md text-[#1C2B3A]">More Than Just a Discount</h2>
            <p className="text-[#6B7280] mt-3 max-w-lg mx-auto">
              Members get proactive care that catches problems before they become expensive emergencies.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                icon: <ShieldCheck className="h-6 w-6" />,
                title: "Annual Inspections",
                body: "Catch wiring hazards, overloaded circuits, and code issues before they become costly emergencies or insurance claims.",
              },
              {
                icon: <Phone className="h-6 w-6" />,
                title: "Priority Scheduling",
                body: "Members skip the standard queue. Whether it's routine maintenance or an urgent repair, you're always moved to the front.",
              },
              {
                icon: <ArrowRight className="h-6 w-6" />,
                title: "Real Savings",
                body: "With discounts on labor and waived dispatch fees, most members recoup the annual cost on a single service call.",
              },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-xl p-7 border border-[#E0E4EA]">
                <div className="w-11 h-11 bg-[#08CA09]/15 rounded-md flex items-center justify-center text-[#08CA09] mb-4">
                  {item.icon}
                </div>
                <h3 className="font-display font-bold text-[#1C2B3A] text-lg mb-2">{item.title}</h3>
                <p className="text-[#6B7280] text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-site py-16 md:py-20">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <p className="section-label mb-3">FAQ</p>
            <h2 className="heading-md text-[#1C2B3A]">Common Questions</h2>
          </div>

          <div className="flex flex-col divide-y divide-[#E0E4EA]">
            {FAQS.map((faq) => (
              <div key={faq.q} className="py-5">
                <p className="font-display font-bold text-[#1C2B3A] mb-2">{faq.q}</p>
                <p className="text-[#6B7280] text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <aside className="bg-[#1C2B3A] py-14 text-center">
        <div className="container-site">
          <h2 className="heading-md text-white mb-3">Ready to Join?</h2>
          <p className="text-white/60 mb-6 max-w-md mx-auto">
            Sign up online or call us and we&apos;ll get your first inspection scheduled within the week.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-[#08CA09] hover:bg-[#07A907] text-white font-bold rounded-md transition-colors">
              Sign Up Now <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={`tel:${BUSINESS.phone}`} className="btn-outline-light">
              <Phone className="h-4 w-4" />
              {BUSINESS.phone}
            </a>
          </div>
        </div>
      </aside>
    </main>
  );
}
