import { cn } from "@/utils/cn";
import { ContentType } from "../../personal-info/_hooks/useContentPreferences";

export interface IContentTab {
  key: ContentType;
  label: string;
  icon: React.ElementType;
}

interface IContentTabsProps {
  sections: IContentTab[];
  currentSection: ContentType;
  onSectionChange: (key: ContentType) => void;
}

export function ContentTabs({
  sections,
  currentSection,
  onSectionChange,
}: IContentTabsProps) {
  return (
    <div className="flex gap-1 rounded-2xl border border-border bg-card p-1.5">
      {sections.map(({ label, icon: Icon, key }) => (
        <button
          key={key}
          className={cn(
            "flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl px-4 py-2 text-lg text-muted-foreground transition-colors",
            {
              "bg-primary text-primary-foreground": currentSection === key,
              "hover:bg-secondary/70 hover:text-foreground": currentSection !== key,
            }
          )}
          onClick={() => onSectionChange(key)}
        >
          <Icon />
          {label}
        </button>
      ))}
    </div>
  );
}
