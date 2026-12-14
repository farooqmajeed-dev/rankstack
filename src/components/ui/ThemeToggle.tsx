"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type ResolvedScheme = "light" | "dark";

export function ThemeToggle() {
  const [resolved, setResolved] = useState<ResolvedScheme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    const mql = window.matchMedia("(prefers-color-scheme: dark)");

    const computeCurrent = (): ResolvedScheme => {
      let stored: string | null = null;
      try {
        stored = localStorage.getItem("color-scheme");
      } catch {
        stored = null;
      }
      if (stored === "light" || stored === "dark") {
        return stored;
      }
      const metaVal = meta?.content;
      if (metaVal === "light" || metaVal === "dark") {
        return metaVal;
      }
      return mql.matches ? "dark" : "light";
    };

    const sync = () => setResolved(computeCurrent());
    sync();

    const onMediaChange = () => sync();
    const onStorage = (e: StorageEvent) => {
      if (e.key === "color-scheme") {
        const nextVal = e.newValue === "light" || e.newValue === "dark" ? e.newValue : "light dark";
        if (meta) meta.content = nextVal;
        sync();
      }
    };

    mql.addEventListener("change", onMediaChange);
    window.addEventListener("storage", onStorage);
    return () => {
      mql.removeEventListener("change", onMediaChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const handleToggle = () => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    const systemScheme: ResolvedScheme = window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
    const target: ResolvedScheme = resolved === "dark" ? "light" : "dark";

    try {
      if (target === systemScheme) {
        localStorage.removeItem("color-scheme");
        if (meta) meta.content = "light dark";
      } else {
        localStorage.setItem("color-scheme", target);
        if (meta) meta.content = target;
      }
    } catch {
      if (meta) meta.content = target;
    }

    setResolved(target);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={
        mounted
          ? `Switch to ${resolved === "dark" ? "light" : "dark"} color theme`
          : "Toggle color theme"
      }
      title={mounted ? `Switch to ${resolved === "dark" ? "light" : "dark"} mode` : "Toggle theme"}
      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--surface-elevated)] text-[var(--fg)] transition hover:border-[var(--brand-cyan)] hover:text-[var(--brand-cyan)] cursor-pointer"
    >
      {mounted && resolved === "light" ? (
        <Moon className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Sun className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}
