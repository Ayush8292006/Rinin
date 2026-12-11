"use client";

import React, { useState } from "react";
import { getWhatsAppUrl, socialConfig } from "@/config/social";

export default function WholesalePage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    businessType: "",
    productInterest: "",
    quantity: "",
    deliveryCity: "",
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "done" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    const res = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, type: "BULK" }),
    });
    if (res.ok) {
      setStatus("done");
      setForm({
        name: "",
        email: "",
        phone: "",
        businessType: "",
        productInterest: "",
        quantity: "",
        deliveryCity: "",
        message: "",
        website: "",
      });
    } else {
      setStatus("error");
    }
  };

  return (
    <div className="bg-ivory">
      {/* HERO */}
      <section className="relative w-full h-[52vh] min-h-[400px] rounded-b-[2rem] sm:rounded-b-[3rem] overflow-hidden bg-espresso shadow-espresso">
        <img
          src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1800&q=85"
          alt="Rinen Wholesale Hospitality Linen"
          className="absolute inset-0 w-full h-full object-cover rinen-photo-grade"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/30" />
        <div className="relative z-10 h-full max-w-7xl mx-auto px-5 sm:px-8 flex flex-col justify-end pb-12 sm:pb-16">
          <p className="text-white/85 text-xs uppercase tracking-[0.22em] font-semibold mb-2">
            Hospitality &amp; Trade
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl text-white leading-tight max-w-3xl">
            Wholesale &amp;{" "}
            <em className="italic font-normal text-sand">Hotel Supply.</em>
          </h1>
          <p className="text-white/85 text-sm sm:text-lg max-w-xl mt-3">
            Direct factory pricing, custom mattress depths, and monogramming for
            hotels, resorts, and interior studios.
          </p>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-16 px-5 sm:px-8 max-w-7xl mx-auto grid sm:grid-cols-3 gap-6">
        {[
          {
            num: "01",
            title: "Factory-Direct Pricing",
            desc: "Tiered bulk rates for 10+ rooms, resorts, and commercial properties.",
          },
          {
            num: "02",
            title: "Custom Sizing & Monograms",
            desc: "Tailored pocket depths, custom GSM weaves, and embroidered logos.",
          },
          {
            num: "03",
            title: "Scheduled Restocks",
            desc: "Predictable lead times and pan-India logistics via Shiprocket.",
          },
        ].map((b) => (
          <div
            key={b.num}
            className="rounded-2xl bg-sand-light/50 border border-espresso/10 p-6 shadow-rinen-sm"
          >
            <span className="text-xs font-mono text-gold">{b.num}</span>
            <h2 className="font-serif text-2xl text-espresso mt-1">
              {b.title}
            </h2>
            <p className="text-sm text-espresso/75 mt-2 leading-relaxed">
              {b.desc}
            </p>
          </div>
        ))}
      </section>

      {/* BULK QUOTE FORM */}
      <section className="pb-24 px-5 sm:px-8 max-w-4xl mx-auto">
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-sand-light/60 border border-espresso/10 p-6 sm:p-10 space-y-4 shadow-rinen-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
            <h2 className="font-serif text-3xl text-espresso">
              Request a Bulk Quote
            </h2>
            <a
              href={getWhatsAppUrl(socialConfig.whatsappBulkMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-full bg-espresso text-ivory text-xs uppercase tracking-[0.14em]"
            >
              WhatsApp Trade Desk
            </a>
          </div>

          {status === "done" && (
            <div className="p-4 rounded-2xl bg-ivory border border-gold text-sm text-espresso">
              Thank you. Your wholesale enquiry has been recorded.
            </div>
          )}
          {status === "error" && (
            <div className="p-4 rounded-2xl bg-terracotta/10 border border-terracotta text-sm text-terracotta">
              Please fill all required fields and try again.
            </div>
          )}

          <input
            type="text"
            name="website"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          <div className="grid sm:grid-cols-2 gap-4">
            <input
              required
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="rounded-full bg-ivory border border-espresso/20 px-5 py-3 text-sm"
            />
            <input
              required
              type="email"
              placeholder="Work Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="rounded-full bg-ivory border border-espresso/20 px-5 py-3 text-sm"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <input
              required
              placeholder="Phone / WhatsApp"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="rounded-full bg-ivory border border-espresso/20 px-5 py-3 text-sm"
            />
            <input
              placeholder="Delivery City"
              value={form.deliveryCity}
              onChange={(e) =>
                setForm({ ...form, deliveryCity: e.target.value })
              }
              className="rounded-full bg-ivory border border-espresso/20 px-5 py-3 text-sm"
            />
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <input
              placeholder="Business Type (Hotel, Resort)"
              value={form.businessType}
              onChange={(e) =>
                setForm({ ...form, businessType: e.target.value })
              }
              className="rounded-full bg-ivory border border-espresso/20 px-5 py-3 text-sm"
            />
            <input
              placeholder="Product Interest"
              value={form.productInterest}
              onChange={(e) =>
                setForm({ ...form, productInterest: e.target.value })
              }
              className="rounded-full bg-ivory border border-espresso/20 px-5 py-3 text-sm"
            />
            <input
              placeholder="Est. Quantity / Rooms"
              value={form.quantity}
              onChange={(e) => setForm({ ...form, quantity: e.target.value })}
              className="rounded-full bg-ivory border border-espresso/20 px-5 py-3 text-sm"
            />
          </div>

          <textarea
            required
            rows={4}
            placeholder="Share your room count, sizes, or timeline..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full rounded-3xl bg-ivory border border-espresso/20 px-5 py-4 text-sm"
          />

          <button
            type="submit"
            disabled={status === "submitting"}
            className="px-8 py-3.5 rounded-full bg-terracotta text-ivory text-xs uppercase tracking-[0.16em] hover:bg-terracotta-light transition-colors shadow-rinen-primary"
          >
            {status === "submitting" ? "Submitting..." : "Request Quote"}
          </button>
        </form>
      </section>
    </div>
  );
}
