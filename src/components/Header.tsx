import { PaintRoller, Phone } from "lucide-react";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Process", href: "#process" },
  { label: "Service Area", href: "#service-area" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <PaintRoller className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          </span>
          <span className="font-heading text-[15px] font-semibold leading-tight text-foreground sm:text-base">
            Harbourline Painting
            <span className="block text-xs font-normal text-muted-foreground">
              Strata &amp; Rental Division
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:+16045550142"
            className="hidden items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary sm:flex"
          >
            <Phone className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            (604) 555-0142
          </a>
          <a
            href="#quote"
            className="inline-flex h-10 cursor-pointer items-center justify-center rounded-md bg-accent px-4 text-sm font-semibold text-accent-foreground shadow-sm transition-colors duration-200 hover:bg-sky-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Request a Quote
          </a>
        </div>
      </div>
    </header>
  );
}
