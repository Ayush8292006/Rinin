"use client";

import React, { useState } from "react";
import { siteConfig } from "@/data/site";
import { getWhatsAppUrl, socialConfig } from "@/config/social";

export default function ContactPage() {
  const [type, setType] = useState<"CONTACT" | "BULK">("BULK");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    businessType: "",
    productInterest: "",
    quantity: "",
    deliveryCity: "",
    message: "",
    website: "", // honeypot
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
      body: JSON.stringify({ ...form, type }),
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
      {/* FULL-BLEED HERO WITH BACKGROUND IMAGE & CONTENT ON TOP */}
      <section className="relative w-full h-[54vh] min-h-[420px] rounded-b-[2rem] sm:rounded-b-[3rem] overflow-hidden bg-espresso shadow-espresso">
        <img
          src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1800&q=85"
          alt="Rinen Wholesale and Hotel Linen Supply"
          className="absolute inset-0 w-full h-full object-cover rinen-photo-grade"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/30" />
        <div className="relative z-10 h-full max-w-7xl mx-auto px-5 sm:px-8 flex flex-col justify-end pb-12 sm:pb-16">
          <p className="text-white/85 text-xs uppercase tracking-[0.22em] font-semibold mb-3">
            Wholesale &amp; Contact
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl text-white leading-tight max-w-3xl">
            Hotel &amp; Bulk{" "}
            <em className="italic font-normal text-sand">Linen Supply.</em>
          </h1>
          <p className="text-white/85 text-sm sm:text-lg max-w-xl mt-3 leading-relaxed">
            Direct factory pricing, custom sizing, and reliable pan-India
            dispatch for hotels, resorts, and interior studios.
          </p>
        </div>
      </section>

      {/* FORM & CONTACT DETAILS */}
      <div className="py-16 sm:py-24 px-5 sm:px-8 max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-sand-light/60 border border-espresso/10 p-7 space-y-4 text-sm shadow-rinen-sm">
              <h2 className="font-serif text-2xl text-espresso">
                Direct Contact
              </h2>
              <p className="text-espresso/80">{siteConfig.address.line1}</p>
              <p className="text-espresso/80">
                {siteConfig.address.city}, {siteConfig.address.state}{" "}
                {siteConfig.address.pincode}
              </p>
              <p className="pt-2 font-medium text-espresso">
                {siteConfig.phone}
              </p>
              <p className="text-espresso/80">{siteConfig.email}</p>
              <p className="text-xs text-espresso/60">{siteConfig.hours}</p>
              <div className="pt-3 flex flex-wrap gap-3">
                <a
                  href={getWhatsAppUrl(socialConfig.whatsappBulkMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-full bg-espresso text-ivory text-xs uppercase tracking-[0.14em] hover:bg-terracotta transition-colors"
                >
                  WhatsApp Sales
                </a>
                <a
                  href={siteConfig.address.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-full border border-espresso/25 text-xs uppercase tracking-[0.14em] hover:bg-sand/40 transition-colors"
                >
                  Open Map
                </a>
              </div>
            </div>
          </div>

          <div id="bulk" className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-sand-light/50 border border-espresso/10 p-6 sm:p-8 space-y-4 shadow-rinen-sm"
            >
              <div className="flex gap-2 mb-2">
                {(["BULK", "CONTACT"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setType(t)}
                    className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.14em] transition-colors ${
                      type === t
                        ? "bg-espresso text-ivory"
                        : "bg-ivory border border-espresso/20 text-espresso"
                    }`}
                  >
                    {t === "BULK" ? "Wholesale / Bulk Quote" : "General Enquiry"}
                  </button>
                ))}
              </div>

              {status === "done" && (
                <div className="p-4 rounded-2xl bg-ivory border border-gold text-sm text-espresso">
                  Thank you. Your enquiry has been received and our team will
                  respond shortly.
                </div>
              )}
              {status === "error" && (
                <div className="p-4 rounded-2xl bg-terracotta/10 border border-terracotta text-sm text-terracotta">
                  Please check all required fields and try again.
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
                  placeholder="Email Address"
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

              {type === "BULK" && (
                <div className="grid sm:grid-cols-3 gap-4">
                  <input
                    placeholder="Business Type (Hotel, Studio)"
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
                    onChange={(e) =>
                      setForm({ ...form, quantity: e.target.value })
                    }
                    className="rounded-full bg-ivory border border-espresso/20 px-5 py-3 text-sm"
                  />
                </div>
              )}

              <textarea
                required
                rows={4}
                placeholder="Tell us about your requirements..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-3xl bg-ivory border border-espresso/20 px-5 py-4 text-sm"
              />

              <button
                type="submit"
                disabled={status === "submitting"}
                className="px-8 py-3.5 rounded-full bg-terracotta text-ivory text-xs uppercase tracking-[0.16em] hover:bg-terracotta-light transition-colors shadow-rinen-primary"
              >
                {status === "submitting" ? "Sending..." : "Submit Enquiry"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
