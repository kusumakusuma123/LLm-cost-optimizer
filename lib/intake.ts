import { z } from "zod";
import { MODELS } from "./models";

export const MODEL_IDS: string[] = Object.values(MODELS).map((m) => m.id);

const share = z.number().min(0).max(1);
const count = z.number().int().positive();
const lineSchema = z.object({
  modelId: z.string().refine((id) => MODEL_IDS.includes(id)),
  requests: count,
  inputTokens: count,
  outputTokens: count,
  task: z.enum(["chat", "classification", "summarisation", "code", "rag", "agentic"]),
  quality: z.enum(["frontier", "good", "cheapest"]),
  prefixShare: share,
  batchShare: share,
  inferred: z.array(z.string()),
});
const intakeSchema = z.object({ lines: z.array(lineSchema).min(1).max(10) });

export type IntakeLine = z.infer<typeof lineSchema>;

export function parseIntake(text: string): IntakeLine[] | null {
  try {
    const result = intakeSchema.safeParse(JSON.parse(text));
    return result.success ? result.data.lines : null;
  } catch {
    return null;
  }
}