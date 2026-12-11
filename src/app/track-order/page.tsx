"use client";

import React, { useState } from "react";

interface TrackResult {
  orderNumber: string;
  status: string;
  paymentStatus: string;
  totalInr: number;
  awbCode: string | null;
  courierName: string | null;
  trackingUrl: string | null;
  createdAt: string;
}

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [contact, setContact] = useState("");
  const [result, setResult] = useState<TrackResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      const res = await fetch(
        `/api/orders/track?orderNumber=${encodeURIComponent(orderNumber)}&contact=${encodeURIComponent(contact)}`
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Order not found");
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Lookup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-ivory">
      {/* FULL-BLEED HERO */}
      <section className="relative w-full h-[46vh] min-h-[360px] rounded-b-[2rem] sm:rounded-b-[3rem] overflow-hidden bg-espresso shadow-espresso">
        <img
          src="https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1800&q=85"
          alt="Track your Rinen order"
          className="absolute inset-0 w-full h-full object-cover rinen-photo-grade"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/30" />
        <div className="relative z-10 h-full max-w-xl mx-auto px-5 sm:px-8 flex flex-col justify-end pb-12">
          <p className="text-white/85 text-xs uppercase tracking-[0.22em] font-semibold mb-2">
            Order Status
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl text-white leading-tight">
            Track My{" "}
            <em className="italic font-normal text-sand">Order.</em>
          </h1>
        </div>
      </section>

      <div className="py-16 sm:py-24 px-5 sm:px-8 max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Shipping Timeline & Support */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-terracotta font-semibold">
                Delivery Milestones
              </p>
              <h2 className="font-serif text-3xl text-espresso mt-1">
                From our looms to your door
              </h2>
            </div>

            <div className="space-y-4">
              {[
                {
                  step: "01",
                  title: "Order Confirmed",
                  desc: "Verified via Razorpay and queued for quality inspection.",
                },
                {
                  step: "02",
                  title: "Dispatched via Shiprocket",
                  desc: "AWB tracking number generated within 24–48 business hours.",
                },
                {
                  step: "03",
                  title: "Delivered",
                  desc: "Insured pan-India delivery in 3–6 business days.",
                },
              ].map((s) => (
                <div
                  key={s.step}
                  className="rounded-2xl bg-sand-light/50 border border-espresso/10 p-5 flex gap-4"
                >
                  <span className="text-xs font-mono text-gold pt-0.5">
                    {s.step}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg text-espresso">
                      {s.title}
                    </h3>
                    <p className="text-xs text-espresso/75 mt-0.5">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Lookup Form & Result */}
          <div className="lg:col-span-7 space-y-6">
            <form
              onSubmit={handleTrack}
              className="rounded-3xl bg-sand-light/60 border border-espresso/10 p-6 sm:p-8 space-y-4 shadow-rinen-sm"
            >
              <h2 className="font-serif text-2xl text-espresso">
                Enter Order Details
              </h2>
              <input
                required
                placeholder="Order Number (e.g. RN-2026-1001)"
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
                className="w-full rounded-full bg-ivory border border-espresso/20 px-5 py-3.5 text-sm focus:outline-none focus:border-terracotta"
              />
              <input
                required
                placeholder="Email or Phone Number"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className="w-full rounded-full bg-ivory border border-espresso/20 px-5 py-3.5 text-sm focus:outline-none focus:border-terracotta"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-full bg-terracotta text-ivory text-xs uppercase tracking-[0.16em] hover:bg-terracotta-light transition-colors shadow-rinen-primary"
              >
                {loading ? "Checking..." : "Track Order"}
              </button>
            </form>

            {error && (
              <div className="p-4 rounded-2xl bg-terracotta/10 border border-terracotta text-terracotta text-sm">
                {error}
              </div>
            )}

            {result && (
              <div className="rounded-3xl bg-ivory border border-gold/40 p-6 sm:p-8 space-y-3 text-sm shadow-rinen-sm">
                <p className="text-xs uppercase tracking-[0.18em] text-terracotta font-semibold">
                  Live Status
                </p>
                <p className="text-lg font-serif text-espresso">
                  Order <strong className="font-mono">{result.orderNumber}</strong>
                </p>
                <p>
                  Status: <strong>{result.status}</strong> · Payment:{" "}
                  <strong>{result.paymentStatus}</strong>
                </p>
                <p>
                  Total:{" "}
                  <strong>₹{result.totalInr.toLocaleString("en-IN")}</strong>
                </p>
                {result.awbCode && (
                  <p>
                    Courier: {result.courierName} · AWB:{" "}
                    <strong className="font-mono">{result.awbCode}</strong>
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
