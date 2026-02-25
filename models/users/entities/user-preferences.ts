import { ISong } from "@/models/songs/song.interface";

export interface IUserPreferences {
  id: string;
  userId: string;
  likedSongs: ISong[];
  dislikedSongs: ISong[];
  likedGenres: string[];
  dislikedGenres: string[];
  likedArtists: string[];
  dislikedArtists: string[];
}
