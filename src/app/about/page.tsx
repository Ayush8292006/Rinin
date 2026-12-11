import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HomeClientMotion } from "@/components/HomeClientMotion";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Rinen — direct manufacturer of pure flax bedsheets, bath linen, duvets, and quilts for homes and hotels across India.",
};

export default function AboutPage() {
  return (
    <>
      <HomeClientMotion />
      <div className="pt-28 sm:pt-36 pb-24 px-5 sm:px-8 max-w-7xl mx-auto space-y-24">
        {/* 1. ABOUT US HERO */}
        <section className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta font-semibold">
              About Rinen
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl text-espresso leading-[1.04]">
              Direct linen makers for{" "}
              <em className="italic text-terracotta font-normal">
                homes &amp; hotels.
              </em>
            </h1>
            <p className="text-base sm:text-lg text-espresso/80 leading-relaxed max-w-xl">
              Rinen manufactures pure flax bedsheets, bath towels, duvets, and
              quilts in India. By working directly with our weaving and
              finishing units, we deliver hotel-grade durability and everyday
              softness without middleman markups.
            </p>
            <p className="text-sm sm:text-base text-espresso/75 leading-relaxed max-w-xl">
              Whether you are furnishing a single bedroom or outfitting a
              50-room resort, every piece is pre-washed, inspected, and built
              to stay breathable in Indian weather.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/shop"
                className="px-7 py-3.5 rounded-full bg-terracotta text-ivory text-xs uppercase tracking-[0.16em] hover:bg-terracotta-light transition-colors inline-flex items-center gap-2 shadow-rinen-primary"
              >
                Shop Collection <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact#bulk"
                className="px-7 py-3.5 rounded-full border border-espresso/25 text-espresso text-xs uppercase tracking-[0.16em] hover:bg-sand/40 transition-colors"
              >
                Wholesale Enquiry
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl aspect-[4/5] overflow-hidden bg-sand-light shadow-rinen-md">
              <img
                src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=85"
                alt="Rinen luxury hotel and home linen"
                className="w-full h-full object-cover rinen-photo-grade"
              />
            </div>
          </div>
        </section>

        {/* 2. HOW WE MAKE OUR LINEN */}
        <section>
          <div className="mb-10 max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta font-semibold">
              Our Process
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-espresso mt-2">
              How Every Piece Is Made
            </h2>
            <p className="text-sm sm:text-base text-espresso/75 mt-3">
              Three focused steps ensure consistent weight, colour fastness, and
              long-term strength.
            </p>
          </div>

          <div className="gsap-stagger-grid grid md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                title: "100% Pure Flax Yarn",
                desc: "We source long-staple flax fibres that naturally regulate temperature and get softer after every wash.",
                img: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=900&q=80",
              },
              {
                step: "02",
                title: "Pre-Washed Softness",
                desc: "Every batch is enzyme-washed before stitching so there is zero shrinkage surprise and immediate comfort.",
                img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80",
              },
              {
                step: "03",
                title: "Hotel-Grade Stitching",
                desc: "Double-stitched seams, deep pocket corners, and reinforced hems tested for commercial laundry cycles.",
                img: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="gsap-stagger-card rounded-2xl bg-sand-light/50 border border-espresso/10 overflow-hidden shadow-rinen-sm"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover rinen-photo-grade hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <span className="text-xs font-mono text-terracotta">
                    {item.step}
                  </span>
                  <h3 className="font-serif text-2xl text-espresso">
                    {item.title}
                  </h3>
                  <p className="text-sm text-espresso/75 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. WHY CHOOSE RINEN */}
        <section className="grid sm:grid-cols-3 gap-6">
          {[
            {
              num: "01",
              title: "Cool in Summer, Warm in Winter",
              text: "Hollow flax fibres breathe naturally in humid weather while insulating comfortably in air-conditioned rooms.",
            },
            {
              num: "02",
              title: "Retail & Bulk Supply",
              text: "Order a single sheet set online or request custom sizes, monograms, and bulk pricing for hotels.",
            },
            {
              num: "03",
              title: "Pan-India Delivery",
              text: "Dispatched within 24–48 hours with live tracking and a 7-day unused return window.",
            },
          ].map((v) => (
            <div
              key={v.num}
              className="rounded-2xl bg-ivory border border-espresso/10 p-6 space-y-2 shadow-rinen-sm"
            >
              <span className="text-xs font-mono text-gold">{v.num}</span>
              <h3 className="font-serif text-2xl text-espresso">{v.title}</h3>
              <p className="text-sm text-espresso/75 leading-relaxed">
                {v.text}
              </p>
            </div>
          ))}
        </section>

        {/* 4. CERTIFICATIONS */}
        <section className="rounded-3xl bg-espresso text-ivory p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-rinen-lg">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
              Quality &amp; Standards (Placeholder)
            </p>
            <p className="font-serif text-2xl sm:text-4xl mt-2">
              OEKO-TEX Standard 100 &amp; Mill Traceability
            </p>
          </div>
          <Link
            href="/shop"
            className="px-7 py-3.5 rounded-full bg-terracotta text-ivory text-xs uppercase tracking-[0.16em] hover:bg-terracotta-light transition-colors shrink-0"
          >
            Browse Products
          </Link>
        </section>
      </div>
    </>
  );
}
