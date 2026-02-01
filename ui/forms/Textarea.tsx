import { ComponentPropsWithoutRef, forwardRef } from "react";
import { FieldError } from "react-hook-form";

interface TextareaProps extends ComponentPropsWithoutRef<"textarea"> {
  label?: string;
  error?: FieldError | string;
  helperText?: string;
  fullWidth?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    { label, error, helperText, fullWidth = false, className = "", ...props },
    ref,
  ) => {
    const errorMessage = typeof error === "string" ? error : error?.message;
    const hasError = !!errorMessage;

    const textareaStyles = `
      w-full px-4 py-3 
      bg-input text-foreground 
      border-2 rounded-lg
      transition-all duration-300
      focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background
      disabled:opacity-50 disabled:cursor-not-allowed
      placeholder:text-muted-foreground
      resize-vertical
      min-h-[100px]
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

        <textarea
          ref={ref}
          className={`${textareaStyles} ${className}`.trim()}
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

Textarea.displayName = "Textarea";
