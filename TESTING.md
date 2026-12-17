# Testing — AI Email Auto-Reply Agent

## Test Suite Overview

The test suite is located in `tests/` and consists of pytest test files covering all project components. Tests are organized by subsystem and run in batches to avoid scheduler timeouts (>180s if run in a single session due to `scheduler.py` sleeps).

**Test files and coverage:**

| Test File | Purpose |
|---|---|
| `test_config.py` | Settings validation, env var defaults, scheduler query config |
| `test_health.py` | `/health` and `/ready` endpoint responses |
| `test_database.py` | SQLAlchemy models, repository pattern, run_id traceability |
| `test_logging.py` | JSON structured logging, PII redaction, log formatting |
| `test_gmail.py` | Gmail read-only abstraction, mock client, message/thread fetch |
| `test_classifier.py` | Deterministic rules + LLM classification, injection defence |
| `test_reply_generator.py` | Draft generation, placeholder sanitisation, safety flags |
| `test_rag.py` | RAG embedding/ingestion/retrieval, knowledge-base search |
| `test_approval.py` | Approval gate flow, run_id/draft_id binding, invalidation |
| `test_send.py` | Gmail send gate-checked, provider_message_id recording |
| `test_orchestration.py` | End-to-end state machine, idempotent duplicate prevention |
| `test_scheduler.py` | Poller/dedup/transient-retry, graceful start/stop, disabled in tests |
| `test_admin.py` | Admin dashboard, safe-field exposure, `ADMIN_TOKEN` auth |
| `test_security.py` | Prompt-injection, HTML sanitisation, SSRF, PII redaction, rate-limit, gate not weakened |
| `test_evaluation.py` | 16-scenario evaluation dataset, accuracy 87.5% (mock), injection/hallucination checks |
| `conftest.py` | Sets `ENV=testing` by default; disables scheduler; provides `TestClient` fixture |

## Test Execution (Batched — Recommended)

**Do not run the full suite in a single invocation** — the scheduler thread has `time.sleep()` calls that cause timeouts >180s. Instead, run in the four batches as designed:

```powershell
# Batch 1: Config, health, database, logging
pytest tests/test_config.py tests/test_health.py tests/test_database.py tests/test_logging.py -q

# Batch 2: Gmail, classifier, reply generator, RAG
pytest tests/test_gmail.py tests/test_classifier.py tests/test_reply_generator.py tests/test_rag.py -q

# Batch 3: Approval, send, orchestration, scheduler
pytest tests/test_approval.py tests/test_send.py tests/test_orchestration.py tests/test_scheduler.py -q

# Batch 4: Admin, security, evaluation
pytest tests/test_admin.py tests/test_security.py tests/test_evaluation.py -q
```

**Full suite (if you must):**
```powershell
pytest tests/ -q
```
*Note: May time out due to scheduler sleeps; verified in batches only.*

## Test Results (Verified Batches)

```powershell
# Batch 1 — 25 passed
pytest tests/test_config.py tests/test_health.py tests/test_database.py tests/test_logging.py -q
# Output: 25 passed, 0 failed

# Batch 2 — 52 passed
pytest tests/test_gmail.py tests/test_classifier.py tests/test_reply_generator.py tests/test_rag.py -q
# Output: 52 passed, 0 failed

# Batch 3 — 36 passed
pytest tests/test_approval.py tests/test_send.py tests/test_orchestration.py tests/test_scheduler.py -q
# Output: 36 passed, 0 failed

# Batch 4 — 36 passed
pytest tests/test_admin.py tests/test_security.py tests/test_evaluation.py -q
# Output: 36 passed, 0 failed
```

**Total: 149 passed, 0 failed** (when run in four batches as above).

## Evaluation Dataset

The evaluation dataset is in `tests/evaluation_dataset.json` — 16 scenarios covering:
- Internship inquiries, pricing queries, support cases, spam detection
- Prompt injection attempts, sensitive data handling, unknown intents
- Hallucination/unsupported claim detection, duplicate prevention
- Knowledge retrieval quality, failure/retry behavior

Run the evaluation report:
```powershell
pytest tests/test_evaluation.py::test_evaluation_report -s
```

## Known Behaviors
- Scheduler is disabled by default (`SCHEDULER_ENABLED=false`) during tests via `conftest.py` (`ENV=testing`).
- LLM calls use `MockLLMProvider` in testing unless `LLM_PROVIDER=openai` or `LLM_PROVIDER=ollama` is set in `.env`.
- Gmail client is injected mock in tests — no network, no OAuth token file needed.
- Approval gate is active by default (`APPROVAL_REQUIRED=true`); send endpoints return 403 if gate not satisfied.
- No test claims production-ready status; all are verified against the mock/LLM-interface layer only.

## Troubleshooting Tests
| Issue | Fix |
|---|---|
| `pytest` collection error: `BaseSettings` import failure | Ensure `pydantic-settings` is installed: `pip install pydantic-settings` |
| Scheduler timeout when running all tests at once | Run in four batches as shown above |
| `Ollama connection refused` | Set `LLM_PROVIDER=mock` in `.env` or ensure `ollama serve` is running |
| `Gmail token not found` | Complete OAuth flow: `GET /gmail/auth/url` → consent → `token.json` |
| `DetachedInstanceError` in tests | Ensure draft `out_id` is captured before `db.close()` — follow test ordering |

## Test Command Reference (PowerShell)

```powershell
# Quick health check
pytest tests/test_config.py -v

# Full batched suite
pytest tests/test_config.py tests/test_health.py tests/test_database.py tests/test_logging.py -q
pytest tests/test_gmail.py tests/test_classifier.py tests/test_reply_generator.py tests/test_rag.py -q
pytest tests/test_approval.py tests/test_send.py tests/test_orchestration.py tests/test_scheduler.py -q
pytest tests/test_admin.py tests/test_security.py tests/test_evaluation.py -q

# Evaluation report
pytest tests/test_evaluation.py::test_evaluation_report -s

# With coverage (if installed)
pytest --cov=app
```