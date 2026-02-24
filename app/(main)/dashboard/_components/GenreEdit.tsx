import { EmbeddedGenre } from "@/models/genres/genre.interface";
import { Badge } from "@/ui/typography/Badge";
import clsx from "clsx";

interface GenreEditProps {
  genre: EmbeddedGenre;
  className?: string;
}
export default function GenreEdit({ genre, className = "" }: GenreEditProps) {
  return (
    <Badge lang="en" size="lg" variant="muted" className={clsx("capitalize", className)}>
      {genre}
    </Badge>
  );
}
