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
    happy: "bg-emotion-happy/80 group-hover:bg-emotion-happy-complement",
    sad: "bg-emotion-sad/80 group-hover:bg-emotion-sad-complement",
    calm: "bg-emotion-calm/80 group-hover:bg-emotion-calm-complement",
    energetic: "bg-emotion-energetic/80 group-hover:bg-emotion-energetic-complement",
  };
  return (
    <div className="group relative -mx-4 flex gap-2 rounded-lg px-4 py-2 transition-colors hover:bg-secondary/50 md:gap-4">
      <figure
        className={clsx(
          "flex aspect-square h-12 items-center justify-center rounded p-3 text-foreground transition-colors lg:h-16 lg:text-2xl",
          thumbnailBackground[playlist.targetEmotion]
        )}
      >
        <EmotionIcon
          emotion={playlist.targetEmotion}
          className="absolute transition-opacity group-hover:opacity-0"
        />

        <PlayIcon className="absolute fill-foreground stroke-0 opacity-0 transition-opacity group-hover:opacity-100" />
      </figure>

      <div className="flex flex-col justify-center gap-1 md:justify-end">
        <time
          dateTime={playlist.createdAt}
          className="w-full text-xs leading-none text-muted-foreground md:hidden"
        >
          {formatPlaylistDate(playlist.createdAt)}
        </time>
        <Link
          href={`/playlists/${playlist.id}`}
          className="leading-none font-normal after:absolute after:inset-0 md:text-xl"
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
        className="ml-auto text-xs leading-none text-muted-foreground max-md:hidden"
      >
        {formatPlaylistDate(playlist.createdAt)}
      </time>
    </div>
  );
}
