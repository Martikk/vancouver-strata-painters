import { Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import { site } from "@/content/site";

/** Sticky call / quote bar on small screens; hides while the form is on screen. */
export default function MobileCtaBar() {
  return (
    <div className="mobile-cta no-print flex gap-2.5 md:hidden">
      <Button
        href={site.phoneHref}
        variant="secondary"
        className="flex-none"
        track="call"
        trackLocation="mobile_bar"
        aria-label={`Call ${site.phoneDisplay}`}
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        Call
      </Button>
      <Button href="/#quote" className="flex-1" track="request_quote" trackLocation="mobile_bar">
        Request a quote
      </Button>
    </div>
  );
}
