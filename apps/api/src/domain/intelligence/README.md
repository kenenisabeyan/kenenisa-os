<div align="center">

<a href="../../../../../README.md">
  <img src="../../../../../docs/assets/ai-intelligence-core.svg" alt="KENENISA OS AI Intelligence Core Pipeline" width="100%" />
</a>

<br />

[![API Domain](https://img.shields.io/badge/←_Domain_Layer-0F172A?style=for-the-badge)](../README.md)
[![AI Core Docs](https://img.shields.io/badge/Intelligence_Spec-A855F7?style=for-the-badge)](../../../../../docs/intelligence-core.md)
[![AI Safety](https://img.shields.io/badge/AI_Safety_Guard-22C55E?style=for-the-badge)](../../../../../docs/ai-safety.md)

</div>

# 🤖 AI Intelligence Core (`apps/api/src/domain/intelligence`)

Context-injected, DB-grounded reasoning subsystem powering the KENENISA OS Intelligence page and contextual [`PageAiCopilot`](../../../../web/src/components/ai/PageAiCopilot.tsx).

---

## ⚙️ Multi-Provider Resolution (`provider/ai-provider.factory.ts`)

1. **`GeminiProvider`** — Selected when `AI_PROVIDER=gemini`, Gemini model prefix, or `GEMINI_API_KEY` is configured.
2. **`OpenAIProvider`** — Selected when a valid `OPENAI_API_KEY` / `AI_API_KEY` is supplied.
3. **`GroundedReasoningEngine`** — Zero-cost live PostgreSQL synthesis backed directly by `IntelligenceToolRegistry` — produces structured factual insights with zero hallucinated strings even offline or without external API credits.

---

## 📂 Subsystem Components

| Module | Path | Responsibility |
| :--- | :--- | :--- |
| **Service Coordinator** | [`intelligence.service.ts`](./intelligence.service.ts) | Orchestrates 5 profiled phases, conversation persistence & action confirmation |
| **Context Builder** | `context/context.service.ts` | Aggregates active tasks, workstreams, schedules & page focus into prompts |
| **Memory Manager** | `memory/memory.service.ts` | Persists and recalls user preferences (`UserMemory`) across sessions |
| **Tool Registry** | `tools/intelligence-tool.registry.ts` | Typed telemetry lookup & action proposal builders |
| **Safety Shield** | `safety/intelligence-safety.service.ts` | Prompt sanitization & strict Two-Phase **`PROPOSE → CONFIRM`** execution |

> [!IMPORTANT]
> The Intelligence Core **never** executes destructive or state-changing mutations directly from chat text — every mutation emits an expiring `ActionProposalDto` requiring explicit owner confirmation.
