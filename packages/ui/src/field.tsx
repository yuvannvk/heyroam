import {
  Field as UiField,
  FieldError,
  FieldLabel,
} from "@ui-sdk/react/field";
import type { ReactNode } from "react";
import { cn } from "./utils";

interface FieldProps {
  label: string;
  /** The ui-sdk form control (Input, OTPInput, …) rendered inside the field. */
  children: ReactNode;
  name?: string;
  error?: string | null;
  description?: string;
  disabled?: boolean;
  className?: string;
}

export function Field({
  label,
  children,
  name,
  error,
  description,
  disabled,
  className,
}: FieldProps) {
  return (
    <UiField
      name={name}
      disabled={disabled}
      invalid={error ? true : undefined}
      className={cn("flex flex-col gap-1.5", className)}
    >
      <FieldLabel className="text-[13px] font-medium text-foreground">
        {label}
      </FieldLabel>
      {children}
      {description ? (
        <p className="text-[13px] leading-snug text-muted-foreground">
          {description}
        </p>
      ) : null}
      {error ? (
        <FieldError match className="text-[13px] leading-snug text-destructive">
          {error}
        </FieldError>
      ) : null}
    </UiField>
  );
}
