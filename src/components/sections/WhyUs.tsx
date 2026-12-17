import {
  CalendarClock,
  Check,
  Percent,
  Timer,
  UserRound,
  Wind,
  type LucideIcon,
} from "lucide-react";
import Card from "@/components/ui/Card";
import { PlaceholderTag } from "@/components/ui/Placeholder";
import Section from "@/components/ui/Section";
import Testimonial from "@/components/ui/Testimonial";
import { reasons, trust } from "@/content/site";
import { reveal } from "@/lib/reveal";

const ICONS: Record<string, LucideIcon> = {
  calendar: CalendarClock,
  wind: Wind,
  user: UserRound,
  percent: Percent,
  timer: Timer,
};

export default function WhyUs() {
  return (
    <Section
      id="why-us"
      eyebrow="Why us"
      title="Why Property Managers & Strata Councils Choose Us"
      intro="A small crew for buildings with regular turnover and upkeep — the same two people every time."
    >
      <div className="grid-12 items-start">
        <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2 md:col-span-7">
          {reasons.map((reason, index) => {
            const Icon = ICONS[reason.icon];
            return (
              <li key={reason.title} className="flex gap-4" {...reveal(index)}>
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-brand-tint text-brand">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-text text-body font-semibold">{reason.title}</h3>
                  <p className="mt-1 text-small text-muted">{reason.description}</p>
                </div>
              </li>
            );
          })}
        </ul>

        <Card className="p-6 md:col-span-5 md:p-8" {...reveal(1)}>
          <h3 className="text-h3">Council checklist</h3>
          <p className="mt-1 text-small text-muted">
            What most councils ask a contractor for before they vote.
          </p>
          <ul className="mt-5 divide-y divide-line">
            {trust.map((item) => (
              <li key={item.label} className="flex gap-3 py-3.5">
                <span
                  className={`mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full ${
                    item.placeholder ? "border border-dashed border-warning" : "bg-success text-white"
                  }`}
                >
                  {!item.placeholder && <Check className="h-4 w-4" aria-hidden="true" />}
                </span>
                <div>
                  <p className="font-semibold">
                    {item.label} {item.placeholder && <PlaceholderTag />}
                  </p>
                  <p className="text-small text-muted">{item.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-12 max-w-prose" {...reveal(0)}>
        <Testimonial
          placeholder
          quote="A short quote from a strata council or property manager goes here, used with their written permission."
          name="Name, role"
          role="Building or management company"
        />
      </div>
    </Section>
  );
}
