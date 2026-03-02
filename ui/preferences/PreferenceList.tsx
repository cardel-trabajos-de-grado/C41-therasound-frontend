import { ISong } from "@/models/songs/song.interface";
import { ContentType, PreferenceType } from "@/models/users/entities";
import { PreferenceItem } from "./PreferenceItem";

interface PreferenceCardProps {
  items: string[] | ISong[];
  variant: ContentType;
  type: PreferenceType;
  onRemove: (item: string | ISong, type: PreferenceType, content: ContentType) => void;
}

export default function PreferenceList({
  items,
  variant,
  type,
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
    <div className="grid gap-4 lg:grid-cols-3">
      {items.map((item) => (
        <PreferenceItem
          key={typeof item === "string" ? item : item.id}
          item={item}
          variant={variant}
          type={type}
          onRemove={() => onRemove(item, type, variant)}
        />
      ))}
    </div>
  );
}
