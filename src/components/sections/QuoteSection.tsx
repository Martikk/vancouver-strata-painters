import Container from "@/components/ui/Container";
import QuoteForm from "@/components/quote/QuoteForm";
import { reveal } from "@/lib/reveal";

export default function QuoteSection() {
  return (
    <section id="quote" aria-labelledby="quote-heading" className="on-dark bg-brand py-section text-white">
      <Container>
        <div className="grid-12 items-start">
          <div className="md:col-span-5" {...reveal(0)}>
            <p className="eyebrow section-eyebrow mb-3">Request a quote</p>
            <h2 id="quote-heading" className="text-h2">
              What needs painting?
            </h2>
            <p className="mt-4 max-w-[46ch] text-lead text-white/85">
              Include your city, the rooms or shared spaces you want painted and any dates we need to work around. We’ll get in touch to discuss the details.
            </p>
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
