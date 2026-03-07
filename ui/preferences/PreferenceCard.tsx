import { ContentType, PreferenceType } from "@/models/users/entities";
import { cn } from "@/utils/cn";
import { CheckIcon, Disc3Icon, MicVocalIcon, MusicIcon, Trash2 } from "lucide-react";

interface IPreferenceCardProps {
  title: string;
  subtitle?: string;
  selected: boolean;
  showSelectedIndicator?: boolean;
  variant: ContentType;
  type?: PreferenceType;
  className?: string;
  count?: number;
  size?: "default" | "compact";
  onClick?: () => void;
}

export function PreferenceCard({
  title,
  subtitle,
  selected,
  variant,
  count,
  className,
  type = "likes",
  size = "default",
  showSelectedIndicator = true,
  onClick,
}: IPreferenceCardProps) {
  const Icon = {
    genres: Disc3Icon,
    artists: MicVocalIcon,
    songs: MusicIcon,
  }[variant];

  if (size === "compact") {
    return (
      <button
        type="button"
        onClick={() => onClick?.()}
        className={cn(
          className,
          "group relative cursor-pointer overflow-hidden rounded-full px-3 py-1.5 text-sm font-medium transition-all duration-300",
          "border outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          {
            "border-primary bg-primary/15 text-primary hover:bg-primary/30":
              selected && type === "likes",
            "border-destructive bg-destructive/15 text-destructive hover:bg-destructive/30":
              selected && type === "dislikes",
            "border-border bg-card/50 text-muted-foreground hover:border-muted-foreground/40":
              !selected,
          }
        )}
      >
        <span className="flex items-center gap-1.5">
          <Icon className="h-3 w-3 shrink-0" strokeWidth={2} />
          <span className="truncate">{title}</span>
          {selected && (
            <>
              <CheckIcon
                className="h-3 w-3 shrink-0 transition-opacity group-hover:opacity-0"
                strokeWidth={2.5}
              />
              <Trash2
                className="absolute right-3 h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
                strokeWidth={2.5}
              />
            </>
          )}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onClick?.()}
      className={cn(
        className,
        "group relative cursor-pointer overflow-hidden rounded-2xl p-5 text-left transition-all duration-300",
        "border-2 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        {
          "shadow-lg": selected,
          "border-primary bg-primary/15 shadow-primary/20 hover:bg-primary/35":
            selected && type === "likes",
          "border-destructive bg-destructive/15 shadow-destructive/20 hover:bg-destructive/35":
            selected && type === "dislikes",
          "border-border bg-card/50 hover:border-muted-foreground/40 hover:bg-card/80":
            !selected,
        }
      )}
    >
      <Icon
        className={cn(
          "pointer-events-none absolute top-0 right-0 h-full w-auto scale-150 transition-all duration-300",
          {
            "text-primary/20": selected && type === "likes",
            "text-destructive/20": selected && type === "dislikes",
            "text-muted-foreground/10": !selected,
          }
        )}
        strokeWidth={1}
      />

      {showSelectedIndicator && (
        <div
          className={cn(
            "absolute top-3 right-3 flex h-6 w-6 items-center justify-center rounded-full border-2 transition-all duration-300",
            {
              "border-muted-foreground/30 bg-transparent": !selected,
              "border-primary bg-primary": selected && type === "likes",
              "border-destructive bg-destructive": selected && type === "dislikes",
            }
          )}
        >
          {selected && (
            <>
              <CheckIcon
                className="absolute transition-opacity duration-300 group-hover:opacity-0"
                strokeWidth={2.25}
              />
              <Trash2
                className="absolute opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                strokeWidth={2.25}
              />
            </>
          )}
        </div>
      )}

      <div className="relative z-10 space-y-1.5">
        <h3 className="max-h-lh truncate overflow-hidden text-base font-semibold text-foreground capitalize transition-colors duration-300">
          {title}
        </h3>
        {subtitle && (
          <p
            className={cn(
              "text-sm text-muted-foreground transition-colors duration-300",
              {
                "text-primary": selected && type === "likes",
                "text-destructive": selected && type === "dislikes",
              }
            )}
          >
            {subtitle}
          </p>
        )}
        {count && (
          <p className="text-sm text-muted-foreground">
            {count.toLocaleString("es-CO")} {count === 1 ? "canción" : "canciones"}
          </p>
        )}
      </div>
    </button>
  );
}
