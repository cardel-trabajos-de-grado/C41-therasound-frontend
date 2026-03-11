"use client";

import { Emotion } from "@/models/emotion/emotion";
import { EmotionProbabilities } from "@/models/emotion/emotion-probalitites.interface";
import EmotionIcon from "@/ui/emotion/EmotionIcon";
import { cn } from "@/utils/cn";
import { getEmotionLabel } from "@/utils/emotionLabel";
import { PolarAngleAxis, PolarGrid, Radar, RadarChart } from "recharts";

interface EmotionProbabilitiesChartProps {
  probabilities: EmotionProbabilities;
  dominantEmotion: Emotion;
  className?: string;
}

interface CustomAngleTickProps {
  x?: number | string;
  y?: number | string;
  payload?: {
    value?: string;
  };
}

const emotions: Emotion[] = ["happy", "sad", "energetic", "calm"];

const CHART_WIDTH = 240;
const CHART_HEIGHT = 240;
const MARGIN = { top: 16, right: 0, bottom: 16, left: 0 };
const CENTER_X = CHART_WIDTH / 2;
const CENTER_Y = CHART_HEIGHT / 2;

function isEmotion(value: string): value is Emotion {
  return emotions.includes(value as Emotion);
}

// Custom tick component for angle axis with icons
function CustomAngleTick({ x, y, payload }: CustomAngleTickProps) {
  const nx = typeof x === "number" ? x : Number(x);
  const ny = typeof y === "number" ? y : Number(y);

  if (!payload?.value || !isEmotion(payload.value)) return null;

  const emotion = payload.value;
  const iconSize = 18;
  const iconOffset = 12;

  const dx = nx - CENTER_X;
  const dy = ny - CENTER_Y;
  const distance = Math.sqrt(dx * dx + dy * dy) || 1;
  const ndx = dx / distance;
  const ndy = dy / distance;

  const iconX = nx + ndx * iconOffset - iconSize / 2;
  const iconY = ny + ndy * iconOffset - iconSize / 2;

  return (
    <g>
      <g transform={`translate(${iconX}, ${iconY})`}>
        <EmotionIcon
          emotion={emotion}
          width={iconSize}
          height={iconSize}
          stroke={`var(--emotion-${emotion})`}
        />
      </g>
    </g>
  );
}

export function EmotionProbabilitiesChart({
  probabilities,
  dominantEmotion,
  className,
}: EmotionProbabilitiesChartProps) {
  // Transform data for RadarChart
  const chartData = Object.entries(probabilities).map(([emotion, probability]) => ({
    emotion,
    value: probability * 100,
    fullMark: 100,
  }));

  return (
    <div className={cn("flex items-center justify-center", className)}>
      <RadarChart
        width={CHART_WIDTH}
        height={CHART_HEIGHT}
        cx={CENTER_X}
        cy={CENTER_Y}
        outerRadius={80}
        data={chartData}
        margin={MARGIN}
      >
        <PolarGrid
          stroke="var(--muted-foreground)"
          strokeOpacity={0.2}
          radialLines={false}
        />
        <PolarAngleAxis
          dataKey="emotion"
          tick={(props) => <CustomAngleTick {...props} />}
          tickLine={false}
          axisLine={false}
        />
        <Radar
          name="Probabilidad"
          dataKey="value"
          stroke={`var(--emotion-${dominantEmotion})`}
          fill={`var(--emotion-${dominantEmotion})`}
          fillOpacity={0.3}
          strokeWidth={2}
          dot={{
            r: 4,
            fill: `var(--emotion-${dominantEmotion})`,
            strokeWidth: 0,
          }}
        />
      </RadarChart>

      {/* Legend */}
      <div className="mt-4 flex flex-col justify-center gap-3">
        {Object.entries(probabilities).map(([emotion, probability]) => {
          return (
            <div
              key={emotion}
              className={cn("flex items-center gap-1.5 rounded-full px-2 py-1 text-xs", {
                "border border-border bg-secondary/80": emotion === dominantEmotion,
                "opacity-60": emotion !== dominantEmotion,
              })}
            >
              <EmotionIcon
                emotion={emotion as Emotion}
                className="h-3 w-3"
                style={{ color: `var(--emotion-${emotion})` }}
              />
              <span className="text-muted-foreground">
                {getEmotionLabel(emotion as Emotion)}
              </span>
              <span
                className="font-semibold"
                style={{ color: `var(--emotion-${emotion})` }}
              >
                {(probability * 100).toFixed(1)}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
