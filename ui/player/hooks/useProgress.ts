import { useEffect, useState } from "react";

export function useProgress(isPlaying: boolean, positionMs: number) {
  const [position, setPosition] = useState(positionMs);

  // Sincronizar cuando llega una posición real desde el estado del player
  useEffect(() => {
    setPosition(positionMs);
  }, [positionMs]);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => setPosition((prev) => prev + 1000), 1000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return position;
}
