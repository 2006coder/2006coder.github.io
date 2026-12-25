import type { ReactNode } from "react";

const linkStyles = {
  media: "no-underline",
  default: "text-accent underline hover:text-ink",
  secondary: "text-muted underline hover:text-ink",
  navigation: "text-ink hover:text-accent hover:underline",
  title:
    "text-ink underline decoration-rose-300 underline-offset-4 hover:text-accent hover:decoration-current",
};

type LinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: keyof typeof linkStyles;
  newTab?: boolean;
};

export function Link({ href, children, className = "", variant = "default", newTab }: LinkProps) {
  return (
    <a
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      className={`${linkStyles[variant]} focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 ${className}`}
    >
      {children}
    </a>
  );
}
