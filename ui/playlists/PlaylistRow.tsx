import { formatPlaylistDate } from "@/utils/formatters/formatDate";
import { PlaylistSummaryType } from "@/utils/schemas/playlist";
import clsx from "clsx";
import { ArrowRightIcon, ListMusicIcon, PlayIcon } from "lucide-react";
import Link from "next/link";
import EmotionBadge from "../emotion/EmotionBadge";
import EmotionIcon from "../emotion/EmotionIcon";
import { Badge } from "../typography/Badge";

export default function PlaylistRow({ playlist }: { playlist: PlaylistSummaryType }) {
  const thumbnailBackground = {
    happy: "bg-emotion-happy/80",
    sad: "bg-emotion-sad/80",
    calm: "bg-emotion-calm/80",
    energetic: "bg-emotion-energetic/80",
  };
  return (
    <div className="group relative flex gap-4 rounded-lg bg-secondary p-6 shadow-md">
      <figure
        className={clsx(
          "flex aspect-square h-16 items-center justify-center rounded p-3 text-4xl text-foreground",
          thumbnailBackground[playlist.targetEmotion]
        )}
      >
        <EmotionIcon
          emotion={playlist.targetEmotion}
          className="absolute transition-opacity group-hover:opacity-0"
        />
        <PlayIcon className="absolute opacity-0 transition-opacity group-hover:opacity-100" />
      </figure>

      <div className="flex flex-col justify-end gap-4">
        <Link
          href={`/playlists/${playlist.id}`}
          className="text-xl leading-none font-semibold text-foreground/90 after:absolute after:inset-0 sm:text-xl lg:text-2xl"
        >
          {playlist.title || "Playlist sin título"}
        </Link>

        <div className="flex items-center gap-2 text-muted-foreground">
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
        className="ml-auto text-xs leading-none text-muted-foreground"
      >
        {formatPlaylistDate(playlist.createdAt)}
      </time>
    </div>
  );
}
