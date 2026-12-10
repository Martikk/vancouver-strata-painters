import type { CSSProperties } from "react";
import { FileText } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Picture from "@/components/ui/Picture";
import Stat from "@/components/ui/Stat";
import { hero, proof } from "@/content/site";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="bg-paper">
      <Container className="pt-8 pb-12 md:pt-12 md:pb-16">
        <div className="grid-12 items-center">
          <div className="md:col-span-7">
            <p className="eyebrow hero-in" style={step(0)}>
              {hero.eyebrow}
            </p>
            <h1 id="hero-heading" className="hero-rise mt-4 text-display">
              {hero.title}
            </h1>
            <p className="hero-in mt-6 max-w-[56ch] text-lead text-muted" style={step(1)}>
              {hero.body}
            </p>
            <div className="hero-in mt-8 flex flex-col gap-3 sm:flex-row" style={step(2)}>
              <Button href="#quote" size="lg" track="request_quote" trackLocation="hero">
                Request a building quote
              </Button>
              <Button
                href="/summary"
                size="lg"
                variant="secondary"
                track="council_summary"
                trackLocation="hero"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                One-page council summary
              </Button>
            </div>
          </div>

          <div className="hero-in md:col-span-5" style={step(3)}>
            <div className="aspect-[4/3] overflow-hidden rounded-lg border border-line bg-surface md:aspect-[4/5]">
              <Picture
                name="hero"
                alt="Freshly repainted strata building exterior"
                sizes="(min-width: 1200px) 480px, (min-width: 768px) 40vw, 100vw"
                priority
                placeholderLabel="Hero: a finished strata building exterior or crew at work (images-src/hero.jpg)"
              />
            </div>
          </div>
        </div>

        <dl
          className="hero-in mt-10 grid gap-x-10 gap-y-6 border-t border-line pt-8 sm:grid-cols-3"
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
