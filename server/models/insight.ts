import { z } from "zod";

export const Insight = z.object({
  id: z.number().int().min(0),
  brand: z.number().int().min(0),
  createdAt: z.date(),
  text: z.string(),
});

export type Insight = z.infer<typeof Insight>;

export const CreateInsightInput = z.object({
  brand: z.number().int().min(0),
  text: z.string().trim(),
});

export type CreateInsightInput = z.infer<typeof CreateInsightInput>;

export const InsightId = z.coerce.number().int().min(0);
