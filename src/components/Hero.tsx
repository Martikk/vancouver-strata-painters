import { BadgeCheck, ShieldCheck, Clock3, Building2 } from "lucide-react";

const TRUST_BADGES = [
  { icon: ShieldCheck, label: "WCB Insured & Licensed" },
  { icon: Clock3, label: "24–48hr Turnover Available" },
  { icon: Building2, label: "40+ Buildings Serviced" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-surface"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-28">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
            <BadgeCheck className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
            Trusted by property managers &amp; strata councils
          </span>

          <h1 className="mt-5 text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
            Apartment &amp; Condo Painting Built Around Your Turnover Schedule
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            We repaint vacant suites, common areas, and full strata buildings
            across Metro Vancouver — fast enough to keep units rentable, and
            careful enough to keep residents happy.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#quote"
              className="inline-flex h-12 cursor-pointer items-center justify-center rounded-md bg-accent px-6 text-sm font-semibold text-accent-foreground shadow-sm transition-colors duration-200 hover:bg-sky-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Request a Building Quote
            </a>
            <a
              href="tel:+16045550142"
              className="inline-flex h-12 cursor-pointer items-center justify-center rounded-md border border-border bg-background px-6 text-sm font-semibold text-foreground shadow-sm transition-colors duration-200 hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Call (604) 555-0142
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {TRUST_BADGES.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-primary ring-1 ring-primary/15">
                  <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </span>
                <dt className="sr-only">Trust indicator</dt>
                <dd className="text-sm font-medium text-foreground">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-primary/15 via-white to-accent/10 shadow-xl shadow-primary/10">
            <div className="flex h-full w-full items-center justify-center p-8">
              <div className="grid w-full grid-cols-2 gap-4">
                <div className="col-span-2 rounded-xl bg-white p-5 shadow-sm ring-1 ring-border">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Suite 412 — Turnover
                  </p>
                  <p className="mt-1 text-2xl font-bold text-primary">
                    Repainted in 1 day
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Move-out to move-in ready, on schedule.
                  </p>
                </div>
                <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-border">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Units Painted
                  </p>
                  <p className="mt-1 text-xl font-bold text-foreground">1,200+</p>
                </div>
                <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-border">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Avg. Rating
                  </p>
                  <p className="mt-1 text-xl font-bold text-foreground">4.9 / 5</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
