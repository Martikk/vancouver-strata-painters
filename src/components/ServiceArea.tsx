import { MapPin } from "lucide-react";

const CITIES = [
  "Vancouver",
  "Burnaby",
  "Richmond",
  "Surrey",
  "Coquitlam",
  "North Vancouver",
  "New Westminster",
  "Port Moody",
  "Port Coquitlam",
  "Langley",
  "Delta",
  "White Rock",
];

export default function ServiceArea() {
  return (
    <section id="service-area" className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
              Serving Strata &amp; Rental Buildings Across Metro Vancouver
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              If your building is in one of these municipalities, we can
              typically schedule a walkthrough within the week.
            </p>
          </div>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {CITIES.map((city) => (
            <li
              key={city}
              className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium text-foreground"
            >
              <MapPin
                className="h-4 w-4 shrink-0 text-primary"
                strokeWidth={2}
                aria-hidden="true"
              />
              {city}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
