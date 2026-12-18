import Link from "next/link";
import { localPages, guides } from "@/content/painting";
import Section from "@/components/ui/Section";

export default function ServiceArea() {
  return (
    <Section
      id="service-area"
      eyebrow="Service area"
      title="Interior painting in Metro Vancouver"
      intro="Include your municipality and neighbourhood in your quote request so we can confirm availability at your address."
    >
      {localPages.length > 0 && <ul className="mb-6 flex flex-wrap gap-5">
        {localPages.map(page => <li key={page.slug}><Link prefetch={false} className="link" href={"/" + page.slug}>{page.city} →</Link></li>)}
      </ul>}
      <a href="#quote" className="link inline-flex min-h-11 items-center">Check availability</a>
      <h3 className="text-h3 mt-10">Painting guides</h3>
      <ul className="mt-4 space-y-3">
        {guides.map(page=><li key={page.slug}><Link prefetch={false} className="link" href={"/"+page.slug}>{page.name} →</Link></li>)}
      </ul>
    </Section>
  );
}
