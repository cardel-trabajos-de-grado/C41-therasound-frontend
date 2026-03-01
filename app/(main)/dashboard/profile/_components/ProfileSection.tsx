import { Heading } from "@/ui/typography";
import { LucideIcon } from "lucide-react";

interface ProfileSectionProps {
  title: string;
  children: React.ReactNode;
  icon?: LucideIcon;
}
export default function ProfileSection({
  title,
  children,
  icon: Icon,
}: ProfileSectionProps) {
  return (
    <section className="space-y-4 rounded-lg bg-secondary p-6">
      <Heading level={2} size={5}>
        {Icon && <Icon strokeWidth={2.5} />}
        {title}
      </Heading>

      {children}
    </section>
  );
}
