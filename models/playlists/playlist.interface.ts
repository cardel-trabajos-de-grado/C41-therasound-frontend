import { Artist } from "../artists/artist.interface";
import { Emotion } from "../emotion/emotion";
import { EmotionProbabilities } from "../emotion/emotion-probalitites.interface";

export interface Playlist {
  id: string;
  userId: string;
  title: string;
  songs: PlaylistSong[];
  targetEmotion: Emotion;
  initialEmotion: Emotion;
  durationMs: number;
  createdAt: string;
}

export interface PlaylistSong {
  id: string;
  spotifyId: string;
  title: string;
  artists: Artist[];
  emotion: Emotion;
  emotionProbabilities: EmotionProbabilities;
  durationMs: number;
  spotifyUrl: string;
  genres: string[];
  imageUrl: string;
  releaseDate: string;
}

export interface GeneratePlaylistResponse {
  playlist: Playlist;
  sessionId: string;
}
