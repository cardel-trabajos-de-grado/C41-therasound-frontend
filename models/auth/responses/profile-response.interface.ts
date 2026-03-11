import { IPlaylistSummary } from "@/models/playlists";
import { IUser, IUserPreferences, IUserStatistics } from "@/models/users/entities";

export interface IProfileResponse {
  user: IUser;
  preferences: IUserPreferences;
  statistics: IUserStatistics;
  recentPlaylists: IPlaylistSummary[];
}
