import PlaylistRow from "@/ui/playlists/PlaylistRow";
import { Action, Heading } from "@/ui/typography";
import { PlaylistSummaryType } from "@/utils/schemas/playlist";
import { ListMusicIcon } from "lucide-react";
import Link from "next/link";

interface IDashboardPlaylistsProps {
  playlists: PlaylistSummaryType[];
}
export default function DashboardPlaylists({ playlists }: IDashboardPlaylistsProps) {
  return (
    <section className="space-y-4">
      <header className="flex flex-wrap items-center">
        <Heading level={3} className="text-foreground">
          <ListMusicIcon /> Tus playlists
        </Heading>
        <Action href="/dashboard/playlists" className="ml-auto" as="link" variant="ghost">
          Ver todas
        </Action>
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

      {playlists.length && (
        <div>
          {playlists.map((playlist) => (
            <PlaylistRow key={playlist.id} playlist={playlist} />
          ))}
        </div>
      )}
    </section>
  );
}
