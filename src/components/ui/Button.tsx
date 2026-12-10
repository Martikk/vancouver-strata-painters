import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Common = {
  variant?: "primary" | "secondary" | "ghost" | "inverse";
  size?: "md" | "lg";
  /** Shows a spinner and blocks repeat clicks (buttons only). */
  loading?: boolean;
  /** Analytics label; sends a cta_click event when set. */
  track?: string;
  trackLocation?: string;
  children: ReactNode;
  className?: string;
};

type AsLink = Common & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">;
type AsButton = Common & { href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button(props: AsLink | AsButton) {
  const {
    variant = "primary",
    size = "md",
    loading = false,
    track,
    trackLocation,
    className = "",
    children,
    ...rest
  } = props;
  const classes = `btn btn-${variant} ${size === "lg" ? "btn-lg" : ""} ${className}`.trim();
  const tracking = track
    ? { "data-track": track, "data-track-location": trackLocation }
    : {};

  if (typeof rest.href === "string") {
    return (
      <a className={classes} {...tracking} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        <span className="btn-label">{children}</span>
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      type="button"
      className={classes}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      {...tracking}
      {...buttonProps}
      disabled={buttonProps.disabled || loading}
    >
      {loading && <span className="btn-spinner" aria-hidden="true" />}
      <span className="btn-label">{children}</span>
    </button>
  );
}
