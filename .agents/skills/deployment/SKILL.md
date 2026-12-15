---
name: deployment
description: "Prepare, validate, configure, and deploy Residence Crystal through Vercel Services, PostgreSQL, and GitHub Actions. Use for preview or production releases, deployment configuration, and troubleshooting."
---

# Deployment Skill

## 1. Objective

Deploy Residence Crystal reliably and securely through Vercel Services.

The root `vercel.json` is the source of truth for service roots, build settings, entrypoints, output directories, and public routing. Preserve its two-service topology:

Internet
   |
   v
Vercel
   |
   +---- /api/* ----> backend service ----> PostgreSQL
   |
   +---- /* --------> frontend service

The backend and database must not be exposed through unintended public routes.

## 2. Deployment Principles

- Use Vercel Services for frontend and backend deployment.
- Use PostgreSQL through the approved managed database provider.
- Use GitHub Actions for validation and controlled release workflows.
- Use Vercel preview deployments to validate changes before production.
- Keep development, preview, and production configuration separate.
- Design backend code for the Vercel runtime; do not assume a permanently running server or shared in-memory state.
- Do not introduce a VPS, Nginx, systemd, manual server administration, Docker, Kubernetes, or additional orchestration unless explicitly approved.

## 3. Initial Assessment

Before deployment:

1. Read root AGENTS.md and deployment documentation.
2. Inspect repository structure and Git status.
3. Inspect `vercel.json` and confirm both service definitions and top-level rewrites.
4. Identify the target Vercel project and environment.
5. Inspect required environment variables for each service.
6. Verify the PostgreSQL provider, connection configuration, and access restrictions.
7. Inspect pending database migrations.
8. Review the latest CI and Vercel build status.
9. Identify deployment dependencies and compatibility risks.

Distinguish development, preview, and production environments. Never assume production is disposable.

## 4. Vercel Service Configuration

Preserve the configuration in the root `vercel.json` unless an approved change is required.

### Backend Service

- Root directory: `backend`.
- Framework: `express`.
- Entrypoint: `src/app.ts`.
- Ensure the configured entrypoint exports the Express application in the form supported by the Vercel runtime.
- Keep local development startup separate from the deployment entrypoint where necessary.
- Do not depend on a long-running process, local persistent files, or in-memory state shared across requests or instances.

### Frontend Service

- Root directory: `frontend`.
- Framework: `angular`.
- Build command: `npm run build`.
- Output directory: `dist/frontend/browser`.
- Preserve the SPA rewrite to `/index.html` so Angular client-side routes resolve correctly.
- Do not include backend secrets in frontend build-time configuration or generated assets.

### Public Routing

The top-level rewrites must preserve:

- `/api/(.*)` routed to the backend service.
- `/(.*)` routed to the frontend service.

Backend routes must retain the `/api/v1/` prefix. Verify that API paths are not captured by the frontend SPA rewrite and that unknown frontend routes resolve through Angular routing.

Do not duplicate or contradict the root routing configuration in service-level settings.

## 5. Build Preparation

Before deployment, verify:

### Frontend
- Dependencies install from lockfiles.
- TypeScript checks and linting pass.
- Unit tests pass.
- Production build succeeds with the configured command and output directory.
- API requests use the intended same-origin `/api/v1/` path.
- No secrets are included in generated assets.

### Backend
- Dependencies install from lockfiles.
- TypeScript compilation and linting pass.
- Unit and integration tests pass.
- Production build succeeds where a build step is configured.
- Environment validation succeeds.
- The Express entrypoint is compatible with the Vercel runtime.
- Health checks do not expose secrets or internal infrastructure details.

### Database
- Prisma schema is valid.
- Migration history is consistent.
- Pending migrations are reviewed.
- Backup and restoration capabilities are verified.

Do not deploy a build with known critical security or business-integrity failures.

## 6. Environment Configuration

Configure secrets and environment-specific values through Vercel environment variables or the approved database provider. Keep values scoped to the appropriate service and environment.

Typical backend variables include:

- `DATABASE_URL`.
- `SESSION_SECRET`.
- `NODE_ENV`.
- `APP_TIMEZONE`.
- `DEFAULT_CURRENCY`.
- Other required integration credentials.

Use only the variables actually required by the implementation. Never expose backend secrets to Angular or commit `.env` files.

Use secure, HTTP-only cookies and same-origin API requests where possible. Configure CORS only when cross-origin access is explicitly required, with narrowly restricted origins. Verify production cookie, CSRF, and trusted-origin settings against the deployed domain.

## 7. Database Deployment

Before a production migration:

1. Confirm the target database and environment.
2. Confirm backup availability and restoration procedures.
3. Review pending migrations and generated SQL.
4. Identify destructive or compatibility-impacting operations.
5. Verify compatibility with the currently deployed application and the release being prepared.
6. Obtain required approval.

Use `prisma migrate status` to inspect migration state and `prisma migrate deploy` in a controlled, authorized migration step.

Run production migrations separately from Vercel application startup and request handling. Do not rely on a frontend or backend service instance to execute migrations. Never use `prisma migrate dev` or `prisma migrate reset` against production. Never automatically resolve failed migrations without investigation.

Use the database provider's supported connection and pooling configuration for application runtime traffic. Use the appropriate direct migration connection when required by the provider and Prisma configuration. Do not expose database credentials to the frontend.

## 8. Runtime and Persistence

Treat deployed backend instances as stateless and potentially short-lived.

- Do not store sessions, locks, booking state, or other shared application state only in process memory.
- Do not rely on the local filesystem for persistent uploads or business records.
- Do not assume one request will be handled by the same instance as another request.
- Reuse database clients safely where supported by the runtime, while respecting provider connection limits.
- Use transactions for business operations that require atomicity.
- Ensure request handlers can complete within the limits of the configured Vercel runtime.
- Do not run long-lived workers or background loops inside request-serving processes.

If scheduled jobs, durable queues, object storage, or external monitoring become necessary, propose an appropriate managed service and obtain approval before introducing it.

## 9. GitHub Actions and Release Controls

Use GitHub Actions to automate:

1. Checkout.
2. Dependency installation from lockfiles.
3. Type checking.
4. Linting and formatting verification.
5. Backend and frontend tests.
6. Production builds.
7. Dependency and security scanning.
8. E2E tests in an appropriate integration environment.

Production deployment must only proceed after required CI checks succeed. Use protected environments and least-privilege permissions for release and migration jobs. Never expose deployment or database credentials in workflow logs.

Vercel preview deployments should be used to verify the deployed services, rewrites, authentication, and critical workflows before production promotion.

## 10. Release Procedure

Follow this sequence:

1. Identify the release commit and target environment.
2. Verify required CI checks.
3. Inspect the Vercel preview deployment where applicable.
4. Verify environment variables and database connectivity.
5. Review pending migrations and confirm backup availability.
6. Obtain required production and migration approvals.
7. Execute approved migrations through the controlled migration procedure, when required.
8. Deploy or promote the frontend and backend services through Vercel.
9. Verify service routing and health endpoints.
10. Run critical smoke tests for authentication and business workflows.
11. Inspect Vercel logs and database health.
12. Confirm release status and record outstanding issues.

Order schema and application changes to preserve compatibility during deployment. Prefer backward-compatible migrations and avoid downtime where practical.

## 11. Backup and Recovery

Use the PostgreSQL provider's backup and recovery capabilities.

Verify:
- Automated backup availability.
- Appropriate retention.
- Restricted backup access.
- Backup integrity verification.
- Periodic restoration tests.

Document the backup schedule, retention policy, restoration procedure, and recovery limitations. A backup that has never been restored and verified must not be treated as a proven recovery mechanism.

## 12. Monitoring and Troubleshooting

Inspect:
- Vercel deployment and service build status.
- Vercel runtime and request logs.
- API health endpoints.
- Frontend and backend routing.
- PostgreSQL availability and connection limits.
- Authentication and session behaviour.
- Runtime errors, latency, and failed requests.

Use structured application logs. Never expose secrets, session tokens, guest identification data, or sensitive financial information in diagnostic output. Identify root causes before applying fixes.

## 13. Rollback Strategy

Before deployment, identify:
- Previous successful Vercel deployment for each service.
- Release commit and build identifiers.
- Current database migration state.
- Compatibility between the previous application version and current schema.
- Data migration implications.

Use Vercel's supported deployment rollback or promotion mechanism for application releases when appropriate. Prefer application rollback only when the database remains backward compatible.

Database rollback must not be assumed to be automatically safe. Use a separately designed recovery strategy for irreversible schema or data changes. Never blindly restore an old backup over a newer production database. Obtain explicit approval before rollback operations that can cause data loss.

## 14. Deployment Approval Gates

Explicit approval is required before:

- Production deployment or promotion.
- Destructive database migrations.
- Database restoration.
- Production data deletion.
- Changes to production domains, service routing, or security configuration.
- Introducing new paid services or major infrastructure changes.
- Credential rotation that may interrupt services.

The agent may inspect, plan, build, test, and prepare deployment changes without assuming permission to perform production operations.

## 15. Deployment Report

Produce:

# Deployment Report

## 1. Environment
Development, preview, or production.

## 2. Release Information
Version, commit, and Vercel deployment identifiers.

## 3. Changes
Frontend, backend, database, and routing changes.

## 4. Pre-deployment Checks
Builds, tests, security checks, and backup verification.

## 5. Deployment Operations
Vercel service deployments, promotions, and migration actions performed.

## 6. Health Checks
Frontend, backend, API routing, and database status.

## 7. Smoke Tests
Critical workflows tested.

## 8. Rollback Readiness
Previous deployment and database recovery strategy.

## 9. Outstanding Issues
Warnings, failures, and follow-up work.

## 16. Final Principle

Production data, security, and availability are more important than deployment speed.

Never perform an irreversible production operation without explicit authorization.
