export interface IAuthResponse {
  user: User;
  userPreferences: UserPreferences;
}

export interface User {
  id: string;
  email: string;
  name: string;
  bornAt: Date;
}

export interface UserPreferences {
  id: string;
  likedSongs: any[];
  dislikedSongs: any[];
  dislikedGenres: string[];
  dislikedArtists: string[];
}
