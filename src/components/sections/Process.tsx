"use client";

import { useEffect, useRef } from "react";
import Container from "@/components/ui/Container";
import { processSteps } from "@/content/site";

const FLOORS = 4;
const SUITES_PER_FLOOR = 6;
const SUITES = FLOORS * SUITES_PER_FLOOR;
/** Windows with the lights on: people are home while the work goes on. */
const LIT = new Set([1, 4, 8, 10, 14, 15, 17, 18, 20, 22]);

/* The scroll moment, as windows of progress through the pinned stage.
   Each of the five steps owns one window; the building follows them.
     0.00–0.14  1 Request a quote       building as found
     0.14–0.30  2 Site walkthrough      each floor is looked at in turn
     0.30–0.42  3 Council-ready quote   the scope is marked on every floor
     0.42–0.84  4 Scheduled painting    one roller pass per floor, top down
     0.84–1.00  5 Final walkthrough     trim painted, lights on            */
const STEP_STARTS = [0, 0.14, 0.3, 0.42, 0.84];
const WALK = [0.14, 0.3] as const;
const SCOPE = [0.3, 0.42] as const;
const PAINT = [0.42, 0.84] as const;
const FINISH = [0.84, 0.94] as const;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const range = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;
const smoothstep = (t: number) => t * t * (3 - 2 * t);
const pad = (n: number) => String(n).padStart(2, "0");

function Floor({ index, fresh }: { index: number; fresh?: boolean }) {
  return (
    <div className={`stage-floor ${fresh ? "is-fresh" : ""}`}>
      {Array.from({ length: SUITES_PER_FLOOR }, (_, i) => (
        <span key={i} className="stage-suite">
          <span
            className={`stage-window ${fresh && LIT.has(index * SUITES_PER_FLOOR + i) ? "is-lit" : ""}`}
          />
          <span className="stage-rail" />
        </span>
      ))}
    </div>
  );
}

/**
 * "How it works" as a pinned stage: scrolling walks through the five
 * steps while the building is repainted floor by floor. Without
 * JavaScript, or with reduced motion, it is a plain numbered list beside
 * the finished building (see .stage in globals.css).
 */
export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const q = <T extends HTMLElement>(selector: string) =>
      Array.from(section.querySelectorAll<T>(selector));
    const steps = q("[data-step]");
    const bars = q("[data-bar]");
    const wipes = q("[data-wipe]");
    const wipeInners = q("[data-wipe-inner]");
    const edges = q("[data-edge]");
    const rings = q("[data-ring]");
    const marks = q("[data-mark]");
    const trim = q("[data-trim]");
    const count = section.querySelector<HTMLElement>("[data-count]");
    const floorNo = section.querySelector<HTMLElement>("[data-floor]");
    const stepNo = section.querySelector<HTMLElement>("[data-step-no]");

    let last = -1;
    let active = -1;
    let painted = -1;
    let floorShown = -1;

    const render = () => {
      // Read first, then write.
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp(-rect.top / Math.max(1, rect.height - vh));
      if (Math.abs(p - last) < 0.0002) return;
      last = p;

      // Step copy: the outgoing step leaves quickly, the next one rises in.
      let current = 0;
      for (let i = 0; i < STEP_STARTS.length; i++) if (p >= STEP_STARTS[i]) current = i;
      steps.forEach((el, i) => {
        const start = STEP_STARTS[i];
        const end = STEP_STARTS[i + 1] ?? 2;
        const tIn = i === 0 ? 1 : easeOutCubic(range(p, start, start + 0.035));
        const tOut = range(p, end - 0.02, end);
        el.style.opacity = String(tIn * (1 - tOut));
        el.style.transform = `translate3d(0, ${(1 - tIn) * 18 - tOut * 12}px, 0)`;
      });
      bars.forEach((el, i) => {
        const start = STEP_STARTS[i];
        const end = STEP_STARTS[i + 1] ?? 1;
        el.style.transform = `scaleX(${range(p, start, end)})`;
      });
      if (current !== active) {
        active = current;
        steps.forEach((el, i) => el.toggleAttribute("data-active", i === current));
        if (stepNo) stepNo.textContent = pad(current + 1);
      }

      // Walkthrough: a frame visits each floor, top to bottom.
      const walk = range(p, WALK[0], WALK[1]) * FLOORS;
      rings.forEach((el, i) => {
        const t = clamp(walk - i);
        el.style.opacity = String(Math.sin(t * Math.PI));
      });

      // Quote: the scope marks appear on every floor, then clear as it is painted.
      const scope = range(p, SCOPE[0], SCOPE[1]) * FLOORS;
      const paint = range(p, PAINT[0], PAINT[1]) * FLOORS;
      marks.forEach((el, i) => {
        const tIn = easeOutCubic(clamp(scope - i * 0.75));
        el.style.opacity = String(tIn * (1 - clamp((paint - i) * 4)));
      });

      // Painting: one pass of the roller per floor.
      wipes.forEach((el, i) => {
        const k = smoothstep(clamp(paint - i));
        const hidden = (1 - k) * 100;
        el.style.transform = `translate3d(${-hidden}%, 0, 0)`;
        el.style.opacity = k > 0.001 ? "1" : "0";
        wipeInners[i].style.transform = `translate3d(${hidden}%, 0, 0)`;
        edges[i].style.transform = `translate3d(${-hidden}%, 0, 0)`;
        edges[i].style.opacity = k > 0.001 && k < 0.999 ? "1" : "0";
      });
      const done = Math.round((paint / FLOORS) * SUITES);
      if (done !== painted && count) {
        painted = done;
        count.textContent = pad(done);
      }
      const floor = Math.min(FLOORS, Math.floor(paint) + 1);
      if (floor !== floorShown && floorNo) {
        floorShown = floor;
        floorNo.textContent = String(FLOORS - floor + 1);
      }

      // Sign-off: roof and entrance get their coat.
      const finish = easeOutCubic(range(p, FINISH[0], FINISH[1]));
      trim.forEach((el) => (el.style.opacity = String(finish)));
    };

    // One loop, and only while the stage is on screen.
    let raf = 0;
    const loop = () => {
      render();
      raf = requestAnimationFrame(loop);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) raf = requestAnimationFrame(loop);
    });
    observer.observe(section);
    render();
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-heading"
      className="stage on-dark bg-brand-deep text-white"
    >
      <div className="stage-pin">
        <Container className="stage-grid">
          <div className="stage-copy">
            <p className="eyebrow section-eyebrow mb-3">Process</p>
            <h2 id="process-heading" className="text-h2">
              How It Works
            </h2>
            <p className="stage-intro mt-4 max-w-[44ch] text-lead text-white/85">
              A simple, repeatable process designed for ongoing building relationships.
            </p>

            <p className="stage-counter" aria-hidden="true">
              <span data-step-no>01</span>
              <span className="text-white/50"> / {pad(processSteps.length)}</span>
            </p>
            <ol className="stage-steps">
              {processSteps.map((step, index) => (
                <li key={step.title} data-step data-active={index === 0 ? "" : undefined}>
                  <span className="stage-step-no" aria-hidden="true">
                    {index + 1}
                  </span>
                  <h3 className="text-h3">{step.title}</h3>
                  <p className="mt-2 text-white/85">{step.description}</p>
                </li>
              ))}
            </ol>
            <div className="stage-bars" aria-hidden="true">
              {processSteps.map((step) => (
                <span key={step.title}>
                  <span data-bar />
                </span>
              ))}
            </div>
          </div>

          <div className="stage-visual" aria-hidden="true">
            <div className="stage-building">
              <div className="stage-roof">
                <span data-trim />
              </div>
              <div className="stage-facade">
                <span className="stage-base" data-trim />
                {Array.from({ length: FLOORS }, (_, i) => (
                  <div key={i} className="stage-row">
                    <Floor index={i} />
                    <div className="stage-wipe" data-wipe>
                      <div className="stage-wipe-inner" data-wipe-inner>
                        <Floor index={i} fresh />
                      </div>
                    </div>
                    <span className="stage-edge" data-edge />
                    <span className="stage-ring" data-ring />
                    <span className="stage-mark" data-mark>
                      Floor {FLOORS - i}
                    </span>
                  </div>
                ))}
                <div className="stage-door">
                  <span data-trim />
                </div>
              </div>
            </div>
            <p className="stage-readout">
              <span>
                Suites painted <b data-count>{pad(SUITES)}</b> / {SUITES}
              </span>
              <span className="stage-floor-no">
                Floor <b data-floor>1</b> of {FLOORS}
              </span>
            </p>
          </div>
        </Container>
      </div>
    </section>
  );
}
