import Link from "next/link";
import {
  CalendarClock,
  UserRound,
  Wind,
  type LucideIcon,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Section from "@/components/ui/Section";
import { reasons, checklist } from "@/content/site";
import { reveal } from "@/lib/reveal";

const ICONS: Record<string, LucideIcon> = {
  calendar: CalendarClock,
  wind: Wind,
  user: UserRound,
};

export default function WhyUs() {
  return (
    <Section
      id="why-us"
      eyebrow="Planning"
      title="Planning your repaint"
    >
      <div className="grid-12 items-start">
        <ul className="grid gap-x-8 gap-y-8 md:col-span-7">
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
            Questions to bring to your next strata meeting.
          </p>
          <ul className="mt-5 divide-y divide-line">
            {checklist.map((item) => (
              <li key={item.label} className="flex gap-3 py-3.5">
                <div>
                  <p className="font-semibold">{item.label}</p>
                  <p className="text-small text-muted">{item.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Link href="/summary" className="link mt-6 inline-flex min-h-11 items-center">Print the council summary</Link>
    </Section>
  );
}
