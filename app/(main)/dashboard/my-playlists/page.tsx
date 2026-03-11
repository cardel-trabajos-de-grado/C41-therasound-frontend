import { env } from "@/lib/env";
import { getUserToken } from "@/lib/session";
import { IPlaylistSummary } from "@/models/playlists";
import EmotionIcon from "@/ui/emotion/EmotionIcon";
import { Action, Heading } from "@/ui/typography";
import { cn } from "@/utils/cn";
import { formatDuration } from "@/utils/formatters/formatDuration";
import {
  ArrowRightIcon,
  BotIcon,
  ListMusicIcon,
  MusicIcon,
  TimerIcon,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";
import { unauthorized } from "next/navigation";

async function fetchPlaylists(): Promise<IPlaylistSummary[]> {
  const token = await getUserToken();
  if (!token) {
    unauthorized();
  }
  try {
    const response = await fetch(`${env.NEXT_PUBLIC_API_URL}/playlists`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok && response.status !== 404) {
      const errorData = await response.json();
      console.error("Error fetching playlists:", errorData.message);
      throw new Error(`Failed to fetch playlists: ${errorData.message}`);
    }

    const data = await response.json();
    return data as IPlaylistSummary[];
  } catch (error) {
    console.error("Error fetching playlists:", error);
    throw error;
  }
}

export default async function PlaylistsPage() {
  const playlists = await fetchPlaylists();

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-4 lg:gap-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <Heading size={2} icon={ListMusicIcon}>
            Mis listas de reproducción
          </Heading>
          <p className="text-muted-foreground">
            Aquí puedes ver todas tus listas de reproducción.
          </p>
        </div>

        <Action
          as="link"
          href="/dashboard/chat"
          variant="gradient"
          size="sm"
          className="gap-2"
        >
          <BotIcon className="text-lg" /> Nueva Playlist
        </Action>
      </div>

      {playlists.length === 0 && (
        <p className="text-muted-foreground">
          No has creado ninguna lista de reproducción aún. ¡Empieza a crear la tuya!
        </p>
      )}

      {playlists && playlists.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {playlists.map((playlist) => (
            <PlaylistCard key={playlist.id} playlist={playlist} />
          ))}
        </div>
      )}
    </div>
  );
}

function PlaylistCard({ playlist }: { playlist: IPlaylistSummary }) {
  const thumbnailBackground = {
    happy:
      "from-emotion-happy-complement to-emotion-happy group-hover:to-emotion-happy-complement",
    sad: "from-emotion-sad-complement to-emotion-sad group-hover:to-emotion-sad-complement",
    calm: "from-emotion-calm-complement to-emotion-calm group-hover:to-emotion-calm-complement",
    energetic:
      "from-emotion-energetic-complement to-emotion-energetic group-hover:to-emotion-energetic-complement",
  };
  return (
    <div className="group relative overflow-hidden rounded-xl border border-border bg-card">
      <div
        className={cn(
          "flex h-32 w-full items-center justify-center bg-linear-to-tr p-4 text-7xl text-foreground transition-colors",
          thumbnailBackground[playlist.targetEmotion]
        )}
      >
        <EmotionIcon emotion={playlist.initialEmotion} />
        {playlist.initialEmotion !== playlist.targetEmotion && (
          <>
            <ArrowRightIcon />
            <EmotionIcon emotion={playlist.targetEmotion} />
          </>
        )}
      </div>
      <div className="p-4">
        <Link
          href={`/playlists/${playlist.id}`}
          className="font-medium after:absolute after:inset-0"
        >
          {playlist.title}
        </Link>
        <ul className="mt-2 flex items-center gap-4 text-sm text-muted-foreground">
          <li className="flex items-center gap-1">
            <MusicIcon /> {playlist.songCount}{" "}
            {playlist.songCount === 1 ? "canción" : "canciones"}
          </li>
          <li className="flex items-center gap-1">
            <TimerIcon /> {formatDuration(playlist.durationMs)}
          </li>
        </ul>
      </div>
    </div>
  );
}
export const metadata: Metadata = {
  title: "Mis Listas de Reproducción",
};
