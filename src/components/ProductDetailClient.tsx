"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Minus, ShoppingBag, Zap, Check } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface Variant {
  id: string;
  sku: string;
  name: string;
  size: string;
  color: string;
  packSize: string;
  priceInr: number;
  compareAtInr: number | null;
  stock: number;
}

interface ProductDetailClientProps {
  productId: string;
  slug: string;
  productName: string;
  image: string;
  variants: Variant[];
}

export function ProductDetailClient({
  productId,
  slug,
  productName,
  image,
  variants,
}: ProductDetailClientProps) {
  const router = useRouter();
  const { addItem } = useCart();
  const [selectedId, setSelectedId] = useState(variants[0]?.id || "");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const selected = variants.find((v) => v.id === selectedId) || variants[0];
  const inStock = selected && selected.stock > 0;

  const handleAdd = (goToCheckout = false) => {
    if (!selected || !inStock) return;
    addItem({
      variantId: selected.id,
      productId,
      slug,
      productName,
      variantName: selected.name,
      sku: selected.sku,
      priceInr: selected.priceInr,
      quantity,
      image,
      maxStock: selected.stock,
    });
    if (goToCheckout) {
      router.push("/checkout");
    } else {
      setAdded(true);
      setTimeout(() => setAdded(false), 1800);
    }
  };

  return (
    <div className="space-y-6">
      {/* Price */}
      {selected && (
        <div className="flex items-baseline gap-3">
          <span className="font-serif text-3xl text-espresso tabular-nums">
            ₹{selected.priceInr.toLocaleString("en-IN")}
          </span>
          {selected.compareAtInr && selected.compareAtInr > selected.priceInr && (
            <span className="text-base text-espresso/45 line-through tabular-nums">
              ₹{selected.compareAtInr.toLocaleString("en-IN")}
            </span>
          )}
          <span className="text-xs text-espresso/60">Incl. of all taxes</span>
        </div>
      )}

      {/* Variant Selector */}
      <div>
        <p className="text-xs uppercase tracking-[0.18em] text-espresso/70 mb-2.5">
          Select Variant ({selected?.name})
        </p>
        <div className="flex flex-wrap gap-2.5">
          {variants.map((v) => {
            const active = v.id === selected?.id;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => {
                  setSelectedId(v.id);
                  setQuantity(1);
                }}
                className={`px-4 py-2.5 rounded-full text-xs border transition-colors ${
                  active
                    ? "bg-espresso text-ivory border-espresso"
                    : "bg-sand-light/60 text-espresso border-espresso/20 hover:border-terracotta"
                }`}
              >
                {v.name} {v.stock === 0 ? "(Sold Out)" : ""}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stock & SKU */}
      {selected && (
        <div className="flex items-center gap-4 text-xs text-espresso/70">
          <span>
            Status:{" "}
            <strong
              className={
                selected.stock > 0 ? "text-espresso" : "text-terracotta"
              }
            >
              {selected.stock > 5
                ? "In Stock"
                : selected.stock > 0
                  ? `Only ${selected.stock} left`
                  : "Out of Stock"}
            </strong>
          </span>
          <span>SKU: {selected.sku}</span>
        </div>
      )}

      {/* Quantity & Actions */}
      <div className="flex flex-wrap items-center gap-3 pt-2">
        <div className="inline-flex items-center rounded-full border border-espresso/25 bg-ivory">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="w-11 h-11 flex items-center justify-center"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="px-3 text-sm tabular-nums">{quantity}</span>
          <button
            type="button"
            onClick={() =>
              setQuantity((q) => Math.min(selected?.stock || 1, q + 1))
            }
            aria-label="Increase quantity"
            className="w-11 h-11 flex items-center justify-center"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        <button
          type="button"
          disabled={!inStock}
          onClick={() => handleAdd(false)}
          className="flex-1 min-w-[160px] py-3.5 px-6 rounded-full bg-terracotta text-ivory text-xs uppercase tracking-[0.16em] hover:bg-terracotta-light disabled:opacity-45 transition-colors inline-flex items-center justify-center gap-2"
        >
          {added ? (
            <>
              <Check className="w-4 h-4" /> Added to Bag
            </>
          ) : (
            <>
              <ShoppingBag className="w-4 h-4" /> Add to Bag
            </>
          )}
        </button>

        <button
          type="button"
          disabled={!inStock}
          onClick={() => handleAdd(true)}
          className="py-3.5 px-6 rounded-full border border-espresso text-espresso text-xs uppercase tracking-[0.16em] hover:bg-espresso hover:text-ivory disabled:opacity-45 transition-colors inline-flex items-center justify-center gap-2"
        >
          <Zap className="w-4 h-4" /> Buy Now
        </button>
      </div>

      {/* Sticky Mobile Add-to-Cart Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-ivory/95 backdrop-blur-md border-t border-espresso/15 px-4 py-3 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs text-espresso/65 truncate max-w-[160px]">
            {selected?.name}
          </p>
          <p className="font-medium text-sm tabular-nums">
            ₹{selected?.priceInr.toLocaleString("en-IN")}
          </p>
        </div>
        <button
          type="button"
          disabled={!inStock}
          onClick={() => handleAdd(false)}
          className="px-6 py-3 rounded-full bg-terracotta text-ivory text-xs uppercase tracking-[0.14em] disabled:opacity-45"
        >
          {inStock ? "Add to Bag" : "Sold Out"}
        </button>
      </div>
    </div>
  );
}
