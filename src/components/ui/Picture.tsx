import manifest from "@/content/images.json";
import { ImagePlaceholder } from "./Placeholder";

type Entry = { width: number; height: number; widths: number[] };
const images = manifest as Record<string, Entry>;

/**
 * Responsive image from the build-time pipeline (npm run images).
 * Drop a source file in images-src/, run the script, and reference it
 * by file name. Until the file exists a marked placeholder is shown.
 */
export default function Picture({
  name,
  alt,
  sizes,
  priority = false,
  placeholderLabel,
  className = "",
}: {
  name: string;
  alt: string;
  /** e.g. "(min-width: 1024px) 40vw, 100vw" */
  sizes: string;
  /** Set on the LCP image only: loads eagerly with high fetch priority. */
  priority?: boolean;
  placeholderLabel: string;
  className?: string;
}) {
  const entry = images[name];
  if (!entry) return <ImagePlaceholder label={placeholderLabel} />;

  const srcSet = (ext: string) =>
    entry.widths.map((w) => `/img/${name}-${w}.${ext} ${w}w`).join(", ");
  const largest = entry.widths[entry.widths.length - 1];

  return (
    <picture>
      <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet("webp")} sizes={sizes} />
      <img
        src={`/img/${name}-${largest}.jpg`}
        srcSet={srcSet("jpg")}
        sizes={sizes}
        width={entry.width}
        height={entry.height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        className={`h-full w-full object-cover ${className}`}
      />
    </picture>
  );
}
