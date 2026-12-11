import React from "react";
import Link from "next/link";
import { unstable_noStore as noStore } from "next/cache";
import { ArrowRight } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { HeroSlider } from "@/components/HeroSlider";
import { HomeClientMotion } from "@/components/HomeClientMotion";
import {
  atelierStats,
  trustCredentials,
  testimonials,
  faqs,
} from "@/data/stats";
import { getWhatsAppUrl, socialConfig } from "@/config/social";

export default async function HomePage() {
  noStore();
  const [categories, featuredProducts] = await Promise.all([
    prisma.category.findMany({
      where: { published: true },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.product.findMany({
      where: { published: true, featured: true },
      include: {
        category: true,
        variants: { orderBy: { priceInr: "asc" } },
      },
      take: 4,
    }),
  ]);

  return (
    <>
      <HomeClientMotion />

      {/* 1. MULTI-SLIDE HERO */}
      <HeroSlider />

      {/* 2. VELOCITY MARQUEE BAND */}
      <section className="border-b border-espresso/10 bg-ivory py-4 overflow-hidden select-none">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(2)].map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-10 px-5 text-[11px] uppercase tracking-[0.24em] text-espresso/75"
            >
              {trustCredentials.map((cred) => (
                <span key={`${i}-${cred}`} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-terracotta" />
                  {cred}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 3. EDITORIAL INTRO */}
      <section className="py-20 sm:py-28 px-5 sm:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta font-semibold">
              01 / Our Craft
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-espresso leading-tight">
              <span className="block reveal-mask">
                <span className="gsap-reveal-line block">
                  Fibre that breathes with
                </span>
              </span>
              <span className="block reveal-mask">
                <span className="gsap-reveal-line block">
                  the{" "}
                  <em className="italic text-terracotta font-normal">
                    Indian climate.
                  </em>
                </span>
              </span>
            </h2>
            <p className="text-espresso/80 text-base leading-relaxed">
              Every Rinen piece begins with long-staple flax spun for strength
              and natural thermoregulation. Enzyme stonewashing relaxes the
              weave before it ever reaches your bed, delivering a supple drape
              that softens further with each wash.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-espresso text-ivory text-xs uppercase tracking-[0.16em] hover:bg-terracotta transition-colors"
            >
              Read our craft story <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="lg:col-span-6">
            <div className="gsap-parallax-up gsap-image-reveal rounded-3xl aspect-[16/10] overflow-hidden bg-sand-light shadow-rinen-md">
              <img
                src="https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1200&q=85"
                alt="Pure Indian flax weave"
                loading="lazy"
                className="w-full h-full object-cover rinen-photo-grade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. COLLECTION SHOWCASE */}
      <section className="bg-sand-light/40 py-20 sm:py-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta font-semibold">
                02 / Seven Pillars
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-espresso mt-2">
                Room &amp; Bath{" "}
                <em className="italic text-terracotta font-normal">
                  Collection
                </em>
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs uppercase tracking-[0.16em] text-terracotta font-semibold hover:underline underline-offset-4 shrink-0"
            >
              View All
            </Link>
          </div>

          <div className="gsap-stagger-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/shop?category=${cat.slug}`}
                className="gsap-stagger-card cursor-view group relative aspect-[4/5] rounded-2xl overflow-hidden bg-espresso shadow-rinen-card hover:shadow-rinen-card-hover transition-all duration-300"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="w-full h-full object-cover rinen-photo-grade group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 text-white">
                  <h3 className="font-serif text-xl sm:text-2xl">{cat.name}</h3>
                  <p className="text-xs text-white/75 mt-1 line-clamp-1">
                    {cat.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BEST SELLERS */}
      <section className="py-20 sm:py-28 px-5 sm:px-8 max-w-7xl mx-auto">
        <div className="flex items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta font-semibold">
              03 / Signature Pieces
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-espresso mt-2">
              Best Sellers
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs uppercase tracking-[0.16em] text-terracotta font-semibold hover:underline underline-offset-4"
          >
            Shop All
          </Link>
        </div>

        <div className="gsap-stagger-grid grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {featuredProducts.map((product) => {
            const images = JSON.parse(product.imagesJson || "[]") as string[];
            const firstVariant = product.variants[0];
            return (
              <Link
                key={product.id}
                href={`/shop/${product.slug}`}
                className="gsap-stagger-card cursor-view group block"
              >
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-sand-light mb-3 shadow-rinen-sm">
                  <img
                    src={
                      images[0] ||
                      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80"
                    }
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-cover rinen-photo-grade group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-espresso/55">
                  {product.category.name}
                </p>
                <h3 className="font-serif text-lg sm:text-xl text-espresso group-hover:text-terracotta transition-colors mt-0.5">
                  {product.name}
                </h3>
                <p className="text-sm font-medium text-espresso mt-1 tabular-nums">
                  ₹{(firstVariant?.priceInr ?? 0).toLocaleString("en-IN")}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 6. WHO WE SERVE */}
      <section className="py-16 sm:py-24 px-5 sm:px-8 bg-sand-light/50 border-y border-espresso/10">
        <div className="max-w-7xl mx-auto">
          <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta font-semibold">
            04 / Who We Serve
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-espresso mt-2 mb-10">
            Tailored for homes &amp; hospitality.
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: "Boutique Hotels",
                desc: "High-wash-cycle 180 GSM sheets and waffle towels built for commercial laundering.",
              },
              {
                title: "Heritage Stays",
                desc: "Custom mattress depths, earthy garment-dyed tones, and monogrammed shams.",
              },
              {
                title: "Interior Studios",
                desc: "Trade pricing, fabric swatches, and made-to-measure drapery & table linen.",
              },
              {
                title: "Discerning Homes",
                desc: "Small-batch retail pieces delivered pan-India with 7-day returns.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-ivory border border-espresso/10 p-6 shadow-rinen-sm"
              >
                <h3 className="font-serif text-2xl text-espresso">
                  {item.title}
                </h3>
                <p className="text-sm text-espresso/75 mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FACTORY / CRAFT PEEK */}
      <section className="py-20 sm:py-28 px-5 sm:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="gsap-parallax-up aspect-[4/5] rounded-2xl overflow-hidden shadow-rinen-md">
              <img
                src="https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80"
                alt="Flax weaving"
                loading="lazy"
                className="w-full h-full object-cover rinen-photo-grade"
              />
            </div>
            <div className="gsap-parallax-down aspect-[4/5] rounded-2xl overflow-hidden shadow-rinen-md mt-8">
              <img
                src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80"
                alt="Hand-finished linen"
                loading="lazy"
                className="w-full h-full object-cover rinen-photo-grade"
              />
            </div>
          </div>
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta font-semibold">
              05 / From Fibre to Finish
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-espresso leading-tight">
              Direct from our looms,{" "}
              <em className="italic text-terracotta font-normal">
                no middlemen.
              </em>
            </h2>
            <p className="text-espresso/80 leading-relaxed">
              Every yard is inspected, enzyme-washed, and double-stitched in our
              partner mills before reaching your doorstep or property.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-espresso/25 text-xs uppercase tracking-[0.16em] hover:bg-sand/40 transition-colors"
            >
              Inside the Atelier <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. HOSPITALITY & BULK SUPPLY */}
      <section className="bg-espresso text-ivory py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.24em] text-gold">
              06 / Hospitality &amp; Trade
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl leading-tight">
              Custom room linen for{" "}
              <em className="italic text-sand font-normal">
                boutique hotels &amp; resorts.
              </em>
            </h2>
            <p className="text-ivory/75 leading-relaxed max-w-xl">
              From custom mattress depths and embroidered monograms to
              predictable restock schedules, our hospitality desk partners with
              architects, interior studios, and heritage properties across
              India.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/contact#bulk"
                className="px-7 py-3.5 rounded-full bg-terracotta text-ivory text-xs uppercase tracking-[0.16em] hover:bg-terracotta-light transition-colors"
              >
                Request Bulk Quote
              </Link>
              <a
                href={getWhatsAppUrl(socialConfig.whatsappBulkMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-full border border-ivory/25 text-ivory text-xs uppercase tracking-[0.16em] hover:bg-ivory/10 transition-colors"
              >
                WhatsApp Trade Desk
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid sm:grid-cols-3 gap-5">
            {atelierStats.map((stat) => (
              <div
                key={stat.id}
                className="rounded-2xl border border-ivory/15 bg-espresso-soft/50 p-6"
              >
                <p className="font-serif text-4xl text-sand tabular-nums">
                  <span className="gsap-stat-num" data-target={stat.value}>
                    {stat.value}
                  </span>
                  <span className="text-gold text-2xl">{stat.suffix}</span>
                </p>
                <p className="text-sm text-ivory mt-2 font-medium">
                  {stat.label}
                </p>
                <p className="text-xs text-ivory/55 mt-1">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS & CARE FAQ */}
      <section className="py-20 sm:py-28 px-5 sm:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta font-semibold">
              07 / Voices
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-espresso">
              Lived-in comfort, noted.
            </h2>
            <div className="space-y-4">
              {testimonials.map((t) => (
                <blockquote
                  key={t.id}
                  className="rounded-2xl bg-sand-light/60 border border-espresso/10 p-6"
                >
                  <p className="font-serif italic text-xl text-espresso leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer className="mt-4 text-xs uppercase tracking-[0.16em] text-espresso/65">
                    {t.author} — {t.role}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta font-semibold">
              08 / Care &amp; Questions
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-espresso">
              Linen care essentials.
            </h2>
            <div className="space-y-4">
              {faqs.map((f) => (
                <div
                  key={f.q}
                  className="rounded-2xl border border-espresso/15 p-5 bg-ivory"
                >
                  <h3 className="font-medium text-espresso text-sm sm:text-base">
                    {f.q}
                  </h3>
                  <p className="text-sm text-espresso/75 mt-2 leading-relaxed">
                    {f.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
