"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";

export function CopyEmailCard({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <div className="group flex items-center justify-between gap-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2.5 shadow-sm transition hover:border-[var(--brand-cyan)]">
      <a
        href={`mailto:${email}`}
        className="inline-flex items-center gap-2 text-[13px] font-semibold text-[var(--fg)] transition hover:text-[var(--brand-cyan)] whitespace-nowrap"
      >
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 text-[var(--brand-cyan)]">
          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <span>{email}</span>
      </a>

      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Email copied" : `Copy ${email}`}
        title={copied ? "Copied!" : "Copy email"}
        className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-color)] bg-[var(--surface-subtle)] text-[var(--muted)] transition hover:border-[var(--brand-cyan)] hover:text-[var(--brand-cyan)]"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-[var(--brand-success)]" aria-hidden="true" />
        ) : (
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
