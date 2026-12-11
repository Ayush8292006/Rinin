"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export function HomeClientMotion() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isTouchOrMobile =
      window.innerWidth < 768 ||
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0;

    if (prefersReduced || isTouchOrMobile) {
      return;
    }

    // Lenis smooth scroll synced with GSAP ticker
    const lenis = new Lenis({
      lerp: 0.14,
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Custom Editorial Cursor (dot + ring)
    const cursor = document.createElement("div");
    cursor.className =
      "pointer-events-none fixed top-0 left-0 z-[95] w-8 h-8 -ml-4 -mt-4 rounded-full border border-terracotta/60 bg-terracotta/10 backdrop-blur-[1px] transition-transform duration-150 hidden md:flex items-center justify-center text-[9px] uppercase tracking-widest text-ivory font-medium";
    document.body.appendChild(cursor);

    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.22,
        ease: "power3.out",
      });
    };
    window.addEventListener("mousemove", moveCursor);

    const viewTargets = document.querySelectorAll(".cursor-view");
    const onEnter = () => {
      gsap.to(cursor, { scale: 2.1, backgroundColor: "rgba(136,76,66,0.85)", duration: 0.25 });
      cursor.textContent = "View";
    };
    const onLeave = () => {
      gsap.to(cursor, { scale: 1, backgroundColor: "rgba(136,76,66,0.1)", duration: 0.25 });
      cursor.textContent = "";
    };
    viewTargets.forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    const ctx = gsap.context(() => {
      // 1. Masked line reveals
      gsap.utils.toArray<HTMLElement>(".gsap-reveal-line").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: 100, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              once: true,
            },
          }
        );
      });

      // 2. Staggered card grids
      gsap.utils.toArray<HTMLElement>(".gsap-stagger-grid").forEach((grid) => {
        const cards = grid.querySelectorAll(".gsap-stagger-card");
        if (cards.length === 0) return;
        gsap.fromTo(
          cards,
          { y: 24, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            stagger: 0.04,
            ease: "power3.out",
            scrollTrigger: {
              trigger: grid,
              start: "top 90%",
              once: true,
            },
          }
        );
      });

      // 3. Scrubbed parallax on Factory Peek images
      gsap.utils.toArray<HTMLElement>(".gsap-parallax-up").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 24 },
          {
            y: -24,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".gsap-parallax-down").forEach((el) => {
        gsap.fromTo(
          el,
          { y: -20 },
          {
            y: 20,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      // 4. Image clip-path + scale reveal
      gsap.utils.toArray<HTMLElement>(".gsap-image-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(10% 0% 10% 0% round 24px)", scale: 1.12, opacity: 0.6 },
          {
            clipPath: "inset(0% 0% 0% 0% round 24px)",
            scale: 1,
            opacity: 1,
            duration: 1.1,
            ease: "expo.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      // 5. Count-up stats
      gsap.utils.toArray<HTMLElement>(".gsap-stat-num").forEach((el) => {
        const target = Number(el.dataset.target || "0");
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.val));
          },
        });
      });
    });

    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.removeEventListener("mousemove", moveCursor);
      viewTargets.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
      cursor.remove();
    };
  }, []);

  return null;
}
