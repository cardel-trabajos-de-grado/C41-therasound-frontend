import { cn } from "@/utils/cn";
import clsx from "clsx";
import { LucideIcon } from "lucide-react";

type WidgetVariant =
  | "primary"
  | "secondary"
  | "accent"
  | "happy"
  | "sad"
  | "energetic"
  | "calm";

type WidgetStyles = Record<WidgetVariant, string>;

export interface WidgetProps {
  description?: string;
  icon: LucideIcon;
  value: string | number;
  variant?: WidgetVariant;
}
export default function Widget({
  description,
  icon: Icon,
  value,
  variant = "primary",
}: WidgetProps) {
  const textStyles: WidgetStyles = {
    primary: "text-primary",
    secondary: "text-secondary",
    accent: "text-emotion-accent",
    happy: "text-emotion-happy",
    sad: "text-emotion-sad",
    energetic: "text-emotion-energetic",
    calm: "text-emotion-calm",
  };

  return (
    <div
      className={clsx(
        "flex flex-col gap-4 rounded-4xl border border-border bg-secondary/30 px-4 py-6 backdrop-blur-2xl md:px-6 xl:aspect-video"
      )}
    >
      <div className={cn("my-auto flex items-center gap-2", textStyles[variant])}>
        <Icon className="text-2xl xl:text-4xl" />{" "}
        <span className="text-3xl font-bold lg:text-4xl xl:text-5xl">{value}</span>
      </div>
      {description && <p className="text-foreground/70 md:text-lg">{description}</p>}
    </div>
  );
}
