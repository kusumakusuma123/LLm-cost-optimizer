# LLM Cost Optimizer

A free web app that estimates what an LLM workload costs and shows where to save: cheaper models, routing, prompt caching, batch pricing and committed capacity. It is for engineers and founders who pay for LLM APIs.

Live: https://llm-cost-optimizer-sepia.vercel.app

## Screenshots

![Screenshot 1](<docs/Screenshot (1).png>)

![Screenshot 2](<docs/Screenshot (2).png>)

![Screenshot 3](<docs/Screenshot (3).png>)

![Screenshot 4](<docs/Screenshot (4).png>)

Demo video:https://drive.google.com/file/d/1XTNYKbtSJVg4xIWTKL94dzJtEjO9zU60/view?usp=sharing

## Quick start

```bash
npm ci
npm run dev
```

Set `GEMINI_API_KEY` in `.env.local` for the plain-English intake. The form works without it.

Checks: `npm run lint`, `npm run typecheck`, `npm test`.

Deploy: import the repo in Vercel, add `GEMINI_API_KEY` under Environment Variables, and deploy.

## Decisions

1. The LLM only reads the description. All cost maths is plain code, so results are repeatable and testable.
2. AI values must be confirmed before results show. This adds a click but avoids numbers built on wrong guesses.
3. Batch discounts are not stacked on cached tokens. Savings may be understated, but not inflated.
4. Routing applies only when a workload must stay on a frontier model, so it never overlaps with a downgrade.
5. Rate limits are in memory. Simple and free, but not exact across server instances.
