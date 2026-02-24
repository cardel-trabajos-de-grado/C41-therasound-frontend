import { EmbeddedGenre } from "@/models/genres/genre.interface";
import { Heading } from "@/ui/typography";
import { Badge } from "@/ui/typography/Badge";
import { EditIcon, LibraryIcon } from "lucide-react";
import Link from "next/link";
import GenreEdit from "../_components/GenreEdit";

interface DashboardGenresProps {
  genres: EmbeddedGenre[];
}
export function DashboardGenres({ genres }: DashboardGenresProps) {
  return (
    <section className="space-y-4">
      <Heading level={3} className="text-foreground">
        <LibraryIcon /> Tus Géneros Favoritos
      </Heading>

      {!genres.length && (
        <p className="text-muted-foreground">
          No tienes géneros favoritos aún. Escucha música y te sugeriremos géneros para
          agregar a tus favoritos.
        </p>
      )}

      {genres.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {genres.slice(0, 10).map((genre, index) => (
            <GenreEdit key={index} genre={genre} />
          ))}

          {genres.length > 10 && (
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
