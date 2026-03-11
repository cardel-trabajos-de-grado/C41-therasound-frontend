export interface IUserStatistics {
  id: string;
  userId: string;
  totalPlaylists: number;
  totalSongsListened: number;
  totalListeningTimeMs: number;
  lastListeningDate: string | null;
  streakActivationDate: string | null;
}
