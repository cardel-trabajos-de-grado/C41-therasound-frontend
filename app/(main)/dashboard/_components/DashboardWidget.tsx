import { Heading } from "@/ui/typography";
import clsx from "clsx";
import { LucideIcon } from "lucide-react";

type DashboardWidgetVariant =
  | "primary"
  | "secondary"
  | "accent"
  | "happy"
  | "sad"
  | "energetic"
  | "calm";

type DashboardWidgetStyles = Record<DashboardWidgetVariant, string>;

export interface DashboardWidgetProps {
  description: string;
  icon: LucideIcon;
  value: string | number;
  variant?: DashboardWidgetVariant;
}
export default function DashboardWidget({
  description,
  icon: Icon,
  value,
  variant = "primary",
}: DashboardWidgetProps) {
  const bgStyles: DashboardWidgetStyles = {
    primary: "bg-primary/70",
    secondary: "bg-secondary/70",
    accent: "bg-emotion-accent/70",
    happy: "bg-emotion-happy/70",
    sad: "bg-emotion-sad/70",
    energetic: "bg-emotion-energetic/70",
    calm: "bg-emotion-calm/70",
  };

  const textStyles: DashboardWidgetStyles = {
    primary: "text-primary",
    secondary: "text-secondary",
    accent: "text-accent",
    happy: "text-happy",
    sad: "text-sad",
    energetic: "text-energetic",
    calm: "text-calm",
  };

  return (
    <div
      className={clsx(
        "flex aspect-video flex-col rounded-lg p-4 md:px-6",
        bgStyles[variant]
      )}
    >
      <Heading level={3} size={2} className={clsx("my-auto", textStyles[variant])}>
        <Icon /> {value}
      </Heading>
      <p className="text-foreground/70 md:text-lg">{description}</p>
    </div>
  );
}
