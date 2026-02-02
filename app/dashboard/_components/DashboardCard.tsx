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
    <div className="relative overflow-hidden bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
      <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-bl from-primary/20 to-transparent rounded-bl-full" />
      <div className="relative space-y-4">
        <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
          <Icon className="text-2xl text-primary" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-foreground mb-1">
            {heading}
          </h3>
          <p className="text-muted-foreground text-sm">{description}</p>
        </div>
        <Action as="link" href={href} size="sm">
          {buttonText}
          <span className="absolute inset-0"></span>
        </Action>
      </div>
    </div>
  );
}
