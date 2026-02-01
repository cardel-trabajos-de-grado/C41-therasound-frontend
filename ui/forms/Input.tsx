import { ComponentPropsWithoutRef, forwardRef } from "react";
import { FieldError } from "react-hook-form";

interface InputProps extends ComponentPropsWithoutRef<"input"> {
  label?: string;
  error?: FieldError | string;
  helperText?: string;
  fullWidth?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    { label, error, helperText, fullWidth = false, className = "", ...props },
    ref,
  ) => {
    const errorMessage = typeof error === "string" ? error : error?.message;
    const hasError = !!errorMessage;

    const inputStyles = `
      w-full px-4 py-3 
      bg-input text-foreground 
      border-2 rounded-lg
      transition-all duration-300
      focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background
      disabled:opacity-50 disabled:cursor-not-allowed
      placeholder:text-muted-foreground
      ${
        hasError
          ? "border-destructive focus:border-destructive focus:ring-destructive"
          : "border-border focus:border-primary focus:ring-ring"
      }
    `
      .trim()
      .replace(/\s+/g, " ");

    const containerClassName = fullWidth ? "w-full" : "";

    return (
      <div className={containerClassName}>
        {label && (
          <label className="block mb-2 text-sm font-medium text-foreground">
            {label}
          </label>
        )}

        <input
          ref={ref}
          className={`${inputStyles} ${className}`.trim()}
          {...props}
        />

        {hasError && (
          <p className="mt-2 text-sm text-destructive font-medium">
            {errorMessage}
          </p>
        )}

        {!hasError && helperText && (
          <p className="mt-2 text-sm text-muted-foreground">{helperText}</p>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
