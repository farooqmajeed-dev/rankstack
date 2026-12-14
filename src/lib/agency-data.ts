export interface ServicePillar {
  id: string;
  badge: string;
  shortTitle: string;
  title: string;
  serviceType: string;
  summary: string;
  definition: string;
  deliverables: string[];
  techStack: string[];
  kpis: { metric: string; label: string }[];
  idealFor: string;
}

export const CORE_SERVICES: ServicePillar[] = [
  {
    id: "saas-web-apps",
    badge: "01 • SaaS & Cloud Engineering",
    shortTitle: "Web Apps & SaaS",
    title: "Custom Web Application & SaaS Development",
    serviceType: "Software Application & Cloud Architecture Engineering",
    summary:
      "Production-grade multi-tenant SaaS platforms, customer portals, and AI-enabled web applications engineered with React, Next.js, Node.js, and resilient cloud infrastructure.",
    definition:
      "Custom Web Application & SaaS Development is the end-to-end architecture, engineering, and cloud deployment of scalable browser-based software systems designed for sub-100ms API latency, multi-tenant security, and enterprise reliability.",
    deliverables: [
      "Multi-tenant SaaS architecture with RBAC, SSO, and Stripe billing pipelines",
      "Server-rendered & edge-cached Next.js App Router interfaces in strict TypeScript",
      "Event-driven Node.js / PostgreSQL / Redis APIs & background worker queues",
      "Dockerized CI/CD pipelines on AWS, GCP, or Vercel Enterprise with zero-downtime deploys",
    ],
    techStack: ["React 19", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis", "AWS / Vercel", "Docker"],
    kpis: [
      { metric: "< 95ms", label: "P95 API Response Latency" },
      { metric: "99.98%", label: "Production Uptime Target" },
      { metric: "2.4x", label: "Faster Feature Release Velocity" },
    ],
    idealFor: "Funded SaaS startups, FinTech platforms, Healthcare portals, and B2B operational tools.",
  },
  {
    id: "fullstack-ecommerce",
    badge: "02 • Web & Commerce Platforms",
    shortTitle: "Websites & E-Commerce",
    title: "Full-Stack Website & E-Commerce Development",
    serviceType: "Enterprise Website & Headless E-Commerce Development",
    summary:
      "Ultra-fast enterprise marketing websites and high-AOV headless e-commerce storefronts engineered to pass Core Web Vitals at 99+ and maximize checkout conversion.",
    definition:
      "Full-Stack Website & E-Commerce Development combines server-first frontend rendering with headless CMS and commerce APIs to eliminate render-blocking JavaScript, shrink Largest Contentful Paint below 1.2 seconds, and lift revenue per session.",
    deliverables: [
      "Conversion-engineered B2B enterprise websites with modular headless CMS authoring",
      "Headless & custom e-commerce storefronts (Shopify Storefront API, Medusa, Stripe)",
      "Real-time inventory sync, ERP/CRM webhooks (HubSpot, Salesforce), and multi-currency checkout",
      "95–100 Lighthouse Performance & WCAG 2.2 AA accessibility compliance out of the box",
    ],
    techStack: ["Next.js App Router", "Tailwind CSS", "Shopify Headless", "Stripe", "Sanity / Payload CMS", "Cloudflare CDN"],
    kpis: [
      { metric: "0.9s", label: "Median LCP on 4G Mobile" },
      { metric: "+38%", label: "Checkout & Lead Conversion Lift" },
      { metric: "99 / 100", label: "Core Web Vitals Benchmark" },
    ],
    idealFor: "High-growth D2C/B2B commerce brands and mid-market enterprises migrating off slow legacy themes.",
  },
  {
    id: "seo-geo-aeo",
    badge: "03 • Search & AI Citation Engineering",
    shortTitle: "SEO, GEO & AEO",
    title: "Modern Search Optimization: Technical SEO, GEO & AEO",
    serviceType: "Technical SEO, Generative Engine Optimization & Answer Engine Optimization",
    summary:
      "Unified search engineering that ranks your domain at the top of Google SERPs while earning primary brand citations inside ChatGPT, Perplexity, Claude, Gemini, and Google AI Overviews.",
    definition:
      "Modern Search Optimization integrates Technical SEO (crawlability, CWV, programmatic architecture), Generative Engine Optimization (GEO for LLM citation probability), and Answer Engine Optimization (AEO for zero-click direct answers and entity graphs).",
    deliverables: [
      "Deep Technical SEO audits: server-side HTML rendering, log-file crawl budget, and internal link equity",
      "Connected JSON-LD @graph entity ecosystems (Organization, Service, Product, FAQPage, Dataset)",
      "AI crawler access architecture (llms.txt, GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot policies)",
      "Citation-ready passage engineering, statistical co-occurrence, and brand knowledge-graph alignment",
    ],
    techStack: ["JSON-LD @graph", "SSR Semantic HTML5", "llms.txt", "Programmatic SEO", "GSC & BigQuery", "AI Citation Tracking"],
    kpis: [
      { metric: "+312%", label: "AI Answer Share-of-Voice" },
      { metric: "3.1x", label: "Non-Branded Organic Pipeline" },
      { metric: "100%", label: "SSR Crawlability for Search & LLM Bots" },
    ],
    idealFor: "B2B SaaS, FinTech, Healthcare, and category leaders losing clicks to AI Overviews and LLM search.",
  },
  {
    id: "strategic-content",
    badge: "04 • Revenue Content & Copy",
    shortTitle: "Content & Copywriting",
    title: "Strategic Content Writing & Conversion Copywriting",
    serviceType: "B2B Content Strategy, Answer-First Journalism & Conversion Copywriting",
    summary:
      "Research-backed landing pages, technical whitepapers, competitor comparison hubs, and answer-first editorial assets crafted to win both human buyers and LLM retrieval pipelines.",
    definition:
      "Strategic Content & Conversion Copywriting pairs subject-matter research, quantifiable proof, and direct-answer information architecture so every page simultaneously extracts cleanly for AI engines and persuades executive decision-makers.",
    deliverables: [
      "High-converting SaaS & enterprise landing page copywriting grounded in buyer-objection research",
      "GEO/AEO-structured pillar guides with direct 40–60 word answer blocks and comparison matrices",
      "Bottom-of-funnel competitor alternatives, ROI calculators, and technical documentation hubs",
      "Original benchmark tables, glossary definitions, and quotable statistics that earn organic backlinks",
    ],
    techStack: ["Entity Topic Modeling", "Information-Gain Frameworks", "CRO Messaging Matrices", "Answer-First Formatting", "Schema-Paired Copy"],
    kpis: [
      { metric: "4.2x", label: "Higher Lead-to-SQL Demo Rate" },
      { metric: "68%", label: "Featured Snippet & AI Overview Win Rate" },
      { metric: "-41%", label: "Reduction in Paid CAC Dependency" },
    ],
    idealFor: "Revenue teams needing technical authority content that converts CFOs, CTOs, and VPs—not generic AI fluff.",
  },
];

export interface CaseStudy {
  id: string;
  clientIndustry: string;
  region: string;
  title: string;
  timeframe: string;
  problem: string;
  solution: string;
  techStack: string[];
  metrics: {
    value: string;
    label: string;
    context: string;
  }[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "fintech-saas-geo",
    clientIndustry: "B2B FinTech SaaS (Series A)",
    region: "United States & UK",
    title: "Re-Architecting a Client-Rendered React App into an AI-Cited Pipeline Engine",
    timeframe: "5 Months",
    problem:
      "The client's SPA marketing site and documentation portal relied on heavy client-side JavaScript bundles (4.6s LCP). Google indexed fewer than 35% of product pages, and GPTBot / PerplexityBot parsed empty root containers—resulting in zero mentions for 'automated treasury reconciliation software' queries.",
    solution:
      "RankStack migrated the platform to Next.js App Router with 100% React Server Component HTML output, deployed a connected JSON-LD @graph across 140+ programmatic comparison and integration pages, published a structured /llms.txt index, and rewrote product pages with quantifiable answer-first tables.",
    techStack: ["Next.js App Router", "TypeScript", "PostgreSQL", "JSON-LD @graph", "llms.txt", "Conversion Copywriting"],
    metrics: [
      { value: "0.8s", label: "Mobile LCP", context: "Down from 4.6s across 140+ routes" },
      { value: "+284%", label: "Qualified Demo SQLs", context: "Organic + AI-referred pipeline in 150 days" },
      { value: "#1–#2", label: "ChatGPT & Perplexity Citations", context: "Across 34 high-intent commercial prompts" },
    ],
  },
  {
    id: "headless-b2b-commerce",
    clientIndustry: "Enterprise Medical Supply E-Commerce",
    region: "UAE & Saudi Arabia (GCC)",
    title: "Headless Commerce Migration & Programmatic Catalog SEO for 18,000+ SKUs",
    timeframe: "4 Months",
    problem:
      "A monolithic legacy storefront suffered frequent checkout timeouts under bulk B2B orders, duplicate facet URLs diluted crawl budget across 190,000 parameter pages, and category descriptions lacked structured technical specifications for hospital procurement teams.",
    solution:
      "Engineered a custom headless Next.js storefront backed by Node.js pricing microservices, edge-cached SKU matrices, canonical facet architecture, Product + Offer schema markup, and technical specification tables engineered for AEO procurement answers.",
    techStack: ["Next.js", "Node.js", "Redis", "Headless Commerce API", "Technical SEO", "Product Schema"],
    metrics: [
      { value: "+52%", label: "B2B Checkout Conversion", context: "Sub-second cart & tiered quote generation" },
      { value: "+196%", label: "Non-Branded Organic Revenue", context: "Within 4 months post-migration" },
      { value: "99.99%", label: "Uptime During Peak Tenders", context: "Zero crawl errors across 18,400 canonical SKUs" },
    ],
  },
  {
    id: "healthcare-platform-aeo",
    clientIndustry: "Multi-Location Healthcare SaaS & Clinic Network",
    region: "United States",
    title: "Custom Patient Portal + Answer Engine Authority Hub Capturing Zero-Click Search",
    timeframe: "6 Months",
    problem:
      "Rising Google Ads CPCs ($68+ per click) made paid acquisition unsustainable, while Google AI Overviews began answering top-of-funnel clinical software queries directly on the SERP, cutting traditional blog CTR by 34%.",
    solution:
      "Built a HIPAA-ready Next.js intake & scheduling web application alongside a 65-page clinician-reviewed AEO knowledge architecture featuring concise 50-word clinical definitions, comparison matrices, FAQPage schema, and high-intent conversion calculators.",
    techStack: ["React 19", "Next.js", "Tailwind CSS", "Cloud Architecture", "AEO Content", "FAQ & MedicalOrganization Schema"],
    metrics: [
      { value: "71%", label: "AI Overview Citation Rate", context: "Cited as primary source on target clinical queries" },
      { value: "-46%", label: "Blended Customer Acquisition Cost", context: "Replaced high-CPC paid search with organic leads" },
      { value: "3.6x", label: "Visitor-to-Consultation Rate", context: "Driven by interactive estimator & fast intake UX" },
    ],
  },
];

export interface SearchParadigmRow {
  dimension: string;
  traditionalSeo: string;
  aeo: string;
  geo: string;
  rankstackUnified: string;
}

export const SEARCH_PARADIGM_COMPARISON: SearchParadigmRow[] = [
  {
    dimension: "Primary Target Engines",
    traditionalSeo: "Google & Bing 10-blue-link SERPs",
    aeo: "Google Featured Snippets, PAA, Voice & AI Overviews",
    geo: "ChatGPT, Perplexity, Claude, Gemini & Copilot",
    rankstackUnified: "Simultaneous coverage across Google SERPs, AI Overviews & LLM Answer Engines",
  },
  {
    dimension: "Core Ranking / Retrieval Signal",
    traditionalSeo: "Backlinks, keyword relevance, Core Web Vitals",
    aeo: "Concise Q&A passages, JSON-LD schema, entity clarity",
    geo: "Information gain, statistical proof, entity co-occurrence & SSR HTML",
    rankstackUnified: "Server-rendered Next.js HTML + @graph Schema + original benchmark copy",
  },
  {
    dimension: "Crawler & Bot Requirements",
    traditionalSeo: "Googlebot, Bingbot, XML Sitemaps",
    aeo: "Schema.org validators & structured HTML tables/lists",
    geo: "GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot & /llms.txt",
    rankstackUnified: "Explicit bot allowlisting, zero-JS HTML payloads & clean /llms.txt index",
  },
  {
    dimension: "Primary Business KPI",
    traditionalSeo: "Keyword position & organic click volume",
    aeo: "Zero-click answer ownership & branded impression lift",
    geo: "AI brand citation share-of-voice & high-intent referral conversions",
    rankstackUnified: "Qualified sales pipeline (SQLs), citation dominance & revenue attribution",
  },
];

export interface AgencyComparisonRow {
  capability: string;
  traditionalSeoAgency: string;
  typicalDevShop: string;
  rankstack: string;
}

export const AGENCY_COMPARISON: AgencyComparisonRow[] = [
  {
    capability: "Rendering & Core Web Vitals Fixes",
    traditionalSeoAgency: "Sends PDF audit tickets your devs backlog for months",
    typicalDevShop: "Ships heavy client-side JS bundles that hurt crawlability",
    rankstack: "Engineers sub-second Next.js Server Components directly in production",
  },
  {
    capability: "GEO & AEO (ChatGPT / Perplexity Visibility)",
    traditionalSeoAgency: "Still focused solely on legacy keyword density & blog volume",
    typicalDevShop: "Blocks or ignores AI crawlers; zero entity schema or llms.txt",
    rankstack: "Full @graph JSON-LD, /llms.txt, bot allowlisting & citation-engineered copy",
  },
  {
    capability: "Content & Conversion Copywriting",
    traditionalSeoAgency: "Generic 1,500-word filler posts written without technical depth",
    typicalDevShop: "Asks client to supply all copy using Lorem Ipsum placeholders",
    rankstack: "Answer-first technical copywriting + CRO tables built to convert B2B buyers",
  },
  {
    capability: "Time-to-Pipeline Impact",
    traditionalSeoAgency: "6–12 months due to engineering handoff bottlenecks",
    typicalDevShop: "Launches site with traffic drop from broken redirects/metadata",
    rankstack: "Unified sprint execution: code, schema & authority content ship together",
  },
];

export const GEO_AEO_DEFINITIONS = [
  {
    term: "Generative Engine Optimization (GEO)",
    acronym: "GEO",
    definition:
      "Generative Engine Optimization (GEO) is the engineering and editorial discipline of structuring web applications, entity metadata, and empirical content so Large Language Models (ChatGPT, Perplexity, Claude, Gemini) retrieve, synthesize, and cite your brand as an authoritative primary source.",
    keyMechanism: "SSR HTML payloads + /llms.txt + statistical information gain + brand-entity co-occurrence.",
  },
  {
    term: "Answer Engine Optimization (AEO)",
    acronym: "AEO",
    definition:
      "Answer Engine Optimization (AEO) is the practice of formatting domain knowledge into unambiguous Q&A blocks, semantic HTML tables, and connected Schema.org @graph nodes so search answer surfaces (Google AI Overviews, Featured Snippets, voice assistants) extract direct answers verbatim.",
    keyMechanism: "40–60 word direct definitions + semantic <table>/<dl> markup + FAQPage & Service JSON-LD.",
  },
  {
    term: "Server-First Technical SEO",
    acronym: "SSR SEO",
    definition:
      "Server-First Technical SEO eliminates JavaScript rendering queues by delivering complete semantic HTML5, canonical headers, and structured data on the initial HTTP response—guaranteeing 100% parse fidelity for both Googlebot and non-JS AI retrieval crawlers.",
    keyMechanism: "Next.js React Server Components + sub-1.0s LCP + clean crawl-budget architecture.",
  },
];

export const HOME_FAQS = [
  {
    question: "What is the difference between Technical SEO, GEO, and AEO?",
    answer:
      "Technical SEO optimizes crawlability, site speed (Core Web Vitals), and indexation for traditional search engines like Google and Bing. Answer Engine Optimization (AEO) structures content with concise 40–60 word definitions, semantic HTML tables, and JSON-LD schema to win direct answers and Google AI Overviews. Generative Engine Optimization (GEO) ensures AI platforms like ChatGPT, Perplexity, Claude, and Gemini retrieve and cite your brand by combining server-rendered HTML, explicit AI crawler policies, /llms.txt documentation, and high-information-gain statistics.",
  },
  {
    question: "Why does Next.js Server Component architecture matter for ChatGPT and Perplexity rankings?",
    answer:
      "Unlike Googlebot—which queues JavaScript execution in a headless Chromium renderer—most AI search crawlers (including GPTBot, OAI-SearchBot, ClaudeBot, and PerplexityBot) fetch raw initial HTML without executing client-side JavaScript. By building with Next.js App Router and React Server Components by default, RankStack ensures 100% of your copy, metrics, comparison tables, and JSON-LD schema render cleanly in the first HTTP response.",
  },
  {
    question: "What tech stack does RankStack use for custom web applications and e-commerce?",
    answer:
      "We standardize on an enterprise TypeScript stack: React 19 and Next.js (App Router) for server-first frontends, Tailwind CSS for accessible zero-runtime design systems, Node.js with PostgreSQL and Redis for backend APIs, Shopify Headless / Medusa and Stripe for commerce, and AWS, Google Cloud, or Vercel Enterprise for containerized cloud deployment.",
  },
  {
    question: "How quickly can we expect measurable traffic, AI citations, and lead impact?",
    answer:
      "Technical Core Web Vitals improvements and SSR crawlability gains register within 2 to 4 weeks of deployment. AI search engines using real-time retrieval (ChatGPT Search, Perplexity, Google AI Overviews) typically begin citing newly structured entity pages and comparison hubs within 3 to 6 weeks, while compounding non-branded organic pipeline scales predictably across months 2 through 6.",
  },
  {
    question: "Can RankStack work alongside our internal engineering or marketing team?",
    answer:
      "Yes. Roughly half of our enterprise clients engage RankStack as a full-turnkey build and growth partner, while the other half embed us alongside in-house product engineers or CMOs to own Next.js web architecture, Technical SEO/GEO infrastructure, programmatic landing pages, and technical conversion copywriting.",
  },
  {
    question: "How much does a custom web application or SEO/GEO growth engagement cost?",
    answer:
      "Project investments scale transparently with scope: Technical SEO, GEO & AEO growth retainers and authority content systems typically start at $2,500–$5,500/month, high-converting full-stack marketing and headless e-commerce builds range from $6,000 to $22,000+, and custom multi-tenant SaaS applications range from $12,000 to $45,000+. Use our interactive Project Estimator on this page for an instant tailored breakdown.",
  },
];
