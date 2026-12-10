import { Plus } from "lucide-react";
import { PlaceholderTag } from "./Placeholder";

/**
 * Accessible accordion built on native <details>, so it works with the
 * keyboard, screen readers and find-in-page without any script. Items
 * share a name, which makes the browser close the others on open.
 */
export default function Accordion({
  name,
  items,
}: {
  name: string;
  items: { q: string; a: string; placeholder?: boolean }[];
}) {
  return (
    <div className="border-t border-line">
      {items.map((item) => (
        <details key={item.q} name={name} className="faq-item">
          <summary>
            <span>{item.q}</span>
            <Plus className="faq-icon h-5 w-5 text-brand" aria-hidden="true" />
          </summary>
          <div className="faq-body max-w-[68ch] pb-6 text-muted">
            {item.placeholder ? (
              <p>
                <PlaceholderTag>Placeholder</PlaceholderTag> <span>{item.a}</span>
              </p>
            ) : (
              <p>{item.a}</p>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
