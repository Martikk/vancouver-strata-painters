import AnalyticsChoice from "@/components/AnalyticsChoice";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Wordmark from "@/components/ui/Wordmark";
import { nav, site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="on-dark bg-brand-deep pt-16 pb-28 text-white md:pb-12">
      <Container>
        <div className="grid-12">
          <div className="md:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="brand-monogram" aria-hidden="true" />
              <span className="font-display text-h3 font-semibold">{site.name}</span>
            </div>
            <p className="mt-4 max-w-[36ch] text-small text-white/85">
              {site.description}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-text text-small font-semibold tracking-wide uppercase text-white/85">
              Contact
            </h2>
            <Link className="inline-flex min-h-11 items-center underline" href="/#quote">Request a quote</Link>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-text text-small font-semibold tracking-wide uppercase text-white/85">
              Site
            </h2>
            <ul className="mt-2 flex flex-col">
              {nav.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="inline-flex min-h-11 items-center text-small text-white hover:underline">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/summary" className="inline-flex min-h-11 items-center text-small text-white hover:underline">
                  Council summary
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-text text-small font-semibold tracking-wide uppercase text-white/85">
              Service area
            </h2>
            <p className="mt-4 text-small leading-relaxed text-white/85">{site.region}, BC</p>
          </div>
        </div>

        <p className="mt-12 border-t border-white/20 pt-6 text-caption text-white/85">
          © {new Date().getFullYear()} {site.name}. Interior painting for homes, businesses and strata properties across Metro Vancouver.
        </p>
        <Wordmark>{site.name}</Wordmark>
        <AnalyticsChoice />
      </Container>
    </footer>
  );
}
