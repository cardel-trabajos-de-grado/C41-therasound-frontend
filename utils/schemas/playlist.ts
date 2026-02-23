import z from "zod";
import { EmotionSchema } from "./emotion";
import { EmbeddedSongSchema } from "./song";

export const PlaylistSchema = z.object({
  id: z.string().min(1, "ID is required"),
  title: z.string().min(1, "Title is required").optional(),
  initialEmotion: EmotionSchema,
  targetEmotion: EmotionSchema,
  songs: z.array(EmbeddedSongSchema).min(1, "At least one song is required"),
  durationMs: z.number().positive("Total duration must be a positive number"),
  createdAt: z.string().min(1, "Creation date is required"),
});

export type PlaylistType = z.infer<typeof PlaylistSchema>;

export const PlayListSummarySchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1).optional(),
  initialEmotion: EmotionSchema,
  targetEmotion: EmotionSchema,
  durationMs: z.number(),
  songCount: z.number(),
  createdAt: z.string(),
});

export type PlaylistSummaryType = z.infer<typeof PlayListSummarySchema>;
