"use client";

import React from "react";
import Link from "next/link";
import { Plus, Minus, Trash2, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const {
    items,
    updateQuantity,
    removeItem,
    subtotalInr,
    shippingInr,
    totalInr,
  } = useCart();

  return (
    <div className="pt-28 sm:pt-36 pb-24 px-5 sm:px-8 max-w-6xl mx-auto">
      <p className="text-[11px] uppercase tracking-[0.24em] text-gold">
        Your Selection
      </p>
      <h1 className="font-serif text-4xl sm:text-5xl text-espresso mt-2 mb-10">
        Linen Bag
      </h1>

      {items.length === 0 ? (
        <div className="panel-rounded bg-sand-light/60 border border-espresso/10 p-12 text-center">
          <p className="font-serif text-2xl text-espresso mb-2">
            Your bag is currently empty
          </p>
          <p className="text-sm text-espresso/70 mb-6">
            Discover our stonewashed flax bedsheets, waffle bath towels, and
            hand-tufted quilts.
          </p>
          <Link
            href="/shop"
            className="inline-block px-7 py-3.5 rounded-full bg-terracotta text-ivory text-xs uppercase tracking-[0.16em]"
          >
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-4">
            {items.map((item) => (
              <div
                key={item.variantId}
                className="panel-rounded bg-sand-light/50 border border-espresso/10 p-4 sm:p-5 flex gap-4 sm:gap-6 items-center"
              >
                <img
                  src={item.image}
                  alt={item.productName}
                  className="w-24 h-28 object-cover rounded-2xl photo-grade shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/shop/${item.slug}`}
                    className="font-serif text-xl text-espresso hover:text-terracotta"
                  >
                    {item.productName}
                  </Link>
                  <p className="text-xs text-espresso/65 mt-0.5">
                    {item.variantName} · SKU: {item.sku}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
                    <div className="inline-flex items-center rounded-full border border-espresso/20 bg-ivory">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.variantId, item.quantity - 1)
                        }
                        aria-label="Decrease quantity"
                        className="w-9 h-9 flex items-center justify-center"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-sm tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.variantId, item.quantity + 1)
                        }
                        aria-label="Increase quantity"
                        className="w-9 h-9 flex items-center justify-center"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-medium tabular-nums">
                        ₹
                        {(item.priceInr * item.quantity).toLocaleString(
                          "en-IN"
                        )}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeItem(item.variantId)}
                        aria-label="Remove item"
                        className="text-espresso/45 hover:text-terracotta p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4">
            <div className="panel-rounded bg-sand-light/70 border border-espresso/10 p-6 space-y-4 sticky top-24">
              <h2 className="font-serif text-2xl text-espresso">Summary</h2>
              <div className="space-y-2 text-sm">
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
                <div className="flex justify-between font-medium text-base pt-3 border-t border-espresso/10">
                  <span>Total</span>
                  <span className="tabular-nums">
                    ₹{totalInr.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
              <Link
                href="/checkout"
                className="w-full py-4 rounded-full bg-terracotta text-ivory text-xs uppercase tracking-[0.16em] hover:bg-terracotta-light transition-colors inline-flex items-center justify-center gap-2"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
