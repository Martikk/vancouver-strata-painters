import type { ReactNode } from "react";
import Container from "./Container";
import { reveal } from "@/lib/reveal";

const TONES = {
  paper: "bg-paper text-ink",
  surface: "bg-surface text-ink",
  brand: "on-dark bg-brand-deep text-white",
} as const;

/**
 * Page section with consistent vertical rhythm and an optional heading
 * block. Every section is labelled by its heading for screen readers.
 */
export default function Section({
  id,
  tone = "paper",
  eyebrow,
  title,
  intro,
  aside,
  children,
}: {
  id: string;
  tone?: keyof typeof TONES;
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  /** Optional element shown beside the heading on wide screens. */
  aside?: ReactNode;
  children: ReactNode;
}) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={`py-section ${TONES[tone]}`}>
      <Container>
        <div className="grid-12 items-end">
          <div className="md:col-span-8" {...reveal(0)}>
            {eyebrow && <p className="eyebrow section-eyebrow mb-3">{eyebrow}</p>}
            <h2 id={headingId} className="text-h2">
              {title}
            </h2>
            {intro && (
              <p
                className={`mt-4 max-w-[60ch] text-lead ${tone === "brand" ? "text-white/85" : "text-muted"}`}
              >
                {intro}
              </p>
            )}
          </div>
          {aside && (
            <div className="md:col-span-4 md:justify-self-end" {...reveal(1)}>
              {aside}
            </div>
          )}
        </div>
        <div className="mt-10 md:mt-14">{children}</div>
      </Container>
    </section>
  );
}
