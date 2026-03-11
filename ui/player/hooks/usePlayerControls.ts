import { useToast } from "@/ui/feedback";
import { usePlayer } from "../PlayerProvider";

export function usePlayerControls() {
  const toast = useToast();

  const redirectToSpotifyAuth = () => {
    window.location.assign("/api/spotify/auth");
  };

  const {
    currentSong,
    currentPlaylist,
    playMode,
    player,
    isReady,
    deviceId,
    setPlayMode,
  } = usePlayer();

  const playSong = (songID: string) => {
    const songIndex = currentPlaylist!.songs.findIndex((s) => s.id === songID);
    if (songIndex === -1) {
      console.warn("Song not found in current playlist:", songID);
      return;
    }
    startPlayback(songIndex);
  };

  const togglePlay = () => {
    if (!player || !isReady) return;

    if (!currentSong) return startPlayback();

    player.togglePlay();
  };

  const playNext = () => {
    if (!player || !isReady) return;
    player.nextTrack();
  };

  const playPrevious = () => {
    if (!player || !isReady) return;
    player.previousTrack();
  };

  const startPlayback = async (offset: number = 0) => {
    if (!deviceId || !currentPlaylist) return;

    const track_uris = currentPlaylist.songs.map((s) => `spotify:track:${s.spotifyId}`);

    const response = await fetch(`/api/spotify/player/play`, {
      method: "PUT",
      body: JSON.stringify({
        uris: track_uris,
        device_id: deviceId,
        offset: { position: offset },
      }),
    });

    if (!response.ok) {
      console.error("Failed to start playback:", response.statusText);
      if (response.status === 401) {
        toast.error("Spotify session expired. Redirecting to Spotify login...");
        redirectToSpotifyAuth();
        return;
      }

      toast.error("Failed to start playback");
    }
  };

  const toggleLoop = async () => {
    if (!player || !isReady) return;

    const newMode = playMode === "off" ? "context" : "off";

    const response = await fetch(`/api/spotify/player/repeat?state=${newMode}`, {
      method: "PUT",
    });

    if (!response.ok) {
      console.error("Failed to toggle loop mode:", response.statusText);
      if (response.status === 401) {
        toast.error("Spotify session expired. Redirecting to Spotify login...");
        redirectToSpotifyAuth();
        return;
      }

      toast.error("Failed to toggle loop mode");
      return;
    }

    setPlayMode(newMode);
  };

  const canPlayNext =
    !!currentPlaylist &&
    !!currentSong &&
    currentPlaylist.songs.findIndex((s) => s.id === currentSong.id) !==
      currentPlaylist.songs.length - 1;

  const canPlayPrevious =
    !!currentPlaylist &&
    !!currentSong &&
    currentPlaylist.songs.findIndex((s) => s.id === currentSong.id) !== 0;

  return {
    canPlayNext,
    canPlayPrevious,
    startPlayback,
    playSong,
    togglePlay,
    playNext,
    playPrevious,
    toggleLoop,
  };
}
