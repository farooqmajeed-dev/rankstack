import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Code2,
  FilePenLine,
  FileText,
  Globe2,
  HelpCircle,
  LineChart,
  Map,
  SearchCheck,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Terminal,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { BrandMark } from "@/components/ui/BrandMark";
import { CopyEmailCard } from "@/components/ui/CopyEmailCard";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[var(--border-color)] bg-[var(--surface-elevated)]">
      {/* Top Gradient Accent Hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-transparent via-sky-400/70 to-transparent"
      />

      {/* Ambient Subtle Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-1/4 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-12 sm:px-6 lg:px-8">
        {/* Eye-Catching Top Enterprise CTA Banner inside Footer */}
        <div
          data-spotlight
          className="mb-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[var(--border-strong)] bg-gradient-to-br from-sky-500/[0.09] via-indigo-500/[0.07] to-transparent p-6 shadow-xl sm:p-8 lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--brand-cyan)]">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>Ready to Ship Sub-Second Code &amp; Win AI Citations?</span>
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight text-[var(--fg)] sm:text-3xl">
              Turn Your Website Into an Enterprise Lead &amp; AI Search Engine.
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted)]">
              Request a personalized 5-minute Core Web Vitals, Google SEO &amp; ChatGPT/Perplexity citation video
              audit—delivered within 24 hours.
            </p>
          </div>

          <div className="flex w-full flex-wrap items-center gap-3 lg:w-auto lg:shrink-0">
            <a
              href="#estimator"
              data-magnetic
              className="brand-gradient-bg inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-lg shadow-sky-500/25 transition hover:-translate-y-0.5"
            >
              <span>Calculate Project Scope</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--surface-elevated)] px-5 py-3 text-sm font-bold text-[var(--fg)] transition hover:border-[var(--brand-cyan)] hover:text-[var(--brand-cyan)] whitespace-nowrap"
            >
              <span>Email Principal Architect</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Custom Precision Grid on Desktop: Brand (1.35fr) | Capabilities (1.05fr) | Search Index (0.8fr) | Direct Contact (1.2fr) */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_1.05fr_0.8fr_1.2fr] lg:gap-8">
          {/* Col 1: Brand & Side-by-Side Telemetry Badges */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-[var(--fg)]"
            >
              <BrandMark className="h-9 w-9" />
              <span>
                Rank<span className="text-[var(--brand-cyan)]">Stack</span>
              </span>
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
              Enterprise Full-Stack Web Engineering, SaaS Architecture, Technical SEO, Generative Engine
              Optimization (GEO), and Answer Engine Optimization (AEO) engineered under one roof.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[var(--muted)]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-[var(--surface-subtle)] px-2.5 py-1 whitespace-nowrap">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[var(--brand-success)]" aria-hidden="true" />
                <span>100% SSR HTML5</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-[var(--surface-subtle)] px-2.5 py-1 whitespace-nowrap">
                <Bot className="h-3.5 w-3.5 shrink-0 text-[var(--brand-cyan)]" aria-hidden="true" />
                <span>AI Crawler Ready</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-[var(--surface-subtle)] px-2.5 py-1 whitespace-nowrap">
                <Globe2 className="h-3.5 w-3.5 shrink-0 text-[var(--brand-indigo)]" aria-hidden="true" />
                <span>US • UK • EU • GCC</span>
              </span>
            </div>
          </div>

          {/* Col 2: Core Capabilities (All items with crisp Lucide icons) */}
          <nav aria-label="Core Services Footer Navigation">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--fg)]">
              Core Capabilities
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--muted)]">
              <li>
                <a href="#services" className="inline-flex items-center gap-2 transition hover:text-[var(--brand-cyan)]">
                  <Code2 className="h-3.5 w-3.5 shrink-0 text-[var(--brand-cyan)]" aria-hidden="true" />
                  <span>Custom Web Apps &amp; SaaS Dev</span>
                </a>
              </li>
              <li>
                <a href="#services" className="inline-flex items-center gap-2 transition hover:text-[var(--brand-cyan)]">
                  <ShoppingBag className="h-3.5 w-3.5 shrink-0 text-[var(--brand-indigo)]" aria-hidden="true" />
                  <span>Websites &amp; Headless Commerce</span>
                </a>
              </li>
              <li>
                <a
                  href="#search-architecture"
                  className="inline-flex items-center gap-2 transition hover:text-[var(--brand-cyan)]"
                >
                  <SearchCheck className="h-3.5 w-3.5 shrink-0 text-[var(--brand-cyan)]" aria-hidden="true" />
                  <span>Technical SEO, GEO &amp; AEO</span>
                </a>
              </li>
              <li>
                <a href="#services" className="inline-flex items-center gap-2 transition hover:text-[var(--brand-cyan)]">
                  <FilePenLine className="h-3.5 w-3.5 shrink-0 text-[var(--brand-indigo)]" aria-hidden="true" />
                  <span>Strategic Content &amp; CRO Copy</span>
                </a>
              </li>
              <li>
                <a
                  href="#case-studies"
                  className="inline-flex items-center gap-2 transition hover:text-[var(--brand-cyan)]"
                >
                  <LineChart className="h-3.5 w-3.5 shrink-0 text-[var(--brand-success)]" aria-hidden="true" />
                  <span>Verified Case Studies &amp; ROI</span>
                </a>
              </li>
            </ul>
          </nav>

          {/* Col 3: Machine-Readable Search & AI Index (All items with matching Lucide icons) */}
          <nav aria-label="Crawler & Machine Readable Resources">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--fg)]">
              Search &amp; AI Index
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--muted)]">
              <li>
                <a
                  href="/llms.txt"
                  className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--fg)] transition hover:text-[var(--brand-cyan)]"
                >
                  <FileText className="h-3.5 w-3.5 shrink-0 text-[var(--brand-cyan)]" aria-hidden="true" />
                  <span>/llms.txt</span>
                </a>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  className="inline-flex items-center gap-2 font-mono text-xs transition hover:text-[var(--brand-cyan)]"
                >
                  <Map className="h-3.5 w-3.5 shrink-0 text-[var(--brand-indigo)]" aria-hidden="true" />
                  <span>/sitemap.xml</span>
                </a>
              </li>
              <li>
                <a
                  href="/robots.txt"
                  className="inline-flex items-center gap-2 font-mono text-xs transition hover:text-[var(--brand-cyan)]"
                >
                  <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-[var(--brand-success)]" aria-hidden="true" />
                  <span>/robots.txt</span>
                </a>
              </li>
              <li>
                <a href="#faq" className="inline-flex items-center gap-2 transition hover:text-[var(--brand-cyan)]">
                  <HelpCircle className="h-3.5 w-3.5 shrink-0 text-[var(--brand-cyan)]" aria-hidden="true" />
                  <span>AEO Knowledge FAQ</span>
                </a>
              </li>
            </ul>
          </nav>

          {/* Col 4: Direct Contact & Social Pills (Ample width for full single-line email + copy button) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--fg)]">
                Direct Contact
              </h3>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-[var(--brand-success)] whitespace-nowrap">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                Accepting Q1 Builds
              </span>
            </div>

            {/* Single-line crisp email pill with 1-click Copy button */}
            <CopyEmailCard email={SITE_CONFIG.contact.email} />

            {/* Sleek Social Action Buttons */}
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[var(--border-color)] bg-[var(--surface)] px-3.5 py-2.5 text-xs font-bold text-[var(--fg)] transition hover:border-[var(--brand-cyan)] hover:text-[var(--brand-cyan)]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--brand-cyan)]" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[var(--border-color)] bg-[var(--surface)] px-3.5 py-2.5 text-xs font-bold text-[var(--fg)] transition hover:border-[var(--brand-cyan)] hover:text-[var(--brand-cyan)]"
              >
                <span>Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--brand-cyan)]" aria-hidden="true" />
              </a>
            </div>

            <p className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--muted)]">
              <Terminal className="h-3.5 w-3.5 text-[var(--brand-indigo)]" aria-hidden="true" />
              <span>Avg. Engineering Reply: &lt; 4 Hours</span>
            </p>
          </div>
        </div>

        {/* Bottom Copyright & Stack Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-color)] pt-7 text-xs text-[var(--muted)] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} <strong className="text-[var(--fg)]">{SITE_CONFIG.name}</strong> —
            Founded by {SITE_CONFIG.founder.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px]">
            Built with Next.js 15 RSC • TypeScript • Tailwind CSS • GSAP • JSON-LD <code>@graph</code>
          </p>
        </div>
      </div>
    </footer>
  );
}
