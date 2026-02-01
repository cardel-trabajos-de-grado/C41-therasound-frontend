import { ComponentPropsWithoutRef, forwardRef } from "react";

interface HighlightProps extends ComponentPropsWithoutRef<"strong"> {
  variant?: "primary" | "accent" | "secondary";
}

export const Highlight = forwardRef<HTMLElement, HighlightProps>(
  ({ variant = "primary", className = "", children, ...props }, ref) => {
    const variantStyles: Record<"primary" | "accent" | "secondary", string> = {
      primary: "text-primary",
      accent: "text-accent",
      secondary: "text-secondary-foreground",
    };

    const combinedClassName =
      `${variantStyles[variant]} font-semibold ${className}`.trim();

    return (
      <strong ref={ref} className={combinedClassName} {...props}>
        {children}
      </strong>
    );
  },
);

Highlight.displayName = "Highlight";
