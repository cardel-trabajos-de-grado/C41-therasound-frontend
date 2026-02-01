import Link from "next/link";
import { ComponentPropsWithoutRef, forwardRef } from "react";

type LinkVariant = "primary" | "secondary" | "accent" | "muted";

interface StyledLinkProps extends ComponentPropsWithoutRef<typeof Link> {
  variant?: LinkVariant;
  underline?: boolean;
}

export const StyledLink = forwardRef<HTMLAnchorElement, StyledLinkProps>(
  (
    {
      variant = "primary",
      underline = true,
      className = "",
      children,
      ...props
    },
    ref,
  ) => {
    const baseStyles =
      "font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background rounded-sm";

    const variantStyles: Record<LinkVariant, string> = {
      primary: "text-primary hover:text-accent",
      secondary: "text-secondary-foreground hover:text-primary",
      accent: "text-accent hover:text-primary",
      muted: "text-muted-foreground hover:text-foreground",
    };

    const underlineStyles = underline
      ? "underline decoration-2 underline-offset-4 hover:decoration-4"
      : "no-underline hover:underline hover:decoration-2 hover:underline-offset-4";

    const combinedClassName =
      `${baseStyles} ${variantStyles[variant]} ${underlineStyles} ${className}`.trim();

    return (
      <Link ref={ref} className={combinedClassName} {...props}>
        {children}
      </Link>
    );
  },
);

StyledLink.displayName = "StyledLink";
