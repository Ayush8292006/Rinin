import React from "react";
import Link from "next/link";

export interface SwatchCardProps {
  index: number;
  slug: string;
  name: string;
  categoryName: string;
  fabricType: string;
  gsm?: number | null;
  priceInr: number;
  compareAtInr?: number | null;
  image: string;
  inStock: boolean;
}

export function SwatchCard({
  index,
  slug,
  name,
  categoryName,
  fabricType,
  gsm,
  priceInr,
  compareAtInr,
  image,
  inStock,
}: SwatchCardProps) {
  return (
    <Link
      href={`/shop/${slug}`}
      className="swatch-card group block p-3 sm:p-4 relative"
    >
      {/* Stitched dashed inner border */}
      <div className="rounded-[18px] border border-dashed border-espresso/20 p-2.5 sm:p-3 h-full flex flex-col justify-between">
        <div>
          {/* Top row: Number pill & Hanging tag */}
          <div className="flex items-center justify-between mb-2.5">
            <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-ivory border border-gold/40 text-[10px] font-mono tracking-[0.15em] text-espresso">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-terracotta font-medium">
              {gsm ? `${gsm} GSM` : categoryName}
            </span>
          </div>

          {/* 4/5 Aspect Image */}
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-sand/30 mb-3.5">
            <img
              src={image}
              alt={name}
              loading="lazy"
              className="w-full h-full object-cover photo-grade transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {!inStock && (
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-espresso/85 text-ivory text-[10px] uppercase tracking-[0.16em]">
                Sold Out
              </span>
            )}
          </div>

          {/* Title & Fabric */}
          <p className="text-[10px] uppercase tracking-[0.18em] text-espresso/60 mb-1">
            {categoryName}
          </p>
          <h3 className="font-serif text-lg sm:text-xl text-espresso leading-snug group-hover:text-terracotta transition-colors">
            {name}
          </h3>
          <p className="text-xs text-espresso/65 mt-1 line-clamp-1">
            {fabricType}
          </p>
        </div>

        {/* Price */}
        <div className="mt-4 pt-3 border-t border-espresso/10 flex items-baseline justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-sm sm:text-base font-medium text-espresso tabular-nums">
              ₹{priceInr.toLocaleString("en-IN")}
            </span>
            {compareAtInr && compareAtInr > priceInr && (
              <span className="text-xs text-espresso/45 line-through tabular-nums">
                ₹{compareAtInr.toLocaleString("en-IN")}
              </span>
            )}
          </div>
          <span className="text-[11px] uppercase tracking-[0.14em] text-terracotta group-hover:translate-x-0.5 transition-transform">
            View
          </span>
        </div>
      </div>
    </Link>
  );
}
