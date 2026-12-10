import { Quote } from "lucide-react";
import { PlaceholderTag } from "./Placeholder";

export default function Testimonial({
  quote,
  name,
  role,
  placeholder = false,
}: {
  quote: string;
  name: string;
  role: string;
  placeholder?: boolean;
}) {
  return (
    <figure className="card flex h-full flex-col p-6 md:p-8">
      <div className="flex items-center justify-between gap-3">
        <Quote className="h-6 w-6 text-brand" aria-hidden="true" />
        {placeholder && <PlaceholderTag>Placeholder reference</PlaceholderTag>}
      </div>
      <blockquote className="mt-4 flex-1 text-lead text-ink">{quote}</blockquote>
      <figcaption className="mt-6 border-t border-line pt-4">
        <p className="text-small font-semibold text-ink">{name}</p>
        <p className="text-small text-muted">{role}</p>
      </figcaption>
    </figure>
  );
}
