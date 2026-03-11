import { getEmotionLabel } from "@/utils/emotionLabel";
import { EmotionType } from "@/utils/schemas/emotion";
import { Badge, BadgeProps } from "../typography/Badge";
import EmotionIcon from "./EmotionIcon";

interface EmotionBadgeProps extends Omit<BadgeProps, "variant" | "children"> {
  emotion: EmotionType;
  showLabel?: boolean;
  showIcon?: boolean;
}

export default function EmotionBadge({
  emotion,
  showLabel = true,
  showIcon = true,
  ...props
}: EmotionBadgeProps) {
  return (
    <Badge variant={emotion} {...props}>
      {showIcon && <EmotionIcon emotion={emotion} />}
      {showLabel && getEmotionLabel(emotion)}
    </Badge>
  );
}
