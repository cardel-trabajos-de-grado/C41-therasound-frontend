import { EmotionType } from "./schemas/emotion";

const EMOTION_LABELS: Record<EmotionType, string> = {
  happy: "Feliz",
  sad: "Triste",
  calm: "Calmado",
  energetic: "Enérgico",
};

export function getEmotionLabel(emotion: EmotionType): string {
  return EMOTION_LABELS[emotion] || emotion;
}
