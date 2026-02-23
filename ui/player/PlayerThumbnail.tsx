import { PlaylistType } from "@/utils/schemas/playlist";
import { EmbeddedSongType } from "@/utils/schemas/song";
import clsx from "clsx";
import Image from "next/image";
import { useEffect, useState } from "react";
import EmotionIcon from "../emotion/EmotionIcon";

export default function PlayerThumbnail({
  currentSong,
  currentPlaylist,
}: {
  currentSong: EmbeddedSongType | null;
  currentPlaylist: PlaylistType | null;
}) {
  const [isLoading, setIsLoading] = useState(true);

  // If imageUrl changed, reset loading state
  useEffect(() => {
    (() => setIsLoading(true))();
  }, [currentSong?.imageUrl]);

  if (!currentPlaylist && !currentSong) return null;

  if (!currentSong && currentPlaylist) {
    return (
      <EmotionIcon
        emotion={currentPlaylist.targetEmotion || "neutral"}
        className="h-32 w-32 text-foreground"
      />
    );
  }

  if (!currentSong) return null;

  return (
    <Image
      src={currentSong.imageUrl}
      alt={currentSong.title}
      width={320}
      height={320}
      className={clsx({
        "blur-sm": isLoading,
        "blur-0": !isLoading,
      })}
      onLoad={() => setIsLoading(false)}
    />
  );
}
