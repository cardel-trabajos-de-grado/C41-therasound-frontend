import { Artist } from "../artists/artist.interface";
import { Emotion } from "../emotion/emotion";
import { EmotionProbabilities } from "../emotion/emotion-probalitites.interface";

export interface Song {
  id: string;
  spotifyId: string;
  title: string;
  artists: Artist[];
  emotion: Emotion;
  durationMs: number;
  spotifyUrl: string;
  genres: string[];
  imageUrl: string;
  releaseDate: string;
  audioFeatures: AudioFeatures;
  emotionProbabilities: EmotionProbabilities;
  likesCount: number;
}

export interface AudioFeatures {
  acousticness: number;
  danceability: number;
  energy: number;
  instrumentalness: number;
  liveness: number;
  loudness: number;
  speechiness: number;
  tempo: number;
  valence: number;
}
