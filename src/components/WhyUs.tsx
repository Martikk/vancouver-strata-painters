import {
  Timer,
  ShieldCheck,
  CalendarClock,
  Percent,
  Wind,
  UserRound,
} from "lucide-react";

const REASONS = [
  {
    icon: Timer,
    title: "Fast turnaround",
    description: "Standard suite turnovers completed in 24–48 hours to minimize vacancy days.",
  },
  {
    icon: ShieldCheck,
    title: "WCB insured & licensed",
    description: "Full liability coverage with certificates provided directly to your office.",
  },
  {
    icon: CalendarClock,
    title: "Flexible scheduling",
    description: "Evening, weekend, and phased scheduling built around tenant move dates.",
  },
  {
    icon: Percent,
    title: "Per-unit volume pricing",
    description: "Transparent rates for multi-unit and multi-building service contracts.",
  },
  {
    icon: Wind,
    title: "Low-VOC, odor-conscious paint",
    description: "Products chosen so occupied floors and adjacent suites aren't disrupted.",
  },
  {
    icon: UserRound,
    title: "One point of contact",
    description: "A dedicated account manager for your whole portfolio — not a new crew every time.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
            Why Property Managers &amp; Strata Councils Choose Us
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            We&apos;re built for buildings with ongoing turnover — not
            one-off homeowner jobs.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-primary ring-1 ring-primary/15">
                <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-foreground">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
