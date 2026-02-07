// lib/env.ts
import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_API_URL: z.url(),
  NEXT_PUBLIC_APP_URL: z.url(),
  JWT_SECRET: z.string().min(1),
});

export const env = envSchema.parse(process.env);
