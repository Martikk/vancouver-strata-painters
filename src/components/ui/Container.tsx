import type { ReactNode } from "react";

const WIDTHS = { prose: "max-w-prose", page: "max-w-page", wide: "max-w-wide" } as const;

export default function Container({
  width = "page",
  className = "",
  children,
}: {
  width?: keyof typeof WIDTHS;
  className?: string;
  children: ReactNode;
}) {
  return <div className={`mx-auto w-full px-edge ${WIDTHS[width]} ${className}`}>{children}</div>;
}
