import Link from "next/link";
import Section from "@/components/ui/Section";
import { services } from "@/content/site";
import { reveal } from "@/lib/reveal";

export default function Services() {
  return (
    <Section
      id="services"
      tone="paper"
      eyebrow="Services"
      title="What would you like painted?"
      intro="Explore four types of interior painting. Choose a space to see what to include in your quote."
    >
      <ul className="portfolio">
        {services.map((service, index) => (
          <li key={service.title} className="service-row" {...reveal(index)}>
            <Link href={["/residential-painting", "/commercial-painting", "/residential-painting#planning", "/strata-painting"][index]} className="service-link">
              <div className="service-picture" aria-hidden="true"><span /></div>
              <div className="service-description">
              <div className="flex items-center justify-between">
                <p className="eyebrow">{service.concern}</p>
                <span aria-hidden="true" className="text-2xl">↗</span>
              </div>
              <h3 className="mt-4 text-h3">{service.title}</h3>
              <p className="mt-3 max-w-[52ch]">{service.description}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-small text-muted">Interior visualisations for colour inspiration.</p>
    </Section>
  );
}
