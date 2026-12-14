"use client";

import { useState } from "react";
import { Pause, Play, TerminalSquare } from "lucide-react";

const TECH_STACK_ITEMS = [
  { name: "Next.js 15 App Router", tag: "SSR / RSC" },
  { name: "React 19", tag: "UI Runtime" },
  { name: "TypeScript 5.8", tag: "Strict Types" },
  { name: "Node.js & PostgreSQL", tag: "Cloud APIs" },
  { name: "Tailwind CSS v4", tag: "Zero-Runtime" },
  { name: "GSAP ScrollTrigger", tag: "60fps Motion" },
  { name: "Schema.org @graph", tag: "Entity AEO" },
  { name: "/llms.txt Protocol", tag: "GEO Retrieval" },
  { name: "Shopify Headless & Stripe", tag: "Commerce" },
  { name: "Docker & AWS / Vercel", tag: "Edge CI/CD" },
];

export function TechStackMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Standardized Engineering and AI Search Technology Stack"
      className="relative border-y border-[var(--border-color)] bg-[var(--surface-elevated)]/70 py-5 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 pb-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
          <TerminalSquare className="h-4 w-4 text-[var(--brand-cyan)]" aria-hidden="true" />
          <span>Production Engineering &amp; AI Search Stack</span>
        </div>

        {/* WCAG 2.2.2 Pause/Play Control for persistent motion (> 5s) */}
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--surface-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--muted)] transition hover:border-[var(--brand-cyan)] hover:text-[var(--fg)]"
        >
          {paused ? (
            <>
              <Play className="h-3 w-3 text-[var(--brand-cyan)]" aria-hidden="true" />
              <span>Play ticker</span>
            </>
          ) : (
            <>
              <Pause className="h-3 w-3 text-[var(--brand-cyan)]" aria-hidden="true" />
              <span>Pause ticker</span>
            </>
          )}
        </button>
      </div>

      <div className="relative overflow-hidden">
        <div className="marquee-track gap-3 px-4" data-paused={paused ? "true" : "false"}>
          {[...TECH_STACK_ITEMS, ...TECH_STACK_ITEMS].map((item, idx) => {
            const isDuplicate = idx >= TECH_STACK_ITEMS.length;
            return (
              <div
                key={`${item.name}-${idx}`}
                aria-hidden={isDuplicate || undefined}
                className="flex shrink-0 items-center gap-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--surface)] px-4 py-2.5 shadow-sm"
              >
                <span className="h-2 w-2 rounded-full bg-[var(--brand-cyan)]" aria-hidden="true" />
                <span className="font-mono text-xs font-bold text-[var(--fg)]">{item.name}</span>
                <span className="rounded-md bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--brand-indigo)]">
                  {item.tag}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
