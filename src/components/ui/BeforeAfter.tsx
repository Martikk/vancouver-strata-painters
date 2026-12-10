"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ChevronsLeftRight } from "lucide-react";

/**
 * Before/after comparison. A native range input covers the image, which
 * gives pointer, touch and keyboard control (arrow keys, Home, End) and
 * a proper slider role for free. Only transforms move.
 */
export default function BeforeAfter({
  before,
  after,
  label,
}: {
  before: ReactNode;
  after: ReactNode;
  /** What is being compared, e.g. "north elevation". */
  label: string;
}) {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [hinting, setHinting] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  // The first time the slider is properly on screen, the handle moves a
  // little and comes back, which shows it can be dragged. It runs once,
  // never after the visitor has used the slider, and not with reduced motion.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timers.push(
          setTimeout(() => {
            if (touched.current) return;
            setHinting(true);
            setPos(58);
            timers.push(
              setTimeout(() => {
                if (!touched.current) setPos(50);
                timers.push(setTimeout(() => setHinting(false), 520));
              }, 520),
            );
          }, 500),
        );
      },
      { threshold: 0.7 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="ba"
      data-dragging={dragging || undefined}
      data-hint={hinting || undefined}
      style={{ "--pos": `${pos}%` } as CSSProperties}
    >
      <div className="ba-layer">{after}</div>
      <div className="ba-clip">
        <div className="ba-clip-inner">{before}</div>
      </div>
      <span className="ba-chip left-3">Before</span>
      <span className="ba-chip right-3">After</span>
      <input
        type="range"
        className="ba-range"
        min={0}
        max={100}
        step={1}
        value={pos}
        aria-label={`Before and after comparison: ${label}`}
        aria-valuetext={`${pos}% before, ${100 - pos}% after`}
        onChange={(event) => {
          touched.current = true;
          setPos(Number(event.target.value));
        }}
        onPointerDown={() => {
          touched.current = true;
          setHinting(false);
          setDragging(true);
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
      />
      <div className="ba-handle" aria-hidden="true">
        <span className="ba-knob">
          <ChevronsLeftRight className="h-5 w-5" />
        </span>
      </div>
    </div>
  );
}
