import { cn } from "@/utils/cn";
import { LucideIcon } from "lucide-react";
import { ComponentPropsWithoutRef, ElementType, forwardRef } from "react";

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

interface HeadingProps extends ComponentPropsWithoutRef<"h1"> {
  icon?: LucideIcon;
  iconClassName?: string;
  level?: HeadingLevel;
  size?: HeadingLevel;
  gradient?: boolean;
}

export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(
  (
    {
      level = 1,
      size,
      gradient = false,
      className = "",
      children,
      icon,
      iconClassName = "",
      ...props
    },
    ref
  ) => {
    const Tag = `h${level}` as ElementType;

    const levelStyles: Record<HeadingLevel, string> = {
      1: "font-bold font-mono",
      2: "font-semibold",
      3: "font-semibold",
      4: "font-semibold",
      5: "font-semibold",
      6: "font-semibold",
    };

    const sizeStyles: Record<HeadingLevel, string> = {
      1: "text-4xl sm:text-5xl lg:text-6xl xl:text-7xl",
      2: "text-2xl sm:text-3xl lg:text-4xl xl:text-5xl",
      3: "text-xl sm:text-2xl lg:text-3xl",
      4: "text-lg sm:text-xl lg:text-2xl",
      5: "text-base sm:text-lg lg:text-xl",
      6: "text-sm sm:text-base lg:text-lg",
    };

    const Icon = icon;

    return (
      <Tag
        ref={ref}
        className={cn(
          sizeStyles[size || level],
          levelStyles[size || level],
          className,
          {
            "bg-linear-to-r from-primary via-accent to-primary bg-clip-text text-transparent":
              gradient,
            "text-foreground/90": !gradient,
          },
          {
            "flex items-center gap-2": Icon,
          }
        )}
        {...props}
      >
        {Icon && <Icon className={cn("text-primary", iconClassName)} />}
        {children}
      </Tag>
    );
  }
);

Heading.displayName = "Heading";
