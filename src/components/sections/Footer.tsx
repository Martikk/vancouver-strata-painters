import { Mail, PaintRoller, Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import Wordmark from "@/components/ui/Wordmark";
import { cities, nav, site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="on-dark bg-brand-deep pt-16 pb-28 text-white md:pb-12">
      <Container>
        <div className="grid-12">
          <div className="md:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-white/15">
                <PaintRoller className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-display text-h3 font-semibold">{site.name}</span>
            </div>
            <p className="mt-4 max-w-[36ch] text-small text-white/85">
              Strata &amp; rental painting services across Metro Vancouver. WorkSafeBC insured and
              licensed.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-text text-small font-semibold tracking-wide uppercase text-white/85">
              Contact
            </h2>
            <ul className="mt-2 flex flex-col">
              <li>
                <a
                  href={site.phoneHref}
                  className="link inline-flex min-h-11 items-center gap-2"
                  data-track="call"
                  data-track-location="footer"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="link inline-flex min-h-11 items-center gap-2 break-all"
                  data-track="email"
                  data-track-location="footer"
                >
                  <Mail className="h-4 w-4 flex-none" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
            </ul>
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
                <a href="/summary" className="inline-flex min-h-11 items-center text-small text-white hover:underline">
                  Council summary
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-text text-small font-semibold tracking-wide uppercase text-white/85">
              Service area
            </h2>
            <p className="mt-4 text-small leading-relaxed text-white/85">{cities.join(" · ")}</p>
          </div>
        </div>

        <p className="mt-12 border-t border-white/20 pt-6 text-caption text-white/85">
          © {new Date().getFullYear()} {site.name}. Serving Metro Vancouver strata councils and
          property managers.
        </p>
        <Wordmark>{site.name}</Wordmark>
      </Container>
    </footer>
  );
}
