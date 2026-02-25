export function formatDuration(durationMs: number): string {
  const totalSeconds = Math.floor(durationMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function formatTotalListeningTime(durationMs: number): string {
  if (durationMs === 0) {
    return "0";
  }

  const totalSeconds = Math.floor(durationMs / 1000);
  return `${Math.floor(totalSeconds / 3600)}`;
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
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // +1 to include the activation day

  return `${diffDays}`;
}
