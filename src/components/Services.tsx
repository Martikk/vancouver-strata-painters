import { DoorOpen, Building2, Layers, Palette } from "lucide-react";

const SERVICES = [
  {
    icon: DoorOpen,
    title: "Suite Turnover Painting",
    description:
      "Move-out to move-in repaints scheduled around your leasing calendar, so vacant units spend less time off the market.",
  },
  {
    icon: Layers,
    title: "Common Area & Amenity Painting",
    description:
      "Lobbies, hallways, stairwells, parkades, and amenity rooms — painted after hours or in phases to avoid disrupting residents.",
  },
  {
    icon: Building2,
    title: "Full Building Repaints",
    description:
      "Strata-wide interior and exterior projects, sequenced floor by floor with a clear timeline for council and residents.",
  },
  {
    icon: Palette,
    title: "Color Consulting & Bylaw Matching",
    description:
      "We keep every unit and common area consistent with your strata's approved palette and finish specifications.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
            Painting Services for Buildings, Not Just Rooms
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Whatever stage your building is at — a single suite turnover or a
            multi-year repaint cycle — we scope it around your operations.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow duration-200 hover:shadow-md"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-foreground">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
