import { ComponentPropsWithoutRef, forwardRef } from "react";
import { FieldError } from "react-hook-form";

interface SelectProps extends ComponentPropsWithoutRef<"select"> {
  label?: string;
  error?: FieldError | string;
  helperText?: string;
  fullWidth?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    { label, error, helperText, fullWidth = false, className = "", children, ...props },
    ref
  ) => {
    const errorMessage = typeof error === "string" ? error : error?.message;
    const hasError = !!errorMessage;

    const selectStyles = `
      w-full px-4 py-3 
      bg-input text-foreground 
      border-2 rounded-lg
      transition-all duration-300
      focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background
      disabled:opacity-50 disabled:cursor-not-allowed
      appearance-none
      cursor-pointer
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
          <label className="mb-2 block text-sm font-medium text-foreground">
            {label}
          </label>
        )}

        <div className="relative">
          <select ref={ref} className={`${selectStyles} ${className}`.trim()} {...props}>
            {children}
          </select>

          {/* Dropdown arrow icon */}
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
            <svg
              className="h-5 w-5 text-muted-foreground"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>

        {hasError && (
          <p className="mt-2 text-sm font-medium text-destructive">{errorMessage}</p>
        )}

        {!hasError && helperText && (
          <p className="mt-2 text-sm text-muted-foreground">{helperText}</p>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";
