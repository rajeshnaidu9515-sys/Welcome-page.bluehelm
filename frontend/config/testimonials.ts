// TODO: Replace sample placeholder testimonials below with approved customer quotes.

export interface TestimonialItem {
  id: string;
  quote: string;
  authorPlaceholder: string;
  rolePlaceholder: string;
  organizationPlaceholder: string;
  isSample: true;
}

export const TESTIMONIALS_CONFIG: {
  sampleNotice: string;
  items: TestimonialItem[];
} = {
  sampleNotice: "Sample Content — Placeholder Testimonials (TODO: replace with verified customer quotes)",
  items: [
    {
      id: "sample-1",
      quote:
        "\"Sample quote: Surfacing stealer logs and leaked employee credentials before attackers act reduced our external response window from days to minutes.\"",
      authorPlaceholder: "Sample Security Lead",
      rolePlaceholder: "VP of Security Operations",
      organizationPlaceholder: "Placeholder Enterprise FinTech",
      isSample: true,
    },
    {
      id: "sample-2",
      quote:
        "\"Sample quote: Pairing Scout EASM asset context with Core SIEM correlation and dark web monitoring gave our SOC a single source of truth.\"",
      authorPlaceholder: "Sample SOC Director",
      rolePlaceholder: "Head of Threat Intelligence",
      organizationPlaceholder: "Placeholder Cloud SaaS Co.",
      isSample: true,
    },
    {
      id: "sample-3",
      quote:
        "\"Sample quote: Having third-party exposure visibility alongside ransomware leak monitoring helped our team prioritize vendor outreach quickly.\"",
      authorPlaceholder: "Sample Risk Architect",
      rolePlaceholder: "Director of Third-Party Risk",
      organizationPlaceholder: "Placeholder Global Logistics",
      isSample: true,
    },
  ],
};
