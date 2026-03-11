"use client";

import clsx from "clsx";
import { FieldError } from "react-hook-form";

interface LikertOption {
  label: string;
  value: number;
}

interface LikertInputProps {
  name: string;
  question: string;
  options: readonly LikertOption[];
  value?: number;
  onChange: (value: number) => void;
  error?: FieldError | string;
  helperText?: string;
  disabled?: boolean;
  className?: string;
}

export function LikertInput({
  name,
  question,
  options,
  value,
  onChange,
  error,
  helperText,
  disabled,
  className = "",
}: LikertInputProps) {
  const errorMessage = typeof error === "string" ? error : error?.message;
  const hasError = !!errorMessage;

  return (
    <fieldset className={clsx(disabled && "opacity-50", className)} disabled={disabled}>
      <legend className="mb-4 font-semibold text-foreground">{question}</legend>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {options.map((option) => {
          const optionId = `${name}-${option.value}`;
          const checked = value === option.value;

          return (
            <label
              key={option.value}
              htmlFor={optionId}
              className={clsx(
                "group relative flex cursor-pointer items-center justify-center rounded-lg border-2 px-3 py-2 text-center text-sm transition-all duration-300",
                "focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background",
                checked
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground hover:border-primary/60",
                disabled && "cursor-not-allowed"
              )}
            >
              <input
                id={optionId}
                type="radio"
                name={name}
                value={option.value}
                checked={checked}
                onChange={() => onChange(option.value)}
                className="sr-only"
                disabled={disabled}
              />
              <span>{option.label}</span>
            </label>
          );
        })}
      </div>

      {hasError && (
        <p className="mt-2 text-sm font-medium text-destructive">{errorMessage}</p>
      )}

      {!hasError && helperText && (
        <p className="mt-2 text-sm text-muted-foreground">{helperText}</p>
      )}
    </fieldset>
  );
}
