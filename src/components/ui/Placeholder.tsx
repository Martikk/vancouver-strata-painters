import { ImageOff, PencilLine } from "lucide-react";

/** Visible marker for content that is waiting on the business owner. */
export function PlaceholderTag({ children = "Placeholder" }: { children?: string }) {
  return (
    <span className="placeholder-tag">
      <PencilLine className="h-3.5 w-3.5" aria-hidden="true" />
      {children}
    </span>
  );
}

export function ImagePlaceholder({ label }: { label: string }) {
  return (
    <div className="placeholder-box" role="img" aria-label={`Placeholder: ${label}`}>
      <ImageOff className="h-6 w-6" aria-hidden="true" />
      <span className="font-semibold text-ink">Photo placeholder</span>
      <span>{label}</span>
    </div>
  );
}
