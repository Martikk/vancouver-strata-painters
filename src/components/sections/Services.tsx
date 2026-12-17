import { Building2, DoorOpen, Layers, Palette, type LucideIcon } from "lucide-react";
import Card from "@/components/ui/Card";
import Section from "@/components/ui/Section";
import { services } from "@/content/site";
import { reveal } from "@/lib/reveal";

const ICONS: Record<string, LucideIcon> = {
  building: Building2,
  layers: Layers,
  door: DoorOpen,
  palette: Palette,
};

export default function Services() {
  return (
    <Section
      id="services"
      tone="surface"
      eyebrow="Services"
      title="Painting for the Suites and Spaces Inside Your Building"
      intro="One suite between tenants, or one hallway that has seen better days — we scope the job around your residents. We don't take on full-building repaints."
    >
      <ul className="grid-12">
        {services.map((service, index) => {
          const Icon = ICONS[service.icon];
          return (
            <Card
              as="li"
              key={service.title}
              interactive
              className="flex flex-col p-6 md:col-span-6 md:p-8"
              {...reveal(index)}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-md bg-brand-tint text-brand">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="eyebrow">{service.concern}</p>
              </div>
              <h3 className="mt-5 text-h3">{service.title}</h3>
              <p className="mt-2 max-w-[52ch] text-muted">{service.description}</p>
            </Card>
          );
        })}
      </ul>
    </Section>
  );
}
