const STEPS = [
  {
    number: "01",
    title: "Request a quote",
    description: "Tell us your building, unit count, and typical turnover volume.",
  },
  {
    number: "02",
    title: "Site walkthrough",
    description: "We assess scope, access, and any strata-specific requirements.",
  },
  {
    number: "03",
    title: "Scheduled painting",
    description: "Work completed on your timeline — often within the same week.",
  },
  {
    number: "04",
    title: "Move-in ready sign-off",
    description: "Final walkthrough with you before the next tenant arrives.",
  },
];

export default function Process() {
  return (
    <section id="process" className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
            How It Works
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            A simple, repeatable process designed for ongoing building
            relationships.
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <li key={step.number} className="relative">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {step.number}
                </span>
                {index < STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden h-px flex-1 bg-border lg:block"
                  />
                )}
              </div>
              <h3 className="mt-4 text-base font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
