import { EmbeddedArtist } from "@/models/genres/genre.interface";
import { Badge } from "@/ui/typography/Badge";
import clsx from "clsx";

interface ArtistEditProps {
  artist: EmbeddedArtist;
  className?: string;
}
export default function ArtistEdit({ artist, className = "" }: ArtistEditProps) {
  return (
    <Badge lang="en" size="lg" variant="muted" className={clsx("capitalize", className)}>
      {artist}
    </Badge>
  );
}
