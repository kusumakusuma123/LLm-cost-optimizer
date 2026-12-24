// USD per 1M tokens. Sources: PRICING_SOURCES.md
export type Tier = 1 | 2 | 3; // small, mid, frontier

export interface Price {
  input: number;
  output: number;
  cacheRead?: number;
  cacheWrite?: number;
  batchInput?: number;
  batchOutput?: number;
}

export interface Model extends Price {
  id: string;
  provider: string;
  tier: Tier;
  long?: Price & { over: number };
}

// [id, provider, tier, input, output, cacheRead, cacheWrite, batchInput, batchOutput]
type Row = [string, string, Tier, number, number, number?, number?, number?, number?];

const rows: Row[] = [
  ["claude-fable-5-2", "Anthropic", 3, 8, 40, 0.2, 10, 4, 20],
  ["claude-opus-5-6", "Anthropic", 3, 4, 20, 0.2, 5, 2, 10],
  ["claude-sonnet-5-6", "Anthropic", 2, 2, 10, 0.1, 2.5, 1, 5],
  ["claude-haiku-5-5", "Anthropic", 1, 0.1, 0.5, 0.01, 0.125, 0.05, 0.25],
  ["gpt-6.3-astra", "OpenAI", 3, 8, 40, 0.4, 10, 4, 20],
  ["gpt-6.2-sol", "OpenAI", 3, 2, 10, 0.1, 2.5, 1, 5],
  ["gpt-6.1-terra", "OpenAI", 2, 1, 5, 0.05, 1.25, 0.5, 2.5],
  ["gpt-6-luna", "OpenAI", 1, 0.1, 0.5, 0.01, 0.125, 0.05, 0.25],
  ["gemini-4-carbon", "Google", 3, 4, 20, 0.2, undefined, 2, 10],
  ["gemini-4-hydrogen", "Google", 2, 1.5, 7.5, 0.075, undefined, 0.75, 3.75],
  ["gemini-3.5-flash-lite", "Google", 1, 0.3, 2.5, 0.03, undefined, 0.15, 1.25],
  ["mistral-large-4", "Mistral", 3, 0.7, 2.1, 0.07, undefined, 0.35, 1.05],
  ["mistral-5-flash", "Mistral", 2, 0.21, 0.6, 0.025, undefined, 0.105, 0.3],
  ["mistral-5-nano", "Mistral", 1, 0.105, 0.3, 0.0125, undefined, 0.0525, 0.15],
  ["deepseek-v4-pro", "DeepSeek", 3, 1.32, 3.96, 0.044],
  ["deepseek-flash", "DeepSeek", 1, 0.3, 1.2, 0.006],
  ["qwen/qwen3.8-27b", "Groq", 3, 0.8, 4],
  ["openai/gpt-oss-120b", "Groq", 2, 0.33, 0.71],
  ["openai/gpt-oss-20b", "Groq", 1, 0.17, 0.36],
];

export const MODELS: Model[] = rows.map(
  ([id, provider, tier, input, output, cacheRead, cacheWrite, batchInput, batchOutput]) => ({
    id, provider, tier, input, output, cacheRead, cacheWrite, batchInput, batchOutput,
  }),
);

MODELS.find((m) => m.id === "claude-haiku-5-5")!.long = {
  over: 100_000, input: 0.5, output: 2.5, cacheRead: 0.05,
  cacheWrite: 0.625, batchInput: 0.25, batchOutput: 1.25,
};
