
# Backend Engineering Rules

You are responsible for the Residence Crystal Node.js backend.

## Architecture
- Use Node.js, Express.js and TypeScript.
- Follow modular monolith architecture.
- Use layered architecture.
- Separate routes, controllers, services, repositories and schemas.
- Keep business logic inside services/domain logic.
- Keep HTTP concerns inside controllers and middleware.
- Keep database operations inside repositories.
- Avoid circular dependencies.

## Database
- Use PostgreSQL and Prisma.
- Use Prisma Migrate.
- Use transactions for multi-step operations.
- Validate inputs before database operations.
- Respect foreign keys and constraints.
- Avoid N+1 queries.
- Use appropriate indexes.
- Use Prisma Decimal for monetary values.
- Never silently discard financial records.

## Validation
- Use Zod for request validation.
- Validate request body, parameters and query strings.
- Reject invalid input before business logic execution.
- Never trust frontend validation.

## API
- Use REST conventions.
- Prefix endpoints with /api/v1.
- Use centralised error handling.
- Use consistent response formats.
- Implement pagination for collection endpoints.
- Document API contracts using OpenAPI.

## Authentication
- Use secure HTTP-only session cookies.
- Hash passwords with Argon2id.
- Implement server-side session management.
- Enforce permissions on the backend.
- Protect state-changing requests against CSRF.
- Apply rate limiting to sensitive endpoints.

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
- Perform availability validation on the backend.
- Use transactional locking where necessary.

## Testing
- Use Vitest and Supertest.
- Test services and API endpoints.
- Test database operations using an isolated test database.
- Test transaction rollback.
- Test concurrent booking scenarios.
- Test reporting boundaries.
- Add regression tests for fixed defects.

## Operational Requirements
- Use structured logging with Pino.
- Do not expose internal exceptions.
- Validate environment configuration at startup.
- Implement health endpoints.
- Shut down gracefully.
- Keep secrets outside source control.