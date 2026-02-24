import { EmbeddedGenre } from "@/models/genres/genre.interface";
import { Heading } from "@/ui/typography";
import { Badge } from "@/ui/typography/Badge";
import { EditIcon, UserStarIcon } from "lucide-react";
import Link from "next/link";
import ArtistEdit from "../_components/ArtistEdit";

interface DashboardArtistsProps {
  artists: EmbeddedGenre[];
}
export function DashboardArtists({ artists }: DashboardArtistsProps) {
  return (
    <section className="space-y-4">
      <Heading level={3} className="text-foreground">
        <UserStarIcon /> Tus Artistas Favoritos
      </Heading>

      {!artists.length && (
        <p className="text-muted-foreground">
          No tienes artistas favoritos aún. Escucha música y te sugeriremos artistas para
          agregar a tus favoritos.
        </p>
      )}

      {artists.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {artists.slice(0, 10).map((artist, index) => (
            <ArtistEdit key={index} artist={artist} />
          ))}

          {artists.length > 10 && (
            <Link href="/dashboard/preferences">
              <Badge variant="muted" size="lg">
                <EditIcon />
                Ver todos
              </Badge>
            </Link>
          )}
        </div>
      )}
    </section>
  );
}
