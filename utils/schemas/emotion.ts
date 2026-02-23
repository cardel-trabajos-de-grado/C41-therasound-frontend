import { EMOTIONS } from "@/models/emotion";
import { z } from "zod";

export const EmotionSchema = z.enum(EMOTIONS);

export type EmotionType = z.infer<typeof EmotionSchema>;

export const EmotionProbabilitiesSchema = z.record(
  EmotionSchema,
  z.number().min(0).max(1)
);

export type EmotionProbabilitiesType = z.infer<typeof EmotionProbabilitiesSchema>;
