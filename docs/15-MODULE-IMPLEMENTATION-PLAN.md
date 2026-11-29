# DevState 15-module engineering OS plan

This document defines the delivery contract for the 15 capabilities exposed in the dashboard capability centre. The catalogue is a planning and readiness surface; it does not imply that provider integrations or autonomous execution are already live.

## Product principles

1. Preserve the existing Next.js + Clerk + Django REST Framework + PostgreSQL architecture.
2. Every record is tenant-scoped to the authenticated Clerk subject. Never accept an owner ID from a request body.
3. Integrations are opt-in, least-privilege and revocable. Store provider credentials encrypted; never expose secrets to browser code.
4. AI agents receive typed, allowlisted tools, not shell access or unrestricted production credentials.
5. Destructive actions (deploy, rollback, restart, delete, command execution, secret rotation) require explicit approval and an auditable actor/action/result record.
6. Long-running work runs in background workers with retries, idempotency keys, timeouts and cancellation.
7. Remote command execution must happen in isolated ephemeral workspaces, never in the Django web process or a shared API container.
8. Provider data must show source and last-synced time. Missing provider data must never be represented as zero or healthy.

## Module contracts

| # | Module | Initial deliverable | External dependency |
|---|---|---|---|
| 1 | DevState AI Agent | Chat/session API, provider abstraction, tool registry, approval workflow | LLM provider |
| 2 | Repository Intelligence | GitHub App installation, repository sync, analysis jobs and findings | GitHub App |
| 3 | Workflow Automation | Event triggers, versioned workflow definitions, run history | Worker/queue and webhooks |
| 4 | Developer Second Brain | Notes, links, snippets, tags and full-text search | Optional embeddings |
| 5 | Cloud Control Centre | Provider connection registry and normalised service inventory | Cloud provider APIs |
| 6 | Deployment Control | Deployment history, status sync and approved deploy/rollback actions | Hosting provider APIs |
| 7 | Cloud Cost Intelligence | Cost records, budgets, alerts and forecasts | Billing APIs or manual data |
| 8 | Observability | Uptime checks, metrics, incidents and alert rules | Metrics/logging providers |
| 9 | Engineering Command Centre | Tasks, milestones and project activity aggregation | Existing project/event APIs |
| 10 | Remote Developer Terminal | Job submission to isolated runner, streaming logs and cancellation | Sandboxed runner |
| 11 | API Management Hub | API collections, environment metadata and safe request runner | Encrypted config storage |
| 12 | Secrets Vault | Envelope-encrypted secret records, access policy and audit log | KMS/key management |
| 13 | Multi-Agent Orchestration | Durable agent jobs, delegation graph, tracing and approvals | Queue + model providers |
| 14 | Personal Cloud Workspaces | Workspace provisioning, lifecycle and usage records | Container/workspace provider |
| 15 | Architecture Intelligence | Repository indexing, dependency graph and architecture reports | GitHub access and graph storage |

## Delivery sequence

### Phase 0 — Platform foundations
- Capability centre and product navigation.
- Integration registry and health/status model.
- Audit events and permission model.
- Background job abstraction and idempotency.
- Encrypted credential storage design.
- Feature flags and per-user rollout.

### Phase 1 — Useful personal workspace
- Engineering tasks and milestones.
- Developer Second Brain.
- GitHub repository connection and read-only intelligence.
- Cloud service inventory and uptime monitoring.
- Manual cost tracking and budgets.

### Phase 2 — Connected operations
- Render/Vercel/Azure provider adapters.
- Deployment status, history and approved actions.
- Billing ingestion and cost reports.
- API collections and endpoint checks.
- Architecture dependency maps.

### Phase 3 — AI and automation
- LLM provider abstraction and AI assistant.
- Repository analysis jobs.
- Workflow triggers and scheduled automation.
- Multi-agent orchestration with human approval gates.

### Phase 4 — Isolated execution
- Sandboxed terminal jobs.
- Ephemeral cloud workspaces.
- Workspace quotas, lifecycle policies and metering.

## Initial API design

All endpoints below are proposals and must be implemented with authenticated DRF views, owner-scoped querysets, serializers, throttles and tests before being exposed.

- `GET/POST /integrations/`
- `POST /integrations/{id}/test/`
- `GET/POST /tasks/`
- `GET/POST /knowledge/notes/`
- `GET/POST /ai/sessions/`
- `POST /ai/sessions/{id}/messages/`
- `GET /repositories/{id}/analysis/`
- `POST /repositories/{id}/analysis/`
- `GET/POST /workflows/`
- `GET /workflow-runs/`
- `GET /cloud/services/`
- `GET /deployments/`
- `POST /deployments/{id}/actions/`
- `GET/POST /budgets/`
- `GET /observability/incidents/`
- `GET/POST /api-collections/`
- `GET/POST /vault/secrets/`
- `POST /agent-runs/`
- `POST /workspaces/`
- `GET /architecture/reports/`

## Acceptance criteria

- Cross-account access tests exist for every new model and endpoint.
- Provider tokens are never returned by API serializers after creation.
- All external HTTP calls have strict timeouts, redirect policy and SSRF protections.
- Webhook signatures are verified and events are idempotent.
- Background jobs expose status, retry count, timestamps and safe error summaries.
- Sensitive values are redacted from logs, traces, events and notifications.
- Every action with side effects has an audit record and appropriate approval requirement.
- CI runs migrations, backend security tests, frontend lint and production build.

## Current status

The capability centre is a navigation/readiness catalogue for the 15 modules. Existing foundations include authenticated project/event/focus APIs, domain and hosting records, AI subscription tracking, notification delivery and recovery snapshot support. Provider-specific cloud control, LLM agent execution, task/knowledge modules, vault, workflow engine, remote terminal and workspace provisioning still require implementation and external configuration.
