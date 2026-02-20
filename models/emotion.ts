export const EMOTIONS = ["happy", "sad", "energetic", "calm"] as const;

export type Emotion = (typeof EMOTIONS)[number];
