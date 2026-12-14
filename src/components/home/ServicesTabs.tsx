"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import gsap from "gsap";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Code2,
  FilePenLine,
  Layers,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import type { ServicePillar } from "@/lib/agency-data";

const SERVICE_ICONS = [Code2, ShoppingBag, Bot, FilePenLine];

export function ServicesTabs({ services }: { services: ServicePillar[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Sync hidden="until-found" and listen for native browser Find-in-Page (`beforematch`)
  useEffect(() => {
    const cleanups: (() => void)[] = [];

    panelRefs.current.forEach((panel, idx) => {
      if (!panel) return;
      if (idx === activeIndex) {
        panel.removeAttribute("hidden");
      } else {
        panel.setAttribute("hidden", "until-found");
      }

      const onBeforeMatch = () => {
        setActiveIndex(idx);
      };

      panel.addEventListener("beforematch", onBeforeMatch);
      cleanups.push(() => panel.removeEventListener("beforematch", onBeforeMatch));
    });

    // Smooth GSAP entrance on newly selected panel card
    const activePanel = panelRefs.current[activeIndex];
    const activeCard = activePanel?.querySelector("article");
    if (activeCard && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(
        activeCard,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.38, ease: "power2.out", clearProps: "transform,opacity" }
      );
    }

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [activeIndex]);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const count = services.length;
    let nextIndex: number | null = null;

    if (e.key === "ArrowRight") {
      nextIndex = (activeIndex + 1) % count;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (activeIndex - 1 + count) % count;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      setActiveIndex(nextIndex);
      const targetTab = tabRefs.current[nextIndex];
      targetTab?.focus();
      targetTab?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  };

  return (
    <div className="space-y-6">
      {/* Single-row horizontally scrollable accessible tablist */}
      <div
        role="tablist"
        aria-label="Core Enterprise Digital Agency Services"
        onKeyDown={handleKeyDown}
        className="flex gap-3 overflow-x-auto pb-2 [scrollbar-width:thin]"
      >
        {services.map((service, idx) => {
          const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
          const isSelected = idx === activeIndex;

          return (
            <button
              key={service.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${service.id}`}
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => {
                setActiveIndex(idx);
                tabRefs.current[idx]?.scrollIntoView({ block: "nearest", inline: "nearest" });
              }}
              className="flex flex-none cursor-pointer items-center gap-2.5 rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] px-5 py-3.5 text-left text-sm font-semibold text-[var(--muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
            >
              <Icon className="h-4 w-4 shrink-0 text-[var(--brand-cyan)]" aria-hidden="true" />
              <span>{service.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* All 4 panels rendered cleanly in initial SSR HTML for Googlebot & LLM crawlers */}
      <div>
        {services.map((service, idx) => {
          const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
          const isSelected = idx === activeIndex;

          return (
            <div
              key={service.id}
              ref={(el) => {
                panelRefs.current[idx] = el;
              }}
              role="tabpanel"
              id={`panel-${service.id}`}
              aria-labelledby={`tab-${service.id}`}
              tabIndex={isSelected ? 0 : undefined}
              {...(!isSelected ? ({ hidden: "until-found" } as Record<string, string>) : {})}
            >
              {/* Per Modern Web Guidance: apply padding/border/background to child wrapper, not panel with hidden="until-found" */}
              <article data-spotlight className="glass-panel rounded-3xl p-6 shadow-xl sm:p-8 lg:p-10">
                <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-7 space-y-5">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 py-1 text-xs font-semibold text-[var(--brand-cyan)]">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{service.badge}</span>
                    </div>

                    <h3 className="text-2xl font-extrabold tracking-tight text-[var(--fg)] sm:text-3xl">
                      {service.title}
                    </h3>

                    <p className="text-base leading-relaxed text-[var(--muted)]">
                      {service.summary}
                    </p>

                    {/* Concise Factual Definition Block for GEO & AEO Extraction */}
                    <aside
                      aria-label={`${service.shortTitle} Technical Definition`}
                      className="rounded-2xl border-l-4 border-[var(--brand-cyan)] bg-[var(--surface-subtle)] p-4 text-sm leading-relaxed text-[var(--fg)]"
                    >
                      <p className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--brand-cyan)]">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Direct Architecture Definition</span>
                      </p>
                      <p>{service.definition}</p>
                    </aside>

                    <div>
                      <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--fg)]">
                        Production Deliverables
                      </h4>
                      <ul className="space-y-2.5">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--muted)]">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-success)]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-6">
                    {/* Quantifiable KPI benchmarks */}
                    <div className="glass-panel-elevated rounded-2xl p-5">
                      <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                        Target Engineering &amp; Growth Benchmarks
                      </h4>
                      <dl className="grid grid-cols-3 gap-3">
                        {service.kpis.map((kpi) => (
                          <div
                            key={kpi.label}
                            className="rounded-xl border border-[var(--border-color)] bg-[var(--surface-subtle)] p-3 text-center"
                          >
                            <dd className="text-lg font-extrabold text-[var(--brand-cyan)] sm:text-xl">
                              {kpi.metric}
                            </dd>
                            <dt className="mt-1 text-[11px] font-medium leading-tight text-[var(--muted)]">
                              {kpi.label}
                            </dt>
                          </div>
                        ))}
                      </dl>
                    </div>

                    {/* Standardized Tech Stack */}
                    <div className="glass-panel-elevated rounded-2xl p-5">
                      <h4 className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                        <Layers className="h-3.5 w-3.5 text-[var(--brand-indigo)]" aria-hidden="true" />
                        <span>Core Technology Stack</span>
                      </h4>
                      <ul className="flex flex-wrap gap-2">
                        {service.techStack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-lg border border-[var(--border-color)] bg-[var(--surface-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--fg)]"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-4 border-t border-[var(--border-color)] pt-3 text-xs text-[var(--muted)]">
                        <strong className="text-[var(--fg)]">Best Fit:</strong> {service.idealFor}
                      </p>
                    </div>

                    <a
                      href="#estimator"
                      className="brand-gradient-bg flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:-translate-y-0.5"
                    >
                      <span>Scope {service.shortTitle} in Estimator</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            </div>
          );
        })}
      </div>
    </div>
  );
}
