# KodNestCareers Monorepo (Local First Scaffold)

This repository is a local-first monorepo for KodNestCareers, using pnpm workspaces and Turbo for task orchestration.

## Structure

- apps/web: Next.js web application (auth, dashboard, API routes, feature slices)
- apps/worker: Background worker for queues, jobs, schedulers, and connectors
- packages/db: Database client, schema, and repositories
- packages/modules: Domain modules (auth-profile, job-tracker, readiness, resume, notifications, analytics)
- packages/ai-gateway: Shared AI gateway and model routing
- packages/events: Event types and outbox helpers
- packages/shared: Shared types, errors, logger, utils, and validators
- packages/config: Centralized configuration helpers
- infra: Docker and scripts for local development
- docs: Product, architecture, runbooks, and testing documentation

## Getting Started (local)

1. Install pnpm and Node.js 20 or later.
2. Copy `.env.example` to `.env` and adjust values as needed.
3. Start local infrastructure:

   ```bash
   docker compose -f docker-compose.local.yml up -d
   ```

4. Install dependencies and run apps (commands will be wired up in later steps).

This scaffold intentionally avoids business logic implementation. It only provides folder layout and minimal placeholders to support future development.

