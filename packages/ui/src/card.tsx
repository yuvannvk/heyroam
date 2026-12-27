import { type JSX } from "react";
import { cn } from "./utils";

export function Card({
  className,
  title,
  children,
  href,
}: {
  className?: string;
  title: string;
  children: React.ReactNode;
  href: string;
}): JSX.Element {
  return (
    <a
      className={cn(
        "flex flex-col gap-1 rounded-lg border border-border bg-card p-4 text-card-foreground transition-colors hover:bg-muted",
        className,
      )}
      href={href}
      rel="noopener noreferrer"
      target="_blank"
    >
      <h2 className="text-base font-medium">
        {title} <span aria-hidden>-&gt;</span>
      </h2>
      <p className="text-sm text-muted-foreground">{children}</p>
    </a>
  );
}
