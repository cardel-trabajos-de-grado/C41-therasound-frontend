"use client";

import { Playlist } from "@/models/playlists";
import EmotionIcon from "@/ui/emotion/EmotionIcon";
import { Modal, ModalBody } from "@/ui/feedback";
import { Heading } from "@/ui/typography";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  playlist: Playlist;
}

const EMOTION_LABELS: Record<string, string> = {
  happy: "Feliz",
  sad: "Triste",
  calm: "Calmado",
  energetic: "Energético",
};

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  const entry = payload[0];

  return (
    <div className="rounded-lg border border-border bg-card p-3 shadow-lg">
      <p className="mb-1 truncate text-xs font-medium text-muted-foreground">{label}</p>
      <div className="flex items-center gap-1.5 text-sm">
        <EmotionIcon
          emotion={entry.dataKey}
          className="h-3.5 w-3.5"
          style={{ color: entry.color }}
        />
        <span style={{ color: entry.color }}>{EMOTION_LABELS[entry.dataKey]}:</span>
        <span className="font-medium">{entry.value.toFixed(1)}%</span>
      </div>
    </div>
  );
}

export function PlaylistCharts({ playlist, isOpen, onClose }: Props) {
  const { initialEmotion, targetEmotion } = playlist;
  const isSameEmotion = initialEmotion === targetEmotion;

  const chartData = playlist.songs.map((s, i) => ({
    name: s.title,
    [targetEmotion]: +(s.emotionProbabilities[targetEmotion] * 100).toFixed(1),
    ...(isSameEmotion
      ? {}
      : {
          [initialEmotion]: +(s.emotionProbabilities[initialEmotion] * 100).toFixed(1),
        }),
  }));

  const dominantStart = EMOTION_LABELS[initialEmotion];
  const dominantEnd = EMOTION_LABELS[targetEmotion];

  const allValues = Object.values(chartData).flatMap(
    (d) => Object.values(d).filter((v) => typeof v === "number") as number[]
  );
  const minVal = Math.floor(Math.min(...allValues) - 5);
  const maxVal = Math.ceil(Math.max(...allValues) + 5);

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xl">
      <ModalBody>
        <Heading level={2} size={4} className="mb-2 text-center">
          Arco Emocional
        </Heading>

        <p className="mb-2 text-center text-sm text-muted-foreground">
          {isSameEmotion ? (
            <>
              Esta playlist mantiene un estado{" "}
              <span className="font-medium text-foreground">{dominantEnd}</span> a lo
              largo de toda la sesión.
            </>
          ) : (
            <>
              Esta playlist te lleva de un estado{" "}
              <span className="font-medium text-foreground">{dominantStart}</span> hacia
              un estado <span className="font-medium text-foreground">{dominantEnd}</span>
              .<br />
              Observa cómo la emoción objetivo gana peso a medida que avanza la sesión.
            </>
          )}
        </p>

        {/* Emotion arc indicators */}
        {!isSameEmotion && (
          <div className="my-6 flex items-center justify-center gap-3 text-sm">
            <div className="flex items-center gap-1.5">
              <EmotionIcon
                emotion={initialEmotion}
                className="h-4 w-4"
                style={{ color: "var(--emotion-" + initialEmotion + ")" }}
              />
              <span style={{ color: "var(--emotion-" + initialEmotion + ")" }}>
                {dominantStart}
              </span>
            </div>
            <span className="text-muted-foreground">→</span>
            <div className="flex items-center gap-1.5">
              <EmotionIcon
                emotion={targetEmotion}
                className="h-4 w-4"
                style={{ color: "var(--emotion-" + targetEmotion + ")" }}
              />
              <span style={{ color: "var(--emotion-" + targetEmotion + ")" }}>
                {dominantEnd}
              </span>
            </div>
          </div>
        )}

        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={chartData} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
            <defs>
              <linearGradient
                id={`gradient-${targetEmotion}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor={`var(--emotion-${targetEmotion})`}
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor={`var(--emotion-${targetEmotion})`}
                  stopOpacity={0.05}
                />
              </linearGradient>
              {!isSameEmotion && (
                <linearGradient
                  id={`gradient-${initialEmotion}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor={`var(--emotion-${initialEmotion})`}
                    stopOpacity={0.2}
                  />
                  <stop
                    offset="95%"
                    stopColor={`var(--emotion-${initialEmotion})`}
                    stopOpacity={0.02}
                  />
                </linearGradient>
              )}
            </defs>

            <XAxis
              dataKey="name"
              tick={{ fontSize: 11 }}
              tickFormatter={(_, i) => `${i + 1}`}
              label={{
                value: "Canción",
                position: "insideBottom",
                offset: -4,
                fontSize: 12,
              }}
            />
            <YAxis
              width={40}
              tick={{ fontSize: 11 }}
              tickFormatter={(v) => `${v}%`}
              domain={[minVal, maxVal]}
            />
            <Tooltip content={<CustomTooltip />} />

            {/* Initial emotion fading out (behind) */}
            {!isSameEmotion && (
              <Area
                type="monotone"
                dataKey={initialEmotion}
                stroke={`var(--emotion-${initialEmotion})`}
                strokeWidth={2}
                strokeOpacity={0.5}
                fill={`url(#gradient-${initialEmotion})`}
                dot={false}
              />
            )}

            {/* Target emotion growing (front) */}
            <Area
              type="monotone"
              dataKey={targetEmotion}
              stroke={`var(--emotion-${targetEmotion})`}
              strokeWidth={3}
              fill={`url(#gradient-${targetEmotion})`}
              dot={{ r: 3, fill: `var(--emotion-${targetEmotion})` }}
              activeDot={{ r: 5 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </ModalBody>
    </Modal>
  );
}
