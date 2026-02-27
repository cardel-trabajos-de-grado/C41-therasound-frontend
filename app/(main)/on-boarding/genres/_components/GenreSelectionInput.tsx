import { IGenre } from "@/models/genres/genre.interface";
import clsx from "clsx";
import { MusicIcon } from "lucide-react";

export interface IGenreSelectionInputProps {
  genre: IGenre;
  selected: boolean;
  className?: string;
  onChange: (genreName: string) => void;
  disabled?: boolean;
}

export default function GenreSelectionInput({
  genre,
  selected,
  className,
  onChange,
  disabled = false,
}: IGenreSelectionInputProps) {
  return (
    <button
      type="button"
      onClick={() => onChange(genre.name)}
      disabled={disabled}
      className={clsx(
        className,
        "relative cursor-pointer overflow-hidden rounded-2xl p-5 text-left transition-all duration-300",
        "border-2 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        {
          "border-primary bg-primary/15 shadow-lg shadow-primary/20": selected,
          "border-border bg-card/50 hover:border-muted-foreground/40 hover:bg-card/80":
            !selected,
          "cursor-not-allowed opacity-50": disabled,
        }
      )}
    >
      {/* Watermark music icon */}
      <MusicIcon
        className={clsx(
          "pointer-events-none absolute -right-3 -bottom-3 h-24 w-24 transition-all duration-300",
          selected ? "text-primary/20" : "text-muted-foreground/8"
        )}
        strokeWidth={1}
      />

      {/* Selected indicator dot */}
      <div
        className={clsx(
          "absolute top-3 right-3 flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all duration-300",
          selected
            ? "border-primary bg-primary"
            : "border-muted-foreground/30 bg-transparent"
        )}
      >
        {selected && (
          <svg
            className="h-3 w-3 text-primary-foreground"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </div>

      {/* Content */}
      <div className="relative z-10 space-y-1.5">
        <h3
          lang="en"
          className={clsx(
            "text-base font-semibold capitalize transition-colors duration-300",
            selected ? "text-primary" : "text-foreground"
          )}
        >
          {genre.name}
        </h3>
        <p className="text-sm text-muted-foreground">
          {genre.songsCount.toLocaleString("es-CO")}{" "}
          {genre.songsCount === 1 ? "canción" : "canciones"}
        </p>
      </div>
    </button>
  );
}
