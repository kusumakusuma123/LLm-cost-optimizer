import { z } from "zod";
import { optimise, type Line } from "./engine";
import { MODELS } from "./models";

const count = z.number().min(0).max(1e9);
const share = z.number().min(0).max(1);
const schema = z.array(z.object({
  modelId: z.string().refine((id) => MODELS.some((m) => m.id === id)),
  requests: count, inputTokens: count, outputTokens: count,
  task: z.enum(["chat", "classification", "summarisation", "code", "rag", "agentic"]),
  quality: z.enum(["frontier", "good", "cheapest"]),
  prefixShare: share, batchShare: share,
})).min(1).max(10);

/** The link holds only workload numbers: no email, company name or description. */
export function decode(value: unknown): Line[] | null {
  if (typeof value !== "string" || value.length > 4000) return null;
  try {
    return schema.parse(JSON.parse(value));
  } catch {
    return null;
  }
}

export const sharePath = (lines: Line[]) => `/r?${new URLSearchParams({ d: JSON.stringify(lines) })}`;

export function totals(lines: Line[]) {
  const results = lines.map(optimise);
  const current = results.reduce((sum, r) => sum + r.current, 0);
  const optimised = results.reduce((sum, r) => sum + r.optimised, 0);
  return { results, current, optimised, annual: (current - optimised) * 12 };
}

export const usd = (n: number) =>
  `$${n.toLocaleString("en-US", { maximumFractionDigits: n < 100 ? 2 : 0 })}`;
