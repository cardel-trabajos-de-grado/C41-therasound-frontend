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
  if (!lastListeningDate || !streakActivationDate) {
    return "0";
  }

  const lastDate = new Date(lastListeningDate);
  const activationDate = new Date(streakActivationDate);

  const diffTime = Math.abs(lastDate.getTime() - activationDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return `${diffDays}`;
}
