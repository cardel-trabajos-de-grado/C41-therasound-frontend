import { cn } from "@/utils/cn";
import Link from "next/link";
import { ComponentPropsWithoutRef, forwardRef, Ref } from "react";

type Variant =
  | "primary"
  | "secondary"
  | "accent"
  | "destructive"
  | "outline"
  | "ghost"
  | "link"
  | "gradient";
type Size = "sm" | "md" | "lg";

// Base props shared between button and link
interface BaseProps {
  variant?: Variant;
  size?: Size;
}

// Button-specific props
interface ButtonElementProps extends BaseProps, ComponentPropsWithoutRef<"button"> {
  as?: "button";
  href?: never;
}

// Link-specific props
interface LinkElementProps
  extends BaseProps, Omit<ComponentPropsWithoutRef<typeof Link>, "as"> {
  as: "link";
  underline?: boolean;
}

// Union type
type ActionProps = ButtonElementProps | LinkElementProps;

export const Action = forwardRef<HTMLButtonElement | HTMLAnchorElement, ActionProps>(
  (props, ref) => {
    const {
      variant = "primary",
      size = "md",
      className = "",
      children,
      as = "button",
      ...restProps
    } = props;

    // Base styles shared by all variants
    const baseStyles =
      "inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background disabled:cursor-not-allowed hover:scale-105 cursor-pointer";

    // Variant styles
    const variantStyles: Record<Variant, string> = {
      primary: "bg-primary text-secondary-foreground hover:bg-accent",
      secondary:
        "bg-secondary text-secondary-foreground hover:text-secondary hover:bg-secondary-foreground",
      accent: "bg-accent text-accent-foreground hover:bg-accent/90",
      destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
      outline:
        "border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground",
      ghost: "text-foreground hover:bg-muted hover:text-accent p-0!",
      link: "text-primary hover:text-accent underline-offset-4 hover:underline",
      gradient:
        "bg-gradient-to-r from-primary via-accent to-primary text-white hover:brightness-110",
    };

    // Size styles
    const sizeStyles: Record<Size, string> = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-base",
      lg: "px-8 py-4 text-lg",
    };

    // Special handling for link variant
    const finalSizeStyles = variant === "link" ? "" : sizeStyles[size];

    const combinedClassName =
      `${baseStyles} ${variantStyles[variant]} ${finalSizeStyles} ${className}`.trim();

    // Render as Link
    if (as === "link") {
      const { underline = false, ...linkProps } = restProps as LinkElementProps;
      const underlineStyles = underline ? "underline decoration-2" : "";

      return (
        <Link
          ref={ref as Ref<HTMLAnchorElement>}
          className={cn(combinedClassName, underlineStyles)}
          {...linkProps}
        >
          {children}
        </Link>
      );
    }

    // Render as Button
    const buttonProps = restProps as ButtonElementProps;
    return (
      <button
        ref={ref as Ref<HTMLButtonElement>}
        className={cn(combinedClassName)}
        {...buttonProps}
      >
        {children}
      </button>
    );
  }
);

Action.displayName = "Action";
