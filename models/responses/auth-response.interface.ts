import { PlaylistSummaryType } from "@/utils/schemas/playlist";
import { ISong } from "../songs/song.interface";

export interface IAuthResponse {
  user: IUser;
  userPreferences: IUserPreferences;
  recentPlaylists: PlaylistSummaryType[];
}

export interface IUser {
  id: string;
  email: string;
  name: string;
  bornAt: Date;
}

export interface IUserPreferences {
  id: string;
  likedSongs: ISong[];
  dislikedSongs: ISong[];
  likedGenres: string[];
  dislikedGenres: string[];
  likedArtists: string[];
  dislikedArtists: string[];
}
