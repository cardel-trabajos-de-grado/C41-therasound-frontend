import { ISong } from "@/models/songs/song.interface";
import { ContentType, PreferenceType } from "@/models/users/entities";
import { cn } from "@/utils/cn";
import { PreferenceItem } from "./PreferenceItem";

interface PreferenceCardProps {
  items: string[] | ISong[];
  variant: ContentType;
  type: PreferenceType;
  size?: "default" | "compact";
  onRemove: (item: string | ISong, type: PreferenceType, content: ContentType) => void;
}

export default function PreferenceList({
  items,
  variant,
  type,
  size,
  onRemove,
}: PreferenceCardProps) {
  if (items.length === 0) {
    return (
      <p className="bg-muted/50 p-4 text-center text-sm text-muted-foreground">
        No haz agregado ningún item a esta sección.
      </p>
    );
  }
  return (
    <div
      className={cn({
        "grid gap-4 lg:grid-cols-3": size === "default",
        "flex flex-wrap gap-2": size === "compact",
      })}
    >
      {items.map((item) => (
        <PreferenceItem
          key={typeof item === "string" ? item : item.id}
          item={item}
          variant={variant}
          type={type}
          size={size}
          onRemove={() => onRemove(item, type, variant)}
        />
      ))}
    </div>
  );
}
