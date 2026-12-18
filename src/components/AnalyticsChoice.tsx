"use client";

import { useEffect, useState } from "react";

const id = process.env.NEXT_PUBLIC_GA4_ID;
const key = "harbourline-analytics";

export default function AnalyticsChoice() {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    if (!id || !/^G-[A-Z0-9]+$/.test(id)) return;
    try {
      if (localStorage.getItem(key) !== "yes") return;
    } catch { return; }
    queueMicrotask(() => setAllowed(true));
    if (window.gtag) return;
    // Google expects an Arguments object in the command queue.
    function command(...args: unknown[]) {
      if (!args.length) return;
      // eslint-disable-next-line prefer-rest-params
      (window.dataLayer ??= []).push(arguments);
    }
    window.gtag = command;
    command("js", new Date());
    command("config", id, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    document.head.appendChild(script);
  }, []);
  if (!id || !/^G-[A-Z0-9]+$/.test(id)) return null;
  return <label className="flex min-h-11 items-center gap-3 text-small">
    <input type="checkbox" checked={allowed} onChange={() => {
      try {
        localStorage.setItem(key, allowed ? "no" : "yes");
        window.location.reload();
      } catch { return; }
    }} /> Allow Google Analytics cookies to measure visits and quote requests (reloads page)
  </label>;
}
