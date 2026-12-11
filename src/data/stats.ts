// [PLACEHOLDER] Replace with confirmed, verified figures from Rinen
export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  note: string;
}

export const atelierStats: StatItem[] = [
  {
    id: "thread-count",
    value: 180,
    suffix: " GSM",
    label: "Signature flax weight",
    note: "Pre-washed for immediate drape",
  },
  {
    id: "hospitality",
    value: 45,
    suffix: "+",
    label: "Boutique properties supplied (Placeholder)",
    note: "Across India",
  },
  {
    id: "craft-hours",
    value: 100,
    suffix: "%",
    label: "Long-staple European & Indian flax",
    note: "OEKO-TEX Standard 100 (Placeholder)",
  },
];

export const trustCredentials: string[] = [
  "100% Pure Flax Linen",
  "Pre-Washed & Breathable",
  "Retail & Hospitality Supply",
  "Made in India",
];

export const testimonials = [
  {
    id: "t1",
    quote:
      "The 180 GSM stonewashed sheets softened further after the first wash and hold their drape through humid coastal summers.",
    author: "A. Mehta (Placeholder)",
    role: "Homeowner, Mumbai",
  },
  {
    id: "t2",
    quote:
      "Consistent weave, reliable restocks, and custom sizing for our 28-key heritage property.",
    author: "R. Rathore (Placeholder)",
    role: "General Manager, Heritage Stay, Udaipur",
  },
];

export const faqs = [
  {
    q: "How do I care for pure flax linen?",
    a: "Machine wash cold or lukewarm on a gentle cycle with mild liquid detergent. Avoid bleach and fabric softeners. Line dry in shade or tumble dry low.",
  },
  {
    q: "Do you supply custom sizes for hotels and resorts?",
    a: "Yes. Our hospitality desk fulfils custom mattress depths, monogramming, and bulk pack orders with dedicated lead times.",
  },
  {
    q: "What is the dispatch timeline for retail orders?",
    a: "In-stock retail orders ship within 24–48 business hours via Shiprocket, with live AWB tracking.",
  },
];
