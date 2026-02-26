"use client";

import clsx from "clsx";
import { Check } from "lucide-react";
import { ComponentPropsWithoutRef, forwardRef, useId } from "react";
import { FieldError } from "react-hook-form";

interface CheckboxProps extends Omit<ComponentPropsWithoutRef<"input">, "type"> {
  label?: string;
  error?: FieldError | string;
  helperText?: string;
  description?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, error, helperText, description, className = "", id, ...props }, ref) => {
    const errorMessage = typeof error === "string" ? error : error?.message;
    const hasError = !!errorMessage;

    // Generate a unique ID if not provided
    const generatedId = useId();
    const checkboxId = id || generatedId;

    return (
      <div className="flex flex-col gap-2">
        <div className="group flex items-start gap-3">
          {/* Hidden native checkbox */}
          <input
            ref={ref}
            type="checkbox"
            id={checkboxId}
            className="peer sr-only"
            {...props}
          />

          {/* Custom checkbox */}
          <label
            htmlFor={checkboxId}
            className={clsx(
              "relative flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded border-2 transition-all duration-300",
              "group-has-focus:ring-2 group-has-focus:ring-ring group-has-focus:ring-offset-2 group-has-focus:ring-offset-background group-has-focus:outline-none",
              "group-has-disabled:cursor-not-allowed group-has-disabled:opacity-50",
              hasError
                ? "border-destructive bg-destructive/10"
                : "border-border bg-input group-has-checked:border-primary group-has-checked:bg-primary",
              className
            )}
          >
            {/* Check icon - ahora usa "group-has-[:checked]" en lugar de "peer-checked" */}
            <Check
              className={clsx(
                "h-3.5 w-3.5 text-primary-foreground opacity-0 transition-opacity duration-200 group-has-checked:opacity-100"
              )}
              strokeWidth={3}
            />
          </label>

          {/* Label and description */}
          {(label || description) && (
            <div className="flex flex-col gap-1">
              {label && (
                <label
                  htmlFor={checkboxId}
                  className={clsx(
                    "cursor-pointer text-sm font-medium transition-colors",
                    hasError
                      ? "text-destructive"
                      : "text-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-50"
                  )}
                >
                  {label}
                </label>
              )}
              {description && (
                <p
                  className={clsx(
                    "text-sm",
                    hasError ? "text-destructive/80" : "text-muted-foreground"
                  )}
                >
                  {description}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Error message */}
        {hasError && (
          <p className="text-sm font-medium text-destructive">{errorMessage}</p>
        )}

        {/* Helper text */}
        {!hasError && helperText && (
          <p className="text-sm text-muted-foreground">{helperText}</p>
        )}
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";
