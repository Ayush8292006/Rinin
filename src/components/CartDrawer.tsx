"use client";

import React from "react";
import Link from "next/link";
import { X, Plus, Minus, Trash2, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { siteConfig } from "@/data/site";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    subtotalInr,
    shippingInr,
    totalInr,
  } = useCart();

  if (!isOpen) return null;

  const remainingForFree = Math.max(
    0,
    siteConfig.freeShippingThresholdInr - subtotalInr
  );

  return (
    <div className="fixed inset-0 z-[80] flex justify-end">
      <div
        className="fixed inset-0 bg-espresso/45 backdrop-blur-[2px]"
        onClick={closeCart}
        aria-hidden="true"
      />
      <aside
        aria-label="Shopping Bag"
        className="relative w-full max-w-md bg-ivory text-espresso h-full flex flex-col shadow-espresso z-10 animate-in slide-in-from-right duration-300"
      >
        <div className="px-6 py-5 border-b border-espresso/10 flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-gold">
              Your Selection
            </p>
            <h2 className="font-serif text-2xl text-espresso">Linen Bag</h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close bag"
            className="w-11 h-11 rounded-full hover:bg-sand/40 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free shipping progress */}
        <div className="px-6 py-3 bg-sand-light/70 border-b border-espresso/10 text-xs text-espresso/80">
          {remainingForFree === 0 ? (
            <span>Complimentary insured shipping unlocked.</span>
          ) : (
            <span>
              Add{" "}
              <strong className="font-medium text-terracotta">
                ₹{remainingForFree.toLocaleString("en-IN")}
              </strong>{" "}
              more for complimentary shipping.
            </span>
          )}
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="font-serif text-2xl text-espresso mb-2">
                Your bag is empty
              </p>
              <p className="text-sm text-espresso/65 mb-6 max-w-xs">
                Explore stonewashed flax bedsheets, waffle bath towels, and
                hand-tufted quilts.
              </p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="px-6 py-3 rounded-full bg-terracotta text-ivory text-xs uppercase tracking-[0.16em]"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.variantId}
                className="flex gap-4 p-3 rounded-2xl bg-sand-light/50 border border-espresso/10"
              >
                <img
                  src={item.image}
                  alt={item.productName}
                  className="w-20 h-24 object-cover rounded-xl photo-grade shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/shop/${item.slug}`}
                        onClick={closeCart}
                        className="font-serif text-base text-espresso leading-tight hover:text-terracotta"
                      >
                        {item.productName}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeItem(item.variantId)}
                        aria-label={`Remove ${item.productName}`}
                        className="text-espresso/45 hover:text-terracotta p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-espresso/65 mt-0.5">
                      {item.variantName}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center rounded-full border border-espresso/20 bg-ivory">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.variantId, item.quantity - 1)
                        }
                        aria-label="Decrease quantity"
                        className="w-8 h-8 flex items-center justify-center"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 text-xs tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.variantId, item.quantity + 1)
                        }
                        aria-label="Increase quantity"
                        className="w-8 h-8 flex items-center justify-center"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="text-sm font-medium tabular-nums">
                      ₹{(item.priceInr * item.quantity).toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-espresso/10 bg-sand-light/40 space-y-4">
            <div className="space-y-1.5 text-sm">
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
              <div className="flex justify-between font-medium text-base pt-2 border-t border-espresso/10">
                <span>Total</span>
                <span className="tabular-nums">
                  ₹{totalInr.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/cart"
                onClick={closeCart}
                className="py-3.5 rounded-full border border-espresso/25 text-center text-xs uppercase tracking-[0.14em] hover:bg-sand/40 transition-colors"
              >
                View Bag
              </Link>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="py-3.5 rounded-full bg-terracotta text-ivory text-center text-xs uppercase tracking-[0.14em] hover:bg-terracotta-light transition-colors inline-flex items-center justify-center gap-1.5"
              >
                Checkout <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
