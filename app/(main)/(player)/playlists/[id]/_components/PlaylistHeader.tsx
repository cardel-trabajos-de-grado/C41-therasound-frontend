"use client";

import EmotionIcon from "@/ui/EmotionIcon";
import { usePlayerControls } from "@/ui/player/hooks/usePlayerControls";
import { usePlayer } from "@/ui/player/PlayerProvider";
import { Action } from "@/ui/typography/Action";
import { Heading } from "@/ui/typography/Heading";
import { EmotionType } from "@/utils/schemas/emotion";
import { PlaylistType } from "@/utils/schemas/playlist";
import clsx from "clsx";
import { PauseIcon, PlayIcon } from "lucide-react";
import { useEffect } from "react";
import { PlaylistDetails } from "./PlayListDetails";

interface PlaylistHeaderProps {
  playlist: PlaylistType;
}

export default function PlaylistHeader({ playlist }: PlaylistHeaderProps) {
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
        "sticky flex min-h-60 w-full flex-col space-y-2 overflow-hidden rounded-xl bg-linear-to-t px-6 pt-3 pb-6 text-foreground",
        styles[playlist.emotion]
      )}
    >
      <EmotionIcon
        emotion={playlist.emotion}
        className="absolute top-0 right-0 -z-1 h-auto w-full translate-x-1/2 -translate-y-1/2 text-foreground/15"
      />
      <div className="absolute inset-0 -z-1 bg-muted/10"></div>

      <PlaylistDetails playlist={playlist} />

      <Heading
        size={2}
        className="mt-auto mb-4 max-w-full overflow-hidden text-ellipsis text-inherit"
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
