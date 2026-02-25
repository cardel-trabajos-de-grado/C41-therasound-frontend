export interface IUserStatistics {
  id: string;
  userId: string;
  totalPlaylists: number;
  totalListeningTime: number;
  lastListeningDate: string | null;
  streakActivationDate: string | null;
}
