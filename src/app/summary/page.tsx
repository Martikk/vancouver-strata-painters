import type { Metadata } from "next";
import { Check } from "lucide-react";
import PrintButton from "@/components/PrintButton";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import MobileCtaBar from "@/components/sections/MobileCtaBar";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { PlaceholderTag } from "@/components/ui/Placeholder";
import { cities, processSteps, services, site, trust } from "@/content/site";

export const metadata: Metadata = {
  title: "One-Page Council Summary",
  description:
    "A printable one-page summary of Harbourline Painting's strata services, process, insurance and contact details to bring to your council meeting.",
  alternates: { canonical: "/summary" },
  openGraph: { url: "/summary", title: "One-Page Council Summary" },
};

export default function SummaryPage() {
  return (
    <>
      <div className="no-print">
        <Header />
      </div>
      <main id="main" className="flex-1 bg-surface py-10 print:bg-white print:py-0">
        <Container width="prose" className="print-tight print:max-w-none">
          <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-small text-muted">
              One page, made to print and bring to a council meeting.
            </p>
            <div className="flex gap-2.5">
              <Button href="/#quote" variant="secondary" track="request_quote" trackLocation="summary">
                Request a quote
              </Button>
              <PrintButton />
            </div>
          </div>

          <article className="card p-6 sm:p-10 print:border-0 print:p-0">
            <header className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-brand pb-4 print:flex-nowrap">
              <div>
                <p className="eyebrow">Council summary</p>
                <h1 className="mt-1 text-[2rem] leading-tight tracking-[-0.02em]">{site.name}</h1>
                <p className="text-small text-muted">
                  Strata &amp; rental painting services across {site.region}
                </p>
              </div>
              <address className="text-small not-italic print:text-right">
                <a href={site.phoneHref} className="flex min-h-11 items-center font-semibold print:min-h-0 print:justify-end">
                  {site.phoneDisplay}
                </a>
                <a href={`mailto:${site.email}`} className="flex min-h-11 items-center break-all print:min-h-0 print:justify-end">
                  {site.email}
                </a>
              </address>
            </header>

            <div className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 print:grid-cols-2">
              <section aria-labelledby="sum-services">
                <h2 id="sum-services" className="text-h3">
                  What we do
                </h2>
                <ul className="mt-2 flex flex-col gap-2 text-small">
                  {services.map((service) => (
                    <li key={service.title}>
                      <strong>{service.title}.</strong>{" "}
                      <span className="text-muted">{service.description}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="sum-process">
                <h2 id="sum-process" className="text-h3">
                  How it works
                </h2>
                <ol className="mt-2 flex flex-col gap-2 text-small">
                  {processSteps.map((step, index) => (
                    <li key={step.title} className="flex gap-2">
                      <span className="font-semibold tabular-nums text-brand">{index + 1}.</span>
                      <span>
                        <strong>{step.title}.</strong>{" "}
                        <span className="text-muted">{step.description}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </section>

              <section aria-labelledby="sum-trust">
                <h2 id="sum-trust" className="text-h3">
                  Insurance &amp; assurance
                </h2>
                <ul className="mt-2 flex flex-col gap-2 text-small">
                  {trust.map((item) => (
                    <li key={item.label} className="flex gap-2">
                      {item.placeholder ? (
                        <span className="mt-1 h-3.5 w-3.5 flex-none rounded-full border border-dashed border-warning" />
                      ) : (
                        <Check className="mt-0.5 h-4 w-4 flex-none text-success" aria-hidden="true" />
                      )}
                      <span>
                        <strong>{item.label}.</strong>{" "}
                        {item.placeholder ? (
                          <PlaceholderTag>To be confirmed</PlaceholderTag>
                        ) : (
                          <span className="text-muted">{item.detail}</span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="sum-area">
                <h2 id="sum-area" className="text-h3">
                  Service area
                </h2>
                <p className="mt-2 text-small text-muted">{cities.join(", ")}.</p>
                <h2 className="mt-5 text-h3">Working in occupied buildings</h2>
                <p className="mt-2 text-small text-muted">
                  Evening, weekend, and phased scheduling. Low-VOC, odour-conscious paint. A
                  dedicated account manager for your whole portfolio.
                </p>
              </section>
            </div>

            <section aria-labelledby="sum-notes" className="mt-6 border-t border-line pt-4">
              <h2 id="sum-notes" className="text-h3">
                Notes for council
              </h2>
              <div aria-hidden="true" className="mt-2 flex flex-col">
                <span className="h-8 border-b border-line" />
                <span className="h-8 border-b border-line" />
                <span className="h-8 border-b border-line" />
              </div>
            </section>

            <p className="mt-6 text-small">
              <strong>Next step:</strong> request a building quote at{" "}
              <span className="font-semibold">{site.url.replace("https://", "")}</span> or call{" "}
              {site.phoneDisplay}. We follow up within one business day.
            </p>
          </article>
        </Container>
      </main>
      <div className="no-print">
        <Footer />
        <MobileCtaBar />
      </div>
    </>
  );
}
