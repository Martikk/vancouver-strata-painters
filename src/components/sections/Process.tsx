import Section from "@/components/ui/Section";
import { processSteps } from "@/content/site";
import { reveal } from "@/lib/reveal";

export default function Process() {
  return (
    <Section
      id="process"
      tone="brand"
      eyebrow="Process"
      title="How It Works"
      intro="A simple, repeatable process designed for ongoing building relationships."
    >
      <ol className="process-steps grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
        {processSteps.map((step, index) => (
          <li key={step.title} className="relative" {...reveal(index)}>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-white/40 font-display text-h3 font-semibold tabular-nums">
                {index + 1}
              </span>
              {index < processSteps.length - 1 && (
                <span aria-hidden="true" className="process-line hidden h-px flex-1 bg-white/25 lg:block">
                  <span className="process-fill" />
                </span>
              )}
            </div>
            <h3 className="mt-5 text-h3">{step.title}</h3>
            <p className="mt-2 text-small text-white/85">{step.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
