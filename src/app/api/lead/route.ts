import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import nodemailer from "nodemailer";
import { SITE_CONFIG } from "@/lib/site-config";

export interface LeadSubmissionPayload {
  source: "hero-ai-scanner" | "project-estimator";
  name?: string;
  email: string;
  website?: string;
  score?: number;
  opportunitiesCount?: number;
  selectedCapabilities?: string[];
  tier?: string;
  timeline?: string;
  estimatedRange?: string;
  notes?: string;
  auditSummary?: string[];
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildLeadHtmlEmail(lead: {
  id: string;
  capturedAt: string;
  source: string;
  name: string;
  email: string;
  website: string;
  score: number | null;
  opportunitiesCount: number | null;
  selectedCapabilities: string[];
  tier: string | null;
  timeline: string | null;
  estimatedRange: string | null;
  notes: string;
  auditSummary: string[];
}): string {
  const isScanner = lead.source === "hero-ai-scanner";
  const badgeText = isScanner ? "8-Point AI Visibility Scanner Lead" : "Enterprise Project Estimator Lead";

  const auditRows =
    lead.auditSummary.length > 0
      ? `<div style="margin-top:18px;padding:16px;background:#0f172a;border:1px solid #1e293b;border-radius:12px;">
          <h3 style="margin:0 0 10px;font-size:13px;text-transform:uppercase;letter-spacing:0.05em;color:#38bdf8;">Live 8-Point Technical Audit Snapshot</h3>
          <ul style="margin:0;padding-left:18px;color:#cbd5e1;font-size:13px;line-height:1.65;">
            ${lead.auditSummary.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
        </div>`
      : "";

  const estimatorRows =
    lead.selectedCapabilities.length > 0 || lead.estimatedRange
      ? `<div style="margin-top:18px;padding:16px;background:#0f172a;border:1px solid #1e293b;border-radius:12px;">
          <h3 style="margin:0 0 10px;font-size:13px;text-transform:uppercase;letter-spacing:0.05em;color:#818cf8;">Selected Project Blueprint</h3>
          <p style="margin:4px 0;color:#e2e8f0;font-size:14px;"><strong>Estimated Budget:</strong> ${escapeHtml(lead.estimatedRange ?? "Custom")}</p>
          <p style="margin:4px 0;color:#cbd5e1;font-size:13px;"><strong>Capabilities:</strong> ${escapeHtml(lead.selectedCapabilities.join(" + "))}</p>
          <p style="margin:4px 0;color:#cbd5e1;font-size:13px;"><strong>Scale Tier:</strong> ${escapeHtml(lead.tier ?? "-")} | <strong>Velocity:</strong> ${escapeHtml(lead.timeline ?? "-")}</p>
          ${lead.notes ? `<p style="margin:10px 0 0;padding-top:10px;border-top:1px solid #1e293b;color:#f8fafc;font-size:13px;"><strong>Client Notes:</strong> ${escapeHtml(lead.notes)}</p>` : ""}
        </div>`
      : "";

  return `
  <div style="font-family:Inter,Segoe UI,Arial,sans-serif;max-width:640px;margin:0 auto;background:#070b14;color:#f8fafc;padding:28px;border-radius:16px;border:1px solid #1e293b;">
    <div style="display:inline-block;padding:5px 12px;border-radius:999px;background:rgba(56,189,248,0.15);color:#38bdf8;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;">
      ${escapeHtml(badgeText)}
    </div>
    <h2 style="margin:14px 0 6px;font-size:22px;color:#ffffff;">New Inbound Lead: ${escapeHtml(lead.website)}</h2>
    <p style="margin:0 0 20px;font-size:13px;color:#94a3b8;">Captured at ${escapeHtml(lead.capturedAt)} • Lead ID: ${escapeHtml(lead.id)}</p>

    <table style="width:100%;border-collapse:collapse;background:#0f172a;border-radius:12px;overflow:hidden;border:1px solid #1e293b;">
      <tr>
        <td style="padding:11px 14px;border-bottom:1px solid #1e293b;color:#94a3b8;font-size:13px;width:140px;">Client Name</td>
        <td style="padding:11px 14px;border-bottom:1px solid #1e293b;color:#ffffff;font-size:14px;font-weight:600;">${escapeHtml(lead.name)}</td>
      </tr>
      <tr>
        <td style="padding:11px 14px;border-bottom:1px solid #1e293b;color:#94a3b8;font-size:13px;">Client Email</td>
        <td style="padding:11px 14px;border-bottom:1px solid #1e293b;color:#38bdf8;font-size:14px;font-weight:600;">
          <a href="mailto:${escapeHtml(lead.email)}" style="color:#38bdf8;text-decoration:none;">${escapeHtml(lead.email)}</a>
        </td>
      </tr>
      <tr>
        <td style="padding:11px 14px;border-bottom:1px solid #1e293b;color:#94a3b8;font-size:13px;">Website Domain</td>
        <td style="padding:11px 14px;border-bottom:1px solid #1e293b;color:#ffffff;font-size:14px;">${escapeHtml(lead.website)}</td>
      </tr>
      ${
        lead.score !== null
          ? `<tr>
              <td style="padding:11px 14px;color:#94a3b8;font-size:13px;">AI &amp; SSR Score</td>
              <td style="padding:11px 14px;color:#34d399;font-size:14px;font-weight:700;">${lead.score}/100 (${lead.opportunitiesCount ?? 0} upgrade gaps found)</td>
            </tr>`
          : ""
      }
    </table>

    ${auditRows}
    ${estimatorRows}

    <p style="margin:22px 0 0;font-size:12px;color:#64748b;">
      Hit <strong>Reply</strong> directly in Gmail to respond to <strong>${escapeHtml(lead.email)}</strong>.
    </p>
  </div>`;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LeadSubmissionPayload;
    const email = (body.email ?? "").trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid work email address." },
        { status: 400 }
      );
    }

    // Backend private receiver reads from Vercel / .env.local LEAD_RECEIVER_EMAIL (never exposed in public code)
    const privateReceiverInbox =
      process.env.LEAD_RECEIVER_EMAIL?.trim() || SITE_CONFIG.contact.email;

    const leadRecord = {
      id: `lead_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      capturedAt: new Date().toISOString(),
      publicBrandEmail: SITE_CONFIG.contact.email,
      deliveredToPrivateInbox: privateReceiverInbox,
      source: body.source || "hero-ai-scanner",
      name: (body.name ?? "").trim() || "Executive Visitor",
      email,
      website: (body.website ?? "").trim() || "Not specified",
      score: body.score ?? null,
      opportunitiesCount: body.opportunitiesCount ?? null,
      selectedCapabilities: body.selectedCapabilities ?? [],
      tier: body.tier ?? null,
      timeline: body.timeline ?? null,
      estimatedRange: body.estimatedRange ?? null,
      notes: (body.notes ?? "").trim(),
      auditSummary: body.auditSummary ?? [],
    };

    // 1. Always persist locally in data/leads.jsonl so zero leads are ever lost
    try {
      const dataDir = path.join(process.cwd(), "data");
      await fs.mkdir(dataDir, { recursive: true });
      const leadsFile = path.join(dataDir, "leads.jsonl");
      await fs.appendFile(leadsFile, `${JSON.stringify(leadRecord)}\n`, "utf8");
    } catch {
      console.info("[RANKSTACK_LEAD_CAPTURED]", JSON.stringify(leadRecord));
    }

    const emailSubject =
      leadRecord.source === "hero-ai-scanner"
        ? `[RankStack AI Audit Lead] ${leadRecord.website} — Score ${leadRecord.score ?? "-"}/100 (${leadRecord.email})`
        : `[RankStack Project Estimate] ${leadRecord.estimatedRange ?? "Custom"} — ${leadRecord.name} (${leadRecord.email})`;

    const htmlBody = buildLeadHtmlEmail(leadRecord);

    // 2. Direct Gmail SMTP Delivery via Nodemailer -> sends straight to mfarooqmajeedr@gmail.com!
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_APP_PASSWORD?.replace(/\s+/g, "");
    let emailDispatched = false;

    if (smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST?.trim() || "smtp.gmail.com",
          port: Number(process.env.SMTP_PORT || "465"),
          secure: (process.env.SMTP_PORT || "465") === "465",
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        await transporter.sendMail({
          from: `"RankStack Lead Engine" <${smtpUser}>`,
          to: privateReceiverInbox,
          cc:
            process.env.LEAD_CC_BRAND_EMAIL === "true"
              ? SITE_CONFIG.contact.email
              : undefined,
          replyTo: email,
          subject: emailSubject,
          html: htmlBody,
          text: JSON.stringify(leadRecord, null, 2),
        });
        emailDispatched = true;
      } catch (smtpErr) {
        console.error("[RANKSTACK_SMTP_ERROR]", smtpErr);
      }
    }

    // 3. Fallback Resend API if configured instead of Gmail SMTP
    const resendKey = process.env.RESEND_API_KEY?.trim();
    if (!emailDispatched && resendKey) {
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "RankStack Lead Engine <onboarding@resend.dev>",
            to: [privateReceiverInbox],
            reply_to: email,
            subject: emailSubject,
            html: htmlBody,
          }),
        });
        emailDispatched = true;
      } catch {
        // Non-blocking fallback
      }
    }

    // 4. Optional Webhook (Slack / Make / Zapier)
    const webhookUrl = process.env.LEAD_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(leadRecord),
        });
      } catch {
        // Non-blocking webhook
      }
    }

    return NextResponse.json({
      ok: true,
      leadId: leadRecord.id,
      emailDispatched,
      message: "Lead captured successfully.",
    });
  } catch {
    return NextResponse.json(
      { error: "Could not submit your request right now. Please try again." },
      { status: 500 }
    );
  }
}
