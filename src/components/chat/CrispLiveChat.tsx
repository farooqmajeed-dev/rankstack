"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    $crisp?: unknown[];
    CRISP_WEBSITE_ID?: string;
  }
}

export function CrispLiveChat({ websiteId }: { websiteId?: string }) {
  useEffect(() => {
    const id = websiteId?.trim();
    if (!id) return;

    // Prevent duplicate injection on React StrictMode / Hot Reload
    if (document.getElementById("crisp-client-loader")) return;

    window.$crisp = window.$crisp || [];
    window.CRISP_WEBSITE_ID = id;

    const injectCrisp = () => {
      if (document.getElementById("crisp-client-loader")) return;
      const script = document.createElement("script");
      script.id = "crisp-client-loader";
      script.src = "https://client.crisp.chat/l.js";
      script.async = true;
      document.head.appendChild(script);
    };

    // Defer slightly after initial paint so LCP / Core Web Vitals stay 99/100
    if ("requestIdleCallback" in window) {
      const idleId = window.requestIdleCallback(injectCrisp, { timeout: 1500 });
      return () => window.cancelIdleCallback(idleId);
    } else {
      const timer = setTimeout(injectCrisp, 600);
      return () => clearTimeout(timer);
    }
  }, [websiteId]);

  return null;
}
