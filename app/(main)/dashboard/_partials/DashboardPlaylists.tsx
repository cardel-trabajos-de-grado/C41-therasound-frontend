import { IPlaylistSummary } from "@/models/playlists";
import EmotionBadge from "@/ui/emotion/EmotionBadge";
import EmotionIcon from "@/ui/emotion/EmotionIcon";
import { Badge } from "@/ui/typography/Badge";
import { formatPlaylistDate } from "@/utils/formatters/formatDate";
import clsx from "clsx";
import { ArrowRightIcon, ListMusicIcon, PlayIcon } from "lucide-react";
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
        <div className="space-y-4">
          {playlists.map((playlist) => (
            <PlaylistRow key={playlist.id} playlist={playlist} />
          ))}
        </div>
      )}
    </DashboardSection>
  );
}

function PlaylistRow({ playlist }: { playlist: IPlaylistSummary }) {
  const thumbnailText = {
    happy: "bg-emotion-happy/30 text-emotion-happy",
    sad: "bg-emotion-sad/30 text-emotion-sad",
    calm: "bg-emotion-calm/30 text-emotion-calm",
    energetic: "bg-emotion-energetic/30 text-emotion-energetic",
  };

  return (
    <div className="group relative flex gap-2 rounded-3xl bg-secondary/50 p-4 transition-colors hover:bg-secondary md:gap-4">
      <figure
        className={clsx(
          "flex aspect-square h-12 items-center justify-center rounded-2xl p-3 backdrop-blur-2xl transition-colors lg:h-16 lg:text-3xl",
          thumbnailText[playlist.targetEmotion]
        )}
      >
        <EmotionIcon
          emotion={playlist.targetEmotion}
          className="absolute transition-opacity group-hover:opacity-0"
        />

        <PlayIcon className="absolute fill-foreground stroke-0 opacity-0 transition-opacity group-hover:opacity-100" />
      </figure>

      <div className="flex flex-col justify-center gap-2 md:justify-end">
        <time
          dateTime={playlist.createdAt}
          className="w-full text-xs leading-none text-muted-foreground md:hidden"
        >
          {formatPlaylistDate(playlist.createdAt)}
        </time>
        <Link
          href={`/playlists/${playlist.id}`}
          className="leading-none font-medium transition-colors after:absolute after:inset-0 hover:text-primary md:text-xl"
        >
          {playlist.title || "Playlist sin título"}
        </Link>

        <div className="hidden items-center gap-1.5 text-xs text-muted-foreground md:flex md:gap-2">
          <Badge variant="muted" size="sm">
            <ListMusicIcon /> {playlist.songCount}{" "}
            {playlist.songCount > 1 ? "canciones" : "canción"}
          </Badge>
          •
          <EmotionBadge emotion={playlist.initialEmotion} />
          {playlist.initialEmotion !== playlist.targetEmotion && (
            <>
              <ArrowRightIcon />

              <EmotionBadge emotion={playlist.targetEmotion} />
            </>
          )}
        </div>
      </div>

      <time
        dateTime={playlist.createdAt}
        className="ml-auto self-center text-xs leading-none text-muted-foreground max-md:hidden"
      >
        {formatPlaylistDate(playlist.createdAt)}
      </time>
    </div>
  );
}
