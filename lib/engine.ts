import { MODELS, type Model, type Price, type Tier } from "./models";

export type Task = "chat" | "classification" | "summarisation" | "code" | "rag" | "agentic";
export type Quality = "frontier" | "good" | "cheapest";

export interface Line {
  modelId: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
  task: Task;
  quality: Quality;
  prefixShare: number; // 0 to 1
  batchShare: number; // 0 to 1
}

// Assumptions, shown to the user
export const CACHE_HIT_RATE = 0.9;
export const COMMIT_DISCOUNT = 0.2;
export const ROUTED_SHARE = 0.3; // easy requests in a frontier workload

export function requiredTier(task: Task, quality: Quality): Tier {
  if (quality === "frontier") return 3;
  const hard = task === "code" || task === "agentic";
  return quality === "good" || hard ? 2 : 1;
}

function price(model: Model, line: Line): Price {
  return model.long && line.inputTokens > model.long.over ? model.long : model;
}

/** Monthly cost for one model, with caching and batch switched on or off. */
export function cost(model: Model, line: Line, cache = false, batch = false): number {
  const p = price(model, line);
  const prefix = cache && p.cacheRead !== undefined ? line.inputTokens * line.prefixShare : 0;
  const cached =
    prefix * (CACHE_HIT_RATE * (p.cacheRead ?? 0) + (1 - CACHE_HIT_RATE) * (p.cacheWrite ?? p.input));
  const freshInput = (line.inputTokens - prefix) * p.input;
  const output = line.outputTokens * p.output;

  // Batch discount is not stacked on cached tokens, so savings are not overstated.
  let saved = 0;
  if (batch && p.batchInput !== undefined && p.batchOutput !== undefined) {
    saved = line.batchShare *
      (freshInput * (1 - p.batchInput / p.input) + output * (1 - p.batchOutput / p.output));
  }
  return (line.requests * (cached + freshInput + output - saved)) / 1_000_000;
}

const cheapest = (tier: Tier, line: Line) =>
  MODELS.filter((m) => m.tier >= tier).sort((a, b) => cost(a, line) - cost(b, line));

/** Order: downgrade, routing, caching, batch, commitment. Each uses the result of the one before. */
export function optimise(line: Line) {
  const current = MODELS.find((m) => m.id === line.modelId);
  if (!current) throw new Error(`Unknown model: ${line.modelId}`);

  const options = cheapest(requiredTier(line.task, line.quality), line);
  const best = cost(options[0], line) < cost(current, line) ? options[0] : current;

  // Routing only when the whole line cannot be downgraded.
  const small = cheapest(1, line)[0];
  const share =
    line.quality === "frontier" && cost(small, line) < cost(best, line) ? ROUTED_SHARE : 0;
  const mix = (cache: boolean, batch: boolean) =>
    (1 - share) * cost(best, line, cache, batch) + share * cost(small, line, cache, batch);

  const start = cost(current, line);
  const downgraded = cost(best, line);
  const routed = mix(false, false);
  const cached = Math.min(routed, mix(true, false));
  const batched = Math.min(cached, mix(line.prefixShare > 0 && cached < routed, true));
  const final = batched * (1 - COMMIT_DISCOUNT);

  return {
    current: start,
    optimised: final,
    model: best,
    routedTo: share ? small : null,
    top3: options.slice(0, 3),
    levers: {
      downgrade: start - downgraded,
      routing: downgraded - routed,
      caching: routed - cached,
      batch: cached - batched,
      commitment: batched - final,
    },
  };
}
