import { ComponentPropsWithoutRef, forwardRef, ElementType } from "react";

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

interface HeadingProps extends ComponentPropsWithoutRef<"h1"> {
  variant?: HeadingLevel;
  level?: HeadingLevel;
  gradient?: boolean;
}

export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(
  (
    {
      variant: level = 1,
      level: tag = 1,
      gradient = false,
      className = "",
      children,
      ...props
    },
    ref,
  ) => {
    const Tag = (`h${tag}` as ElementType) || (`h${level}` as ElementType);

    const levelStyles: Record<HeadingLevel, string> = {
      1: "text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold font-mono",
      2: "text-2xl sm:text-3xl lg:text-4xl font-semibold",
      3: "text-xl sm:text-2xl lg:text-3xl font-semibold",
      4: "text-lg sm:text-xl lg:text-2xl font-semibold",
      5: "text-base sm:text-lg lg:text-xl font-semibold",
      6: "text-sm sm:text-base lg:text-lg font-semibold",
    };

    const gradientStyles = gradient
      ? "bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent"
      : level === 1
        ? "text-primary"
        : "text-foreground/90";

    const combinedClassName =
      `${levelStyles[level]} ${gradientStyles} ${className}`.trim();

    return (
      <Tag ref={ref} className={combinedClassName} {...props}>
        {children}
      </Tag>
    );
  },
);

Heading.displayName = "Heading";
