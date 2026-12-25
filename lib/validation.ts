import { z } from "zod";

export const generateRequestSchema = z.object({
  tool: z.enum([
    "ideas", "video-prompt", "captions", "hashtags", "script",
    "thumbnail", "trend", "analyze",
  ]),
  input: z.record(z.string(), z.union([z.string().max(4000), z.number(), z.boolean()])).default({}),
  seed: z.number().int().min(0).max(100000).optional(),
});

export type GenerateRequest = z.infer<typeof generateRequestSchema>;
