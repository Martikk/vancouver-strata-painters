import type { HTMLAttributes, ReactNode } from "react";

export default function Card({
  as: Tag = "div",
  interactive = false,
  className = "",
  children,
  ...rest
}: {
  as?: "div" | "li" | "article" | "figure";
  /** Adds the hover lift used for cards that group related content. */
  interactive?: boolean;
  children: ReactNode;
} & HTMLAttributes<HTMLElement>) {
  return (
    <Tag className={`card ${interactive ? "card-interactive" : ""} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
