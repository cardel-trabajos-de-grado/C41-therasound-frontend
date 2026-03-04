import { Emotion } from "../emotion";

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

export interface Artist {
  id: string;
  name: string;
}

export interface EmotionProbabilities {
  sad: number;
  happy: number;
  energetic: number;
  calm: number;
}
