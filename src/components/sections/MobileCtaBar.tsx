import Button from "@/components/ui/Button";

/** Sticky quote bar on small screens; hides while the form is on screen. */
export default function MobileCtaBar() {
  return (
    <div className="mobile-cta no-print flex gap-2.5 md:hidden">
      <Button href="/#estimate" variant="secondary">Estimate cost</Button>
      <Button href="/#quote" className="flex-1" track="request_quote" trackLocation="mobile_bar">
        Request a quote
      </Button>
    </div>
  );
}
