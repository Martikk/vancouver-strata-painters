import type { CSSProperties } from "react";

/**
 * Spread onto an element to reveal it once when it scrolls into view.
 * `index` sets its place in the stagger (60ms apart, capped at six).
 */
export function reveal(index = 0) {
  return {
    "data-reveal": "",
    style: { "--i": Math.min(index, 6) } as CSSProperties,
  };
}
