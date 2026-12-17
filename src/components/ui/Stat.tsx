import type { Stat as StatData } from "@/content/site";

/**
 * A figure with a label. The final value is in the HTML; SiteEffects
 * counts up to it once when it enters the viewport.
 */
export default function Stat({ to, prefix, suffix, label }: StatData) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="stat-label order-2 text-small text-muted">{label}</dt>
      <dd className="stat-value order-1 font-display text-h2 font-semibold tabular-nums text-ink">
        {prefix}
        <span data-countup data-to={to}>
          {to}
        </span>
        {suffix && <span className="text-h3">{suffix}</span>}
      </dd>
    </div>
  );
}
