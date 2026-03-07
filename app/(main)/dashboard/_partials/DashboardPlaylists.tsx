import { IPlaylistSummary } from "@/models/playlists";
import PlaylistRow from "@/ui/playlists/PlaylistRow";
import { ListMusicIcon } from "lucide-react";
import Link from "next/link";
import { DashboardSection } from "../_components/DashboardSection";

interface IDashboardPlaylistsProps {
  playlists: IPlaylistSummary[];
}
export default function DashboardPlaylists({ playlists }: IDashboardPlaylistsProps) {
  return (
    <DashboardSection title="Tus playlists" icon={ListMusicIcon}>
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
    </DashboardSection>
  );
}
