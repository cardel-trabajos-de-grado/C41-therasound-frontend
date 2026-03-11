import { cn } from "@/utils/cn";
import { EmotionType } from "@/utils/schemas/emotion";

type BadgeVariant = EmotionType | "primary" | "secondary" | "accent" | "muted";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: "sm" | "md" | "lg";
}
export function Badge({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: BadgeProps) {
  const variantStyles: Record<BadgeVariant, string> = {
    happy: "bg-emotion-happy/15 border-emotion-happy/30 text-emotion-happy",
    sad: "bg-emotion-sad/15 border-emotion-sad/30 text-emotion-sad",
    calm: "bg-emotion-calm/15 border-emotion-calm/30 text-emotion-calm",
    energetic:
      "bg-emotion-energetic/15 border-emotion-energetic/30 text-emotion-energetic",
    primary: "bg-primary/15 border-primary/30 text-primary",
    secondary: "bg-secondary/15 border-secondary/30 text-secondary",
    accent: "bg-accent/15 border-accent/30 text-accent",
    muted: "bg-muted-foreground/15 border-muted-foreground/30 text-muted-foreground",
  };

  const badgeSizes: Record<string, string> = {
    sm: "text-xs px-1.5 py-0.5",
    md: "text-xs px-2 py-1",
    lg: "text-sm px-3 py-1.5",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full font-medium",
        variantStyles[variant],
        badgeSizes[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
