import EmotionIcon from "@/ui/emotion/EmotionIcon";
import { getEmotionLabel } from "@/utils/emotionLabel";
import { formatPlaylistDate } from "@/utils/formatters/formatDate";
import { formatDuration } from "@/utils/formatters/formatDuration";
import { PlaylistType } from "@/utils/schemas/playlist";
import { CalendarIcon, ListMusicIcon, TimerIcon } from "lucide-react";
import { Fragment } from "react/jsx-runtime";

export function PlaylistDetails({ playlist }: { playlist: PlaylistType }) {
  const details = [
    {
      label: formatPlaylistDate(playlist.createdAt),
      icon: CalendarIcon,
    },
    {
      label: `${playlist.songs.length} ${playlist.songs.length > 1 ? "canciones" : "canción"}`,
      icon: ListMusicIcon,
    },
    {
      label: formatDuration(playlist.durationMs),
      icon: TimerIcon,
    },
    {
      label: getEmotionLabel(playlist.targetEmotion),
      icon: EmotionIcon,
    },
  ];
  return (
    <div className="flex flex-wrap items-center justify-end gap-2 text-secondary-foreground">
      {details.map((detail, i) => {
        const Icon = detail.icon;
        return (
          <Fragment key={`${playlist.id}-detail-${i}`}>
            <span className="flex items-center gap-1.5 text-sm font-medium">
              <Icon emotion={playlist.targetEmotion} />
              {detail.label}
            </span>
            {i < details.length - 1 && <span>•</span>}
          </Fragment>
        );
      })}
    </div>
  );
}
