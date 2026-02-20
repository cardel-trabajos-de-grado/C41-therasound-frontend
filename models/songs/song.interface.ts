export interface ISong {
  id: string;
  spotifyId: string;
  title: string;
  artist: string;
  emotion: string;
  durationMs: number;
  spotifyUrl: string;
  genres: string[];
  imageUrl: string;
  releaseDate: string;
  audioFeatures: IAudioFeatures;
  emotionConfidence: number;
  emotionProbabilities: IEmotionProbabilities;
  reccobeatsId: string;
  likesCount: number;
}

export interface IAudioFeatures {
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

export interface IEmotionProbabilities {
  calm: number;
  energetic: number;
  happy: number;
  sad: number;
}
