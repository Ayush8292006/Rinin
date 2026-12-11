import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { SwatchCard } from "@/components/SwatchCard";
import { siteConfig } from "@/data/site";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { category: true },
  });
  if (!product) return { title: "Product Not Found" };

  return {
    title: product.seoTitle || product.name,
    description: product.seoDescription || product.description,
    alternates: { canonical: `${siteConfig.domain}/shop/${product.slug}` },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug, published: true },
    include: {
      category: true,
      variants: { orderBy: { priceInr: "asc" } },
    },
  });

  if (!product) notFound();

  const images = JSON.parse(product.imagesJson || "[]") as string[];
  const specs = JSON.parse(product.specsJson || "{}") as Record<
    string,
    string
  >;

  const related = await prisma.product.findMany({
    where: {
      published: true,
      categoryId: product.categoryId,
      NOT: { id: product.id },
    },
    include: {
      category: true,
      variants: { orderBy: { priceInr: "asc" } },
    },
    take: 4,
  });

  const firstVariant = product.variants[0];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: images.map((img) => `${siteConfig.domain}${img}`),
    sku: firstVariant?.sku,
    brand: { "@type": "Brand", name: siteConfig.brandName },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: firstVariant?.priceInr ?? 0,
      availability: product.variants.some((v) => v.stock > 0)
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: `${siteConfig.domain}/shop/${product.slug}`,
    },
  };

  return (
    <div className="pt-28 sm:pt-36 pb-28 px-5 sm:px-8 max-w-7xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="text-xs uppercase tracking-[0.18em] text-espresso/60 mb-8 flex flex-wrap gap-2"
      >
        <Link href="/" className="hover:text-terracotta">
          Home
        </Link>
        <span>/</span>
        <Link
          href={`/shop?category=${product.category.slug}`}
          className="hover:text-terracotta"
        >
          {product.category.name}
        </Link>
        <span>/</span>
        <span className="text-espresso">{product.name}</span>
      </nav>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Gallery */}
        <div className="lg:col-span-6 lg:sticky lg:top-28">
          <div className="rounded-3xl aspect-[4/5] overflow-hidden bg-sand-light shadow-rinen-md">
            <img
              src={
                images[0] ||
                "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=85"
              }
              alt={product.name}
              className="w-full h-full object-cover rinen-photo-grade"
            />
          </div>
        </div>

        {/* Details */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
              {product.category.name}
              {product.gsm ? ` · ${product.gsm} GSM` : ""}
              {product.threadCount ? ` · ${product.threadCount} TC` : ""}
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl text-espresso mt-2 leading-tight">
              {product.name}
            </h1>
            <p className="text-sm text-espresso/75 mt-3 leading-relaxed">
              {product.description}
            </p>
          </div>

          <ProductDetailClient
            productId={product.id}
            slug={product.slug}
            productName={product.name}
            image={images[0] || "/images/cat-bedsheets.svg"}
            variants={product.variants}
          />

          {/* Specs & Care */}
          <div className="pt-6 border-t border-espresso/10 space-y-4 text-sm">
            <div>
              <h2 className="text-xs uppercase tracking-[0.18em] text-gold mb-2">
                Specifications
              </h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-espresso/80">
                <div>
                  <dt className="text-xs text-espresso/55">Fabric</dt>
                  <dd>{product.fabricType}</dd>
                </div>
                {Object.entries(specs).map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs text-espresso/55 capitalize">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {product.careInstructions && (
              <div>
                <h2 className="text-xs uppercase tracking-[0.18em] text-gold mb-1">
                  Care Instructions
                </h2>
                <p className="text-espresso/80">{product.careInstructions}</p>
              </div>
            )}

            <div>
              <h2 className="text-xs uppercase tracking-[0.18em] text-gold mb-1">
                Shipping &amp; Returns
              </h2>
              <p className="text-espresso/80">
                Dispatched within 24–48 business hours via Shiprocket. 7-day
                unused return window.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-24 pt-16 border-t border-espresso/10">
          <h2 className="font-serif text-3xl text-espresso mb-8">
            Pair with
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
            {related.map((p) => {
              const imgs = JSON.parse(p.imagesJson || "[]") as string[];
              const v = p.variants[0];
              return (
                <Link
                  key={p.id}
                  href={`/shop/${p.slug}`}
                  className="group block"
                >
                  <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-sand-light mb-3 shadow-rinen-sm">
                    <img
                      src={
                        imgs[0] ||
                        "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80"
                      }
                      alt={p.name}
                      loading="lazy"
                      className="w-full h-full object-cover rinen-photo-grade group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-espresso/55">
                    {p.category.name}
                  </p>
                  <h3 className="font-serif text-lg text-espresso group-hover:text-terracotta transition-colors mt-0.5">
                    {p.name}
                  </h3>
                  <p className="text-sm font-medium text-espresso mt-1 tabular-nums">
                    ₹{(v?.priceInr ?? 0).toLocaleString("en-IN")}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
