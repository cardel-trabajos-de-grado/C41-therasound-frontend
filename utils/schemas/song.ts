import z from "zod";
import { EmotionProbabilitiesSchema, EmotionSchema } from "./emotion";

export const EmbeddedSongSchema = z.object({
  id: z.string().min(1, "ID is required"),
  spotifyId: z.string().min(1, "Spotify ID is required"),
  title: z.string().min(1, "Song title is required"),
  artist: z.string().min(1, "Artist is required"),
  emotion: EmotionSchema,
  emotionProbabilities: EmotionProbabilitiesSchema,
  durationMs: z.number().positive("Duration must be a positive number"),
  spotifyUrl: z.url("Spotify URL must be valid"),
  genres: z.array(z.string()),
  imageUrl: z.url("Image URL must be valid"),
  releaseDate: z.string().min(1, "Release date is required"),
});

export type EmbeddedSongType = z.infer<typeof EmbeddedSongSchema>;
