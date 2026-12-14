"use client";

import { useMemo, useRef, useState, type FormEvent } from "react";
import {
  Calculator,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  Mail,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

interface ScopeOption {
  id: string;
  label: string;
  tagline: string;
  minUsd: number;
  maxUsd: number;
  weeks: number;
  isMonthly?: boolean;
}

const SCOPE_OPTIONS: ScopeOption[] = [
  {
    id: "saas-app",
    label: "Custom Web App & SaaS Platform",
    tagline: "React/Next.js, Node.js APIs, Auth, Billing & Cloud Infra",
    minUsd: 12000,
    maxUsd: 26000,
    weeks: 8,
  },
  {
    id: "web-ecommerce",
    label: "Full-Stack Website / Headless Commerce",
    tagline: "99+ CWV Next.js Site, Headless CMS or Storefront Checkout",
    minUsd: 6500,
    maxUsd: 14500,
    weeks: 5,
  },
  {
    id: "seo-geo-aeo",
    label: "Technical SEO, GEO & AEO Architecture",
    tagline: "SSR Audit, JSON-LD @graph, llms.txt & AI Citation Sprints",
    minUsd: 2800,
    maxUsd: 5500,
    weeks: 3,
  },
  {
    id: "content-copy",
    label: "Strategic Content & Conversion Copywriting",
    tagline: "Answer-First Pillar Guides, CRO Landing Pages & Comparisons",
    minUsd: 1800,
    maxUsd: 4200,
    weeks: 2,
  },
];

const SCALE_TIERS = [
  {
    id: "growth",
    label: "Growth / Series A",
    detail: "Focused MVP or 10–25 high-intent routes",
    multiplier: 1,
  },
  {
    id: "midmarket",
    label: "Mid-Market Scale",
    detail: "Custom integrations, 25–100+ routes & schema hubs",
    multiplier: 1.45,
  },
  {
    id: "enterprise",
    label: "Enterprise Multi-Region",
    detail: "SSO/RBAC, multi-locale SEO/GEO & dedicated squad",
    multiplier: 2.0,
  },
] as const;

const TIMELINE_OPTIONS = [
  { id: "standard", label: "Standard Sprint Cadence", multiplier: 1 },
  { id: "accelerated", label: "Accelerated Priority (+20%)", multiplier: 1.2 },
  { id: "flexible", label: "Phased Roadmap (-10%)", multiplier: 0.9 },
] as const;

export function ProjectEstimator() {
  const [selectedScopes, setSelectedScopes] = useState<string[]>(["web-ecommerce", "seo-geo-aeo"]);
  const [scaleTier, setScaleTier] = useState<string>("growth");
  const [timeline, setTimeline] = useState<string>("standard");

  const [fullName, setFullName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [projectNotes, setProjectNotes] = useState("");

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedOk, setSubmittedOk] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const toggleScope = (id: string) => {
    setSelectedScopes((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      return [...prev, id];
    });
  };

  const estimate = useMemo(() => {
    const activeOptions = SCOPE_OPTIONS.filter((opt) => selectedScopes.includes(opt.id));
    const tierObj = SCALE_TIERS.find((t) => t.id === scaleTier) ?? SCALE_TIERS[0];
    const timeObj = TIMELINE_OPTIONS.find((t) => t.id === timeline) ?? TIMELINE_OPTIONS[0];

    const rawMin = activeOptions.reduce((sum, item) => sum + item.minUsd, 0);
    const rawMax = activeOptions.reduce((sum, item) => sum + item.maxUsd, 0);

    // Multi-pillar bundle efficiency (10% savings when combining engineering + search/content)
    const bundleFactor = activeOptions.length >= 2 ? 0.9 : 1;
    const min = Math.round((rawMin * tierObj.multiplier * timeObj.multiplier * bundleFactor) / 100) * 100;
    const max = Math.round((rawMax * tierObj.multiplier * timeObj.multiplier * bundleFactor) / 100) * 100;

    const maxWeeks = Math.max(...activeOptions.map((o) => o.weeks), 2);
    const estWeeks = Math.max(
      2,
      Math.round(maxWeeks * (tierObj.multiplier > 1.5 ? 1.35 : 1) * (timeline === "accelerated" ? 0.75 : 1))
    );

    return {
      min,
      max,
      estWeeks,
      hasBundleDiscount: activeOptions.length >= 2,
      activeLabels: activeOptions.map((o) => o.label),
      tierLabel: tierObj.label,
      timelineLabel: timeObj.label,
    };
  }, [selectedScopes, scaleTier, timeline]);

  const validateField = (name: string, value: string): string => {
    if (name === "fullName" && value.trim().length < 2) {
      return "Please enter your full name (at least 2 characters).";
    }
    if (name === "workEmail") {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
      if (!emailOk) return "Please enter a valid work email address.";
    }
    if (name === "websiteUrl" && value.trim().length > 0) {
      const urlOk = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/.*)?$/i.test(value.trim());
      if (!urlOk) return "Enter a valid domain or URL (e.g., https://acme.com).";
    }
    return "";
  };

  const handleBlur = (name: string, value: string) => {
    if (!value.trim() && name !== "fullName" && name !== "workEmail") return;
    const err = validateField(name, value);
    setFieldErrors((prev) => ({ ...prev, [name]: err }));
  };

  const clearErrorOnInput = (name: string, value: string) => {
    if (fieldErrors[name]) {
      const err = validateField(name, value);
      if (!err) {
        setFieldErrors((prev) => ({ ...prev, [name]: "" }));
      }
    }
  };

  const buildBriefSummary = () => {
    return [
      `Hi Farooq! I'd like an Enterprise Project Estimate & Free 5-Min AI Search Audit.`,
      ``,
      `Name: ${fullName.trim()}`,
      `Email: ${workEmail.trim()}`,
      `Website: ${websiteUrl.trim() || "New Build / Not Live Yet"}`,
      `Selected Capabilities: ${estimate.activeLabels.join(" + ")}`,
      `Organization Tier: ${estimate.tierLabel}`,
      `Delivery Cadence: ${estimate.timelineLabel}`,
      `Estimated Range: $${estimate.min.toLocaleString()} – $${estimate.max.toLocaleString()} (~${estimate.estWeeks} weeks)`,
      projectNotes.trim() ? `Key Objectives: ${projectNotes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  };

  const runFullValidation = (): boolean => {
    const errors: Record<string, string> = {
      fullName: validateField("fullName", fullName),
      workEmail: validateField("workEmail", workEmail),
      websiteUrl: validateField("websiteUrl", websiteUrl),
    };

    setFieldErrors(errors);
    const firstErrorKey = Object.keys(errors).find((k) => Boolean(errors[k]));

    if (firstErrorKey && formRef.current) {
      const invalidEl = formRef.current.querySelector<HTMLElement>(`[name="${firstErrorKey}"]`);
      invalidEl?.focus();
      return false;
    }
    return true;
  };

  const handleSubmitDirectLead = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!runFullValidation()) return;

    setSubmitting(true);
    setStatusMessage("");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "project-estimator",
          name: fullName.trim(),
          email: workEmail.trim(),
          website: websiteUrl.trim(),
          selectedCapabilities: estimate.activeLabels,
          tier: estimate.tierLabel,
          timeline: estimate.timelineLabel,
          estimatedRange: `$${estimate.min.toLocaleString()} – $${estimate.max.toLocaleString()} (~${estimate.estWeeks} weeks)`,
          notes: projectNotes.trim(),
        }),
      });

      const payload = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !payload.ok) {
        setStatusMessage(
          payload.error ||
            `Could not submit automatically—click 'Copy Brief' below or email ${SITE_CONFIG.contact.email}.`
        );
        setSubmitting(false);
        return;
      }

      setSubmittedOk(true);
      setStatusMessage(
        `Project scope received! Principal Architect ${SITE_CONFIG.founder.name} will reply to ${workEmail.trim()} with your custom blueprint & 5-min AI video audit within 24 hours.`
      );
    } catch {
      setStatusMessage(
        `Network error—please use 'Copy Brief' below and email ${SITE_CONFIG.contact.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyBrief = async () => {
    if (!runFullValidation()) return;
    try {
      await navigator.clipboard.writeText(
        `To: ${SITE_CONFIG.contact.email}\n\n${buildBriefSummary()}`
      );
      setStatusMessage(
        `Project brief copied! You can paste and email it directly to ${SITE_CONFIG.contact.email}.`
      );
    } catch {
      setStatusMessage(
        `Please email your project brief directly to ${SITE_CONFIG.contact.email}.`
      );
    }
  };

  return (
    <div className="glass-panel rounded-3xl p-6 shadow-2xl sm:p-8 lg:p-12">
      <form
        ref={formRef}
        action={`mailto:${SITE_CONFIG.contact.email}`}
        method="POST"
        aria-labelledby="estimator-heading"
        onSubmit={handleSubmitDirectLead}
        noValidate
        className="grid gap-10 lg:grid-cols-12"
      >
        {/* Left column: Interactive Scope Configurator */}
        <div className="space-y-8 lg:col-span-7">
          {/* Step 1: Multi-select Checkboxes (2+ non-exclusive options per Modern Web Guidance) */}
          <fieldset className="space-y-3">
            <legend className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[var(--fg)]">
              <Calculator className="h-4 w-4 text-[var(--brand-cyan)]" aria-hidden="true" />
              <span>1. Select Capabilities to Combine (10% Unified Stack Savings)</span>
            </legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {SCOPE_OPTIONS.map((option) => {
                const checked = selectedScopes.includes(option.id);
                const inputId = `scope-${option.id}`;
                return (
                  <div
                    key={option.id}
                    className={`relative flex items-start gap-3 rounded-2xl border p-4 transition ${
                      checked
                        ? "border-[var(--brand-cyan)] bg-[var(--surface-elevated)] shadow-md"
                        : "border-[var(--border-color)] bg-[var(--surface-subtle)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <input
                      id={inputId}
                      name="capabilities"
                      type="checkbox"
                      value={option.id}
                      checked={checked}
                      onChange={() => toggleScope(option.id)}
                      className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded"
                    />
                    <label htmlFor={inputId} className="cursor-pointer select-none">
                      <span className="block text-sm font-bold text-[var(--fg)]">{option.label}</span>
                      <span className="mt-1 block text-xs leading-relaxed text-[var(--muted)]">
                        {option.tagline}
                      </span>
                    </label>
                  </div>
                );
              })}
            </div>
          </fieldset>

          {/* Step 2: Visible Radio Group (3 mutually exclusive options per Modern Web Guidance) */}
          <fieldset className="space-y-3">
            <legend className="mb-3 text-sm font-bold uppercase tracking-wider text-[var(--fg)]">
              2. Platform Complexity &amp; Scale Tier
            </legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {SCALE_TIERS.map((tier) => {
                const selected = scaleTier === tier.id;
                const radioId = `tier-${tier.id}`;
                return (
                  <div
                    key={tier.id}
                    className={`flex items-start gap-2.5 rounded-2xl border p-3.5 transition ${
                      selected
                        ? "border-[var(--brand-cyan)] bg-[var(--surface-elevated)]"
                        : "border-[var(--border-color)] bg-[var(--surface-subtle)]"
                    }`}
                  >
                    <input
                      id={radioId}
                      type="radio"
                      name="scaleTier"
                      value={tier.id}
                      checked={selected}
                      onChange={() => setScaleTier(tier.id)}
                      className="mt-1 h-4 w-4 shrink-0 cursor-pointer"
                    />
                    <label htmlFor={radioId} className="cursor-pointer select-none">
                      <span className="block text-sm font-bold text-[var(--fg)]">{tier.label}</span>
                      <span className="mt-0.5 block text-xs text-[var(--muted)]">{tier.detail}</span>
                    </label>
                  </div>
                );
              })}
            </div>
          </fieldset>

          {/* Step 3: Delivery Cadence Radio Group */}
          <fieldset className="space-y-3">
            <legend className="mb-3 text-sm font-bold uppercase tracking-wider text-[var(--fg)]">
              3. Target Delivery Velocity
            </legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {TIMELINE_OPTIONS.map((item) => {
                const selected = timeline === item.id;
                const radioId = `timeline-${item.id}`;
                return (
                  <div
                    key={item.id}
                    className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3 transition ${
                      selected
                        ? "border-[var(--brand-cyan)] bg-[var(--surface-elevated)]"
                        : "border-[var(--border-color)] bg-[var(--surface-subtle)]"
                    }`}
                  >
                    <input
                      id={radioId}
                      type="radio"
                      name="timeline"
                      value={item.id}
                      checked={selected}
                      onChange={() => setTimeline(item.id)}
                      className="h-4 w-4 shrink-0 cursor-pointer"
                    />
                    <label
                      htmlFor={radioId}
                      className="cursor-pointer select-none text-xs font-semibold text-[var(--fg)]"
                    >
                      {item.label}
                    </label>
                  </div>
                );
              })}
            </div>
          </fieldset>

          {/* Step 4: Accessible Contact & Audit Capture Fields */}
          <div className="grid gap-4 border-t border-[var(--border-color)] pt-6 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="est-full-name" className="text-xs font-bold text-[var(--fg)]">
                Full Name <span aria-hidden="true" className="text-sky-500">*</span>
              </label>
              <input
                id="est-full-name"
                name="fullName"
                type="text"
                required
                autoComplete="name"
                enterKeyHint="next"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  clearErrorOnInput("fullName", e.target.value);
                }}
                onBlur={(e) => handleBlur("fullName", e.target.value)}
                aria-invalid={Boolean(fieldErrors.fullName) || undefined}
                aria-describedby={fieldErrors.fullName ? "err-fullName" : undefined}
                placeholder="Alex Rivera"
                className="min-h-12 rounded-xl border border-[var(--border-color)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-base text-[var(--fg)] placeholder:text-[var(--muted)]/60"
              />
              {fieldErrors.fullName && (
                <p id="err-fullName" className="text-xs font-medium text-red-500">
                  {fieldErrors.fullName}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="est-work-email" className="text-xs font-bold text-[var(--fg)]">
                Work Email <span aria-hidden="true" className="text-sky-500">*</span>
              </label>
              <input
                id="est-work-email"
                name="workEmail"
                type="email"
                required
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="next"
                value={workEmail}
                onChange={(e) => {
                  setWorkEmail(e.target.value);
                  clearErrorOnInput("workEmail", e.target.value);
                }}
                onBlur={(e) => handleBlur("workEmail", e.target.value)}
                aria-invalid={Boolean(fieldErrors.workEmail) || undefined}
                aria-describedby={fieldErrors.workEmail ? "err-workEmail" : undefined}
                placeholder="alex@company.com"
                className="min-h-12 rounded-xl border border-[var(--border-color)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-base text-[var(--fg)] placeholder:text-[var(--muted)]/60"
              />
              {fieldErrors.workEmail && (
                <p id="err-workEmail" className="text-xs font-medium text-red-500">
                  {fieldErrors.workEmail}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label htmlFor="est-website-url" className="text-xs font-bold text-[var(--fg)]">
                Current Website URL (Optional — unlocks free 5-min AI Search &amp; CWV Video Audit)
              </label>
              <input
                id="est-website-url"
                name="websiteUrl"
                type="url"
                autoComplete="url"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="next"
                value={websiteUrl}
                onChange={(e) => {
                  setWebsiteUrl(e.target.value);
                  clearErrorOnInput("websiteUrl", e.target.value);
                }}
                onBlur={(e) => handleBlur("websiteUrl", e.target.value)}
                aria-invalid={Boolean(fieldErrors.websiteUrl) || undefined}
                aria-describedby={fieldErrors.websiteUrl ? "err-websiteUrl" : "hint-websiteUrl"}
                placeholder="https://yourcompany.com"
                className="min-h-12 rounded-xl border border-[var(--border-color)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-base text-[var(--fg)] placeholder:text-[var(--muted)]/60"
              />
              <span id="hint-websiteUrl" className="text-xs text-[var(--muted)]">
                We test how your domain renders for Googlebot, ChatGPT, and Perplexity within 24 hours.
              </span>
              {fieldErrors.websiteUrl && (
                <p id="err-websiteUrl" className="text-xs font-medium text-red-500">
                  {fieldErrors.websiteUrl}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label htmlFor="est-notes" className="text-xs font-bold text-[var(--fg)]">
                Key Goals, Tech Stack, or Target Markets (Optional)
              </label>
              <textarea
                id="est-notes"
                name="projectNotes"
                rows={3}
                value={projectNotes}
                onChange={(e) => setProjectNotes(e.target.value)}
                placeholder="e.g., Migrating marketing site + docs to Next.js App Router and building a GEO citation hub for US enterprise buyers..."
                className="rounded-xl border border-[var(--border-color)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-base text-[var(--fg)] placeholder:text-[var(--muted)]/60"
              />
            </div>

            {/* Honeypot field hidden from assistive technology */}
            <input
              type="text"
              name="company_fax_hp"
              tabIndex={-1}
              aria-hidden="true"
              autoComplete="off"
              className="sr-only"
            />
          </div>
        </div>

        {/* Right column: Real-time Estimate Summary & Submission */}
        <div className="lg:col-span-5">
          <div className="glass-panel-elevated sticky top-28 flex flex-col justify-between rounded-3xl p-6 sm:p-8">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--brand-cyan)]">
                  Live Ballpark Estimate
                </span>
                {estimate.hasBundleDiscount && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-bold text-[var(--brand-success)]">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    10% Unified Stack Discount
                  </span>
                )}
              </div>

              <div>
                <p className="text-3xl font-extrabold tracking-tight text-[var(--fg)] sm:text-4xl">
                  ${estimate.min.toLocaleString()} – ${estimate.max.toLocaleString()}
                </p>
                <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-[var(--muted)]">
                  <Clock className="h-4 w-4 text-[var(--brand-indigo)]" aria-hidden="true" />
                  <span>
                    Estimated Sprint Delivery: <strong className="text-[var(--fg)]">~{estimate.estWeeks} Weeks</strong>
                  </span>
                </p>
              </div>

              <div className="space-y-2.5 border-y border-[var(--border-color)] py-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                  Included in Your Blueprint
                </p>
                <ul className="space-y-2 text-sm text-[var(--fg)]">
                  {estimate.activeLabels.map((label) => (
                    <li key={label} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-cyan)]"
                        aria-hidden="true"
                      />
                      <span>{label}</span>
                    </li>
                  ))}
                  <li className="flex items-start gap-2 text-xs text-[var(--muted)]">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-success)]"
                      aria-hidden="true"
                    />
                    <span>
                      Includes Free 5-Minute Personalized AI Search (ChatGPT / Perplexity) &amp; Core Web Vitals Video
                      Audit within 24h.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <button
                type="submit"
                disabled={submitting}
                className="brand-gradient-bg flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-sky-500/25 transition hover:-translate-y-0.5 disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Submitting Blueprint...</span>
                  </>
                ) : submittedOk ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Blueprint Submitted — Resend / Update</span>
                  </>
                ) : (
                  <>
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Submit Scope &amp; Claim Free 5-Min Video Audit</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleCopyBrief}
                className="flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--surface-subtle)] px-5 py-3.5 text-sm font-bold text-[var(--fg)] transition hover:border-[var(--brand-cyan)] hover:text-[var(--brand-cyan)]"
              >
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy Brief ({SITE_CONFIG.contact.email})</span>
              </button>

              <p className="flex items-center justify-center gap-1.5 pt-1 text-center text-xs text-[var(--muted)]">
                <Send className="h-3 w-3" aria-hidden="true" />
                <span>Direct response from Principal Architect {SITE_CONFIG.founder.name} • Zero SDR spam</span>
              </p>

              {/* Accessible live status region for form feedback */}
              <div role="status" aria-live="polite" className="text-xs font-medium text-[var(--brand-success)]">
                {statusMessage}
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
