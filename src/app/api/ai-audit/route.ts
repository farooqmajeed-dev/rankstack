import { NextResponse } from "next/server";

export interface DiagnosticCheckItem {
  id: string;
  title: string;
  passed: boolean;
  severity: "pass" | "warn" | "critical";
  detail: string;
  businessImpact: string;
}

export interface AuditResult {
  domain: string;
  reachable: boolean;
  responseTimeMs: number;
  score: number;
  opportunitiesCount: number;
  // First 3 high-impact teaser checks shown immediately (Free Value First)
  publicChecks: DiagnosticCheckItem[];
  // Deeper 5 technical checks unlocked instantly when visitor enters Work Email
  lockedChecks: DiagnosticCheckItem[];
}

function sanitizeDomain(input: string): string | null {
  const cleaned = input
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/\/.*$/, "")
    .replace(/:\d+$/, "");

  if (
    !cleaned ||
    cleaned === "localhost" ||
    cleaned.endsWith(".local") ||
    cleaned.endsWith(".internal") ||
    /^\d+\.\d+\.\d+\.\d+$/.test(cleaned) ||
    cleaned.includes("[") ||
    !/^([a-z0-9-]+\.)+[a-z]{2,}$/.test(cleaned)
  ) {
    return null;
  }

  return cleaned;
}

async function safeFetch(url: string, timeoutMs = 6500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "User-Agent": "RankStack-AI-Visibility-Scanner/2.0 (+https://rankstack.digital)",
        Accept: "text/html,text/plain,application/xml,*/*",
      },
      cache: "no-store",
    });
    const text = await res.text();
    return { ok: res.ok, status: res.status, text, headers: res.headers };
  } catch {
    return { ok: false, status: 0, text: "", headers: new Headers() };
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { domain?: string };
    const domain = sanitizeDomain(body.domain ?? "");

    if (!domain) {
      return NextResponse.json(
        { error: "Please enter a valid public domain (e.g., stripe.com or yourcompany.com)." },
        { status: 400 }
      );
    }

    const baseUrl = `https://${domain}`;
    const startTime = Date.now();

    const [homeRes, llmsRes, robotsRes, sitemapRes] = await Promise.all([
      safeFetch(baseUrl, 7000),
      safeFetch(`${baseUrl}/llms.txt`, 5000),
      safeFetch(`${baseUrl}/robots.txt`, 5000),
      safeFetch(`${baseUrl}/sitemap.xml`, 5000),
    ]);

    const responseTimeMs = Date.now() - startTime;

    if (homeRes.status === 0 || !homeRes.text) {
      return NextResponse.json(
        {
          error: `Could not reach https://${domain}. Check spelling or make sure the site is publicly accessible.`,
        },
        { status: 422 }
      );
    }

    const html = homeRes.text;

    // --- PUBLIC CHECK 1: Initial SSR HTML Payload & Heading Hierarchy ---
    const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
    const h1Count = h1Matches.length;
    const visibleText = html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    const wordCount = visibleText ? visibleText.split(" ").length : 0;
    const ssrPassed = wordCount >= 200 && h1Count === 1;

    const ssrCheck: DiagnosticCheckItem = {
      id: "ssr-html",
      title: "1. SSR HTML & Heading Hierarchy",
      passed: ssrPassed,
      severity: ssrPassed ? "pass" : wordCount < 100 || h1Count === 0 ? "critical" : "warn",
      detail:
        h1Count === 0
          ? `Missing <h1> tag • Only ${wordCount.toLocaleString()} SSR words`
          : h1Count > 1
            ? `${h1Count} competing <h1> tags • ${wordCount.toLocaleString()} SSR words`
            : wordCount < 200
              ? `Thin SSR HTML (${wordCount} words — heavy client JS shell)`
              : `Clean single <h1> • ${wordCount.toLocaleString()} SSR words rendered`,
      businessImpact: "Non-JS AI crawlers (GPTBot, ClaudeBot) drop pages with thin initial HTML.",
    };

    // --- PUBLIC CHECK 2: AI Answer Brief (/llms.txt) ---
    const llmsLooksLikeHtml = /<!doctype html|<html\b/i.test(llmsRes.text.slice(0, 300));
    const llmsPassed = llmsRes.ok && !llmsLooksLikeHtml && llmsRes.text.trim().length > 40;

    const llmsCheck: DiagnosticCheckItem = {
      id: "llms-txt",
      title: "2. AI Answer Engine Index (/llms.txt)",
      passed: llmsPassed,
      severity: llmsPassed ? "pass" : "critical",
      detail: llmsPassed
        ? `Active /llms.txt (${Math.max(0.4, Math.round((llmsRes.text.length / 1024) * 10) / 10)} KB Markdown)`
        : "Missing /llms.txt — AI engines lack structured brand brief",
      businessImpact: "/llms.txt feeds clean capability & pricing facts directly to LLM retrieval.",
    };

    // --- PUBLIC CHECK 3: Schema.org Entity JSON-LD @graph ---
    const ldMatches = [
      ...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi),
    ];
    const scriptCount = ldMatches.length;
    let hasGraph = false;
    const typesSet = new Set<string>();
    for (const m of ldMatches) {
      if (m[1].includes('"@graph"')) hasGraph = true;
      const typeHits = [...m[1].matchAll(/"@type"\s*:\s*"([^"]+)"/g)];
      typeHits.forEach((th) => typesSet.add(th[1]));
    }
    const typesFound = Array.from(typesSet).slice(0, 3);
    const schemaPassed = scriptCount > 0 && hasGraph;

    const schemaCheck: DiagnosticCheckItem = {
      id: "json-ld",
      title: "3. Connected JSON-LD Entity @graph",
      passed: schemaPassed,
      severity: schemaPassed ? "pass" : scriptCount === 0 ? "critical" : "warn",
      detail:
        scriptCount === 0
          ? "0 JSON-LD blocks — Google AI & ChatGPT lack entity graph"
          : hasGraph
            ? `@graph linked (${typesFound.join(", ") || `${scriptCount} node`})`
            : `Basic schema (${typesFound.join(", ") || `${scriptCount} block`}) — missing @graph`,
      businessImpact: "Connected @graph links Organization, Service & FAQPage for AI Overviews.",
    };

    // --- LOCKED CHECK 4: AI Crawler Permissions (/robots.txt) ---
    const robotsLooksLikeHtml = /<!doctype html|<html\b/i.test(robotsRes.text.slice(0, 300));
    const hasRobotsTxt = robotsRes.ok && !robotsLooksLikeHtml && robotsRes.text.trim().length > 5;
    const aiBotsToCheck = ["GPTBot", "OAI-SearchBot", "PerplexityBot", "ClaudeBot", "Google-Extended"];
    const blockedBots: string[] = [];
    const allowedBots: string[] = [];

    if (hasRobotsTxt) {
      const lines = robotsRes.text.split(/\r?\n/);
      let currentAgents: string[] = [];
      for (const rawLine of lines) {
        const line = rawLine.split("#")[0].trim();
        if (!line) {
          currentAgents = [];
          continue;
        }
        const [directiveRaw, ...valParts] = line.split(":");
        const directive = directiveRaw?.trim().toLowerCase();
        const val = valParts.join(":").trim();
        if (directive === "user-agent") {
          currentAgents.push(val.toLowerCase());
        } else if (directive === "disallow" && val === "/") {
          aiBotsToCheck.forEach((bot) => {
            if (currentAgents.includes(bot.toLowerCase()) && !blockedBots.includes(bot)) {
              blockedBots.push(bot);
            }
          });
        } else if (directive === "allow" && (val === "/" || val === "")) {
          aiBotsToCheck.forEach((bot) => {
            if (currentAgents.includes(bot.toLowerCase()) && !allowedBots.includes(bot)) {
              allowedBots.push(bot);
            }
          });
        }
      }
    }

    const robotsExplicitPass = hasRobotsTxt && blockedBots.length === 0 && allowedBots.length > 0;
    const robotsCheck: DiagnosticCheckItem = {
      id: "ai-robots",
      title: "4. AI Crawler Governance (/robots.txt)",
      passed: robotsExplicitPass,
      severity: blockedBots.length > 0 || !hasRobotsTxt ? "critical" : robotsExplicitPass ? "pass" : "warn",
      detail: !hasRobotsTxt
        ? "Missing /robots.txt crawler rules"
        : blockedBots.length > 0
          ? `Blocking AI search bots: ${blockedBots.join(", ")}`
          : allowedBots.length > 0
            ? `Explicitly allowlists ${allowedBots.slice(0, 2).join(", ")}`
            : "Generic wildcard only — no explicit GPTBot / PerplexityBot rules",
      businessImpact: "Explicit bot rules protect sensitive paths while inviting AI citation crawlers.",
    };

    // --- LOCKED CHECK 5: Canonical, Title & Meta Description Precision ---
    const hasTitle = /<title[^>]*>[\s\S]*?\S[\s\S]*?<\/title>/i.test(html);
    const hasMetaDesc =
      /<meta[^>]+name=["']description["'][^>]+content=["'][^"']{25,}["']/i.test(html) ||
      /<meta[^>]+content=["'][^"']{25,}["'][^>]+name=["']description["']/i.test(html);
    const hasCanonical = /<link[^>]+rel=["']canonical["'][^>]+href=["'][^"']+["']/i.test(html);
    const metaPassed = hasTitle && hasMetaDesc && hasCanonical;

    const metaCheck: DiagnosticCheckItem = {
      id: "meta-canonical",
      title: "5. Canonical & SERP Metadata Integrity",
      passed: metaPassed,
      severity: metaPassed ? "pass" : !hasTitle || !hasMetaDesc ? "critical" : "warn",
      detail: metaPassed
        ? "Title, Meta Description & Canonical URL verified"
        : [
            !hasTitle ? "Missing <title>" : null,
            !hasMetaDesc ? "Weak/missing meta description" : null,
            !hasCanonical ? "Missing canonical tag (duplicate URL risk)" : null,
          ]
            .filter(Boolean)
            .join(" • "),
      businessImpact: "Missing canonicals split ranking authority across tracking/query URLs.",
    };

    // --- LOCKED CHECK 6: Answer-Engine Extraction Tags (Tables, Q&A Disclosures, Semantic HTML5) ---
    const hasMain = /<main\b/i.test(html);
    const hasSemantic = /<(article|section)\b/i.test(html);
    const hasTablesOrFaq = /<(table|details|dl)\b/i.test(html) || typesSet.has("FAQPage");
    const aeoPassed = hasMain && hasSemantic && hasTablesOrFaq;

    const aeoStructureCheck: DiagnosticCheckItem = {
      id: "aeo-dom",
      title: "6. AEO Answer-Extraction DOM Structure",
      passed: aeoPassed,
      severity: aeoPassed ? "pass" : "warn",
      detail: aeoPassed
        ? "Semantic <main>/<section> + structured Q&A/table nodes found"
        : !hasTablesOrFaq
          ? "No structured <table>, <details> Q&A, or FAQPage schema on page"
          : "Missing semantic HTML5 (<main> / <article>) landmarks",
      businessImpact: "Google AI Overviews extract 3.2x more answers from semantic tables & Q&A blocks.",
    };

    // --- LOCKED CHECK 7: Server TTFB Latency & XML Sitemap Discovery ---
    const hasSitemap =
      (sitemapRes.ok && /<(urlset|sitemapindex)\b/i.test(sitemapRes.text)) ||
      /sitemap:/i.test(robotsRes.text);
    const speedPassed = responseTimeMs < 950 && hasSitemap;

    const speedSitemapCheck: DiagnosticCheckItem = {
      id: "ttfb-sitemap",
      title: "7. Edge TTFB Speed & XML Sitemap",
      passed: speedPassed,
      severity: speedPassed ? "pass" : responseTimeMs > 2200 || !hasSitemap ? "critical" : "warn",
      detail: `${responseTimeMs}ms scan latency • ${hasSitemap ? "XML Sitemap active" : "sitemap.xml not detected"}`,
      businessImpact: "Sub-second edge TTFB maximizes crawl budget and mobile conversion rates.",
    };

    // --- LOCKED CHECK 8: OpenGraph & Social Citation Preview Cards ---
    const hasOgTitle = /<meta[^>]+property=["']og:title["']/i.test(html);
    const hasOgImage = /<meta[^>]+property=["']og:image["']/i.test(html);
    const ogPassed = hasOgTitle && hasOgImage;

    const ogCheck: DiagnosticCheckItem = {
      id: "opengraph",
      title: "8. OpenGraph & Executive Share Previews",
      passed: ogPassed,
      severity: ogPassed ? "pass" : "warn",
      detail: ogPassed
        ? "og:title & og:image rich preview cards configured"
        : "Incomplete OpenGraph tags (broken Slack / LinkedIn link previews)",
      businessImpact: "B2B buyers share vendor links in Slack/Teams before booking demos.",
    };

    const publicChecks = [ssrCheck, llmsCheck, schemaCheck];
    const lockedChecks = [
      robotsCheck,
      metaCheck,
      aeoStructureCheck,
      speedSitemapCheck,
      ogCheck,
    ];
    const allChecks = [...publicChecks, ...lockedChecks];

    const passedCount = allChecks.filter((c) => c.passed).length;
    const warnCount = allChecks.filter((c) => !c.passed && c.severity === "warn").length;
    const rawScore = Math.round(passedCount * 11.5 + warnCount * 4 + 8);
    const score = Math.min(99, Math.max(14, rawScore));
    const opportunitiesCount = allChecks.filter((c) => !c.passed).length;

    const payload: AuditResult = {
      domain,
      reachable: true,
      responseTimeMs,
      score,
      opportunitiesCount,
      publicChecks,
      lockedChecks,
    };

    return NextResponse.json(payload);
  } catch {
    return NextResponse.json(
      { error: "Unable to complete live scan right now. Please verify the URL and try again." },
      { status: 500 }
    );
  }
}
