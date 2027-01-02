import type { HTMLAttributes } from "react";
import { cn } from "./utils";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-border/60 bg-card p-6 shadow-sm sm:p-8",
        className,
      )}
      {...props}
    />
  );
}
