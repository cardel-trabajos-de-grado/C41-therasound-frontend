"use client";

import { Playlist, PlaylistSong } from "@/models/playlists";
import EmotionBadge from "@/ui/emotion/EmotionBadge";
import { usePlayerControls } from "@/ui/player/hooks/usePlayerControls";
import { usePlayer } from "@/ui/player/PlayerProvider";
import { usePreferences } from "@/ui/preferences";
import { cn } from "@/utils/cn";
import { formatDuration } from "@/utils/formatters/formatDuration";
import clsx from "clsx";
import { BarChart2Icon, HeartIcon, PlayIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { PlaylistCharts } from "./PlaylistCharts";

interface PlaylistTableProps {
  playlist: Playlist;
}
export function PlaylistTable({ playlist }: PlaylistTableProps) {
  const { songs } = playlist;

  const [showCharts, setShowCharts] = useState(false);

  const { likes, togglePreference } = usePreferences();
  const { isPlaying, currentSong } = usePlayer();
  const { playSong } = usePlayerControls();
  return (
    <>
      <div className="mb-4 flex items-center justify-between px-2">
        <span className="text-sm text-muted-foreground">
          {songs.length} {songs.length === 1 ? "canción" : "canciones"}
        </span>

        <button
          className="flex cursor-pointer items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
          onClick={() => setShowCharts(true)}
        >
          <BarChart2Icon className="h-4 w-4" />
          Ver distribución emocional
        </button>
      </div>

      <ListRow className="text-xs font-medium text-muted-foreground uppercase max-md:hidden">
        <span>#</span>
        <span>Título</span>
        <span>Modo</span>
        <span>Duración</span>
      </ListRow>

      {songs.map((song, index) => (
        <ListRow
          key={`table-row-${song.id}`}
          active={currentSong?.id === song.id && isPlaying}
          hover
        >
          <IndexCell
            index={index}
            active={currentSong?.id === song.id && isPlaying}
            songId={song.id}
            playSong={playSong}
          />

          <TitleCell song={song} active={currentSong?.id === song.id} />

          <ModeCell emotion={song.emotion} />

          <DurationCell durationMs={song.durationMs} />

          <LikeCell
            liked={likes.songs.some((s) => s.id === song.id)}
            toggleLike={() => togglePreference("songs", "likes", song.id)}
          />
        </ListRow>
      ))}

      <PlaylistCharts
        isOpen={showCharts}
        onClose={() => setShowCharts(false)}
        playlist={playlist}
      />
    </>
  );
}

function PlayingIndicator() {
  return (
    <div className="flex w-fit items-center justify-center gap-0.5">
      <span className="h-4 w-1 animate-pulse rounded-full bg-primary" />
      <span
        className="h-3 w-1 animate-pulse rounded-full bg-primary"
        style={{ animationDelay: "150ms" }}
      />
      <span
        className="h-5 w-1 animate-pulse rounded-full bg-primary"
        style={{ animationDelay: "300ms" }}
      />
    </div>
  );
}

interface ListRowProps {
  children: React.ReactNode;
  hover?: boolean;
  active?: boolean;
  className?: string;
}

function ListRow({ children, active, hover, className }: ListRowProps) {
  return (
    <div
      className={cn(
        "group relative z-0 flex gap-4 overflow-hidden rounded-3xl md:grid",
        "md:grid-cols-[48px_1fr_80px_80px_48px]",
        "items-center justify-items-start px-2 py-2 lg:gap-8 lg:px-4",
        {
          "bg-accent/10": active,
          "cursor-pointer hover:bg-card": !active && hover,
        },
        className
      )}
    >
      {children}
    </div>
  );
}

interface IndexCellProps {
  index: number;
  active: boolean;
  songId: string;
  playSong: (songId: string) => void;
}
function IndexCell({ index, active, songId, playSong }: IndexCellProps) {
  return (
    <div className="hidden md:block lg:min-w-16">
      {active && <PlayingIndicator />}
      {!active && (
        <>
          <span className="text-muted-foreground group-hover:hidden">{index + 1}</span>
          <button
            type="button"
            onClick={() => playSong(songId)}
            className="hidden cursor-pointer group-hover:inline after:absolute after:inset-0"
          >
            <PlayIcon className="fill-accent stroke-0 text-muted-foreground" />
          </button>
        </>
      )}
    </div>
  );
}

interface TitleCellProps {
  song: PlaylistSong;
  active: boolean;
}
function TitleCell({ song, active }: TitleCellProps) {
  return (
    <div className="flex items-center gap-4">
      <figure className="shrink-0">
        <Image
          src={song.imageUrl}
          alt={song.title}
          width={48}
          height={48}
          className="rounded"
        />
      </figure>

      <div className="flex w-full flex-col self-stretch">
        <Link
          href={`/song/${song.id}`}
          className={cn(
            "relative z-10 font-mono font-medium text-foreground hover:underline",
            {
              "text-primary": active,
            }
          )}
        >
          {song.title}
        </Link>
        <span className="text-sm text-muted-foreground">
          {song.artists.reduce((list, a) => `${list}${list ? ", " : ""}${a.name}`, "")}
        </span>
      </div>
    </div>
  );
}

function ModeCell({ emotion }: { emotion: PlaylistSong["emotion"] }) {
  return (
    <div className="flex items-center gap-2">
      <EmotionBadge emotion={emotion} size="lg" showLabel={false} />
    </div>
  );
}

function DurationCell({ durationMs }: { durationMs: number }) {
  return (
    <span className="hidden text-muted-foreground md:block">
      {formatDuration(durationMs)}
    </span>
  );
}

function LikeCell({ liked, toggleLike }: { liked: boolean; toggleLike: () => void }) {
  return (
    <button
      type="button"
      onClick={() => toggleLike()}
      className="relative z-10 hidden cursor-pointer text-muted-foreground hover:bg-muted hover:text-foreground md:block"
    >
      <HeartIcon
        className={clsx({
          "fill-primary stroke-primary": liked,
        })}
      />
    </button>
  );
}

export function PlaylistTableSkeleton() {
  return (
    <div className="h-full w-full">
      <ListRow className="text-sm font-medium text-muted-foreground uppercase max-md:hidden">
        <div className="h-2 w-4 animate-pulse rounded-full bg-foreground/10"></div>
        <div className="h-2 w-full animate-pulse rounded-full bg-foreground/10"></div>
        <div className="h-2 w-3 animate-pulse rounded-full bg-foreground/10"></div>
        <div className="h-2 w-2 animate-pulse rounded-full bg-foreground/10"></div>
      </ListRow>

      {[...Array(5)].map((_, index) => (
        <ListRow key={`table-row-skeleton-${index}`} hover>
          <div className="h-4 w-4 animate-pulse rounded bg-muted-foreground/10" />

          <div className="flex items-center gap-4">
            <div className="h-12 w-12 animate-pulse rounded bg-muted-foreground/10" />
            <div className="h-12 w-50 animate-pulse rounded bg-muted-foreground/10" />
          </div>

          <div className="h-4 w-16 animate-pulse rounded bg-muted-foreground/10" />

          <div className="h-4 w-12 animate-pulse rounded bg-muted-foreground/10" />
        </ListRow>
      ))}
    </div>
  );
}
