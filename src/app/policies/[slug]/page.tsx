import React from "react";
import { notFound } from "next/navigation";
import { siteConfig } from "@/data/site";

const policies: Record<
  string,
  { title: string; updated: string; sections: { heading: string; body: string }[] }
> = {
  privacy: {
    title: "Privacy Policy (Template)",
    updated: "December 2026",
    sections: [
      {
        heading: "1. Information We Collect",
        body: `${siteConfig.legalName} collects your name, email, phone number, and shipping address solely to process orders, arrange Shiprocket delivery, and respond to hospitality enquiries.`,
      },
      {
        heading: "2. Payments & Security",
        body: "All online payments are processed securely through Razorpay. We never store raw card or UPI credentials on our servers.",
      },
    ],
  },
  terms: {
    title: "Terms of Service (Template)",
    updated: "December 2026",
    sections: [
      {
        heading: "1. Retail & Bulk Orders",
        body: "All retail orders are subject to stock availability. Hospitality and bulk orders are governed by separate proforma invoices.",
      },
      {
        heading: "2. Pricing",
        body: `Prices are listed in Indian Rupees (INR) and are inclusive of applicable GST.`,
      },
    ],
  },
  shipping: {
    title: "Shipping Policy (Template)",
    updated: "December 2026",
    sections: [
      {
        heading: "1. Dispatch & Delivery",
        body: "In-stock retail orders are dispatched within 24–48 business hours via Shiprocket. Standard delivery takes 3–6 business days depending on your PIN code.",
      },
      {
        heading: "2. Shipping Charges",
        body: `Complimentary shipping on orders above ₹${siteConfig.freeShippingThresholdInr.toLocaleString("en-IN")}. A flat ₹${siteConfig.flatShippingInr} fee applies below this threshold.`,
      },
    ],
  },
  refund: {
    title: "Cancellation & Refund Policy (Template)",
    updated: "December 2026",
    sections: [
      {
        heading: "1. Cancellations",
        body: "Orders may be cancelled prior to dispatch. Once shipped, standard return terms apply.",
      },
      {
        heading: "2. Returns & Refunds",
        body: "Unused, unwashed linen in original packaging may be returned within 7 days of delivery. Approved refunds are processed via Razorpay to the original payment method within 5–7 business days.",
      },
    ],
  },
};

export default async function PolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const policy = policies[slug];
  if (!policy) notFound();

  return (
    <div className="pt-28 sm:pt-36 pb-24 px-5 sm:px-8 max-w-3xl mx-auto space-y-8">
      <div>
        <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
          Policy · Updated {policy.updated}
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-espresso mt-2">
          {policy.title}
        </h1>
      </div>
      <div className="space-y-6">
        {policy.sections.map((s) => (
          <section key={s.heading} className="space-y-2">
            <h2 className="font-serif text-2xl text-espresso">{s.heading}</h2>
            <p className="text-sm text-espresso/80 leading-relaxed">{s.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
