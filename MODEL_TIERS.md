# Model tiers

Checked 2026-12-27. Tiers live in `lib/models.ts`: 3 = frontier, 2 = mid, 1 = small.

Placements follow each provider's own positioning of its models. They are not the result of my own quality tests.

## Placements

| Provider | Frontier (3) | Mid (2) | Small (1) | Source |
|---|---|---|---|---|
| Anthropic | claude-fable-5-2, claude-opus-5-6 | claude-sonnet-5-6 | claude-haiku-5-5 | https://platform.claude.com/docs/en/about-claude/models/choosing-a-model |
| OpenAI | gpt-6.3-astra, gpt-6.2-sol | gpt-6.1-terra | gpt-6-luna | https://developers.openai.com/api/docs/models |
| Google | gemini-4-carbon | gemini-4-hydrogen | gemini-3.5-flash-lite | https://aistudio.google.com/docs/choosing-a-model |
| Mistral | mistral-large-4 | mistral-5-flash | mistral-5-nano | https://docs.mistral.ai/models |
| DeepSeek | deepseek-v4-pro | none | deepseek-flash | https://api-docs.deepseek.com/quick_start/pricing |
| Groq (open weight) | qwen/qwen3.8-27b | openai/gpt-oss-120b | openai/gpt-oss-20b | https://console.groq.com/docs/models |

## Task types

Each model has one tier, and it is the same for chat, classification/extraction, summarisation, code generation, RAG/Q&A and agentic work. This is a simplification: a model can be strong at one task and weak at another. Test on your own data before switching.

## Where I used judgment

- **qwen/qwen3.8-27b as frontier:** it fills Groq's top slot, but Groq lists it as a preview model. It should not be read as equal to the large closed models.
- **gpt-6.2-sol as frontier:** OpenAI presents it as a balance of intelligence and cost, below gpt-6.3-astra.
- **Preview models:** mistral-large-4, mistral-5-flash and mistral-5-nano are in public preview (https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview).
- **DeepSeek:** the list has no mid-tier model.
