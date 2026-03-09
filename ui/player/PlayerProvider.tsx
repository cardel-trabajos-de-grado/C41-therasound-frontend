"use client";

import { Playlist, PlaylistSong } from "@/models/playlists";
import { useProgress, useSpotifySDK } from "@/ui/player/hooks";
import { useSearchParams } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState } from "react";

export interface PlayerContextType {
  loading: boolean;
  spotifyToken: string | null;
  currentPlaylist: Playlist | null;
  currentSong: PlaylistSong | null;
  player: Spotify.Player | null;
  isReady: boolean;
  deviceId: string | null;
  isPlaying: boolean;
  position: number;
  playMode: "context" | "off";
  sessionId?: string;
  setPlayMode: React.Dispatch<React.SetStateAction<PlayerContextType["playMode"]>>;
  setCurrentPlaylist: React.Dispatch<React.SetStateAction<Playlist | null>>;
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export default function PlayerProvider({ children }: { children: React.ReactNode }) {
  const searchParams = useSearchParams();

  const [spotifyToken, setSpotifyToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentPlaylist, setCurrentPlaylist] = useState<Playlist | null>(null);
  const [currentSong, setPlayingSong] = useState<PlaylistSong | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playMode, setPlayMode] = useState<PlayerContextType["playMode"]>("off");
  const [positionMs, setPositionMs] = useState(0);
  const sessionId = searchParams.get("sessionId") ?? undefined;

  const lastPositionRef = useRef(0);
  const { player, isReady, deviceId } = useSpotifySDK(spotifyToken);
  const position = useProgress(isPlaying, positionMs);

  useEffect(() => {
    async function fetchSpotifyToken() {
      try {
        const response = await fetch("/api/spotify/session");
        if (!response.ok) {
          throw new Error(`Failed to fetch Spotify token: ${response.statusText}`);
        }
        const data = await response.json();
        setSpotifyToken(data.access_token);
      } catch (error) {
        console.error("Error fetching Spotify token:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchSpotifyToken();
  }, []);

  useEffect(() => {
    if (!player) return;

    const handleSongChange = async (trackId: string, completionRate: number) => {
      if (completionRate <= 0) return; // Si no se ha completado al menos el 10%, no lo contamos como cambio de canción

      try {
        const response = await fetch("/api/statistics/listened-song", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ songId: trackId, completionRate }),
        });

        if (!response.ok) {
          throw new Error(`Failed to log listened song: ${response.statusText}`);
        }
      } catch (error: unknown) {
        console.error("Error logging listened song:", error);
      }
    };

    player.addListener("player_state_changed", (state) => {
      if (!state) return;

      const currentTrack = state.track_window.current_track;
      setIsPlaying(!state.paused);
      setPositionMs(state.position);

      if (!currentTrack) {
        setPlayingSong(null);
        return;
      }

      const songInPlaylist = currentPlaylist?.songs.find(
        (s) =>
          s.spotifyId === currentTrack.linked_from?.id || s.spotifyId === currentTrack.id
      );

      if (!songInPlaylist) {
        setPlayingSong(null);
        return;
      }

      setPlayingSong((prev) => {
        if (prev && songInPlaylist.id !== prev.id) {
          // Canción cambió — usar última posición guardada
          const completionRate = lastPositionRef.current / prev.durationMs;
          handleSongChange(prev.id, completionRate);
        }
        // Actualizar posición aquí, dentro del setter
        lastPositionRef.current = state.position;
        return songInPlaylist;
      });
    });

    return () => player.removeListener("player_state_changed");
  }, [player, currentPlaylist]);

  useEffect(() => {
    if (currentPlaylist) {
      setPlayingSong(currentPlaylist.songs[0] || null);
    }
  }, [currentPlaylist]);

  return (
    <PlayerContext.Provider
      value={{
        loading,
        spotifyToken,
        currentPlaylist,
        currentSong,
        isPlaying,
        playMode,
        position,
        player,
        isReady,
        deviceId,
        sessionId,
        setPlayMode,
        setCurrentPlaylist,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error("usePlayer must be used within a PlayerProvider");
  }
  return context;
}
