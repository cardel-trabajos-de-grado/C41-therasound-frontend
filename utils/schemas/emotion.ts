import { EMOTIONS } from "@/models/emotion";
import { z } from "zod";

export const EmotionSchema = z.enum(EMOTIONS);

export type EmotionType = z.infer<typeof EmotionSchema>;
