"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/**
 * One small script for every page-level behaviour, so sections can stay
 * server-rendered and only carry data attributes:
 *   [data-reveal]   fade/rise in once when scrolled into view
 *   [data-countup]  count up to data-to once when in view
 *   [data-track]    send a cta_click analytics event
 *   header state    html[data-scrolled] after the first few pixels
 *   mobile CTA bar  hidden while the quote form is on screen
 *   nav            aria-current on the link of the section in view
 *   hero loop       paused off screen, stops after two passes
 */
export default function SiteEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: (() => void)[] = [];

    // Reveals
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          revealObserver.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => revealObserver.observe(el));
    cleanups.push(() => revealObserver.disconnect());

    // Count-up
    const countObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          countObserver.unobserve(el);
          el.classList.add("is-in");
          const to = Number(el.dataset.to);
          if (reduced || !Number.isFinite(to)) continue;
          const duration = 900;
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = String(Math.round(to * eased));
            if (t < 1) requestAnimationFrame(tick);
          };
          el.textContent = "0";
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.6 },
    );
    document.querySelectorAll("[data-countup]").forEach((el) => countObserver.observe(el));
    cleanups.push(() => countObserver.disconnect());

    // Header background after scrolling past the sentinel
    const sentinel = document.getElementById("scroll-sentinel");
    if (sentinel) {
      const headerObserver = new IntersectionObserver(([entry]) => {
        root.toggleAttribute("data-scrolled", !entry.isIntersecting);
      });
      headerObserver.observe(sentinel);
      cleanups.push(() => headerObserver.disconnect());
    }

    // Hide the mobile CTA bar while the quote form is visible
    const quote = document.getElementById("quote");
    if (quote) {
      const quoteObserver = new IntersectionObserver(
        ([entry]) => root.toggleAttribute("data-quote-in-view", entry.isIntersecting),
        { threshold: 0.05 },
      );
      quoteObserver.observe(quote);
      cleanups.push(() => quoteObserver.disconnect());
    }

    // Mark the section currently being read in the desktop nav.
    const navLinks = new Map<string, HTMLAnchorElement>();
    document.querySelectorAll<HTMLAnchorElement>('nav[aria-label="Primary"] a[href^="/#"]').forEach((a) => {
      navLinks.set(a.getAttribute("href")!.slice(2), a);
    });
    const spied = [...navLinks.keys()]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (spied.length > 0) {
      const visible = new Set<string>();
      const spyObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) visible.add(entry.target.id);
            else visible.delete(entry.target.id);
          }
          // If two sections straddle the reading line, the later one wins.
          const current = spied.filter((el) => visible.has(el.id)).pop()?.id;
          navLinks.forEach((a, id) => {
            if (id === current) a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
          });
        },
        // A thin band a little above the middle of the viewport.
        { rootMargin: "-40% 0px -55% 0px" },
      );
      spied.forEach((el) => spyObserver.observe(el));
      cleanups.push(() => spyObserver.disconnect());
    }

    // Hero loop: play only while on screen, and after two passes rest on
    // the poster so nothing keeps moving beside the text. Without this
    // script the video simply loops.
    const loop = document.querySelector<HTMLVideoElement>("video[data-hero-loop]");
    if (loop) {
      if (reduced) {
        // Hidden by CSS; make sure it is not decoding in the background.
        loop.removeAttribute("autoplay");
        loop.pause();
      } else {
        let plays = 0;
        let finished = false;
        loop.loop = false;
        const onEnded = () => {
          plays += 1;
          if (plays < 2) {
            void loop.play().catch(() => {});
            return;
          }
          finished = true;
          loop.removeAttribute("autoplay");
          loop.load(); // back to the poster frame
        };
        loop.addEventListener("ended", onEnded);
        const loopObserver = new IntersectionObserver(
          ([entry]) => {
            if (finished) return;
            if (entry.isIntersecting) void loop.play().catch(() => {});
            else loop.pause();
          },
          { threshold: 0.25 },
        );
        loopObserver.observe(loop);
        cleanups.push(() => {
          loop.removeEventListener("ended", onEnded);
          loopObserver.disconnect();
        });
      }
    }

    // Analytics on CTA clicks, and close the mobile menu after a tap
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const tracked = target?.closest<HTMLElement>("[data-track]");
      if (tracked) {
        track("cta_click", {
          label: tracked.dataset.track ?? "",
          location: tracked.dataset.trackLocation ?? "",
        });
      }
      const menu = target?.closest("a")?.closest<HTMLDetailsElement>("details.nav-menu");
      if (menu) menu.open = false;
    };
    document.addEventListener("click", onClick);
    cleanups.push(() => document.removeEventListener("click", onClick));

    // Escape closes the mobile menu
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const menu = document.querySelector<HTMLDetailsElement>("details.nav-menu[open]");
      if (menu) {
        menu.open = false;
        menu.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    cleanups.push(() => document.removeEventListener("keydown", onKey));

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
