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