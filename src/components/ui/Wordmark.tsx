"use client";

import { useEffect, useRef } from "react";

/**
 * A single line of text sized to span its container exactly. Measured,
 * not guessed with vw: advance widths differ per font, so a vw value
 * overflows on one screen and falls short on another.
 */
export default function Wordmark({ children }: { children: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;
    const PROBE = 100;
    const fit = () => {
      el.style.fontSize = `${PROBE}px`;
      const natural = el.offsetWidth;
      if (natural > 0) el.style.fontSize = `${(PROBE * parent.clientWidth) / natural}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    const observer = new ResizeObserver(fit);
    observer.observe(parent);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="wordmark-wrap" aria-hidden="true">
      {/* Drawn from an attribute: it is decoration, and the name is
          already in the footer as real text. */}
      <span ref={ref} className="wordmark" data-text={children} />
    </div>
  );
}
