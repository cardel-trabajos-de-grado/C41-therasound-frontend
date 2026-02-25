import { IPlaylistSummary } from "@/models/playlists/entities";
import PlaylistRow from "@/ui/playlists/PlaylistRow";
import { Action, Heading } from "@/ui/typography";
import { ListMusicIcon } from "lucide-react";
import Link from "next/link";

interface IDashboardPlaylistsProps {
  playlists: IPlaylistSummary[];
}
export default function DashboardPlaylists({ playlists }: IDashboardPlaylistsProps) {
  return (
    <section className="space-y-4 md:space-y-6">
      <header className="flex flex-wrap items-center">
        <Heading level={3} className="text-foreground">
          <ListMusicIcon /> Tus playlists
        </Heading>
        {playlists.length > 0 && (
          <Action
            href="/dashboard/playlists"
            className="ml-auto"
            as="link"
            variant="ghost"
          >
            Ver todas
          </Action>
        )}
      </header>

      {!playlists.length && (
        <p>
          No tienes playlists creadas aún.{" "}
          <Link
            href="/dashboard/chat"
            className="text-primary underline underline-offset-2 transition-colors hover:text-accent"
          >
            Cuéntame sobre tu día
          </Link>{" "}
          y te sugeriremos una playlist perfecta.
        </p>
      )}

      {playlists.length > 0 && (
        <div>
          {playlists.map((playlist) => (
            <PlaylistRow key={playlist.id} playlist={playlist} />
          ))}
        </div>
      )}
    </section>
  );
}
