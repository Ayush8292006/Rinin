"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Pause, Play } from "lucide-react";

const SLIDES = [
  {
    id: "s1",
    eyebrow: "Welcome to Rinen",
    titleBefore: "Premium Linens for",
    titleItalic: "Luxury Stays.",
    description:
      "Direct manufacturers of stonewashed 180 GSM bedsheets, soft bath linens, and cozy duvets designed for hotel comfort and long-lasting daily use.",
    image:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1800&q=85",
  },
  {
    id: "s2",
    eyebrow: "100% Pure European & Indian Flax",
    titleBefore: "Woven to Breathe,",
    titleItalic: "Made to Last.",
    description:
      "Enzyme-washed in small batches for an effortless, lived-in drape that softens further with every wash.",
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1800&q=85",
  },
  {
    id: "s3",
    eyebrow: "Hospitality & Retail",
    titleBefore: "Crafted for Suites,",
    titleItalic: "Tailored for Homes.",
    description:
      "Custom mattress depths, monogramming, and predictable restock schedules for boutique properties across India.",
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1800&q=85",
  },
];

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => clearInterval(t);
  }, [paused]);

  const slide = SLIDES[current];

  return (
    <div className="relative w-full bg-ivory overflow-visible">
      <section className="relative w-full h-[82vh] sm:h-[88vh] min-h-[520px] md:min-h-[680px] rounded-b-[1.75rem] sm:rounded-b-[2.75rem] md:rounded-b-[3.5rem] overflow-hidden bg-espresso select-none shadow-espresso z-10">
        {SLIDES.map((s, idx) => (
          <img
            key={s.id}
            src={s.image}
            alt={s.titleBefore}
            className={`absolute inset-0 w-full h-full object-cover rinen-photo-grade transition-opacity duration-1000 ${
              idx === current ? "opacity-100 scale-100" : "opacity-0 scale-105"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/25" />

        <div className="absolute inset-0 flex flex-col justify-end pt-24 sm:pt-28 md:pt-36 pb-16 sm:pb-20 md:pb-24 px-5 sm:px-8 md:px-12 lg:px-24 max-w-[1440px] mx-auto">
          <div className="max-w-3xl">
            <p className="text-white/85 font-semibold tracking-[0.2em] uppercase text-[11px] sm:text-xs md:text-sm mb-3 md:mb-4">
              {slide.eyebrow}
            </p>
            <h1 className="font-serif text-[clamp(2.35rem,6.5vw,4.75rem)] font-medium tracking-tight text-white mb-4 md:mb-5 leading-[1.04]">
              {slide.titleBefore}{" "}
              <em className="italic font-normal block sm:inline">
                {slide.titleItalic}
              </em>
            </h1>
            <p className="text-white/85 text-sm sm:text-base md:text-xl font-light mb-6 md:mb-8 max-w-xl leading-relaxed">
              {slide.description}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 max-w-md sm:max-w-none">
              <Link
                href="/shop"
                className="px-7 py-3.5 rounded-full bg-terracotta text-ivory text-xs uppercase tracking-[0.14em] hover:bg-terracotta-light transition-colors inline-flex items-center justify-center gap-2 shadow-rinen-primary"
              >
                Explore Collection <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact#bulk"
                className="px-7 py-3.5 rounded-full bg-white text-espresso text-xs uppercase tracking-[0.14em] hover:bg-ivory transition-colors inline-flex items-center justify-center font-medium"
              >
                Wholesale Supply
              </Link>
            </div>

            {/* Slide Indicators + Pause/Play */}
            <div className="mt-8 flex items-center gap-3">
              {SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setCurrent(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    idx === current ? "w-8 bg-white" : "w-3 bg-white/40"
                  }`}
                />
              ))}
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Play slider" : "Pause slider"}
                className="ml-2 w-7 h-7 rounded-full bg-white/15 border border-white/25 text-white flex items-center justify-center hover:bg-white/25 transition-colors"
              >
                {paused ? (
                  <Play className="w-3 h-3" />
                ) : (
                  <Pause className="w-3 h-3" />
                )}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
