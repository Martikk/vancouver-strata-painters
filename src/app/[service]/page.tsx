import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";
import MobileCtaBar from "@/components/sections/MobileCtaBar";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { paintingPages, localPages, guides } from "@/content/painting";
import { site } from "@/content/site";
import { jsonLd } from "@/lib/structured-data";

const pages = [...paintingPages, ...localPages, ...guides];

type Props = { params: Promise<{ service: string }> };

export function generateStaticParams() {
  return pages.map(page => ({ service: page.slug }));
}

async function findPage({ params }: Props) {
  const { service } = await params;
  return pages.find(page => page.slug === service) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const page = await findPage(props);
  const title = "city" in page || "source" in page ? page.name : page.name + " in " + site.region;
  const url = "/" + page.slug;
  return {
    title, description: page.description, alternates: { canonical: url },
    openGraph: { type: "website", locale: "en_CA", title, description: page.description,
      siteName: site.name, url, images: ["/og.png?v=paint604"] },
  };
}

export default async function ServicePage(props: Props) {
  const page = await findPage(props);
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd("source" in page ? {
      "@context":"https://schema.org", "@type":"Article", headline:page.name,
      description:page.description, mainEntityOfPage:site.url+"/"+page.slug,
      author:{"@type":"Organization",name:site.name,url:site.url},
    } : {
      "@context": "https://schema.org", "@type": "Service", name: page.name,
      description: page.description, serviceType: page.name, url: site.url + "/" + page.slug,
      provider: { "@type": "HousePainter", "@id": site.url + "/#business", name: site.name },
      areaServed: "city" in page ? { "@type": "AdministrativeArea", name: page.city } : { "@type": "AdministrativeArea", name: site.region },
    })} />
    <Header />
    <main id="main">
      <Container className="py-12 md:py-20">
        <div className="grid-12 items-center">
          <div className="md:col-span-7">
            <Link className="link" href="/#services">← All painting services</Link>
            <h1 className="mt-6 text-display">{"city" in page || "source" in page ? page.name : page.name + " in " + site.region}</h1>
            <p className="mt-5 max-w-prose text-lead">{page.intro}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/#quote">Request a quote</Button>
              <Button variant="secondary" href="/#estimate">Estimate cost</Button>
            </div>
          </div>
          <figure className="md:col-span-5">
            <div className="service-picture"><span style={{ backgroundPosition: page.image }} /></div>
            <figcaption className="mt-2 text-small text-muted">Interior visualisation</figcaption>
          </figure>
        </div>
        <div className="mt-14">
          {page.sections.map(([heading, text], i) =>
            <section className="grid-12 border-t border-line py-7" key={heading} id={i === 2 ? "planning" : undefined}>
              <h2 className="text-h3 md:col-span-5">{heading}</h2>
              <p className="max-w-prose md:col-span-7">{text}</p>
            </section>)}
          {"source" in page && <a className="link" href={page.source}>{page.reference} →</a>}
          {page.slug === "metro-vancouver" && <nav aria-label="Local painting guides" className="flex flex-wrap gap-5">
            {localPages.slice(1).map(area=><Link key={area.slug} prefetch={false} className="link" href={"/"+area.slug}>{area.city}</Link>)}
          </nav>}
          {page.slug === "strata-painting" && <Link className="link" href="/summary">Print the council summary</Link>}
        </div>
      </Container>
      <section className="on-dark bg-brand-deep py-14 text-white">
        <Container>
          <h2 className="max-w-prose text-h3">{page.question}</h2>
          <p className="mt-4 max-w-prose">{page.answer}</p>
          <Button href="/#quote" className="mt-6">Request a quote</Button>
        </Container>
      </section>
      <Container className="flex flex-wrap gap-6 py-10">
        {[...paintingPages,...guides,localPages[0]].filter(other => other !== page).map(other =>
          <Link key={other.slug} className="link" href={"/" + other.slug}>{other.name} →</Link>)}
      </Container>
    </main>
    <Footer /><MobileCtaBar />
  </>;
}
