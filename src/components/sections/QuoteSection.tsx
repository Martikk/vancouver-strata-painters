import { Mail, Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import QuoteForm from "@/components/quote/QuoteForm";
import { site } from "@/content/site";
import { reveal } from "@/lib/reveal";

export default function QuoteSection() {
  return (
    <section id="quote" aria-labelledby="quote-heading" className="on-dark bg-brand py-section text-white">
      <Container>
        <div className="grid-12 items-start">
          <div className="md:col-span-5" {...reveal(0)}>
            <p className="eyebrow section-eyebrow mb-3">Request a quote</p>
            <h2 id="quote-heading" className="text-h2">
              Get a Quote for Your Suite or Common Area
            </h2>
            <p className="mt-4 max-w-[46ch] text-lead text-white/85">
              Tell us a bit about the job and we&apos;ll follow up with a scoped quote —
              usually within one business day.
            </p>
            <p className="mt-8 text-small text-white/85">Prefer to talk it through?</p>
            <ul className="mt-2 flex flex-col gap-1">
              <li>
                <a
                  href={site.phoneHref}
                  className="link inline-flex min-h-11 items-center gap-2"
                  data-track="call"
                  data-track-location="quote"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="link inline-flex min-h-11 items-center gap-2 break-all"
                  data-track="email"
                  data-track-location="quote"
                >
                  <Mail className="h-4 w-4 flex-none" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          <div
            className="on-light rounded-lg bg-paper p-5 text-ink shadow-3 sm:p-8 md:col-span-7"
            data-reveal=""
          >
            <QuoteForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
