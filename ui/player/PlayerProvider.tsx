"use client";

import { useProgress, useSpotifySDK } from "@/ui/player/hooks";
import { PlaylistType } from "@/utils/schemas/playlist";
import { EmbeddedSongType } from "@/utils/schemas/song";
import { createContext, useContext, useEffect, useState } from "react";

export interface PlayerContextType {
  loading: boolean;
  spotifyToken: string | null;
  currentPlaylist: PlaylistType | null;
  currentSong: EmbeddedSongType | null;
  player: Spotify.Player | null;
  isReady: boolean;
  deviceId: string | null;
  isPlaying: boolean;
  position: number;
  playMode: "context" | "off";
  setPlayMode: React.Dispatch<React.SetStateAction<PlayerContextType["playMode"]>>;
  setCurrentPlaylist: React.Dispatch<React.SetStateAction<PlaylistType | null>>;
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export default function PlayerProvider({ children }: { children: React.ReactNode }) {
  const [spotifyToken, setSpotifyToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentPlaylist, setCurrentPlaylist] = useState<PlaylistType | null>(null);
  const [currentSong, setPlayingSong] = useState<EmbeddedSongType | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playMode, setPlayMode] = useState<PlayerContextType["playMode"]>("off");
  const [positionMs, setPositionMs] = useState(0);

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

    player.addListener("player_state_changed", (state) => {
      if (!state) return;

      const currentTrack = state.track_window.current_track;
      const isCurrentlyPlaying = !state.paused;
      const position = state.position;
      console.log("Player state changed:", {
        currentTrack,
        isCurrentlyPlaying,
        state,
      });

      setIsPlaying(isCurrentlyPlaying);
      setPositionMs(position);

      if (currentTrack) {
        const songInPlaylist = currentPlaylist?.songs.find(
          (s) =>
            s.spotifyId === currentTrack.linked_from?.id ||
            s.spotifyId === currentTrack.id
        );

        if (!songInPlaylist) {
          setPlayingSong(null);
          console.warn("Current track is not in the current playlist:", currentTrack);
          return;
        }

        setPlayingSong(songInPlaylist);
        return;
      }

      setPlayingSong(null);
    });

    return () => {
      player.removeListener("player_state_changed");
    };
  }, [player, currentPlaylist]);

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
