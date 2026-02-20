import { Emotion } from "@/models/emotion";
import { EmotionType } from "@/utils/schemas/emotion";
import {
  CloudIcon,
  LeafIcon,
  LucideIcon,
  LucideProps,
  SunIcon,
  ZapIcon,
} from "lucide-react";

const emotionIcons: Record<EmotionType, LucideIcon> = {
  happy: SunIcon,
  sad: CloudIcon,
  calm: LeafIcon,
  energetic: ZapIcon,
};

export interface EmotionIconProps extends LucideProps {
  emotion: Emotion;
}

export default function EmotionIcon({ emotion, ...props }: EmotionIconProps) {
  const IconComponent = emotionIcons[emotion];

  return <IconComponent {...props} />;
}
