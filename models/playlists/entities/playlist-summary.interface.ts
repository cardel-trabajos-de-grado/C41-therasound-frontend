import { Emotion } from "@/models/emotion";

export interface IPlaylistSummary {
  id: string;
  title?: string;
  initialEmotion: Emotion;
  targetEmotion: Emotion;
  songCount: number;
  createdAt: string;
}
