"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Globe,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  Unlock,
  XCircle,
  Zap,
} from "lucide-react";
import type { AuditResult, DiagnosticCheckItem } from "@/app/api/ai-audit/route";
import { HeroNeuralCanvas } from "./HeroNeuralCanvas";

const QUICK_TEST_DOMAINS = [
  { label: "cloudflare.com", domain: "cloudflare.com" },
  { label: "anthropic.com", domain: "anthropic.com" },
  { label: "example.com", domain: "example.com" },
];

function CheckBadgeIcon({ item }: { item: DiagnosticCheckItem }) {
  if (item.passed) {
    return <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />;
  }
  if (item.severity === "critical") {
    return <XCircle className="h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />;
  }
  return <AlertCircle className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />;
}

export function HeroGodlyBanner() {
  const [domainInput, setDomainInput] = useState("");
  const [scanState, setScanState] = useState<"idle" | "scanning" | "ready" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [auditData, setAuditData] = useState<AuditResult | null>(null);

  // Inline Value-Unlock Lead Gate state (Zero-mailto-friction!)
  const [leadEmail, setLeadEmail] = useState("");
  const [leadName, setLeadName] = useState("");
  const [unlockState, setUnlockState] = useState<"locked" | "submitting" | "unlocked">("locked");
  const [leadError, setLeadError] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);

  const cleanDomain = (raw: string) =>
    raw
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\//i, "")
      .replace(/\/.*$/, "")
      .replace(/:\d+$/, "");

  const executeLiveScan = async (rawTarget: string) => {
    const cleaned = cleanDomain(rawTarget);

    if (!cleaned) {
      setScanState("error");
      setAuditData(null);
      setErrorMsg("Please enter a website domain first (for example: yourcompany.com).");
      inputRef.current?.focus();
      return;
    }

    if (!/^([a-z0-9-]+\.)+[a-z]{2,}$/.test(cleaned)) {
      setScanState("error");
      setAuditData(null);
      setErrorMsg("Enter a valid domain format like stripe.com or yourcompany.com.");
      inputRef.current?.focus();
      return;
    }

    setErrorMsg("");
    setLeadError("");
    setUnlockState("locked");
    setScanState("scanning");

    try {
      const res = await fetch("/api/ai-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain: cleaned }),
      });

      const data = (await res.json()) as AuditResult & { error?: string };

      if (!res.ok || data.error) {
        setScanState("error");
        setAuditData(null);
        setErrorMsg(data.error || `Could not scan ${cleaned}. Please check the URL.`);
        return;
      }

      setAuditData(data);
      setScanState("ready");
    } catch {
      setScanState("error");
      setAuditData(null);
      setErrorMsg("Network timeout while scanning domain. Please try again.");
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void executeLiveScan(domainInput);
  };

  const handleUnlockFullAudit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!auditData) return;

    const trimmedEmail = leadEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setLeadError("Please enter a valid work email to unlock all 8 checks & your video audit.");
      return;
    }

    setLeadError("");
    setUnlockState("submitting");

    try {
      const allChecks = [...auditData.publicChecks, ...auditData.lockedChecks];
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "hero-ai-scanner",
          name: leadName.trim(),
          email: trimmedEmail,
          website: auditData.domain,
          score: auditData.score,
          opportunitiesCount: auditData.opportunitiesCount,
          auditSummary: allChecks.map((c) => `${c.title}: ${c.detail}`),
        }),
      });

      const payload = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !payload.ok) {
        setUnlockState("locked");
        setLeadError(payload.error || "Could not unlock report. Please try again.");
        return;
      }

      // Immediately unlock the 5 hidden checks right on the screen AND confirm 5-min video audit!
      setUnlockState("unlocked");
    } catch {
      setUnlockState("locked");
      setLeadError("Connection error. Please try again.");
    }
  };

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative -mt-24 overflow-hidden bg-[#03060d] pt-36 pb-20 text-white sm:pt-44 sm:pb-28"
    >
      {/* 1. Deep Atmospheric Horizon Arcs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-44 left-1/2 h-[34rem] w-[72rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.22)_0%,rgba(99,102,241,0.14)_38%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-48 w-[85rem] -translate-x-1/2 bg-[radial-gradient(ellipse_at_bottom,rgba(56,189,248,0.18)_0%,transparent_70%)]"
      />

      {/* 2. Interactive 60fps Cursor-Reactive Neural Knowledge Graph Canvas */}
      <HeroNeuralCanvas energized={scanState === "scanning"} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-sky-400/50 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          {/* Minimalist Studio Status Pill */}
          <div
            data-gsap="hero-item"
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-xl"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-radar-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>Engineering Web Apps &amp; AI Search Dominance</span>
            <span className="text-white/25">|</span>
            <span className="font-mono text-[11px] font-semibold text-sky-300">US • UK • EU • GCC</span>
          </div>

          {/* Monumental Contrast Typography */}
          <h1
            id="hero-heading"
            data-gsap="hero-item"
            className="font-display text-4xl font-bold tracking-[-0.035em] text-balance sm:text-6xl lg:text-[4.85rem] lg:leading-[1.03]"
          >
            <span className="bg-gradient-to-b from-white via-white to-slate-400 bg-clip-text text-transparent">
              We build web platforms that
            </span>{" "}
            <span className="block sm:inline font-editorial text-5xl font-normal italic tracking-normal bg-gradient-to-r from-sky-300 via-cyan-200 to-indigo-300 bg-clip-text text-transparent sm:text-7xl lg:text-[5.4rem]">
              Google &amp; AI recommend first.
            </span>
          </h1>

          {/* Supporting Proposition */}
          <p
            data-gsap="hero-item"
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300/90 text-balance sm:text-xl"
          >
            Custom <strong className="font-semibold text-white">Next.js SaaS &amp; e-commerce engineering</strong>{" "}
            fused with <strong className="font-semibold text-white">Technical SEO, GEO &amp; AEO</strong>—so your brand
            loads in 0.8 seconds and wins high-intent buyers across Google, ChatGPT, and Perplexity.
          </p>

          {/* STEP 1: ZERO-FRICTION LIVE DOMAIN SCANNER BAR */}
          <div data-gsap="hero-item" className="mx-auto mt-10 max-w-2xl">
            <div className="glow-beam-frame shadow-[0_20px_70px_-15px_rgba(56,189,248,0.38)] transition-shadow focus-within:shadow-[0_20px_85px_-10px_rgba(56,189,248,0.65)]">
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Live Website AI Visibility & Technical SEO Scanner"
                className="flex flex-col gap-2 rounded-[calc(1.75rem-1.5px)] bg-[#080e1e]/95 p-2 backdrop-blur-2xl transition focus-within:bg-[#0a1226] sm:flex-row sm:items-center"
              >
                <div className="flex flex-1 items-center gap-3 px-3.5 py-2">
                  <Globe className="h-5 w-5 shrink-0 text-sky-400" aria-hidden="true" />
                  <label htmlFor="hero-domain-scan" className="sr-only">
                    Enter your website domain to run a live AI &amp; SSR audit
                  </label>
                  <input
                    ref={inputRef}
                    id="hero-domain-scan"
                    name="domain"
                    type="text"
                    autoComplete="url"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    value={domainInput}
                    onChange={(e) => {
                      setDomainInput(e.target.value);
                      if (scanState === "error") {
                        setScanState("idle");
                        setErrorMsg("");
                      }
                    }}
                    placeholder="Enter your website URL (e.g. yourcompany.com)..."
                    className="command-input-clean w-full border-none bg-transparent font-mono text-sm text-white placeholder:text-slate-400 sm:text-base"
                  />
                </div>

                <button
                  type="submit"
                  disabled={scanState === "scanning"}
                  className="inline-flex min-h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-400 via-cyan-300 to-indigo-400 px-6 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-sky-400/25 transition hover:brightness-110 disabled:opacity-70"
                >
                  {scanState === "scanning" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Auditing 8 Signals...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                      <span>Test My AI Visibility</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            </div>

            {scanState === "error" && errorMsg && (
              <div
                role="alert"
                className="mt-3 inline-flex items-center gap-2 rounded-xl border border-rose-500/35 bg-rose-950/60 px-4 py-2 text-xs font-semibold text-rose-200 backdrop-blur-md"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Quick-Try Real Live Domains */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-2 text-xs text-slate-400">
              <span>Test real live sites:</span>
              {QUICK_TEST_DOMAINS.map((item) => {
                const isSelected = auditData?.domain === item.domain && scanState === "ready";
                return (
                  <button
                    key={item.domain}
                    type="button"
                    disabled={scanState === "scanning"}
                    onClick={() => {
                      setDomainInput(item.domain);
                      void executeLiveScan(item.domain);
                    }}
                    className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[11px] transition disabled:opacity-50 ${
                      isSelected
                        ? "border-sky-400 bg-sky-400/15 font-bold text-sky-200"
                        : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-sky-400/50 hover:text-sky-300"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <span className="hidden sm:inline text-white/20">•</span>
              <a
                href="#estimator"
                className="inline-flex items-center gap-1 font-semibold text-sky-300 transition hover:text-white"
              >
                <span>Or open Project Cost Estimator</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* STEP 2: HIGH-CONVERTING "VALUE-FIRST TEASER + BLURRED DIAGNOSTIC GATE" */}
          {scanState === "ready" && auditData && (
            <div
              role="region"
              aria-label={`Live AI & Technical SEO Diagnostic for ${auditData.domain}`}
              className="mx-auto mt-7 max-w-3xl overflow-hidden rounded-3xl border border-sky-400/35 bg-slate-900/95 p-5 text-left shadow-[0_25px_80px_-15px_rgba(2,132,199,0.35)] backdrop-blur-2xl sm:p-6"
            >
              {/* Report Header: Live Score + Scan Speed */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Bot className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span className="font-mono text-xs font-bold text-white sm:text-sm">
                    8-Point Audit: <span className="text-sky-300">{auditData.domain}</span>
                  </span>
                  <span className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                    {auditData.responseTimeMs}ms live HTTP
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {auditData.opportunitiesCount > 0 && (
                    <span className="rounded-full bg-rose-500/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-rose-300">
                      {auditData.opportunitiesCount} Gaps Found
                    </span>
                  )}
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-xs font-extrabold ${
                      auditData.score >= 80
                        ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/40"
                        : auditData.score >= 55
                          ? "bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/40"
                          : "bg-rose-500/20 text-rose-300 ring-1 ring-rose-400/40"
                    }`}
                  >
                    Score: {auditData.score}/100
                  </span>
                </div>
              </div>

              {/* PART A: 3 FREE INSTANT CHECKS (Proves tool is 100% genuine!) */}
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {auditData.publicChecks.map((check) => (
                  <div
                    key={check.id}
                    className="flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-950/80 p-3.5"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          {check.title}
                        </span>
                        <CheckBadgeIcon item={check} />
                      </div>
                      <p
                        className={`mt-1.5 text-xs font-bold leading-snug ${
                          check.passed
                            ? "text-emerald-300"
                            : check.severity === "critical"
                              ? "text-rose-300"
                              : "text-amber-300"
                        }`}
                      >
                        {check.detail}
                      </p>
                    </div>
                    <p className="mt-2 border-t border-white/5 pt-2 text-[11px] leading-tight text-slate-400">
                      {check.businessImpact}
                    </p>
                  </div>
                ))}
              </div>

              {/* PART B: 5 DEEPER ARCHITECTURE CHECKS (Gated behind instant 1-click work email unlock!) */}
              {unlockState !== "unlocked" ? (
                <div className="relative mt-4 overflow-hidden rounded-2xl border border-sky-400/30 bg-slate-950/90 p-5">
                  {/* Blurred Preview of the Actual 5 Remaining Checks (Zeigarnik Curiosity Gap) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none grid select-none gap-2.5 opacity-35 blur-[5px] sm:grid-cols-2"
                  >
                    {auditData.lockedChecks.slice(0, 4).map((hiddenItem) => (
                      <div
                        key={hiddenItem.id}
                        className="rounded-xl border border-white/10 bg-slate-900 p-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] text-slate-300">{hiddenItem.title}</span>
                          <Lock className="h-3.5 w-3.5 text-amber-400" />
                        </div>
                        <p className="mt-1 text-xs font-bold text-amber-300">{hiddenItem.detail}</p>
                      </div>
                    ))}
                  </div>

                  {/* High-Converting Inline Lead Capture Overlay (NO mailto app popup!) */}
                  <div className="relative z-10 -mt-28 rounded-2xl border border-sky-400/40 bg-[#070e20]/95 p-4 shadow-2xl backdrop-blur-xl sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-sky-300">
                        <Lock className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                        <span>
                          Unlock All 5 Remaining Checks + Free 5-Min Video Fix Plan
                        </span>
                      </span>
                      <span className="text-[11px] text-emerald-300 font-semibold">
                        Instant On-Screen Unlock
                      </span>
                    </div>

                    <p className="mt-1.5 text-xs text-slate-300">
                      Reveal <strong>{auditData.domain}</strong>&apos;s AI Crawler Rules, Canonical SEO, AEO Table
                      Extraction &amp; Sitemap Latency right now—and get Principal Architect{" "}
                      <strong>Muhammad Farooq&apos;s</strong> custom 5-min video roadmap sent to your inbox.
                    </p>

                    <form onSubmit={handleUnlockFullAudit} noValidate className="mt-3.5 flex flex-col gap-2.5 sm:flex-row">
                      <label htmlFor="unlock-name" className="sr-only">
                        Your Name
                      </label>
                      <input
                        id="unlock-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                        placeholder="Your Name"
                        className="command-input-clean min-h-11 rounded-xl border border-white/15 bg-slate-900/90 px-3.5 py-2 text-xs text-white placeholder:text-slate-400 focus:border-sky-400 sm:w-40"
                      />

                      <label htmlFor="unlock-email" className="sr-only">
                        Work Email
                      </label>
                      <input
                        id="unlock-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={leadEmail}
                        onChange={(e) => {
                          setLeadEmail(e.target.value);
                          if (leadError) setLeadError("");
                        }}
                        placeholder="Work Email (e.g. alex@company.com) *"
                        className="command-input-clean min-h-11 flex-1 rounded-xl border border-white/15 bg-slate-900/90 px-3.5 py-2 text-xs text-white placeholder:text-slate-400 focus:border-sky-400"
                      />

                      <button
                        type="submit"
                        disabled={unlockState === "submitting"}
                        className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-400 px-5 py-2.5 text-xs font-extrabold text-slate-950 shadow-lg shadow-sky-400/25 transition hover:brightness-110 disabled:opacity-70"
                      >
                        {unlockState === "submitting" ? (
                          <>
                            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                            <span>Unlocking...</span>
                          </>
                        ) : (
                          <>
                            <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Unlock Full Report &amp; Video Audit</span>
                          </>
                        )}
                      </button>
                    </form>

                    {leadError && (
                      <p role="alert" className="mt-2 text-xs font-semibold text-rose-300">
                        {leadError}
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                /* UNLOCKED STATE: Shows all 5 remaining technical checks + Confirmed Video Audit Alert! */
                <div className="mt-4 space-y-4">
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {auditData.lockedChecks.map((check) => (
                      <div
                        key={check.id}
                        className="flex flex-col justify-between rounded-2xl border border-sky-400/25 bg-slate-950/85 p-3.5"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300">
                              {check.title}
                            </span>
                            <CheckBadgeIcon item={check} />
                          </div>
                          <p
                            className={`mt-1.5 text-xs font-bold leading-snug ${
                              check.passed
                                ? "text-emerald-300"
                                : check.severity === "critical"
                                  ? "text-rose-300"
                                  : "text-amber-300"
                            }`}
                          >
                            {check.detail}
                          </p>
                        </div>
                        <p className="mt-2 border-t border-white/5 pt-2 text-[11px] leading-tight text-slate-400">
                          {check.businessImpact}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-emerald-400/35 bg-emerald-500/12 px-4 py-3.5 sm:flex-row sm:items-center">
                    <div className="flex items-start gap-2.5">
                      <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                      <div className="text-xs text-slate-100">
                        <p className="font-bold text-emerald-300">
                          Full 8-Point Report Unlocked &amp; 5-Min Video Audit Queued!
                        </p>
                        <p className="mt-0.5 text-slate-300">
                          Principal Architect <strong>Muhammad Farooq</strong> will send your custom{" "}
                          <strong>{auditData.domain}</strong> teardown video to <strong>{leadEmail}</strong> within 24
                          hours.
                        </p>
                      </div>
                    </div>

                    <a
                      href="#estimator"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-extrabold text-slate-950 transition hover:bg-sky-200"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Calculate Project Budget →</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Clean High-Trust Architectural Metrics Ribbon */}
        <div
          data-gsap="reveal-group"
          className="mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-6 border-t border-white/10 pt-10 sm:grid-cols-4"
        >
          {[
            {
              value: "0.8s",
              label: "Median Mobile LCP",
              note: "99/100 Core Web Vitals",
              icon: Zap,
            },
            {
              value: "+284%",
              label: "Inbound SQL Demos",
              note: "Verified B2B SaaS lift",
              icon: CheckCircle2,
            },
            {
              value: "#1 Cited",
              label: "ChatGPT & Perplexity",
              note: "Connected @graph + /llms.txt",
              icon: Bot,
            },
            {
              value: "100% SSR",
              label: "Zero-JS Bot HTML",
              note: "Next.js 15 Server Components",
              icon: Sparkles,
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} data-gsap="reveal-card" className="text-center sm:text-left">
                <div className="inline-flex items-center gap-2">
                  <Icon className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {stat.value}
                  </span>
                </div>
                <p className="mt-1 text-xs font-bold text-slate-200 sm:text-sm">{stat.label}</p>
                <p className="mt-0.5 font-mono text-[11px] text-slate-400">{stat.note}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
