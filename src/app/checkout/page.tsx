"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ShieldCheck, Truck, Loader2, Lock } from "lucide-react";
import { useCart } from "@/context/CartContext";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotalInr, shippingInr, totalInr, clearCart } = useCart();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [pinStatus, setPinStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const checkPin = async (pin: string) => {
    if (!/^\d{6}$/.test(pin)) {
      setPinStatus(null);
      return;
    }
    try {
      const res = await fetch(`/api/shipping/serviceability?pincode=${pin}`);
      const data = await res.json();
      setPinStatus(
        data.serviceable
          ? `Serviceable · Est. ${data.estimatedDays}`
          : data.message || "Not serviceable"
      );
    } catch {
      setPinStatus(null);
    }
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/checkout/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: form,
          items: items.map((i) => ({
            variantId: i.variantId,
            quantity: i.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Checkout failed");

      // Test-mode fallback when Razorpay keys are not yet configured
      if (data.mocked || !data.keyId) {
        const verifyRes = await fetch("/api/checkout/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orderNumber: data.orderNumber,
            razorpayOrderId: data.razorpayOrderId,
            razorpayPaymentId: `pay_test_${Date.now()}`,
            razorpaySignature: "test_signature_valid",
          }),
        });
        const verifyData = await verifyRes.json();
        if (!verifyRes.ok) {
          throw new Error(verifyData.error || "Verification failed");
        }
        clearCart();
        router.push(`/order/${data.orderNumber}`);
        return;
      }

      // Load Razorpay Checkout script dynamically
      if (!window.Razorpay) {
        await new Promise<void>((resolve, reject) => {
          const script = document.createElement("script");
          script.src = "https://checkout.razorpay.com/v1/checkout.js";
          script.onload = () => resolve();
          script.onerror = () => reject(new Error("Failed to load Razorpay"));
          document.body.appendChild(script);
        });
      }

      const rzp = new window.Razorpay!({
        key: data.keyId,
        amount: data.amountPaise,
        currency: "INR",
        name: "RINEN",
        description: `Order ${data.orderNumber}`,
        order_id: data.razorpayOrderId,
        prefill: {
          name: form.name,
          email: form.email,
          contact: form.phone,
        },
        theme: { color: "#884C42" },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          const verifyRes = await fetch("/api/checkout/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              orderNumber: data.orderNumber,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            }),
          });
          if (verifyRes.ok) {
            clearCart();
            router.push(`/order/${data.orderNumber}`);
          } else {
            setError("Payment verification failed. Please contact support.");
          }
        },
      });
      rzp.open();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="pt-36 pb-24 px-5 max-w-xl mx-auto text-center space-y-4">
        <h1 className="font-serif text-4xl text-espresso">
          Your bag is empty
        </h1>
        <p className="text-sm text-espresso/70">
          Add linen pieces to your bag before proceeding to checkout.
        </p>
        <Link
          href="/shop"
          className="inline-block px-7 py-3.5 rounded-full bg-terracotta text-ivory text-xs uppercase tracking-[0.16em]"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28 sm:pt-36 pb-24 px-5 sm:px-8 max-w-6xl mx-auto">
      {/* Header & Stepper */}
      <div className="pb-8 mb-10 border-b border-espresso/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta font-semibold">
            Secure Guest Checkout
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-espresso mt-2">
            Shipping &amp; Payment
          </h1>
        </div>
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.14em] text-espresso/60">
          <span className="text-espresso font-semibold">01 Details</span>
          <span>/</span>
          <span>02 Payment</span>
          <span>/</span>
          <span>03 Confirmed</span>
        </div>
      </div>

      <form onSubmit={handleCheckout} className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-6">
          {error && (
            <div className="p-4 rounded-2xl bg-terracotta/10 border border-terracotta text-terracotta text-sm">
              {error}
            </div>
          )}

          <div className="rounded-3xl bg-sand-light/50 border border-espresso/10 p-6 sm:p-8 space-y-4 shadow-rinen-sm">
            <h2 className="font-serif text-2xl text-espresso">
              Contact &amp; Delivery Address
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                required
                placeholder="Full Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="rounded-full bg-ivory border border-espresso/20 px-5 py-3.5 text-sm focus:outline-none focus:border-terracotta"
              />
              <input
                required
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="rounded-full bg-ivory border border-espresso/20 px-5 py-3.5 text-sm focus:outline-none focus:border-terracotta"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                required
                placeholder="Phone Number (10 digits)"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="rounded-full bg-ivory border border-espresso/20 px-5 py-3.5 text-sm focus:outline-none focus:border-terracotta"
              />
              <div>
                <input
                  required
                  placeholder="PIN Code (6 digits)"
                  maxLength={6}
                  value={form.pincode}
                  onChange={(e) => {
                    setForm({ ...form, pincode: e.target.value });
                    checkPin(e.target.value);
                  }}
                  className="w-full rounded-full bg-ivory border border-espresso/20 px-5 py-3.5 text-sm focus:outline-none focus:border-terracotta"
                />
                {pinStatus && (
                  <p className="text-xs text-terracotta mt-1.5 px-2 flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5" /> {pinStatus}
                  </p>
                )}
              </div>
            </div>
            <input
              required
              placeholder="Street Address, Apartment / House No."
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full rounded-full bg-ivory border border-espresso/20 px-5 py-3.5 text-sm focus:outline-none focus:border-terracotta"
            />
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                required
                placeholder="City"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="rounded-full bg-ivory border border-espresso/20 px-5 py-3.5 text-sm focus:outline-none focus:border-terracotta"
              />
              <input
                required
                placeholder="State"
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
                className="rounded-full bg-ivory border border-espresso/20 px-5 py-3.5 text-sm focus:outline-none focus:border-terracotta"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-3xl bg-sand-light/70 border border-espresso/10 p-6 sm:p-8 space-y-5 sticky top-28 shadow-rinen-sm">
            <h2 className="font-serif text-2xl text-espresso">Order Summary</h2>
            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {items.map((item) => (
                <div
                  key={item.variantId}
                  className="flex items-center justify-between text-sm gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={item.image}
                      alt={item.productName}
                      className="w-12 h-14 object-cover rounded-xl rinen-photo-grade shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-medium text-espresso truncate">
                        {item.productName} × {item.quantity}
                      </p>
                      <p className="text-xs text-espresso/60 truncate">
                        {item.variantName}
                      </p>
                    </div>
                  </div>
                  <span className="tabular-nums shrink-0 font-medium">
                    ₹{(item.priceInr * item.quantity).toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-espresso/10 space-y-2 text-sm">
              <div className="flex justify-between text-espresso/75">
                <span>Subtotal</span>
                <span className="tabular-nums">
                  ₹{subtotalInr.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between text-espresso/75">
                <span>Shipping</span>
                <span className="tabular-nums">
                  {shippingInr === 0 ? "Complimentary" : `₹${shippingInr}`}
                </span>
              </div>
              <div className="flex justify-between font-medium text-lg pt-3 border-t border-espresso/10">
                <span>Total</span>
                <span className="tabular-nums">
                  ₹{totalInr.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-full bg-terracotta text-ivory text-xs uppercase tracking-[0.16em] hover:bg-terracotta-light disabled:opacity-50 transition-colors inline-flex items-center justify-center gap-2 shadow-rinen-primary"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Processing...
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5" /> Pay ₹
                  {totalInr.toLocaleString("en-IN")}
                </>
              )}
            </button>

            <p className="text-[11px] text-espresso/65 flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-terracotta" />
              Secured by Razorpay · UPI, Cards &amp; NetBanking
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
