import { useEffect, useState } from "react";

export function useSpotifySDK(token: string | null) {
  const [player, setPlayer] = useState<Spotify.Player | null>(null);
  const [deviceId, setDeviceId] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!token) return;

    const script = document.createElement("script");
    script.src = "https://sdk.scdn.co/spotify-player.js";
    script.async = true;
    document.body.appendChild(script);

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
