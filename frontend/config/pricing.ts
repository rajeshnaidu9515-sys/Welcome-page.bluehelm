export interface PricingPlan {
  id: string;
  name: string;
  badge?: string;
  popular?: boolean;
  monthlyPrice: number;
  annualPricePerMonth: number;
  description: string;
  features: string[];
  ctaLabel: string;
  ctaType: "checkout" | "contact";
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter Exposure",
    monthlyPrice: 249,
    annualPricePerMonth: 199,
    description: "Essential external attack surface discovery and breach monitoring for emerging tech teams.",
    features: [
      "Up to 2 corporate domains monitored",
      "Scout EASM asset discovery",
      "Leaked credential detection",
      "Weekly threat summary digest",
      "Community support",
    ],
    ctaLabel: "Select Starter",
    ctaType: "checkout",
  },
  {
    id: "pro",
    name: "Professional Security",
    popular: true,
    badge: "Most Popular",
    monthlyPrice: 699,
    annualPricePerMonth: 549,
    description: "Complete dark web threat intelligence, stealer log tracking, and real-time alerts.",
    features: [
      "Up to 10 corporate domains monitored",
      "Continuous Scout EASM asset discovery",
      "Infostealer log and cookie intelligence",
      "Hacker forum and underground market monitoring",
      "Daily telemetry & automated webhook alerts",
      "Priority 24/7 security engineer support",
    ],
    ctaLabel: "Get Started with Pro",
    ctaType: "checkout",
  },
  {
    id: "enterprise",
    name: "Enterprise Defense",
    monthlyPrice: 1899,
    annualPricePerMonth: 1499,
    description: "Full-scale Core SIEM correlation, supply chain intelligence, and dedicated analyst triage.",
    features: [
      "Unlimited domain and subsidiary tracking",
      "Core SIEM event correlation & rule engine",
      "Third-party vendor supply chain risk scoring",
      "Ransomware group leakage early warning",
      "Custom REST API ingestion & SLA guarantees",
      "Dedicated Technical Account Manager",
    ],
    ctaLabel: "Contact Enterprise Sales",
    ctaType: "contact",
  },
];
