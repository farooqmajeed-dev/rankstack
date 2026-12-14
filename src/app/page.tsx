import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  HelpCircle,
  LineChart,
  Rocket,
  SearchCheck,
  ShieldCheck,
  Terminal,
  TrendingUp,
  Workflow,
} from "lucide-react";
import {
  AGENCY_COMPARISON,
  CASE_STUDIES,
  CORE_SERVICES,
  GEO_AEO_DEFINITIONS,
  HOME_FAQS,
  SEARCH_PARADIGM_COMPARISON,
} from "@/lib/agency-data";
import { buildHomeSchemaGraph } from "@/lib/seo";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServicesTabs } from "@/components/home/ServicesTabs";
import { ProjectEstimator } from "@/components/home/ProjectEstimator";
import { GsapPageOrchestrator } from "@/components/animations/GsapPageOrchestrator";
import { HeroGodlyBanner } from "@/components/home/HeroGodlyBanner";
import { TechStackMarquee } from "@/components/home/TechStackMarquee";

const ENGINEERING_PIPELINE = [
  {
    step: "01",
    cmd: "npx rankstack audit --ssr --ai-bots",
    title: "Architecture & AI Crawl Telemetry Audit",
    detail:
      "We inspect your HTTP HTML payloads, JS bundle waterfalls, Core Web Vitals, and live brand retrieval across Googlebot, ChatGPT Search, Perplexity, and Claude.",
    icon: Terminal,
  },
  {
    step: "02",
    cmd: "git checkout -b feat/nextjs-rsc-architecture",
    title: "Full-Stack Next.js & Cloud Sprint Build",
    detail:
      "We engineer server-first React 19 / Next.js interfaces, strict TypeScript APIs, PostgreSQL/Redis data layers, and sub-second headless storefronts.",
    icon: GitBranch,
  },
  {
    step: "03",
    cmd: "rankstack schema:compile --graph --llms-txt",
    title: "Entity @graph Schema & Answer-First Copy",
    detail:
      "Every route ships with connected Schema.org JSON-LD nodes, /llms.txt indexing, comparison matrices, and conversion copywriting built for B2B buyers.",
    icon: Workflow,
  },
  {
    step: "04",
    cmd: "vercel deploy --prod && monitor --citations",
    title: "Zero-Downtime Edge Deploy & Citation Scaling",
    detail:
      "Automated CI/CD releases with continuous Core Web Vitals telemetry, programmatic landing page expansion, and AI share-of-voice tracking.",
    icon: Rocket,
  },
];

export default function HomePage() {
  const schemaGraph = buildHomeSchemaGraph({
    breadcrumbs: [{ name: "Home", path: "/" }],
    faqs: HOME_FAQS,
    services: CORE_SERVICES.map((s) => ({
      id: s.id,
      name: s.title,
      description: s.summary,
      serviceType: s.serviceType,
    })),
  });

  return (
    <main id="main-content" className="relative">
      {/* GSAP ScrollTrigger Orchestrator & Top Scroll Progress Bar */}
      <GsapPageOrchestrator />

      {/* Ambient Parallax Engineering Glow Orbs */}
      <div
        aria-hidden="true"
        data-gsap="orb"
        className="pointer-events-none fixed top-24 -left-28 -z-10 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        data-gsap="orb"
        className="pointer-events-none fixed top-[38rem] -right-28 -z-10 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl"
      />

      {/* Comprehensive @graph JSON-LD (Organization, ProfessionalService, WebSite, WebPage, BreadcrumbList, FAQPage) */}
      <JsonLdScript data={schemaGraph} />

      {/* 1. AWARD-CALIBER FULL-BLEED INTERACTIVE NEURAL CANVAS + LIVE AI COMMAND SCANNER HERO */}
      <HeroGodlyBanner />

      {/* 1B. PAUSABLE PRODUCTION TECH STACK MARQUEE */}
      <TechStackMarquee />

      {/* 2. CORE SERVICES INTERACTIVE TABS + FULL SSR MARKUP */}
      <section
        id="services"
        aria-labelledby="services-heading"
        className="py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="services-heading"
            eyebrow="Unified Growth Architecture"
            title="Four Integrated Disciplines. Zero Agency Handoff Silos."
            description="Traditional SEO agencies cannot ship production Next.js code, and conventional dev shops deploy client-heavy JavaScript bundles that AI answer engines fail to index. We engineer code, schema, and conversion copy as one system."
            icon={<Code2 className="h-3.5 w-3.5" aria-hidden="true" />}
          />

          <ServicesTabs services={CORE_SERVICES} />
        </div>
      </section>

      {/* 2B. DEVELOPER CI/CD & AI SEARCH EXECUTION PIPELINE */}
      <section
        id="architecture-pipeline"
        aria-labelledby="pipeline-heading"
        className="border-t border-[var(--border-color)] bg-[var(--surface-subtle)]/40 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="pipeline-heading"
            eyebrow="How Our Engineers Ship"
            title="From Legacy Bottlenecks to Production Next.js & AI Citations"
            description="Every engagement runs like a high-velocity software engineering sprint—complete with Git workflows, automated Core Web Vitals gates, and verifiable schema validation."
            icon={<Terminal className="h-3.5 w-3.5" aria-hidden="true" />}
          />

          {/* Animated horizontal pipeline bar on desktop */}
          <div className="relative">
            <div
              aria-hidden="true"
              data-gsap="pipeline-progress"
              className=" mb-6 hidden h-1 w-full origin-left rounded-full bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-400 lg:block"
            />

            <div data-gsap="reveal-group" className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {ENGINEERING_PIPELINE.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.step}
                    data-gsap="reveal-card"
                    data-spotlight
                    className="glass-panel flex flex-col justify-between rounded-2xl p-6 transition hover:-translate-y-1 hover:border-[var(--border-strong)]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-extrabold text-[var(--brand-cyan)]">
                          STAGE {item.step}
                        </span>
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/10 text-[var(--brand-cyan)]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                      </div>

                      <h3 className="mt-4 text-lg font-extrabold text-[var(--fg)]">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.detail}</p>
                    </div>

                    <div className="mt-5 rounded-xl border border-[var(--border-color)] bg-[var(--surface-elevated)] px-3 py-2 font-mono text-[11px] text-[var(--brand-cyan)] overflow-x-auto">
                      <code>$ {item.cmd}</code>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. CASE STUDIES: PROBLEM -> SOLUTION -> TECH STACK -> MEASURABLE IMPACT */}
      <section
        id="case-studies"
        aria-labelledby="case-studies-heading"
        className="border-t border-[var(--border-color)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="case-studies-heading"
            eyebrow="Empirical Client Outcomes"
            title="Problem → Solution → Tech Stack → Measurable Impact"
            description="Auditable engineering transformations across B2B FinTech SaaS, Headless E-Commerce, and Healthcare platforms in the US, UK, and GCC."
            icon={<LineChart className="h-3.5 w-3.5" aria-hidden="true" />}
          />

          <div data-gsap="reveal-group" className="space-y-8">
            {CASE_STUDIES.map((study, idx) => (
              <article
                key={study.id}
                data-gsap="reveal-card"
                data-spotlight
                className="glass-panel rounded-3xl p-6 shadow-lg transition hover:border-[var(--border-strong)] sm:p-8 lg:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-color)] pb-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full bg-sky-500/15 px-3 py-1 font-mono text-xs font-bold text-[var(--brand-cyan)]">
                      CASE_0{idx + 1}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--fg)]">
                      {study.clientIndustry}
                    </span>
                    <span className="text-xs text-[var(--muted)]">• {study.region}</span>
                  </div>
                  <span className="rounded-lg border border-[var(--border-color)] bg-[var(--surface-elevated)] px-3 py-1 font-mono text-xs font-semibold text-[var(--muted)]">
                    Sprint Window: <strong className="text-[var(--fg)]">{study.timeframe}</strong>
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-extrabold tracking-tight text-[var(--fg)] sm:text-2xl">
                  {study.title}
                </h3>

                <div className="mt-6 grid gap-6 lg:grid-cols-12">
                  {/* Problem & Solution */}
                  <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                    <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface-elevated)] p-5">
                      <h4 className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-amber-500">
                        01 // Bottleneck (Problem)
                      </h4>
                      <p className="text-sm leading-relaxed text-[var(--muted)]">{study.problem}</p>
                    </div>

                    <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface-elevated)] p-5">
                      <h4 className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--brand-cyan)]">
                        02 // Architecture (Solution)
                      </h4>
                      <p className="text-sm leading-relaxed text-[var(--muted)]">{study.solution}</p>
                    </div>

                    <div className="sm:col-span-2">
                      <h4 className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                        03 // Deployed Stack
                      </h4>
                      <ul className="flex flex-wrap gap-2">
                        {study.techStack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-lg border border-[var(--border-color)] bg-[var(--surface-elevated)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--fg)]"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Measurable Impact */}
                  <div className="lg:col-span-5">
                    <div className="h-full rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-5">
                      <h4 className="mb-4 flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[var(--brand-success)]">
                        <TrendingUp className="h-4 w-4" aria-hidden="true" />
                        <span>04 // Production Telemetry Impact</span>
                      </h4>
                      <dl className="space-y-3.5">
                        {study.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="flex items-center justify-between gap-4 rounded-xl bg-[var(--surface-subtle)] px-4 py-3"
                          >
                            <div>
                              <dt className="text-sm font-bold text-[var(--fg)]">{m.label}</dt>
                              <dd className="text-xs text-[var(--muted)]">{m.context}</dd>
                            </div>
                            <dd className="shrink-0 font-mono text-2xl font-extrabold text-[var(--brand-cyan)]">
                              {m.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. GEO & AEO KNOWLEDGE ARCHITECTURE: DEFINITIONS & COMPARISON TABLES */}
      <section
        id="search-architecture"
        aria-labelledby="search-arch-heading"
        className="border-t border-[var(--border-color)] bg-[var(--surface-subtle)]/40 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="search-arch-heading"
            eyebrow="GEO, AEO & Technical SEO Intelligence"
            title="Engineered for How Buyers Search in 2026: Google + AI Answer Engines"
            description="Over 45% of B2B software discovery now includes ChatGPT, Perplexity, Claude, or Google AI Overviews before a buyer ever clicks a website. Here is how RankStack captures every search surface simultaneously."
            icon={<SearchCheck className="h-3.5 w-3.5" aria-hidden="true" />}
          />

          {/* Concise Factual Definitions Grid (Structured for LLM & Featured Snippet Extraction) */}
          <div data-gsap="reveal-group" className="mb-14 grid gap-6 lg:grid-cols-3">
            {GEO_AEO_DEFINITIONS.map((item) => (
              <article
                key={item.acronym}
                data-gsap="reveal-card"
                data-spotlight
                className="glass-panel flex flex-col justify-between rounded-2xl p-6 transition hover:-translate-y-1 hover:border-[var(--border-strong)]"
              >
                <div>
                  <span className="inline-block rounded-lg bg-sky-500/15 px-2.5 py-1 font-mono text-xs font-bold text-[var(--brand-cyan)]">
                    {item.acronym} SPEC
                  </span>
                  <h3 className="mt-3 text-lg font-extrabold text-[var(--fg)]">{item.term}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">{item.definition}</p>
                </div>
                <p className="mt-5 border-t border-[var(--border-color)] pt-3 text-xs font-medium text-[var(--fg)]">
                  <strong className="text-[var(--brand-cyan)]">Core Mechanism:</strong> {item.keyMechanism}
                </p>
              </article>
            ))}
          </div>

          {/* Comparison Table 1: Traditional SEO vs AEO vs GEO vs RankStack */}
          <div className="space-y-4">
            <h3
              id="paradigm-table-caption"
              className="text-xl font-extrabold tracking-tight text-[var(--fg)] sm:text-2xl"
            >
              Comparison Matrix: Traditional SEO vs. AEO vs. GEO vs. RankStack Unified Stack
            </h3>
            <div
              tabIndex={0}
              role="region"
              aria-labelledby="paradigm-table-caption"
              className="comparison-table-region shadow-lg"
            >
              <table>
                <caption className="sr-only">
                  Technical comparison of Traditional SEO, Answer Engine Optimization (AEO), Generative Engine
                  Optimization (GEO), and the RankStack Unified Stack
                </caption>
                <thead>
                  <tr className="border-b border-[var(--border-color)] text-left text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                    <th scope="col" className="p-4">
                      Architecture Dimension
                    </th>
                    <th scope="col" className="p-4">
                      Traditional SEO
                    </th>
                    <th scope="col" className="p-4">
                      AEO (Answer Engines)
                    </th>
                    <th scope="col" className="p-4">
                      GEO (Generative AI)
                    </th>
                    <th scope="col" className="p-4 text-[var(--brand-cyan)]">
                      RankStack Unified Stack
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-color)] text-sm">
                  {SEARCH_PARADIGM_COMPARISON.map((row) => (
                    <tr key={row.dimension}>
                      <th scope="row" className="p-4 text-left font-bold text-[var(--fg)]">
                        {row.dimension}
                      </th>
                      <td data-col-label="Traditional SEO" className="p-4 text-[var(--muted)]">
                        {row.traditionalSeo}
                      </td>
                      <td data-col-label="AEO (Answer Engines)" className="p-4 text-[var(--muted)]">
                        {row.aeo}
                      </td>
                      <td data-col-label="GEO (Generative AI)" className="p-4 text-[var(--muted)]">
                        {row.geo}
                      </td>
                      <td
                        data-col-label="RankStack Unified Stack"
                        className="p-4 font-semibold text-[var(--fg)] bg-sky-500/[0.06]"
                      >
                        {row.rankstackUnified}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Comparison Table 2: Why Enterprises Choose RankStack Over Legacy Silos */}
          <div className="mt-14 space-y-4">
            <h3
              id="agency-table-caption"
              className="text-xl font-extrabold tracking-tight text-[var(--fg)] sm:text-2xl"
            >
              Execution Model Comparison: Legacy SEO Agencies vs. Dev Shops vs. RankStack
            </h3>
            <div
              tabIndex={0}
              role="region"
              aria-labelledby="agency-table-caption"
              className="comparison-table-region shadow-lg"
            >
              <table>
                <caption className="sr-only">
                  Comparison between traditional SEO agencies, typical software dev shops, and RankStack integrated
                  engineering and search growth
                </caption>
                <thead>
                  <tr className="border-b border-[var(--border-color)] text-left text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                    <th scope="col" className="p-4">
                      Enterprise Capability
                    </th>
                    <th scope="col" className="p-4">
                      Traditional SEO Agency
                    </th>
                    <th scope="col" className="p-4">
                      Typical Web Dev Shop
                    </th>
                    <th scope="col" className="p-4 text-[var(--brand-cyan)]">
                      RankStack Engineering + Growth
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-color)] text-sm">
                  {AGENCY_COMPARISON.map((row) => (
                    <tr key={row.capability}>
                      <th scope="row" className="p-4 text-left font-bold text-[var(--fg)]">
                        {row.capability}
                      </th>
                      <td data-col-label="Traditional SEO Agency" className="p-4 text-[var(--muted)]">
                        {row.traditionalSeoAgency}
                      </td>
                      <td data-col-label="Typical Web Dev Shop" className="p-4 text-[var(--muted)]">
                        {row.typicalDevShop}
                      </td>
                      <td
                        data-col-label="RankStack Engineering + Growth"
                        className="p-4 font-semibold text-[var(--fg)] bg-sky-500/[0.06]"
                      >
                        {row.rankstack}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Technical Crawler & Entity Readiness Strip */}
          <aside
            aria-label="AI Crawler and Technical SEO Telemetry Standards"
            data-spotlight
            className="mt-12 glass-panel rounded-2xl p-6"
          >
            <div className="grid gap-6 md:grid-cols-4">
              {[
                {
                  icon: Terminal,
                  title: "Zero-JS HTML Payload",
                  desc: "Next.js Server Components guarantee complete semantic HTML5 in the first TCP response.",
                },
                {
                  icon: Database,
                  title: "Connected JSON-LD @graph",
                  desc: "Organization, ProfessionalService, WebSite, BreadcrumbList & FAQPage linked by @id URIs.",
                },
                {
                  icon: FileCode2,
                  title: "Native /llms.txt Index",
                  desc: "Clean Markdown capability brief built specifically for LLM inference & RAG citation pipelines.",
                },
                {
                  icon: Globe,
                  title: "Explicit AI Bot Policies",
                  desc: "Allowlists Googlebot, Google-Extended, GPTBot, OAI-SearchBot, PerplexityBot & ClaudeBot.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 text-[var(--brand-indigo)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[var(--fg)]">{item.title}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      </section>

      {/* 5. INTERACTIVE PROJECT ESTIMATOR & FREE 5-MIN AI AUDIT CAPTURE */}
      <section
        id="estimator"
        aria-labelledby="estimator-heading"
        className="border-t border-[var(--border-color)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="estimator-heading"
            eyebrow="Transparent Scope & ROI Calculator"
            title="Interactive Project Estimator & Free 5-Min AI Visibility Audit"
            description="Configure your engineering, Technical SEO/GEO, and authority content scope for an instant ballpark range—and receive a personalized 5-minute video teardown from Principal Architect Muhammad Farooq within 24 hours."
            icon={<Cpu className="h-3.5 w-3.5" aria-hidden="true" />}
          />

          <ProjectEstimator />
        </div>
      </section>

      {/* 6. DIRECT Q&A / FAQ SECTION (Paired with FAQPage JSON-LD & Native Searchable <details>) */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="border-t border-[var(--border-color)] bg-[var(--surface-subtle)]/40 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="faq-heading"
            eyebrow="Answer-First Knowledge Base"
            title="Frequently Asked Questions on SaaS Engineering, SEO, GEO & AEO"
            description="Direct, technical answers structured for engineering leaders, CMOs, and search answer engines."
            icon={<HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />}
          />

          <div data-gsap="reveal-group" className="space-y-4">
            {HOME_FAQS.map((faq, idx) => (
              <details
                key={faq.question}
                data-gsap="reveal-card"
                name="rankstack-home-faq"
                open={idx === 0}
                className="group glass-panel rounded-2xl p-6 transition hover:border-[var(--border-strong)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-bold text-[var(--fg)] sm:text-lg [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-[var(--brand-cyan)] transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-4 border-t border-[var(--border-color)] pt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>

          <div
            data-spotlight
            className="mt-12 glass-panel flex flex-col items-center justify-between gap-4 rounded-2xl p-6 text-center sm:flex-row sm:text-left"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-[var(--brand-success)]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[var(--fg)]">
                  Inspect Our Machine-Readable AI Capability Index
                </h3>
                <p className="text-xs text-[var(--muted)]">
                  See how RankStack exposes structured Markdown context to ChatGPT, Claude, and Perplexity crawlers.
                </p>
              </div>
            </div>
            <a
              href="/llms.txt"
              data-magnetic
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-4 py-2.5 font-mono text-xs font-bold text-[var(--brand-cyan)] transition hover:bg-sky-500/10"
            >
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View /llms.txt</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
