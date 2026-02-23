import { getEmotionLabel } from "@/utils/emotionLabel";
import { EmotionType } from "@/utils/schemas/emotion";
import clsx from "clsx";
import EmotionIcon from "./EmotionIcon";

interface EmotionBadgeProps {
  emotion: EmotionType;
  size?: "sm" | "md" | "lg";
  showIcon?: boolean;
  showLabel?: boolean;
}

export default function EmotionBadge({
  emotion,
  size = "md",
  showLabel = true,
  showIcon = true,
}: EmotionBadgeProps) {
  const emotionStyles: Record<EmotionType, string> = {
    happy: "bg-emotion-happy/15 border-emotion-happy/30 text-emotion-happy",
    sad: "bg-emotion-sad/15 border-emotion-sad/30 text-emotion-sad",
    calm: "bg-emotion-calm/15 border-emotion-calm/30 text-emotion-calm",
    energetic:
      "bg-emotion-energetic/15 border-emotion-energetic/30 text-emotion-energetic",
  };

  const badgeSizes: Record<string, string> = {
    sm: "text-xs px-1.5 py-0.5",
    md: "text-xs px-2 py-1",
    lg: "text-sm px-3 py-1.5",
  };

  return (
    <span
      className={clsx(
        "inline-flex items-center gap-2 rounded-full font-medium",
        emotionStyles[emotion],
        badgeSizes[size]
      )}
    >
      {showIcon && <EmotionIcon emotion={emotion} />}
      {showLabel && getEmotionLabel(emotion)}
    </span>
  );
}
