import { formatDuration } from "@/utils/formatters/formatDuration";
import {
  HeartIcon,
  HeartMinusIcon,
  PauseIcon,
  PlayIcon,
  RepeatIcon,
  SkipBackIcon,
  SkipForwardIcon,
  Volume2Icon,
} from "lucide-react";
import { useState } from "react";
import { useToast } from "../feedback";
import { usePreferences } from "../preferences";
import { SongDislikeReasonModal } from "./components/DislikeModal";
import { usePlayerControls } from "./hooks";
import PlayerButton from "./PlayerButton";
import { usePlayer } from "./PlayerProvider";

export default function PlayerControls() {
  const toast = useToast();

  const { currentSong, currentPlaylist, isPlaying, position, playMode } = usePlayer();
  const { canPlayNext, canPlayPrevious, togglePlay, toggleLoop, playNext, playPrevious } =
    usePlayerControls();

  const { likes, dislikes, togglePreference } = usePreferences();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleLikedSong = async (songId: string) => {
    try {
      await togglePreference("songs", "likes", songId);

      toast.success(
        likes.songs.some((song) => song.id === songId)
          ? "Canción eliminada de tus favoritos."
          : "Canción añadida a tus favoritos."
      );
    } catch (error) {
      console.error("Error updating like status:", error);
      toast.error(
        "Error al actualizar el estado de me gusta. Por favor, inténtalo de nuevo."
      );
    }
  };

  return (
    <>
      <div className="flex flex-col gap-2 rounded-b-4xl border border-border bg-secondary p-8">
        <div className="flex items-center gap-4">
          <span>{formatDuration(position || 0, false)}</span>
          <div className="h-1 w-full rounded-full bg-muted-foreground">
            <div
              className="h-1 rounded-full bg-primary"
              style={{
                width: `${(position / (currentSong?.durationMs || 1)) * 100}%`,
              }}
            ></div>
          </div>
          <span>{formatDuration(currentSong?.durationMs || 0, false)}</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex gap-4">
            <PlayerButton
              Icon={HeartIcon}
              disabled={!currentSong}
              active={likes.songs.some((song) => song.id === currentSong?.id)}
              onClick={() => currentSong && toggleLikedSong(currentSong.id)}
            />
            <PlayerButton
              Icon={HeartMinusIcon}
              disabled={!currentSong}
              active={dislikes.songs.some((song) => song.id === currentSong?.id)}
              onClick={() => currentSong && setIsModalOpen(true)}
            />
          </div>
          <div className="flex justify-center gap-4">
            <PlayerButton
              Icon={SkipBackIcon}
              disabled={!canPlayPrevious}
              onClick={playPrevious}
            />
            <PlayerButton
              Icon={isPlaying ? PauseIcon : PlayIcon}
              fill
              disabled={!currentPlaylist && !currentSong}
              onClick={togglePlay}
            />
            <PlayerButton
              Icon={SkipForwardIcon}
              disabled={!canPlayNext}
              onClick={playNext}
            />
          </div>
          <div className="flex gap-4">
            <PlayerButton
              Icon={RepeatIcon}
              disabled={!currentPlaylist || !isPlaying}
              onClick={toggleLoop}
              className={playMode === "off" ? "opacity-50" : ""}
            />
            <PlayerButton Icon={Volume2Icon} disabled={!currentSong} />
          </div>
        </div>
      </div>

      {currentSong && (
        <SongDislikeReasonModal
          currentSong={currentSong}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  );
}
