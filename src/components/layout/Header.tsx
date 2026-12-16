"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { BrandMark } from "@/components/ui/BrandMark";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const NAV_ITEMS = [
  { label: "Capabilities", href: "#services" },
  { label: "Pipeline", href: "#architecture-pipeline" },
  { label: "Case Proof", href: "#case-studies" },
  { label: "GEO / AEO", href: "#search-architecture" },
  { label: "Estimator", href: "#estimator" },
  { label: "FAQ", href: "#faq" },
];

export function Header() {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && detailsRef.current?.open) {
        detailsRef.current.open = false;
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeMenu = () => {
    if (detailsRef.current) detailsRef.current.open = false;
  };

  return (
    <header className="sticky top-0 z-50 pt-3 pb-2 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white/95 px-4 text-slate-900 shadow-xl shadow-slate-900/10 backdrop-blur-2xl dark:border-white/12 dark:bg-[#070d1c]/90 dark:text-white dark:shadow-2xl dark:shadow-slate-950/35 sm:px-6">
        {/* Left: Brand + Live Build Status */}
        <div className="flex items-center gap-3.5">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-slate-900 dark:text-white font-display"
            aria-label={`${SITE_CONFIG.name} Home`}
          >
            <BrandMark className="h-8 w-8 shrink-0" />
            <span>
              Rank<span className="text-sky-500 dark:text-sky-400">Stack</span>
            </span>
          </Link>

          <span className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-slate-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300 xl:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" aria-hidden="true" />
            <span>Next.js • GEO Studio</span>
          </span>
        </div>

        {/* Center: Floating Inner Pill Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-white/10 dark:bg-white/[0.04] lg:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-200/80 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Theme Toggle + Luminous Studio Action */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          <a
            href="#estimator"
            data-magnetic
            className="hidden items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2 text-xs font-extrabold text-white shadow-md transition hover:bg-sky-600 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-200 sm:inline-flex"
          >
            <span>Start Project</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          {/* Accessible mobile navigation disclosure */}
          <details ref={detailsRef} className="relative lg:hidden">
            <summary
              aria-label="Open navigation menu"
              className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-slate-900 dark:border-white/15 dark:bg-white/[0.06] dark:text-white [&::-webkit-details-marker]:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </summary>
            <nav
              aria-label="Mobile Navigation"
              className="absolute right-0 z-50 mt-3 w-64 rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-2xl dark:border-white/15 dark:bg-[#070d1c] dark:text-white"
            >
              <ul className="flex flex-col gap-1.5">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={closeMenu}
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-sky-600 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-sky-300"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li className="pt-2 mt-1 border-t border-slate-200 dark:border-white/10">
                  <a
                    href="#estimator"
                    onClick={closeMenu}
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-extrabold text-white dark:bg-white dark:text-slate-950"
                  >
                    <span>Start Project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
