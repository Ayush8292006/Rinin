import React from "react";
import Link from "next/link";
import { faqs } from "@/data/stats";
import { HomeClientMotion } from "@/components/HomeClientMotion";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers on linen care, GSM weights, shipping timelines, returns, and wholesale orders at Rinen.",
};

const extendedFaqs = [
  ...faqs,
  {
    q: "What is the difference between 180 GSM and 260+ GSM linen?",
    a: "180 GSM is ideal for breathable year-round bedsheets and duvet covers. 260 GSM waffle weave is designed for high-absorbency bath towels, while 280–320 GSM is used for heavyweight cushions and quilts.",
  },
  {
    q: "How can I track my order after checkout?",
    a: "Visit our Track Order page and enter your Order Number (e.g. RN-2026-1001) along with your email or phone number to see live Shiprocket AWB status.",
  },
  {
    q: "Do you accept returns or exchanges?",
    a: "Unused, unwashed linen in original packaging may be returned within 7 days of delivery. Refunds are processed via Razorpay to your original payment method.",
  },
];

export default function FaqPage() {
  return (
    <>
      <HomeClientMotion />
      {/* FULL-BLEED HERO */}
      <section className="relative w-full h-[46vh] min-h-[360px] rounded-b-[2rem] sm:rounded-b-[3rem] overflow-hidden bg-espresso shadow-espresso">
        <img
          src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1800&q=85"
          alt="Rinen Linen Care and FAQ"
          className="absolute inset-0 w-full h-full object-cover rinen-photo-grade"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/30" />
        <div className="relative z-10 h-full max-w-4xl mx-auto px-5 sm:px-8 flex flex-col justify-end pb-12">
          <p className="text-white/85 text-xs uppercase tracking-[0.22em] font-semibold mb-2">
            Help &amp; Care
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl text-white leading-tight">
            Frequently Asked{" "}
            <em className="italic font-normal text-sand">Questions.</em>
          </h1>
        </div>
      </section>

      <div className="py-16 sm:py-24 px-5 sm:px-8 max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky Editorial Image Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="rounded-3xl aspect-[4/5] overflow-hidden bg-sand-light shadow-rinen-md">
              <img
                src="https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1000&q=85"
                alt="Pure flax linen care"
                className="w-full h-full object-cover rinen-photo-grade"
              />
            </div>
            <div className="rounded-2xl bg-sand-light/60 border border-espresso/10 p-6">
              <p className="text-[11px] uppercase tracking-[0.2em] text-terracotta font-semibold">
                Care Tip
              </p>
              <p className="text-sm text-espresso/80 mt-1.5 leading-relaxed">
                Pure flax softens naturally with every wash. Always use mild
                liquid detergent and line dry in shade.
              </p>
            </div>
          </div>

          {/* Right FAQ Cards */}
          <div className="lg:col-span-7 gsap-stagger-grid space-y-4">
            {extendedFaqs.map((item, idx) => (
              <div
                key={item.q}
                className="gsap-stagger-card rounded-2xl bg-sand-light/50 border border-espresso/10 p-6 sm:p-7 shadow-rinen-sm hover:shadow-rinen-md transition-shadow"
              >
                <span className="text-xs font-mono text-gold">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h2 className="font-serif text-xl sm:text-2xl text-espresso mt-1">
                  {item.q}
                </h2>
                <p className="text-sm sm:text-base text-espresso/75 mt-2 leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 rounded-3xl bg-espresso text-ivory p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-serif text-2xl">Still have a question?</h3>
            <p className="text-sm text-ivory/75 mt-1">
              Our team responds within 1 business day.
            </p>
          </div>
          <Link
            href="/contact"
            className="px-6 py-3 rounded-full bg-terracotta text-ivory text-xs uppercase tracking-[0.16em] hover:bg-terracotta-light transition-colors shrink-0"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </>
  );
}
