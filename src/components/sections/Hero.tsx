import type { CSSProperties } from "react";
import { ArrowRight, FileText } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Stat from "@/components/ui/Stat";
import { hero, proof } from "@/content/site";

const step = (i: number) => ({ "--i": i }) as CSSProperties;
const word = (i: number) => ({ "--w": i }) as CSSProperties;

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="hero on-dark bg-brand-deep text-white"
    >
      <Container className="pt-10 pb-10 md:pt-14 md:pb-12">
        <div className="grid-12 items-end">
          <div className="md:col-span-8">
            <p className="eyebrow hero-in" style={step(0)}>
              {hero.eyebrow}
            </p>
            {/* Words settle one after another. They only move, never fade,
                so the headline (the LCP element) is painted from the first frame. */}
            <h1 id="hero-heading" className="mt-5 text-display">
              {hero.title.split(" ").map((text, index) => (
                <span key={index}>
                  <span className="hero-word" style={word(index)}>
                    {text}
                  </span>{" "}
                </span>
              ))}
            </h1>
            <p className="hero-in mt-7 max-w-[52ch] text-lead text-white/85" style={step(1)}>
              {hero.body}
            </p>
            <div className="hero-in mt-8 flex flex-col gap-3 sm:flex-row" style={step(2)}>
              <Button href="#quote" size="lg" track="request_quote" trackLocation="hero">
                Request a building quote
                <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href="/summary"
                size="lg"
                variant="inverse"
                track="council_summary"
                trackLocation="hero"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                One-page council summary
              </Button>
            </div>
          </div>

          <div className="md:col-span-4">
            <div className="hero-coat aspect-[4/3] overflow-hidden rounded-lg border border-white/15 bg-surface md:aspect-square">
              {/* Silent 8 s loop (square source, safe for 4:5 and 4:3 crops). */}
              <video
                data-hero-loop
                className="h-full w-full object-cover motion-reduce:hidden"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/video/hero-loop-poster.jpg"
                width={1080}
                height={1080}
                aria-label="Animation: a strata building repainted suite by suite while residents stay home"
              >
                <source src="/video/hero-loop.webm" type="video/webm" />
                <source src="/video/hero-loop.mp4" type="video/mp4" />
              </video>
              {/* Reduced motion: the finished building as a still. A plain
                  img because next/image has no optimizer in a static export. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/video/hero-loop-poster.jpg"
                width={1080}
                height={1080}
                alt="Illustration of a freshly repainted strata building"
                className="hidden h-full w-full object-cover motion-reduce:block"
              />
            </div>
          </div>
        </div>

        <dl
          className="hero-readouts hero-in mt-10 grid gap-x-10 gap-y-6 pt-8 sm:grid-cols-3 md:mt-14"
          style={step(3)}
        >
          {proof.map((item) => (
            <Stat key={item.label} {...item} />
          ))}
        </dl>
      </Container>
    </section>
  );
}
