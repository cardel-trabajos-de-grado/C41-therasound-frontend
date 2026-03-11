import { useEffect, useState } from "react";

export function useSpotifySDK(token: string | null) {
  const [player, setPlayer] = useState<Spotify.Player | null>(null);
  const [deviceId, setDeviceId] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!token) return;

    const redirectToSpotifyAuth = () => {
      window.location.assign("/api/spotify/auth");
    };

    const script = document.createElement("script");
    script.src = "https://sdk.scdn.co/spotify-player.js";
    script.async = true;
    document.body.appendChild(script);

    fetch("https://api.spotify.com/v1/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (res.status === 401) {
          redirectToSpotifyAuth();
          return null;
        }

        return res.json();
      })
      .then((data) => {
        if (data) {
          console.log("Spotify profile:", data);
        }
      })
      .catch((error) => console.error("Error fetching Spotify profile:", error));

    window.onSpotifyWebPlaybackSDKReady = () => {
      const p = new window.Spotify.Player({
        name: "TheraSound Player",
        getOAuthToken: (cb) => cb(token),
        volume: 0.5,
      });

      setPlayer(p);
      p.addListener("ready", ({ device_id }) => {
        setDeviceId(device_id);
        setIsReady(true);
      });
      p.addListener("not_ready", () => setIsReady(false));
      p.addListener("account_error", (e) => {
        console.error("Spotify Account Error:", e);
        redirectToSpotifyAuth();
      });
      p.addListener("authentication_error", (e) => {
        console.error("Spotify Authentication Error:", e);
        redirectToSpotifyAuth();
      });
      p.connect();
    };

    return () => {
      player?.disconnect();
      document.body.removeChild(script);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  return { player, deviceId, isReady };
}
