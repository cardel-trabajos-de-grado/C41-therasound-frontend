import { Emotion } from "@/models/emotion";

export interface IPlaylistSummary {
  id: string;
  title?: string;
  initialEmotion: Emotion;
  targetEmotion: Emotion;
  songsCount: number;
  createdAt: string;
}
