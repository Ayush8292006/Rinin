"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SlidersHorizontal, X } from "lucide-react";

interface MobileFilterDrawerProps {
  categories: { id: string; name: string; slug: string }[];
  activeCategory: string;
  priceFilter: string;
  gsmFilter: string;
  inStockOnly: boolean;
  totalCount: number;
}

export function MobileFilterDrawer({
  categories,
  activeCategory,
  priceFilter,
  gsmFilter,
  inStockOnly,
  totalCount,
}: MobileFilterDrawerProps) {
  const [open, setOpen] = useState(false);

  const buildUrl = (overrides: Record<string, string | undefined>) => {
    const merged: Record<string, string> = {};
    if (activeCategory) merged.category = activeCategory;
    if (priceFilter) merged.price = priceFilter;
    if (gsmFilter) merged.gsm = gsmFilter;
    if (inStockOnly) merged.inStock = "1";

    for (const [k, v] of Object.entries(overrides)) {
      if (!v) delete merged[k];
      else merged[k] = v;
    }
    const qs = new URLSearchParams(merged).toString();
    return qs ? `/shop?${qs}` : "/shop";
  };

  return (
    <div className="lg:hidden mb-4">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="w-full py-3 px-5 rounded-full bg-espresso text-ivory text-xs uppercase tracking-[0.16em] flex items-center justify-between shadow-rinen-sm"
      >
        <span className="inline-flex items-center gap-2.5">
          <SlidersHorizontal className="w-4 h-4 text-gold" />
          Filters
        </span>
        <span className="text-ivory/75">{totalCount} pieces</span>
      </button>

      {open && (
        <div className="fixed inset-0 z-[80] flex">
          <div
            className="fixed inset-0 bg-espresso/50 backdrop-blur-[2px]"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative w-80 max-w-[85vw] bg-ivory text-espresso h-full p-6 overflow-y-auto z-10 shadow-espresso space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-espresso/10">
              <h2 className="font-serif text-2xl">Filters</h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close filters"
                className="w-9 h-9 rounded-full bg-sand-light flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Categories */}
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-espresso/60 font-semibold mb-2.5">
                Category
              </p>
              <div className="flex flex-wrap gap-2">
                <Link
                  href={buildUrl({ category: undefined })}
                  onClick={() => setOpen(false)}
                  className={`px-3.5 py-1.5 rounded-full text-xs ${
                    !activeCategory
                      ? "bg-espresso text-ivory"
                      : "bg-sand-light text-espresso"
                  }`}
                >
                  All
                </Link>
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={buildUrl({ category: cat.slug })}
                    onClick={() => setOpen(false)}
                    className={`px-3.5 py-1.5 rounded-full text-xs ${
                      activeCategory === cat.slug
                        ? "bg-espresso text-ivory"
                        : "bg-sand-light text-espresso"
                    }`}
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Price */}
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-espresso/60 font-semibold mb-2.5">
                Price Range
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { key: "under-2500", label: "Under ₹2,500" },
                  { key: "2500-6000", label: "₹2,500–₹6,000" },
                  { key: "above-6000", label: "Above ₹6,000" },
                ].map((p) => (
                  <Link
                    key={p.key}
                    href={buildUrl({
                      price: priceFilter === p.key ? undefined : p.key,
                    })}
                    onClick={() => setOpen(false)}
                    className={`px-3.5 py-1.5 rounded-full text-xs ${
                      priceFilter === p.key
                        ? "bg-terracotta text-ivory"
                        : "bg-sand-light text-espresso"
                    }`}
                  >
                    {p.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* GSM */}
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-espresso/60 font-semibold mb-2.5">
                Fabric Weight
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { key: "light", label: "≤ 190 GSM" },
                  { key: "medium", label: "191–260 GSM" },
                  { key: "heavy", label: "261+ GSM" },
                ].map((g) => (
                  <Link
                    key={g.key}
                    href={buildUrl({
                      gsm: gsmFilter === g.key ? undefined : g.key,
                    })}
                    onClick={() => setOpen(false)}
                    className={`px-3.5 py-1.5 rounded-full text-xs ${
                      gsmFilter === g.key
                        ? "bg-terracotta text-ivory"
                        : "bg-sand-light text-espresso"
                    }`}
                  >
                    {g.label}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/shop"
              onClick={() => setOpen(false)}
              className="block w-full text-center py-3 rounded-full border border-espresso/25 text-xs uppercase tracking-[0.14em]"
            >
              Clear All
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
