import { Input as UiInput } from "@ui-sdk/react/input";
import { cn } from "./utils";

export function Input({ className, ...props }: React.ComponentProps<typeof UiInput>) {
  return (
    <UiInput
      className={cn(
        "h-11 w-full rounded-xl border border-border bg-background px-3.5 text-[15px] text-foreground",
        "outline-none transition-[border-color,box-shadow] duration-150",
        "placeholder:text-muted-foreground/70",
        "hover:border-foreground/20",
        "focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/25",
        "[&[data-disabled]]:opacity-50 [&[data-readonly]]:bg-muted/50",
        className,
      )}
      {...props}
    />
  );
}
