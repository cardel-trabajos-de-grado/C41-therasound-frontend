"use client";

import { Heading } from "@/ui/typography/Heading";
import { ArrowRightIcon, Loader2Icon } from "lucide-react";
import EmotionBadge from "../emotion/EmotionBadge";
import { Badge } from "../typography/Badge";
import PlayerControls from "./PlayerControls";
import { usePlayer } from "./PlayerProvider";
import PlayerThumbnail from "./PlayerThumbnail";

export default function Player() {
  const { loading, currentSong, currentPlaylist, isReady } = usePlayer();

  const title = currentSong ? currentSong.title : "Reproductor de música";

  if (loading || !isReady) {
    return (
      <div className="flex h-full items-center justify-center rounded-lg bg-linear-to-b from-accent/30 to-primary/10 p-4">
        <span className="animate-spin text-5xl text-muted-foreground">
          <Loader2Icon className="animate-pulse text-muted-foreground" />
        </span>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col pt-8">
      <span className="text-center text-sm font-semibold text-muted-foreground uppercase">
        {currentPlaylist?.title || "Reproductor de Música"}
      </span>
      {currentPlaylist && (
        <div className="mt-4 flex items-center justify-center gap-4">
          <EmotionBadge emotion={currentPlaylist.initialEmotion} />
          {currentPlaylist.initialEmotion !== currentPlaylist.targetEmotion && (
            <>
              <ArrowRightIcon className="text-sm font-medium text-foreground" />
              <EmotionBadge emotion={currentPlaylist.targetEmotion} />
            </>
          )}
        </div>
      )}

      <div className="my-auto space-y-4">
        <figure className="mx-auto flex aspect-square w-full max-w-xs items-center justify-center self-center overflow-hidden rounded-xl bg-linear-to-tr from-primary to-accent">
          <PlayerThumbnail currentSong={currentSong} currentPlaylist={currentPlaylist} />
        </figure>

        <Heading level={3} size={4} className="text-center">
          {title}
        </Heading>

        {currentSong && (
          <p className="text-center text-muted-foreground">{currentSong.artist}</p>
        )}

        <div className="flex justify-around gap-2">
          {currentSong &&
            currentSong.genres.map((genre) => (
              <Badge key={genre} variant="muted">
                {genre}
              </Badge>
            ))}
        </div>
      </div>

      <PlayerControls />
    </div>
  );
}
