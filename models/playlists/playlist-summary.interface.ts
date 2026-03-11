import { Emotion } from "@/models/emotion/emotion";

export interface IPlaylistSummary {
  id: string;
  title: string;
  initialEmotion: Emotion;
  targetEmotion: Emotion;
  durationMs: number;
  songCount: number;
  createdAt: string;
}
