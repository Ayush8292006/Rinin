import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { HomeClientMotion } from "@/components/HomeClientMotion";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop Collection",
  description:
    "Browse Rinen's pure Indian flax bedsheets, waffle bath linen, duvets, hand-tufted quilts, pillows, cushions, and table linen.",
};

interface ShopPageProps {
  searchParams: Promise<{
    category?: string;
    q?: string;
    sort?: string;
    price?: string;
    gsm?: string;
    inStock?: string;
  }>;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams;
  const activeCategory = params.category || "";
  const query = (params.q || "").trim();
  const sort = params.sort || "featured";
  const priceFilter = params.price || "";
  const gsmFilter = params.gsm || "";
  const inStockOnly = params.inStock === "1";

  const categories = await prisma.category.findMany({
    where: { published: true },
    orderBy: { sortOrder: "asc" },
  });

  const products = await prisma.product.findMany({
    where: {
      published: true,
      ...(activeCategory ? { category: { slug: activeCategory } } : {}),
      ...(query
        ? {
            OR: [
              { name: { contains: query } },
              { description: { contains: query } },
              { fabricType: { contains: query } },
            ],
          }
        : {}),
    },
    include: {
      category: true,
      variants: { orderBy: { priceInr: "asc" } },
    },
    orderBy:
      sort === "newest"
        ? { createdAt: "desc" }
        : [{ featured: "desc" }, { createdAt: "desc" }],
  });

  const filtered = products.filter((p) => {
    const minPrice = p.variants[0]?.priceInr ?? 0;
    if (priceFilter === "under-2500" && minPrice >= 2500) return false;
    if (priceFilter === "2500-6000" && (minPrice < 2500 || minPrice > 6000))
      return false;
    if (priceFilter === "above-6000" && minPrice <= 6000) return false;

    if (gsmFilter === "light" && (p.gsm ?? 0) > 190) return false;
    if (gsmFilter === "medium" && ((p.gsm ?? 0) < 191 || (p.gsm ?? 0) > 260))
      return false;
    if (gsmFilter === "heavy" && (p.gsm ?? 0) < 261) return false;

    if (inStockOnly && !p.variants.some((v) => v.stock > 0)) return false;
    return true;
  });

  const sortedProducts = [...filtered].sort((a, b) => {
    const priceA = a.variants[0]?.priceInr ?? 0;
    const priceB = b.variants[0]?.priceInr ?? 0;
    if (sort === "price-asc") return priceA - priceB;
    if (sort === "price-desc") return priceB - priceA;
    return 0;
  });

  const activeCategoryObj = categories.find((c) => c.slug === activeCategory);

  const buildUrl = (overrides: Record<string, string | undefined>) => {
    const merged: Record<string, string> = {};
    if (activeCategory) merged.category = activeCategory;
    if (query) merged.q = query;
    if (sort && sort !== "featured") merged.sort = sort;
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

  const hasActiveFilters = Boolean(
    activeCategory || query || priceFilter || gsmFilter || inStockOnly
  );

  return (
    <>
      <HomeClientMotion />
      <div className="pt-28 sm:pt-36 pb-24 px-5 sm:px-8 max-w-7xl mx-auto">
      {/* Top Editorial Banner */}
      <div className="pb-10 mb-10 border-b border-espresso/10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta font-semibold">
            The Linen Atelier / Catalog
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl text-espresso mt-2 leading-tight">
            {activeCategoryObj ? activeCategoryObj.name : "All Room Linen"}
          </h1>
          <p className="text-sm sm:text-base text-espresso/75 mt-3 leading-relaxed">
            {activeCategoryObj
              ? activeCategoryObj.description
              : "Stonewashed 180 GSM bedsheets, waffle bath linen, and hand-tufted quilts crafted in small batches."}
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="text-espresso/60">
            Showing <strong className="text-espresso">{sortedProducts.length}</strong>{" "}
            {sortedProducts.length === 1 ? "piece" : "pieces"}
          </span>
          {hasActiveFilters && (
            <Link
              href="/shop"
              className="px-3.5 py-1.5 rounded-full border border-terracotta text-terracotta hover:bg-terracotta hover:text-ivory transition-colors"
            >
              Clear All
            </Link>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-10 items-start">
        {/* LEFT SIDEBAR FILTERS (Collapsible on Mobile, Sticky on Desktop) */}
        <aside className="lg:col-span-3 lg:sticky lg:top-28">
          <details className="lg:hidden rounded-2xl bg-sand-light/60 border border-espresso/10 p-4 mb-2">
            <summary className="text-xs uppercase tracking-[0.18em] font-semibold text-espresso cursor-pointer">
              Filter by Category, Price &amp; GSM
            </summary>
            <div className="mt-4 space-y-4">
              <div className="flex flex-wrap gap-2">
                <Link
                  href={buildUrl({ category: undefined })}
                  className={`px-3 py-1.5 rounded-full text-xs ${
                    !activeCategory ? "bg-espresso text-ivory" : "bg-ivory text-espresso"
                  }`}
                >
                  All
                </Link>
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={buildUrl({ category: cat.slug })}
                    className={`px-3 py-1.5 rounded-full text-xs ${
                      activeCategory === cat.slug
                        ? "bg-espresso text-ivory"
                        : "bg-ivory text-espresso"
                    }`}
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { key: "under-2500", label: "Under ₹2,500" },
                  { key: "2500-6000", label: "₹2,500–₹6,000" },
                  { key: "above-6000", label: "Above ₹6,000" },
                ].map((p) => (
                  <Link
                    key={p.key}
                    href={buildUrl({ price: priceFilter === p.key ? undefined : p.key })}
                    className={`px-3 py-1.5 rounded-full text-xs ${
                      priceFilter === p.key ? "bg-terracotta text-ivory" : "bg-ivory text-espresso"
                    }`}
                  >
                    {p.label}
                  </Link>
                ))}
              </div>
            </div>
          </details>

          <div className="hidden lg:block space-y-7">
          {/* Categories */}
          <div>
            <h2 className="text-[11px] uppercase tracking-[0.2em] text-espresso/60 font-semibold mb-3">
              Category
            </h2>
            <ul className="space-y-1.5 text-sm">
              <li>
                <Link
                  href={buildUrl({ category: undefined })}
                  className={`block px-3.5 py-2 rounded-xl transition-colors ${
                    !activeCategory
                      ? "bg-espresso text-ivory font-medium"
                      : "text-espresso/80 hover:bg-sand-light/70"
                  }`}
                >
                  All Room Linen
                </Link>
              </li>
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={buildUrl({ category: cat.slug })}
                    className={`block px-3.5 py-2 rounded-xl transition-colors ${
                      activeCategory === cat.slug
                        ? "bg-espresso text-ivory font-medium"
                        : "text-espresso/80 hover:bg-sand-light/70"
                    }`}
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Price Range */}
          <div className="pt-5 border-t border-espresso/10">
            <h2 className="text-[11px] uppercase tracking-[0.2em] text-espresso/60 font-semibold mb-3">
              Price Range
            </h2>
            <div className="space-y-1.5 text-sm">
              {[
                { key: "", label: "All Prices" },
                { key: "under-2500", label: "Under ₹2,500" },
                { key: "2500-6000", label: "₹2,500 – ₹6,000" },
                { key: "above-6000", label: "Above ₹6,000" },
              ].map((p) => (
                <Link
                  key={p.key || "all"}
                  href={buildUrl({ price: p.key || undefined })}
                  className={`block px-3.5 py-1.5 rounded-xl transition-colors ${
                    priceFilter === p.key
                      ? "bg-terracotta/15 text-terracotta font-medium"
                      : "text-espresso/75 hover:bg-sand-light/60"
                  }`}
                >
                  {p.label}
                </Link>
              ))}
            </div>
          </div>

          {/* GSM Weight */}
          <div className="pt-5 border-t border-espresso/10">
            <h2 className="text-[11px] uppercase tracking-[0.2em] text-espresso/60 font-semibold mb-3">
              Fabric Weight (GSM)
            </h2>
            <div className="space-y-1.5 text-sm">
              {[
                { key: "", label: "All Weights" },
                { key: "light", label: "Light (≤ 190 GSM)" },
                { key: "medium", label: "Medium (191–260 GSM)" },
                { key: "heavy", label: "Heavy (261+ GSM)" },
              ].map((g) => (
                <Link
                  key={g.key || "all"}
                  href={buildUrl({ gsm: g.key || undefined })}
                  className={`block px-3.5 py-1.5 rounded-xl transition-colors ${
                    gsmFilter === g.key
                      ? "bg-terracotta/15 text-terracotta font-medium"
                      : "text-espresso/75 hover:bg-sand-light/60"
                  }`}
                >
                  {g.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Availability */}
          <div className="pt-5 border-t border-espresso/10">
            <Link
              href={buildUrl({ inStock: inStockOnly ? undefined : "1" })}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-xs uppercase tracking-[0.14em] transition-colors ${
                inStockOnly
                  ? "border-terracotta bg-terracotta text-ivory"
                  : "border-espresso/15 text-espresso/80 hover:border-espresso/35"
              }`}
            >
              <span>In Stock Only</span>
              <span>{inStockOnly ? "ON" : "OFF"}</span>
            </Link>
          </div>
          </div>
        </aside>

        {/* RIGHT PRODUCT GRID */}
        <div className="lg:col-span-9">
          {/* Sort Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-7 pb-4 border-b border-espresso/10">
            <p className="text-xs text-espresso/65">
              {query ? `Search: "${query}"` : "Curated in small batches"}
            </p>
            <div className="flex items-center gap-2 text-xs">
              <span className="uppercase tracking-[0.16em] text-espresso/55">
                Sort:
              </span>
              {[
                { key: "featured", label: "Featured" },
                { key: "price-asc", label: "Price: Low" },
                { key: "price-desc", label: "Price: High" },
                { key: "newest", label: "Newest" },
              ].map((s) => (
                <Link
                  key={s.key}
                  href={buildUrl({ sort: s.key === "featured" ? undefined : s.key })}
                  className={`px-3.5 py-1.5 rounded-full border transition-colors ${
                    sort === s.key
                      ? "border-espresso bg-espresso text-ivory"
                      : "border-espresso/15 text-espresso/75 hover:border-espresso/40"
                  }`}
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </div>

          {sortedProducts.length === 0 ? (
            <div className="rounded-3xl bg-sand-light/60 p-12 text-center">
              <p className="font-serif text-2xl text-espresso mb-2">
                No linen pieces matched your filters
              </p>
              <p className="text-sm text-espresso/70 mb-6">
                Try clearing one of your filters or exploring all categories.
              </p>
              <Link
                href="/shop"
                className="inline-block px-6 py-3 rounded-full bg-terracotta text-ivory text-xs uppercase tracking-[0.16em]"
              >
                Reset Filters
              </Link>
            </div>
          ) : (
            <div className="gsap-stagger-grid grid grid-cols-2 md:grid-cols-3 gap-5 sm:gap-7">
              {sortedProducts.map((product) => {
                const images = JSON.parse(product.imagesJson || "[]") as string[];
                const firstVariant = product.variants[0];
                const inStock = product.variants.some((v) => v.stock > 0);

                return (
                  <Link
                    key={product.id}
                    href={`/shop/${product.slug}`}
                    className="gsap-stagger-card cursor-view group block"
                  >
                    <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-sand-light mb-3.5 shadow-rinen-card group-hover:shadow-rinen-card-hover transition-all duration-300">
                      <img
                        src={
                          images[0] ||
                          "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80"
                        }
                        alt={product.name}
                        loading="lazy"
                        className="w-full h-full object-cover rinen-photo-grade group-hover:scale-105 transition-transform duration-700"
                      />
                      {product.gsm && (
                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-ivory/90 backdrop-blur-sm text-[10px] uppercase tracking-[0.16em] text-espresso font-medium">
                          {product.gsm} GSM
                        </span>
                      )}
                      {!inStock && (
                        <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-espresso/85 text-ivory text-[10px] uppercase tracking-[0.16em]">
                          Sold Out
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-espresso/55">
                      <span>{product.category.name}</span>
                      <span>{product.variants.length} Variants</span>
                    </div>
                    <h2 className="font-serif text-lg sm:text-xl text-espresso group-hover:text-terracotta transition-colors mt-0.5 leading-snug">
                      {product.name}
                    </h2>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-sm font-medium text-espresso tabular-nums">
                        ₹{(firstVariant?.priceInr ?? 0).toLocaleString("en-IN")}
                      </span>
                      {firstVariant?.compareAtInr &&
                        firstVariant.compareAtInr > firstVariant.priceInr && (
                          <span className="text-xs text-espresso/45 line-through tabular-nums">
                            ₹{firstVariant.compareAtInr.toLocaleString("en-IN")}
                          </span>
                        )}
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
    </>
  );
}
