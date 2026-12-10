"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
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

  return (
    <div
      className="ba"
      data-dragging={dragging || undefined}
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
        onChange={(event) => setPos(Number(event.target.value))}
        onPointerDown={() => setDragging(true)}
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
