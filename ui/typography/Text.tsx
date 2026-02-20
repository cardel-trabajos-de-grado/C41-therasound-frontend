import { ComponentPropsWithoutRef, forwardRef } from "react";

export const Text = forwardRef<HTMLParagraphElement, ComponentPropsWithoutRef<"p">>(
  ({ className = "", children, ...props }, ref) => {
    const combinedClassName =
      `text-base sm:text-lg leading-relaxed text-foreground/80 ${className}`.trim();

    return (
      <p ref={ref} className={combinedClassName} {...props}>
        {children}
      </p>
    );
  }
);

Text.displayName = "Text";
