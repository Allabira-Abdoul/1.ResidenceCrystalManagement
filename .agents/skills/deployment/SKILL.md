
---
name: deployment
description: "Prepare, validate, configure, and deploy Residence Crystal to Linux servers using Nginx, systemd, PostgreSQL, and GitHub Actions. Use for staging, production releases, server configuration, or deployment troubleshooting."
---

# Deployment Skill

## 1. Objective

Deploy Residence Crystal reliably and securely to Linux infrastructure.

Production architecture:

Internet
   |
   v
Nginx
   |
   +---- /api/v1/* ----> Express backend
   |
   +---- /* -----------> Angular static files

   |
   v
PostgreSQL

The backend and PostgreSQL must not be directly exposed to the public internet.

## 2. Deployment Principles

- Use Linux.
- Use Nginx as the reverse proxy.
- Use systemd to manage the backend process.
- Use PostgreSQL for persistent data.
- Serve the Angular production build through Nginx.
- Use HTTPS for public traffic.
- Use environment-specific configuration.
- Use GitHub Actions for automated validation.
- Use controlled production deployment.

Do not introduce Docker, Kubernetes, or additional orchestration infrastructure unless explicitly approved.

## 3. Initial Assessment

Before deployment:

1. Read root AGENTS.md.
2. Read deployment architecture documentation.
3. Inspect repository structure.
4. Inspect Git status.
5. Identify the target environment.
6. Identify current application versions.
7. Inspect required environment variables.
8. Inspect existing infrastructure configuration.
9. Inspect pending database migrations.
10. Identify deployment dependencies.

Distinguish between development, staging and production.

Never assume that a server is disposable.

## 4. Production Prerequisites

Verify:

- Supported Linux distribution.
- Node.js runtime compatibility.
- npm availability.
- PostgreSQL availability.
- Nginx installation.
- systemd availability.
- DNS configuration.
- Firewall configuration.
- HTTPS certificate.
- Database credentials.
- Application environment variables.
- Sufficient disk space.
- Backup availability.

Use a dedicated non-root operating-system user for application execution.

Do not run the Express application as root.

## 5. Build Preparation

Before deployment, verify:

### Frontend
- Dependencies install from lockfiles.
- TypeScript checks pass.
- ESLint passes.
- Production build succeeds.
- Production API configuration is correct.
- No secrets are included in the generated assets.

### Backend
- Dependencies install from lockfiles.
- TypeScript compilation succeeds.
- ESLint passes.
- Automated tests pass.
- Production build succeeds.
- Environment validation succeeds.
- Health endpoint works.

### Database
- Prisma schema is valid.
- Migration history is consistent.
- Pending migrations are reviewed.
- Backup and restoration procedures are available.

Do not deploy a build with known critical security or business-integrity failures.

## 6. Environment Configuration

Keep production secrets outside source control.

Use protected environment configuration for:

- DATABASE_URL.
- SESSION_SECRET.
- NODE_ENV.
- PORT.
- APP_TIMEZONE.
- DEFAULT_CURRENCY.
- FRONTEND_URL.
- Other required integration credentials.

Ensure correct file permissions.

Never expose backend environment variables to Angular.

Never commit .env files.

## 7. Database Deployment

Before production migration:

1. Confirm the correct database.
2. Confirm backup availability.
3. Review pending migrations.
4. Inspect generated SQL.
5. Identify destructive operations.
6. Evaluate compatibility with the running application.
7. Obtain approval when required.

Use:

```bash
npx prisma migrate status
npx prisma migrate deploy
```

Run migrations as a controlled release step.

Never use:

```bash
npx prisma migrate reset
```

against production.

Never apply unreviewed destructive migrations.

## 8. Backend Deployment

Build the backend for production.

Deploy the compiled application to a controlled release directory.

Use systemd for process management.

The service must:

- Run under a dedicated user.
- Use production environment variables.
- Restart on unexpected failures.
- Support graceful shutdown.
- Log useful operational information.
- Bind to localhost or a trusted internal interface.

Implement health endpoints.

Example conceptual health endpoint:

GET /api/v1/health

Return service status without exposing secrets or internal infrastructure details.

## 9. Frontend Deployment

Build Angular in production mode.

Deploy generated static assets to the configured Nginx document root.

Configure Nginx to:

- Serve static files.
- Support Angular client-side routing.
- Route /api/v1/ requests to Express.
- Apply appropriate security headers.
- Set appropriate request size limits.
- Avoid exposing backend files.
- Avoid exposing configuration secrets.

Do not expose source maps publicly unless explicitly intended and appropriately controlled.

## 10. Nginx and HTTPS

Configure Nginx as the public entry point.

Requirements:

- HTTPS.
- HTTP-to-HTTPS redirection.
- Appropriate TLS configuration.
- Secure HTTP headers.
- Reverse proxy to backend.
- Static frontend delivery.
- Correct proxy headers.
- Appropriate request timeouts.
- Appropriate upload limits.

Use secure cookies in production.

Do not configure wildcard credentialed CORS.

If frontend and backend share the same public origin, prefer same-origin API requests to simplify CORS and CSRF configuration.

HTTP may be used internally between Nginx and Express on a trusted localhost interface.

## 11. GitHub Actions

Use GitHub Actions to automate:

1. Checkout.
2. Dependency installation.
3. Type checking.
4. Linting.
5. Unit tests.
6. Integration tests.
7. Production builds.
8. Dependency scanning.
9. Required security checks.
10. Deployment preparation.

Production deployment must only proceed after required CI checks succeed.

Use protected GitHub environments and deployment approvals.

Use least-privilege GitHub Actions permissions.

Never expose deployment credentials in workflow logs.

## 12. Release Procedure

Follow this sequence:

1. Identify release version.
2. Verify Git commit.
3. Verify CI status.
4. Prepare release artifacts.
5. Verify production backup.
6. Put the application into maintenance mode if required.
7. Apply approved database migrations.
8. Deploy backend.
9. Deploy frontend.
10. Restart or reload affected services.
11. Run health checks.
12. Run critical smoke tests.
13. Verify application logs.
14. Confirm release status.
15. Remove maintenance mode if used.

Plan deployment ordering around application/database compatibility.

Avoid downtime where practical.

## 13. Backup and Recovery

Implement:

- Automated PostgreSQL backups.
- Appropriate backup retention.
- Restricted backup access.
- Off-server backup storage.
- Backup integrity verification.
- Periodic restoration tests.

Document:
- Backup schedule.
- Backup destination.
- Retention policy.
- Restoration commands.
- Recovery procedures.

A backup that has never been restored and verified must not be treated as a proven recovery mechanism.

## 14. Monitoring and Troubleshooting

Inspect:

- systemd service status.
- Application logs.
- Nginx access logs.
- Nginx error logs.
- PostgreSQL availability.
- Disk usage.
- Memory usage.
- CPU usage.
- Application health endpoints.

Use structured logs.

Never expose sensitive information in diagnostic output.

Identify root causes before applying fixes.

## 15. Rollback Strategy

Before deployment, identify:

- Previous frontend release.
- Previous backend release.
- Current database migration state.
- Compatibility between application versions.
- Data migration implications.

Prefer application rollback when the database remains backward compatible.

Database rollback must not be assumed to be automatically safe.

For irreversible schema or data changes, use an explicitly designed recovery strategy.

Never blindly restore an old database backup over a newer production database.

Obtain explicit approval before performing production rollback operations that can cause data loss.

## 16. Deployment Approval Gates

Explicit approval is required before:

- Production deployment.
- Destructive database migrations.
- Database restoration.
- Production data deletion.
- Firewall changes affecting access.
- Major infrastructure changes.
- Credential rotation that may interrupt services.

The agent may inspect, plan, build, test and prepare deployment artifacts without assuming permission to perform production operations.

## 17. Deployment Report

Produce:

# Deployment Report

## 1. Environment
Development, staging or production.

## 2. Release Information
Version, commit and build identifiers.

## 3. Changes
Frontend, backend and database changes.

## 4. Pre-deployment Checks
Builds, tests, security and backup verification.

## 5. Deployment Operations
Commands and actions performed.

## 6. Health Checks
Application, API, Nginx and database status.

## 7. Smoke Tests
Critical workflows tested.

## 8. Rollback Readiness
Previous version and recovery strategy.

## 9. Outstanding Issues
Warnings, failures and follow-up work.

## 18. Final Principle

Production data and availability are more important than deployment speed.

Never perform an irreversible production operation without explicit authorization.
