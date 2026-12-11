"use client";

import React, { useEffect, useState, useCallback } from "react";
import gsap from "gsap";
import { siteConfig } from "@/data/site";

const INTRO_KEY = "rinen_intro_seen";

export function LogoIntro() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  const dismiss = useCallback(() => {
    sessionStorage.setItem(INTRO_KEY, "1");
    document.body.style.overflow = "";
    setVisible(false);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(INTRO_KEY)) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      sessionStorage.setItem(INTRO_KEY, "1");
      return;
    }

    setVisible(true);
    document.body.style.overflow = "hidden";
  }, []);

  useEffect(() => {
    if (!visible) return;

    const isMobile = window.innerWidth < 768;
    const durationScale = isMobile ? 0.65 : 1;

    const counterObj = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        dismiss();
      },
    });

    tl.to(counterObj, {
      val: 100,
      duration: 2.2 * durationScale,
      ease: "power2.out",
      onUpdate: () => setProgress(Math.round(counterObj.val)),
    }, 0)
      .fromTo(
        ".intro-stroke",
        { strokeDashoffset: 320 },
        { strokeDashoffset: 0, duration: 1.1 * durationScale, ease: "power3.out" },
        0.1
      )
      .to(
        ".intro-fill",
        { opacity: 1, duration: 0.6 * durationScale, ease: "power2.out" },
        0.85 * durationScale
      )
      .fromTo(
        ".intro-thread",
        { scaleX: 0 },
        { scaleX: 1, duration: 0.9 * durationScale, ease: "expo.out" },
        0.9 * durationScale
      )
      .fromTo(
        ".intro-tagline",
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.6 * durationScale, ease: "power3.out" },
        1.25 * durationScale
      )
      .to(
        ".intro-curtain",
        {
          yPercent: -100,
          duration: 0.85 * durationScale,
          ease: "power4.inOut",
        },
        2.35 * durationScale
      );

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        tl.kill();
        dismiss();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      tl.kill();
    };
  }, [visible, dismiss]);

  if (!visible) return null;

  return (
    <div
      onClick={dismiss}
      role="dialog"
      aria-label="Rinen Atelier Intro"
      className="intro-curtain fixed inset-0 z-[100] flex flex-col items-center justify-center bg-espresso text-ivory cursor-pointer select-none px-6"
    >
      <div className="relative flex flex-col items-center">
        {/* Typographic RINEN Wordmark Placeholder (SVG stroke -> ivory fill) */}
        <svg
          viewBox="0 0 360 80"
          className="w-64 sm:w-80 h-auto overflow-visible"
          aria-label="RINEN"
        >
          <text
            x="180"
            y="58"
            textAnchor="middle"
            className="intro-stroke font-serif text-[56px] tracking-[0.22em]"
            fill="transparent"
            stroke="#B49A69"
            strokeWidth="1.2"
            strokeDasharray="320"
            strokeDashoffset="320"
          >
            {siteConfig.brandName}
          </text>
          <text
            x="180"
            y="58"
            textAnchor="middle"
            className="intro-fill font-serif text-[56px] tracking-[0.22em] opacity-0"
            fill="#F5F0E8"
          >
            {siteConfig.brandName}
          </text>
        </svg>

        <div className="intro-thread h-[1px] w-44 bg-gold/80 origin-left mt-3" />

        <p className="intro-tagline font-serif italic text-sand text-lg mt-4 opacity-0">
          {siteConfig.tagline}
        </p>
      </div>

      <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between text-xs tracking-[0.2em] uppercase text-gold/80">
        <span>Click or Esc to skip</span>
        <span className="tabular-nums font-mono">
          {String(progress).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
