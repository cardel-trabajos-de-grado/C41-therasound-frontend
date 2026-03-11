import { Heading } from "@/ui/typography";
import { cn } from "@/utils/cn";
import { LucideIcon } from "lucide-react";

export function DashboardSection({
  title,
  icon,
  children,
  className,
}: {
  title?: string;
  icon?: LucideIcon;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "space-y-4 rounded-2xl border border-border bg-secondary/30 p-4 backdrop-blur-2xl md:space-y-6 md:p-6",
        className
      )}
    >
      {title && (
        <Heading level={2} size={3} className="flex items-center gap-2" icon={icon}>
          {title}
        </Heading>
      )}

      {children}
    </section>
  );
}
