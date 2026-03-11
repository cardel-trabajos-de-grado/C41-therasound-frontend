import { Emotion } from "@/models/emotion/emotion";

const EMOTION_LABELS: Record<Emotion, string> = {
  happy: "Feliz",
  sad: "Triste",
  calm: "Calmado",
  energetic: "Enérgico",
};

export function getEmotionLabel(emotion: Emotion): string {
  return EMOTION_LABELS[emotion] || emotion;
}
