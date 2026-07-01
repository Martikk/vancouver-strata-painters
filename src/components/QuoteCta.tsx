import QuoteForm from "@/components/QuoteForm";

export default function QuoteCta() {
  return (
    <section id="quote" className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-10">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
              Get a Quote for Your Building
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Tell us a bit about your building and we&apos;ll follow up with
              a scoped quote — usually within one business day.
            </p>
          </div>

          <div className="mt-8">
            <QuoteForm />
          </div>
        </div>
      </div>
    </section>
  );
}
