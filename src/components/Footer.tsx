import { PaintRoller, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary/95 py-12 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15">
                <PaintRoller className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </span>
              <span className="font-heading text-base font-semibold">
                Harbourline Painting
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-white/70">
              Strata &amp; rental painting services across Metro Vancouver.
              WCB insured and licensed.
            </p>
          </div>

          <div className="flex flex-col gap-2 text-sm text-white/80">
            <a href="tel:+16045550142" className="flex items-center gap-2 hover:text-white">
              <Phone className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              (604) 555-0142
            </a>
            <a
              href="mailto:quotes@harbourlinepainting.ca"
              className="flex items-center gap-2 hover:text-white"
            >
              <Mail className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              quotes@harbourlinepainting.ca
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 text-xs text-white/60">
          © {new Date().getFullYear()} Harbourline Painting. Serving Metro
          Vancouver strata councils and property managers.
        </div>
      </div>
    </footer>
  );
}
