"use client";

import { Playlist } from "@/models/playlists";
import EmotionBadge from "@/ui/emotion/EmotionBadge";
import { usePlayerControls } from "@/ui/player/hooks/usePlayerControls";
import { usePlayer } from "@/ui/player/PlayerProvider";
import { usePreferences } from "@/ui/preferences";
import {
  StyledTable,
  TableBody,
  TableCell,
  TableHeadCell,
  TableHeader,
  TableRow,
} from "@/ui/Table";
import { formatDuration } from "@/utils/formatters/formatDuration";
import clsx from "clsx";
import { HeartIcon, PlayIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface PlaylistTableProps {
  playlist: Playlist;
}
export function PlaylistTable({ playlist: { songs } }: PlaylistTableProps) {
  const { isPlaying, currentSong } = usePlayer();
  const { playSong } = usePlayerControls();
  const { likes, togglePreference } = usePreferences();
  return (
    <StyledTable>
      <TableHeader>
        <TableHeadCell>#</TableHeadCell>
        <TableHeadCell>Título</TableHeadCell>
        <TableHeadCell>Modo</TableHeadCell>
        <TableHeadCell>Duración</TableHeadCell>
        <TableHeadCell></TableHeadCell>
        <TableHeadCell></TableHeadCell>
      </TableHeader>
      <TableBody>
        {songs.map((song, index) => (
          <TableRow
            key={`table-row-${song.id}`}
            className={clsx("group relative z-0 cursor-pointer", {
              "bg-accent/10": currentSong?.id === song.id && isPlaying,
            })}
          >
            <TableCell className="min-w-16">
              {currentSong?.id === song.id && isPlaying && <PlayingIndicator />}
              {(currentSong?.id !== song.id || !isPlaying) && (
                <>
                  <span className="text-muted-foreground group-hover:hidden">
                    {index + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => playSong(song.id)}
                    className="hidden cursor-pointer group-hover:inline after:absolute after:inset-0"
                  >
                    <PlayIcon className="fill-accent stroke-0 text-muted-foreground" />
                  </button>
                </>
              )}
            </TableCell>

            <TableCell>
              <div className="flex flex-1 items-center gap-4 self-stretch">
                <figure>
                  <Image
                    src={song.imageUrl}
                    alt={song.title}
                    width={48}
                    height={48}
                    className="rounded"
                  />
                </figure>
                <div className="flex flex-1 flex-col self-stretch">
                  <Link
                    href={`/song/${song.id}`}
                    className="relative z-10 font-mono font-medium text-foreground hover:underline"
                  >
                    {song.title}
                  </Link>
                  <span className="text-sm text-muted-foreground">
                    {song.artists.reduce(
                      (list, a) => `${list}${list ? ", " : ""}${a.name}`,
                      ""
                    )}
                  </span>
                </div>
              </div>
            </TableCell>

            <TableCell>
              <EmotionBadge emotion={song.emotion} size="lg" showLabel={false} />
            </TableCell>

            <TableCell>
              <span className="text-muted-foreground">
                {formatDuration(song.durationMs)}
              </span>
            </TableCell>

            <TableCell>
              <button
                type="button"
                onClick={() => togglePreference("songs", "likes", song.id)}
                className="relative z-10 cursor-pointer text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <HeartIcon
                  className={clsx({
                    "fill-primary stroke-primary": likes.songs.some(
                      (s) => s.id === song.id
                    ),
                  })}
                />
              </button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </StyledTable>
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
