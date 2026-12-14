"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function GsapPageOrchestrator() {
  useEffect(() => {
    // Fallback for top scroll progress bar when native animation-timeline: scroll() is unsupported
    let cleanupScrollProgress: (() => void) | undefined;
    if (
      typeof CSS !== "undefined" &&
      !CSS.supports("animation-timeline", "scroll()") &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const bar = document.querySelector<HTMLElement>(".scroll-progress-bar");
      if (bar) {
        const updateBar = () => {
          const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
          const pct = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
          bar.style.transform = `scaleX(${pct})`;
        };
        updateBar();
        window.addEventListener("scroll", updateBar, { passive: true });
        cleanupScrollProgress = () => window.removeEventListener("scroll", updateBar);
      }
    }

    // Respect user reduced-motion preference strictly (never hide SSR elements)
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      return () => cleanupScrollProgress?.();
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 1. Hero Staggered Entrance Timeline
      const heroItems = gsap.utils.toArray<HTMLElement>("[data-gsap='hero-item']");
      if (heroItems.length > 0) {
        gsap.from(heroItems, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }

      // 2. Hero IDE HUD 3D Entrance + Subtle Floating Loop
      const heroHud = document.querySelector<HTMLElement>("[data-gsap='hero-hud']");
      if (heroHud) {
        gsap.from(heroHud, {
          y: 36,
          opacity: 0,
          scale: 0.96,
          duration: 0.9,
          delay: 0.2,
          ease: "expo.out",
          clearProps: "opacity",
        });

        gsap.to("[data-gsap='hud-float']", {
          y: -8,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          stagger: 0.35,
        });
      }

      // 3. Ambient Orbs Parallax
      gsap.utils.toArray<HTMLElement>("[data-gsap='orb']").forEach((orb, index) => {
        gsap.to(orb, {
          yPercent: index % 2 === 0 ? 28 : -24,
          ease: "none",
          scrollTrigger: {
            trigger: "body",
            start: "top top",
            end: "bottom bottom",
            scrub: 1.2,
          },
        });
      });

      // 4. Section Headings Smooth Reveal
      gsap.utils.toArray<HTMLElement>("[data-gsap='section-head']").forEach((head) => {
        gsap.from(head, {
          y: 26,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: head,
            start: "top 86%",
            once: true,
          },
        });
      });

      // 5. Staggered Grid Cards & Case Study Reveals
      gsap.utils.toArray<HTMLElement>("[data-gsap='reveal-group']").forEach((group) => {
        const cards = group.querySelectorAll<HTMLElement>("[data-gsap='reveal-card']");
        if (cards.length === 0) return;

        gsap.from(cards, {
          y: 32,
          opacity: 0,
          duration: 0.72,
          stagger: 0.11,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: group,
            start: "top 84%",
            once: true,
          },
        });
      });

      // 6. Pipeline Connector Line Draw
      const pipelineLine = document.querySelector<HTMLElement>("[data-gsap='pipeline-progress']");
      if (pipelineLine) {
        gsap.fromTo(
          pipelineLine,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "power2.out",
            duration: 1.2,
            scrollTrigger: {
              trigger: pipelineLine,
              start: "top 85%",
              once: true,
            },
          }
        );
      }

      // 7. Animated Telemetry Number Counters (preserves final SSR text)
      gsap.utils.toArray<HTMLElement>("[data-gsap-counter]").forEach((el) => {
        const targetVal = Number(el.getAttribute("data-gsap-counter"));
        const prefix = el.getAttribute("data-prefix") ?? "";
        const suffix = el.getAttribute("data-suffix") ?? "";
        const decimals = Number(el.getAttribute("data-decimals") ?? "0");
        if (Number.isNaN(targetVal)) return;

        const state = { val: 0 };
        gsap.to(state, {
          val: targetVal,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${prefix}${state.val.toFixed(decimals)}${suffix}`;
          },
        });
      });
    });

    // 8. Interactive Cursor Spotlight & Subtle Magnetic Buttons on Fine Pointers
    const cleanups: (() => void)[] = [];
    if (window.matchMedia("(pointer: fine)").matches) {
      const spotlightCards = document.querySelectorAll<HTMLElement>("[data-spotlight]");
      spotlightCards.forEach((card) => {
        const onMove = (e: PointerEvent) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
          card.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
        };
        card.addEventListener("pointermove", onMove);
        cleanups.push(() => card.removeEventListener("pointermove", onMove));
      });

      const magneticBtns = document.querySelectorAll<HTMLElement>("[data-magnetic]");
      magneticBtns.forEach((btn) => {
        const xTo = gsap.quickTo(btn, "x", { duration: 0.35, ease: "power3.out" });
        const yTo = gsap.quickTo(btn, "y", { duration: 0.35, ease: "power3.out" });

        const onMove = (e: PointerEvent) => {
          const rect = btn.getBoundingClientRect();
          const relX = e.clientX - (rect.left + rect.width / 2);
          const relY = e.clientY - (rect.top + rect.height / 2);
          xTo(relX * 0.18);
          yTo(relY * 0.22);
        };
        const onLeave = () => {
          xTo(0);
          yTo(0);
        };

        btn.addEventListener("pointermove", onMove);
        btn.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          btn.removeEventListener("pointermove", onMove);
          btn.removeEventListener("pointerleave", onLeave);
        });
      });
    }

    return () => {
      cleanupScrollProgress?.();
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return <div className="scroll-progress-bar" aria-hidden="true" />;
}
