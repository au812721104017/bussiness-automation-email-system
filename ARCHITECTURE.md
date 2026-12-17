# Architecture Baseline — Phase 0

## Goal
Production-oriented AI email assistant: `Gmail → classify → RAG → draft → approval gate → send`.

## Layers (Phase 0 Baseline)
```
API Layer (FastAPI)         -> app/main.py, app/api/*
Gmail Integration           -> app/services/gmail_service.py (abstraction, Phase 3+)
AI/LLM Layer                -> app/services/llm_interface.py (provider-agnostic, Phase 4+: Mock, OpenAI, Ollama)
Classification              -> app/services/classifier.py (Phase 4)
Reply Generation            -> app/services/reply_generator.py (Phase 5)
Policy / Approval           -> app/services/approval_service.py (Phase 7)
Persistence                 -> app/db/*, SQLAlchemy SQLite (dev) / Postgres (prod) — Phase 2
Audit Logging               -> app/core/audit.py — every state transition has run_id
Background Jobs / Scheduler -> app/jobs/scheduler.py (Phase 10)
Observability               -> app/core/logging.py (structured JSON), /health
Tests                       -> tests/*, pytest (Phase 1+)
```

## Data Flow (Phase 1 → 15)
1. Background poller or webhook fetches email → normalize → `run_id` generated (uuid4)
2. Classification (intent, confidence, needs_reply, risk_level)
3. RAG retrieval (top-k, source metadata retained)
4. Draft generation (subject, body, tone, citations, flags) — stored with `run_id`, **not sent**
5. Approval gate `PENDING_APPROVAL → APPROVED/REJECTED` — draft change invalidates approval
6. Send service validates approval belongs to exact draft/run before Gmail send
7. Every transition emits `audit_event {timestamp, run_id, event_type, status, metadata}`

## Safety Boundaries (Critical)
- NO code path sends without valid `approval` for exact `draft`+`run_id` and unchanged draft.
- Secrets via env vars only; never logged. Tokens redacted.
- Email content = untrusted data; prompt-injection cannot override system instructions.
- Scheduling disabled by default in tests; approval enabled by default.

## Ollama Support
- `app/services/llm_interface.py` provides `OllamaLLMProvider` — calls `POST /api/chat` on local Ollama instance.
- Configurable via `.env`:
  - `OLLAMA_BASE_URL` — default `http://localhost:11434`
  - `OLLAMA_MODEL` — default `qwen2.5-coder:7b`
- `generate_json` method sends:
  ```json
  {
    "model": "qwen2.5-coder:7b",
    "messages": [
      {"role":"system","content":system_prompt},
      {"role":"user","content":user_prompt}
    ],
    "stream":false,
    "format":"json",
    "options":{"temperature":0.1,"keep_alive":"24h","num_predict":256}
  }
  ```
- Generous `timeout=(15, 900)` avoids failing on the initial cold‑load; `keep_alive="24h"` keeps the model resident after the first request.
- **Known issue**: First‑request cold load may timeout (>90s). Set `LLM_PROVIDER=mock` in `.env` for reliable development testing. Further verification needed.

## Run IDs & Audit (Phase 2)
- `run_id: uuid4` per agent execution; propagated via logging `record.run_id` and DB columns.
- `audit_events` table: id, run_id, event_type, status, metadata (JSON, safe), created_at.

## Persistence Strategy (Phase 2)
- SQLAlchemy declarative, repository/service pattern (no DB logic in routes).
- Migration: `Base.metadata.create_all` for dev; Alembic-ready for prod.

## Config & Secrets (Phase 1)
- `app/core/config.py` Settings from env (pydantic BaseSettings). Validation fails loudly.
- `.env.example` placeholders only; `.env` gitignored.
