import { Action } from "@/ui/typography/Action";
import { Link, LucideIcon, MessageCircle } from "lucide-react";
interface DashboardCardProps {
  heading: string;
  description: string;
  href: string;
  buttonText: string;
  icon: LucideIcon;
}

export default function DashboardCard({
  heading,
  description,
  href,
  buttonText,
  icon,
}: DashboardCardProps) {
  const Icon = icon;
  return (
    <div className="bg-card/50 relative overflow-hidden rounded-2xl border border-border p-6 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
      <div className="absolute top-0 right-0 h-32 w-32 rounded-bl-full bg-linear-to-bl from-primary/20 to-transparent" />
      <div className="relative space-y-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20">
          <Icon className="text-2xl text-primary" />
        </div>
        <div>
          <h3 className="mb-1 text-xl font-semibold text-foreground">{heading}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <Action as="link" href={href} size="sm">
          {buttonText}
          <span className="absolute inset-0"></span>
        </Action>
      </div>
    </div>
  );
}
