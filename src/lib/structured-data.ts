import { cities, faqs, services, site } from "@/content/site";

/** JSON-LD for the home page. Placeholder content is never included. */
export function structuredData() {
  const businessId = `${site.url}/#business`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "HousePainter"],
        "@id": businessId,
        name: site.name,
        description: site.description,
        url: site.url,
        telephone: site.phoneHref.replace("tel:", ""),
        email: site.email,
        image: `${site.url}/og.png`,
        areaServed: cities.map((name) => ({ "@type": "City", name })),
        address: { "@type": "PostalAddress", addressRegion: "BC", addressCountry: "CA" },
      },
      ...services.map((service) => ({
        "@type": "Service",
        name: service.title,
        description: service.description,
        serviceType: service.title,
        provider: { "@id": businessId },
        areaServed: { "@type": "AdministrativeArea", name: site.region },
      })),
      {
        "@type": "FAQPage",
        mainEntity: faqs
          .filter((faq) => !faq.placeholder)
          .map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: { "@type": "Answer", text: faq.a },
          })),
      },
    ],
  };
}

export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
