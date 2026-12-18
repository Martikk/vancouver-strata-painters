import Link from "next/link";
import type { Metadata } from "next";
import PrintButton from "@/components/PrintButton";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import MobileCtaBar from "@/components/sections/MobileCtaBar";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { processSteps, services, site, checklist } from "@/content/site";

export const metadata: Metadata = {
  title: "One-Page Council Summary",
  description:
    "A printable one-page summary of Harbourline Painting's strata services, process and planning checklist to bring to your council meeting.",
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
                <Link href="/#quote" className="link">Request a painting quote</Link>
              </address>
            </header>

            <div className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 print:grid-cols-2">
              <section aria-labelledby="sum-services">
                <h2 id="sum-services" className="text-h3">
                  What we do
                </h2>
                <ul className="mt-2 flex flex-col gap-2 text-small">
                  {services.slice(2).map((service) => (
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
                  Council checklist
                </h2>
                <ul className="mt-2 flex flex-col gap-2 text-small">
                  {checklist.map((item) => (
                    <li key={item.label} className="flex gap-2">
                      <span><strong>{item.label}.</strong> {item.detail}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="sum-area">
                <h2 id="sum-area" className="text-h3">
                  Service area
                </h2>
                <p className="mt-2 text-small text-muted">{site.region}, BC.</p>
                <h2 className="mt-5 text-h3">Working in occupied buildings</h2>
                <p className="mt-2 text-small text-muted">
                  Include access restrictions and resident notice requirements in the request.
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
              <strong>Next step:</strong> request a quote at{" "}
              <span className="font-semibold">{site.url.replace("https://", "")}</span>.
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
