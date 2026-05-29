export interface MembershipPlan {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  tierColor: string;
  featured: boolean;
  badge?: string;
  includes: string[];
}

export const membershipPlans: MembershipPlan[] = [
  {
    id: "essential",
    name: "Essential Plan",
    tagline: "Entry-level peace of mind",
    monthlyPrice: 19,
    annualPrice: 129,
    tierColor: "#16A34A",
    featured: false,
    includes: [
      "Annual electrical safety inspection",
      "Priority scheduling (non-emergency)",
      "5–10% discount on repairs",
      "Maintenance reminder system",
    ],
  },
  {
    id: "protection",
    name: "Protection Plan",
    tagline: "Best value — our most popular plan",
    monthlyPrice: 29,
    annualPrice: 249,
    tierColor: "#08CA09",
    featured: true,
    badge: "Best Value ⭐",
    includes: [
      "Annual full-home electrical inspection",
      "No service call / dispatch fee ($79–$149 value)",
      "10–15% discount on all services",
      "Priority scheduling (faster than Essential)",
      "Extended workmanship warranty",
    ],
  },
  {
    id: "vip",
    name: "VIP Home Protection",
    tagline: "Premium coverage for Orlando's finest homes",
    monthlyPrice: 59,
    annualPrice: 499,
    tierColor: "#065F46",
    featured: false,
    includes: [
      "2 full inspections per year",
      "FREE emergency service visit",
      "15–20% discount on all repairs",
      "Priority emergency response (front of line)",
      "Annual panel + surge protection check",
      "Lifetime workmanship warranty (select services)",
    ],
  },
];
