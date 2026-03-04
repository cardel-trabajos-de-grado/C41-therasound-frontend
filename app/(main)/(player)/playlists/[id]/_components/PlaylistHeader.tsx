"use client";

import { Playlist } from "@/models/playlists";
import EmotionIcon from "@/ui/emotion/EmotionIcon";
import { usePlayerControls } from "@/ui/player/hooks/usePlayerControls";
import { usePlayer } from "@/ui/player/PlayerProvider";
import { Action } from "@/ui/typography/Action";
import { Heading } from "@/ui/typography/Heading";
import { EmotionType } from "@/utils/schemas/emotion";
import clsx from "clsx";
import { PauseIcon, PlayIcon } from "lucide-react";
import { useEffect } from "react";
import { PlaylistDetails } from "./PlayListDetails";

interface PlaylistHeaderProps {
  playlist: Playlist;
}

export function PlaylistHeader({ playlist }: PlaylistHeaderProps) {
  const { isPlaying, setCurrentPlaylist } = usePlayer();
  const { togglePlay } = usePlayerControls();

  const styles: Record<EmotionType, string> = {
    happy: "from-emotion-happy-complement to-emotion-happy",
    sad: "from-emotion-sad-complement to-emotion-sad",
    calm: "from-emotion-calm-complement to-emotion-calm",
    energetic: "from-emotion-energetic-complement to-emotion-energetic",
  };

  useEffect(() => {
    setCurrentPlaylist(playlist);
  }, [playlist, setCurrentPlaylist]);

  return (
    <header
      className={clsx(
        "sticky flex min-h-60 w-full flex-col space-y-2 overflow-hidden rounded-xl bg-linear-to-tr p-4 text-foreground md:p-6",
        styles[playlist.targetEmotion]
      )}
    >
      <EmotionIcon
        emotion={playlist.targetEmotion}
        className="absolute top-0 right-0 -z-1 h-full w-auto text-foreground/30"
      />

      <div className="absolute inset-0 -z-1 m-0 bg-muted/30"></div>

      <PlaylistDetails playlist={playlist} />

      <Heading
        size={2}
        className="mt-auto max-w-full overflow-hidden text-ellipsis text-inherit md:mb-4"
      >
        {playlist.title || "Playlist sin título"}
      </Heading>

      <p className="mb-4 text-foreground">
        Diseñada para reducir activación emocional y mejorar el estado de ánimo de forma
        gradual.
      </p>

      <Action className="w-fit gap-2" variant="gradient" onClick={togglePlay}>
        {!isPlaying && (
          <>
            <PlayIcon strokeWidth={0} fill="#fff" />
            Reproducir
          </>
        )}
        {isPlaying && (
          <>
            <PauseIcon strokeWidth={0} fill="#fff" />
            Pausa
          </>
        )}
      </Action>
    </header>
  );
}

export function PlaylistHeaderSkeleton() {
  return (
    <header className="sticky flex min-h-60 w-full flex-col space-y-2 overflow-hidden rounded-xl bg-muted p-4 text-foreground md:p-6">
      <div className="h-4 w-1/3 animate-pulse rounded bg-muted-foreground/10"></div>
      <div className="mt-auto h-10 w-full animate-pulse rounded bg-muted-foreground/10"></div>
      <div className="h-4 w-2/3 animate-pulse rounded bg-muted-foreground/10"></div>
      <div className="h-8 w-50 animate-pulse rounded bg-muted-foreground/10"></div>
    </header>
  );
}
