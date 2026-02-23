import { EmotionType } from "@/utils/schemas/emotion";
import {
  BugIcon,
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
  emotion: EmotionType;
}

export default function EmotionIcon({ emotion, ...props }: EmotionIconProps) {
  const IconComponent = emotionIcons[emotion] || BugIcon; // Default to BugIcon if emotion type is not found

  return <IconComponent {...props} />;
}
