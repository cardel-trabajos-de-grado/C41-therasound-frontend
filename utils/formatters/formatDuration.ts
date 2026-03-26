export function formatDuration(durationMs: number, showTimeLabels = true): string {
  const totalSeconds = Math.floor(durationMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  if (showTimeLabels) {
    return `${minutes}m ${seconds.toString().padStart(2, "0")}s`;
  }

  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function formatTotalListeningTime(durationMs: number): string {
  if (durationMs === 0) {
    return "0";
  }
  const totalSeconds = Math.floor(durationMs / 1000);

  if (totalSeconds < 3600) {
    const minutes = Math.ceil(totalSeconds / 60);
    return `${minutes}m`;
  }
  return `${Math.ceil(totalSeconds / 3600)}h`;
}

export function formatListeningStreak(
  lastListeningDate: string | null,
  streakActivationDate: string | null
): string {
  if (!lastListeningDate || !streakActivationDate) return "0";

  const now = new Date();
  const lastDate = new Date(lastListeningDate);
  const activationDate = new Date(streakActivationDate);

  // Si hace más de 1 día que no escucha, streak roto
  const daysSinceLast = Math.floor(
    (now.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24)
  );
  if (daysSinceLast > 1) return "0";

  // Días desde que empezó el streak actual
  const diffDays = Math.ceil(
    (lastDate.getTime() - activationDate.getTime()) / (1000 * 60 * 60 * 24)
  );

  return `${diffDays + 1}`; // +1 porque el día 1 es el primer día de escucha
}
