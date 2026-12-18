/**
 * Vendor-neutral analytics. Events go to window.dataLayer and are also
 * forwarded to Plausible or gtag when either script is on the page, so
 * the provider can be chosen later without touching components.
 *
 * Events used on this site:
 *   cta_click            { label, location }
 *   quote_step_complete  { step, name }
 *   quote_submit         {}
 *   quote_submit_success {}
 *   quote_submit_error   { reason }
 *   summary_print        {}
 */
type Props = Record<string, string | number | boolean>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    plausible?: (event: string, options?: { props?: Props }) => void;
    gtag?: (command: "event", event: string, params?: Props) => void;
  }
}

export function track(event: string, props: Props = {}): void {
  if (typeof window === "undefined") return;
  try {
    (window.dataLayer ??= []).push({ event, ...props });
    window.plausible?.(event, { props });
    window.gtag?.("event", event === "quote_submit_success" ? "generate_lead" : event, props);
  } catch {
    // Analytics must never break the page.
  }
}
