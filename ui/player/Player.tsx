"use client";

import { Heading } from "@/ui/typography/Heading";
import { ArrowRightIcon } from "lucide-react";
import { useState } from "react";
import EmotionBadge from "../emotion/EmotionBadge";
import { Badge } from "../typography/Badge";
import { AnxietyTest } from "./components/AnxietyTest";
import PlayerControls from "./PlayerControls";
import { usePlayer } from "./PlayerProvider";
import PlayerThumbnail from "./PlayerThumbnail";

export function Player() {
  const { currentSong, currentPlaylist, isReady, sessionId } = usePlayer();

  const title = currentSong ? currentSong.title : "Reproductor de música";
  const [showTest, setShowTest] = useState<boolean>(true);

  if (!isReady) {
    return <PlayerSkeleton />;
  }

  return (
    <div className="flex h-full flex-col lg:pt-8">
      <header className="space-y-4 text-center max-lg:hidden">
        <span className="block text-center text-sm font-semibold text-muted-foreground uppercase">
          {currentPlaylist?.title || "Reproductor de Música"}
        </span>

        {currentPlaylist && (
          <div className="flex items-center justify-center gap-4">
            <EmotionBadge emotion={currentPlaylist.initialEmotion} />
            {currentPlaylist.initialEmotion !== currentPlaylist.targetEmotion && (
              <>
                <ArrowRightIcon className="text-sm font-medium text-foreground" />
                <EmotionBadge emotion={currentPlaylist.targetEmotion} />
              </>
            )}
          </div>
        )}
      </header>

      <div className="my-auto space-y-4 max-lg:hidden">
        <figure className="mx-auto flex aspect-square w-full max-w-xs items-center justify-center self-center overflow-hidden rounded-xl bg-linear-to-tr from-primary to-accent">
          <PlayerThumbnail currentSong={currentSong} currentPlaylist={currentPlaylist} />
        </figure>

        <Heading level={3} size={4} className="text-center">
          {title}
        </Heading>

        {currentSong && (
          <p className="text-center text-muted-foreground">
            {currentSong.artists.map((a) => a.name).join(", ")}
          </p>
        )}

        <div className="flex justify-center gap-2">
          {currentSong &&
            currentSong.genres.map((genre) => (
              <Badge key={genre} variant="muted">
                {genre}
              </Badge>
            ))}
        </div>
      </div>

      <PlayerControls />
      {sessionId && (
        <AnxietyTest
          showModal={showTest}
          sessionId={sessionId}
          onClose={() => setShowTest(false)}
        />
      )}
    </div>
  );
}

export function PlayerSkeleton() {
  return (
    <div className="flex h-full flex-col lg:pt-8">
      <header className="space-y-4 text-center max-lg:hidden">
        <div className="mx-auto h-2 max-w-25 animate-pulse rounded-full bg-muted-foreground/10"></div>

        <div className="flex items-center justify-center gap-4">
          <span className="h-2 w-6 animate-pulse rounded-full bg-muted-foreground/10"></span>
          <ArrowRightIcon className="text-sm font-medium text-foreground" />
          <span className="h-2 w-6 animate-pulse rounded-full bg-muted-foreground/10"></span>
        </div>
      </header>

      <div className="my-auto space-y-4 max-lg:hidden">
        <figure className="mx-auto flex aspect-square w-full max-w-xs animate-pulse self-center rounded-xl bg-foreground/10"></figure>

        <div className="mx-auto h-6 w-full max-w-96 animate-pulse rounded-full bg-muted-foreground/10"></div>

        <div className="mx-auto h-4 w-full max-w-72 animate-pulse rounded-full bg-muted-foreground/10"></div>
      </div>

      <div className="flex flex-col gap-2 rounded-b-lg bg-accent/40 p-8">
        <div className="flex items-center gap-4">
          <div className="h-2 w-3 animate-pulse rounded-full bg-foreground/10"></div>

          <div className="h-1 w-full animate-pulse rounded-full bg-foreground/10"></div>

          <div className="h-2 w-3 animate-pulse rounded-full bg-foreground/10"></div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-4">
            <div className="h-4 w-4 animate-pulse rounded-full bg-foreground/10"></div>
            <div className="h-4 w-4 animate-pulse rounded-full bg-foreground/10"></div>
          </div>
          <div className="flex items-center justify-center gap-4">
            <div className="h-4 w-4 animate-pulse rounded-full bg-foreground/10"></div>
            <div className="h-12 w-12 animate-pulse rounded-full bg-foreground/10"></div>
            <div className="h-4 w-4 animate-pulse rounded-full bg-foreground/10"></div>
          </div>
          <div className="flex gap-4">
            <div className="h-4 w-4 animate-pulse rounded-full bg-foreground/10"></div>
            <div className="h-4 w-4 animate-pulse rounded-full bg-foreground/10"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
