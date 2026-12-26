# Architecture

```mermaid
flowchart LR
  U[Visitor] --> T[Text box]
  U --> F[Workload form]
  T --> A["/api/intake (server)"]
  A --> G[Gemini Flash Lite]
  G --> V[zod validation]
  V --> R[User reviews values]
  R --> F
  F --> E[Cost engine, in the browser]
  E --> P[Results]
```

## Data flow

1. The description goes to `/api/intake`, which holds the API key.
2. The model returns JSON. `lib/intake.ts` validates it.
3. The values fill the form. Results stay hidden until the user confirms them.
4. `lib/engine.ts` calculates costs in this order: downgrade, routing, caching, batch, commitment. Each lever works on the result of the one before, so savings are not counted twice.
5. If the AI call fails or returns invalid data, the user fills the form by hand.

## Stack

Next.js and TypeScript give one project for the page and the server route, with free hosting on Vercel. Tailwind for styling. zod for validating model output. Vitest for tests. The engine is plain functions, so it is testable and needs no server.

## LLM cost and latency limits

A small model, 2000 input characters, 2000 output tokens, a 10 second timeout, 5 requests per minute per IP and 200 calls per day. The counters are in memory, so each server instance counts separately. The key is on the free tier with no billing set up.

## At 10,000 reports a day

The calculation runs in the browser, so it costs nothing extra. The intake would need a shared store (such as Redis) for rate limits and the daily cap, a paid key with a budget alert, and caching of repeated descriptions.
