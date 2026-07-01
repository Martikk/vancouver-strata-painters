import { Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    quote:
      "Turnover time on vacant suites dropped noticeably once we moved to a single painting contractor. Scheduling is predictable and the finish quality is consistent across every unit.",
    name: "Sarah Chen",
    role: "Property Manager, FirstService Residential",
  },
  {
    quote:
      "Our council needed a contractor who could work around resident schedules for a full exterior repaint. Communication throughout the project was clear and nothing was left unfinished.",
    name: "David Okafor",
    role: "Strata Council President, Coquitlam",
  },
  {
    quote:
      "We manage units across four buildings and the per-unit pricing made budgeting simple. Insurance paperwork was on file before day one, which our board appreciated.",
    name: "Priya Nandan",
    role: "Portfolio Manager, Rancho Management Services",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-secondary py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            What Property Managers Say
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="flex h-full flex-col rounded-xl bg-white/5 p-6 ring-1 ring-white/10"
            >
              <Quote
                className="h-6 w-6 text-white/40"
                strokeWidth={2}
                aria-hidden="true"
              />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-white/90">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 border-t border-white/10 pt-4">
                <p className="text-sm font-semibold text-white">{t.name}</p>
                <p className="text-xs text-white/60">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
