import PlaylistRow from "@/ui/playlists/PlaylistRow";
import { PlaylistSummaryType } from "@/utils/schemas/playlist";

interface IDashboardPlaylistsProps {
  playlists: PlaylistSummaryType[];
}
export default function DashboardPlaylists({ playlists }: IDashboardPlaylistsProps) {
  if (playlists.length === 0) {
    return (
      <div className="flex aspect-video items-center justify-center rounded-lg bg-secondary px-8 py-4 text-center text-lg text-muted-foreground">
        No tienes playlists creadas aún. Cuéntame sobre tu día y te sugeriremos una
        playlist perfecta.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {playlists.map((playlist) => (
        <PlaylistRow key={playlist.id} playlist={playlist} />
      ))}
    </div>
  );
}
