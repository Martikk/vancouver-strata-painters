import Link from "next/link";
import { Menu, PaintRoller, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { nav, site } from "@/content/site";

export default function Header() {
  return (
    <header className="site-header">
      <Container className="site-header-inner relative flex h-[4.5rem] items-center justify-between gap-4">
        <Link href="/#top" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 flex-none items-center justify-center rounded-md bg-brand text-white">
            <PaintRoller className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="site-brand flex flex-col leading-tight">
            <span className="font-display text-[1.0625rem] font-semibold whitespace-nowrap text-ink">{site.name}</span>
            <span className="site-tagline text-caption whitespace-nowrap text-muted">{site.division}</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 xl:flex">
          {nav.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <a
            href={site.phoneHref}
            className="nav-link hidden gap-1.5 font-semibold whitespace-nowrap md:inline-flex"
            data-track="call"
            data-track-location="header"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {site.phoneDisplay}
          </a>
          <Button
            href="/#quote"
            className="hidden sm:inline-flex"
            track="request_quote"
            trackLocation="header"
          >
            Request a quote
          </Button>

          <details className="nav-menu relative xl:hidden">
            <summary className="btn btn-secondary cursor-pointer" aria-label="Menu">
              <Menu className="h-5 w-5" aria-hidden="true" />
              <span className="btn-label">Menu</span>
            </summary>
            <nav
              aria-label="Mobile"
              className="nav-panel absolute right-0 top-full mt-2 w-64 rounded-lg border border-line bg-white p-2 shadow-3"
            >
              {nav.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="flex min-h-11 items-center rounded-md px-3 text-body font-medium text-ink hover:bg-brand-tint active:bg-brand-tint"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/summary"
                className="flex min-h-11 items-center rounded-md px-3 text-body font-medium text-ink hover:bg-brand-tint active:bg-brand-tint"
              >
                Council summary
              </a>
            </nav>
          </details>
        </div>
      </Container>
    </header>
  );
}
