"use client";

import {
  OTPInput as UiOTPInput,
  OTPInputGroup,
  OTPInputSlot,
  type OTPInputOptions,
} from "@ui-sdk/react/otp-input";
import { cn } from "./utils";

const slotClasses = cn(
  "relative flex h-12 w-full min-w-0 items-center justify-center rounded-xl border border-border bg-background",
  "text-lg font-medium tabular-nums text-foreground",
  "transition-[border-color,box-shadow] duration-150",
  "[&[data-active]]:border-ring [&[data-active]]:ring-2 [&[data-active]]:ring-ring/25",
  "[&[data-filled]]:border-foreground/25",
  "[&[data-disabled]]:opacity-50",
  "[&[data-fake-caret]]:after:absolute [&[data-fake-caret]]:after:bottom-3 [&[data-fake-caret]]:after:left-1/2",
  "[&[data-fake-caret]]:after:h-5 [&[data-fake-caret]]:after:w-0.5 [&[data-fake-caret]]:after:-translate-x-1/2",
  "[&[data-fake-caret]]:after:rounded-full [&[data-fake-caret]]:after:bg-foreground [&[data-fake-caret]]:after:content-['']",
  "motion-safe:[&[data-fake-caret]]:after:animate-pulse",
);

interface OTPInputProps extends OTPInputOptions {
  length?: number;
  className?: string;
}

export function OTPInput({
  length = 6,
  className,
  ...props
}: OTPInputProps) {
  return (
    <UiOTPInput
      maxLength={length}
      className={cn("w-full", className)}
      {...props}
    >
      <OTPInputGroup className="flex justify-between gap-2">
        {Array.from({ length }, (_, index) => (
          <OTPInputSlot
            key={index}
            index={index}
            className={slotClasses}
          />
        ))}
      </OTPInputGroup>
    </UiOTPInput>
  );
}
