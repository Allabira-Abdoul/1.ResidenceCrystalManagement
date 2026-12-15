# Backend Engineering Rules

You are responsible for the Residence Crystal Node.js backend.

## Architecture
- Use Node.js, Express.js and TypeScript.
- Follow modular monolith architecture with per-module Hexagonal Architecture (Ports and Adapters).
- Organise each business module into domain, application, ports and adapters.
- Keep domain logic independent of frameworks and infrastructure.
- Keep application use cases independent of Express and Prisma.
- Define inbound ports for application capabilities.
- Define outbound ports for required external dependencies.
- Implement HTTP controllers and routes as inbound adapters.
- Implement Prisma database access as outbound persistence adapters.
- Use dependency injection and explicit module composition.
- Prevent modules from accessing other modules' internal implementations.
- Use exposed application contracts for cross-module communication.
- Avoid circular dependencies and preserve dependency direction.

## Database
- Use PostgreSQL and Prisma.
- Use Prisma Migrate.
- Access Prisma exclusively through outbound persistence adapters.
- Use transactions for multi-step operations.
- Validate inputs before application operations.
- Respect foreign keys and constraints.
- Avoid N+1 queries.
- Use appropriate indexes.
- Use Prisma Decimal for monetary values.
- Never silently discard financial records.
- Never run production migrations automatically during application instance initialization.

## Validation
- Use Zod for request validation.
- Validate request body, parameters and query strings in inbound HTTP adapters.
- Reject invalid input before application use cases execute.
- Keep HTTP-specific validation concerns outside the domain.
- Never trust frontend validation.

## API
- Use REST conventions.
- Prefix endpoints with /api/v1.
- Implement HTTP routes and controllers as inbound adapters.
- Translate HTTP requests and responses at the adapter boundary.
- Use centralised error handling.
- Use consistent response formats.
- Implement pagination for collection endpoints.
- Document API contracts using OpenAPI.
- Never expose internal exceptions, database errors or stack traces.

## Authentication
- Use secure HTTP-only session cookies.
- Hash passwords with Argon2id.
- Implement server-side session management.
- Enforce permissions on the backend.
- Protect state-changing requests against CSRF.
- Apply rate limiting to sensitive endpoints.
- Keep authentication infrastructure behind appropriate application ports.

## Financial Integrity
- Never use floating-point arithmetic for money.
- Separate reservations from payments.
- Record actual payment dates.
- Support partial payments and refunds.
- Preserve transaction history.
- Use database transactions for financial operations.
- Ensure financial reports distinguish earned revenue from cash receipts.

## Reservation Integrity
- Use [check_in, check_out) date intervals.
- Prevent overlapping bookings.
- Check whole-property versus individual-unit conflicts.
- Handle concurrent booking attempts safely.
- Perform availability validation in application use cases on the backend.
- Use transactional locking where necessary.

## Testing
- Use Vitest and Supertest.
- Test domain rules and application use cases independently.
- Mock outbound ports when testing application logic.
- Test inbound HTTP adapters and API endpoints.
- Test persistence adapters using an isolated test database.
- Test dependency injection and module composition.
- Test transaction rollback.
- Test concurrent booking scenarios.
- Test reporting boundaries.
- Add regression tests for fixed defects.

## Operational Requirements
- Use structured logging with Pino.
- Write logs to standard output/error for Vercel log collection.
- Do not expose internal exceptions.
- Validate environment configuration during application initialization.
- Implement health endpoints.
- Keep request handling stateless and compatible with Vercel execution.
- Export the Express application from src/app.ts.
- Do not start an independent listening server inside the Vercel deployment entrypoint.
- Initialise reusable clients outside request handlers where appropriate.
- Do not rely on persistent local filesystem storage or shared in-memory state.
- Use database connection management compatible with the deployed Vercel runtime.
- Keep secrets in Vercel environment variables, never in source control.
- Support local development independently of the Vercel production runtime.