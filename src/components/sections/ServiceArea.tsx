import { MapPin } from "lucide-react";
import Section from "@/components/ui/Section";
import { cities } from "@/content/site";
import { reveal } from "@/lib/reveal";

export default function ServiceArea() {
  return (
    <Section
      id="service-area"
      eyebrow="Service area"
      title="Serving Strata & Rental Buildings Across Metro Vancouver"
      intro="If your building is in one of these municipalities, we can typically schedule a walkthrough within the week."
    >
      <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:grid-cols-4" {...reveal(0)}>
        {cities.map((city) => (
          <li
            key={city}
            className="flex min-h-12 items-center gap-2.5 border-b border-line py-3 font-medium"
          >
            <MapPin className="h-4 w-4 flex-none text-brand" aria-hidden="true" />
            {city}
          </li>
        ))}
      </ul>
    </Section>
  );
}
