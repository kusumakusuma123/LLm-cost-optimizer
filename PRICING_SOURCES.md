# Pricing sources

All prices are USD per 1M tokens.
URL: https://platform.claude.com/docs/en/about-claude/pricing
Checked: 2026-12-24

## Anthropic
| Model | Input | Output | Cache write (5 min) | Cache read | Batch input | Batch output |
|---|---|---|---|---|---|---|
| Claude Fable 5.2 | 8 | 40 | 10 | 0.20 | 4 | 20 |
| Claude Opus 5.6 | 4 | 20 | 5 | 0.20 | 2 | 10 |
| Claude Sonnet 5.6 | 2 | 10 | 2.50 | 0.10 | 1 | 5 |
| Claude Haiku 5.5 (prompt up to 100k) | 0.10 | 0.50 | 0.125 | 0.01 | 0.05 | 0.25 |
| Claude Haiku 5.5 (prompt over 100k) | 0.50 | 2.50 | 0.625 | 0.05 | 0.25 | 1.25 |

## OpenAI
URL: https://developers.openai.com/api/docs/pricing
Checked: 2026-12-24

| Model | Input | Output | Cache write (30 min) | Cache read | Batch input | Batch output |
|---|---|---|---|---|---|---|
| gpt-6.3-astra | 8 | 40 | 10 | 0.40 | 4 | 20 |
| gpt-6.2-sol | 2 | 10 | 2.50 | 0.10 | 1 | 5 |
| gpt-6.1-terra | 1 | 5 | 1.25 | 0.05 | 0.50 | 2.50 |
| gpt-6-luna | 0.10 | 0.50 | 0.125 | 0.01 | 0.05 | 0.25 |

Note: these are rates for requests up to 272,000 input tokens. Longer requests cost more.

## Google
URL: https://ai.google.dev/gemini-api/docs/pricing
Checked: 2026-12-24

| Model | Input | Output | Cache read | Batch input | Batch output |
|---|---|---|---|---|---|
| gemini-4-carbon | 4 | 20 | 0.20 | 2 | 10 |
| gemini-4-hydrogen | 1.50 | 7.50 | 0.075 | 0.75 | 3.75 |
| gemini-3.5-flash-lite | 0.30 | 2.50 | 0.03 | 0.15 | 1.25 |

Note: Gemini 4 cache writes cost 1.25x input from 2027-01-12. Flash-Lite cache storage costs $1 per 1M tokens per hour.

## Mistral
URL: https://docs.mistral.ai/inference/pricing
Checked: 2026-12-24

| Model | Input | Output | Cache read | Batch input | Batch output |
|---|---|---|---|---|---|
| Mistral Large 4 | 0.70 | 2.10 | 0.07 | 0.35 | 1.05 |
| Mistral 5 Flash | 0.21 | 0.60 | 0.025 | 0.105 | 0.30 |
| Mistral 5 Nano | 0.105 | 0.30 | 0.0125 | 0.0525 | 0.15 |

## DeepSeek
URL: https://api-docs.deepseek.com/quick_start/pricing/
Checked: 2026-12-24

| Model | Period | Input (cache miss) | Cache read | Output |
|---|---|---|---|---|
| deepseek-v4-pro | Peak | 1.32 | 0.044 | 3.96 |
| deepseek-v4-pro | Off-peak | 0.66 | 0.022 | 1.98 |
| deepseek-flash | Peak | 0.30 | 0.006 | 1.20 |
| deepseek-flash | Off-peak | 0.15 | 0.003 | 0.60 |

Note: the engine uses peak rates so savings are not overstated. DeepSeek lists two models, so there is no mid-tier model. No batch price is listed.

## Groq
URL: https://console.groq.com/docs/models
Checked: 2026-12-24

| Model | Input | Output |
|---|---|---|
| qwen/qwen3.8-27b (preview) | 0.80 | 4.00 |
| openai/gpt-oss-120b | 0.33 | 0.71 |
| openai/gpt-oss-20b | 0.17 | 0.36 |

Note: Llama 3.3 70B and 3.1 8B show "Contact Sales", so they are not used. Tiers (my judgment): Qwen flagship, GPT OSS 120B mid, 20B small.