
---
trigger: glob
globs: "backend/**/*.ts, backend/**/*.json, backend/prisma/**"
description: "Enforces backend engineering standards, Express.js architecture, TypeScript practices, database access, API design, and security."
---

# Residence Crystal — Backend Engineering Rules

## 1. Technology Stack

Use:

- Node.js.
- Express.js.
- TypeScript.
- PostgreSQL.
- Prisma ORM.
- Zod.
- Vitest.
- Supertest.
- Pino.
- Helmet.
- Argon2id.

Use strict TypeScript configuration.

Use compatible, supported stable dependency versions.

Do not introduce alternative frameworks, ORMs, or database technologies without approval.

## 2. Backend Structure

Organize backend functionality by business module.

Recommended structure:

backend/src/
├── app.ts
├── server.ts
├── config/
├── common/
│   ├── errors/
│   ├── middleware/
│   ├── types/
│   └── utils/
├── infrastructure/
│   ├── database/
│   ├── logging/
│   └── security/
└── modules/
    ├── auth/
    ├── users/
    ├── properties/
    ├── units/
    ├── guests/
    ├── reservations/
    ├── payments/
    ├── expenses/
    ├── cashbook/
    ├── reports/
    ├── maintenance/
    ├── audit/
    └── dashboard/

Each module should contain only the layers it needs.

A typical module may contain:

- module.routes.ts
- module.controller.ts
- module.service.ts
- module.repository.ts
- module.schema.ts
- module.types.ts
- module.test.ts

Avoid creating empty or unnecessary files merely to conform to a template.

## 3. Layer Responsibilities

### Routes
- Define HTTP endpoints.
- Attach authentication middleware.
- Attach authorization middleware.
- Attach request validation.
- Connect endpoints to controllers.

### Controllers
- Extract validated request information.
- Call application services.
- Set HTTP status codes.
- Return standardized responses.

Controllers must not contain business logic or execute Prisma queries directly.

### Services
- Implement business use cases.
- Enforce business invariants.
- Coordinate operations between modules.
- Control transaction boundaries.
- Translate domain failures into meaningful application errors.

Services must not depend on Express request or response objects.

### Repositories
- Encapsulate database access.
- Execute Prisma queries.
- Handle persistence-specific operations.
- Avoid embedding unrelated business workflows.

### Schemas
- Define Zod request validation.
- Validate body, parameters and query strings.
- Reject malformed or unexpected input.

## 4. TypeScript Standards

- Enable strict mode.
- Avoid any.
- Use explicit return types for important public functions.
- Prefer unknown over any when handling untrusted data.
- Use type inference where it improves readability.
- Avoid unnecessary type assertions.
- Do not use non-null assertions to conceal unsafe assumptions.
- Use discriminated unions where appropriate.
- Keep domain types separate from transport and persistence types.

Never use TypeScript types as a substitute for runtime validation.

## 5. API Standards

Use:

/api/v1/

Follow REST conventions.

Use:
- GET for resource retrieval.
- POST for resource creation and actions where appropriate.
- PATCH for partial updates.
- PUT for full replacement where appropriate.
- DELETE for deletion when permitted by business rules.

Use appropriate HTTP status codes.

Standard success response:

{
  "success": true,
  "data": {},
  "meta": null
}

Standard error response:

{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request",
    "details": []
  }
}

Implement centralized error middleware.

Never expose:
- Stack traces.
- Database connection strings.
- SQL internals.
- Password hashes.
- Session secrets.
- Internal infrastructure information.

Maintain OpenAPI documentation.

## 6. Request Validation

Use Zod for all untrusted request inputs.

Validate:
- Request bodies.
- Route parameters.
- Query parameters.
- Pagination values.
- Dates.
- Monetary values.
- Identifiers.
- File metadata where applicable.

Never assume frontend validation is sufficient.

Reject invalid input before executing business operations.

Avoid silently coercing ambiguous user input.

## 7. Database Access

Use Prisma as the default persistence layer.

Rules:

- Keep Prisma Client initialization centralized.
- Use repositories for database operations.
- Use transactions for multi-step operations.
- Avoid N+1 queries.
- Select only required fields.
- Use appropriate indexes.
- Avoid unbounded queries.
- Use pagination for large collections.
- Handle database errors centrally.
- Use parameterized raw SQL when necessary.

Never concatenate untrusted input into SQL statements.

Never use destructive database operations to resolve ordinary application errors.

## 8. Authentication and Authorization

Use secure HTTP-only session cookies.

Use:
- Argon2id for password hashing.
- Server-side session management.
- Appropriate session expiration.
- Session invalidation on logout.
- CSRF protection for state-changing requests.
- Rate limiting for authentication endpoints.
- Secure cookie configuration.

Implement authorization on the backend.

Use roles and permissions rather than hardcoding access rules throughout controllers.

Validate organization ownership for every organization-scoped operation.

Never trust organization IDs, user IDs, roles, or permissions supplied directly by the client.

Do not store authentication tokens in localStorage.

## 9. Reservation Integrity

Use half-open date intervals:

[check_in, check_out)

A reservation occupies the accommodation from check-in up to, but not including, checkout.

Implement conflict detection for:

1. Existing reservation against the same unit.
2. Whole-property reservation against all child units.
3. Individual-unit reservation against an existing whole-property reservation.

Do not rely solely on a preliminary availability query.

Protect reservation creation against concurrent requests using transactions and appropriate locking.

Use consistent lock ordering to reduce deadlock risks.

Do not automatically convert unsuccessful reservation attempts into confirmed bookings.

Add automated tests for concurrent booking attempts.

## 10. Financial Integrity

Use Prisma Decimal and PostgreSQL NUMERIC for monetary values.

Never use JavaScript Number arithmetic as the authoritative monetary calculation mechanism.

Keep reservations and payments separate.

Support multiple payments for one reservation.

Record:
- Amount.
- Currency.
- Payment method.
- Payment date.
- Reference.
- Recording user.
- Transaction status.

Refunds must be separately recorded and auditable.

Do not modify financial history silently.

Use transactions for financial operations that involve multiple database records.

Distinguish cash receipts from earned revenue.

Calculate outstanding balances from authoritative financial records.

Never trust a balance supplied by the frontend.

## 11. Dates and Timezones

Use:
- DATE for accommodation booking dates.
- UTC timestamps for event records.
- Africa/Douala as the default business timezone.

Avoid ambiguous date parsing.

Do not convert date-only reservation values into UTC timestamps unnecessarily.

Ensure daily, weekly, monthly and yearly reports use the correct business timezone.

Weekly periods begin Monday and end Sunday.

## 12. Logging and Error Handling

Use Pino for structured logging.

Include useful contextual fields:
- Request ID.
- Operation.
- Relevant entity identifier.
- Outcome.
- Error classification.

Never log:
- Plaintext passwords.
- Session secrets.
- Authentication cookies.
- Sensitive identification data unnecessarily.

Use typed application errors.

Handle unexpected exceptions through centralized error middleware.

## 13. Security

Use:
- Helmet.
- Secure cookies.
- CSRF protection.
- Rate limiting.
- Zod validation.
- Parameterized queries.
- Least-privilege database credentials.
- Secure environment variables.

Configure CORS with explicit trusted origins.

Do not use wildcard origins with credentialed requests.

Apply appropriate request body size limits.

Validate uploaded files if file uploads are introduced.

Never commit secrets.

## 14. Testing

Use Vitest and Supertest.

Write tests for:
- Services.
- Repositories where useful.
- API endpoints.
- Validation.
- Authentication.
- Authorization.
- Reservation conflicts.
- Concurrent reservation attempts.
- Payment calculations.
- Refunds.
- Financial reporting.
- Transaction rollback.

Use an isolated test database.

Never execute destructive test setup against production.

Every fixed business-logic defect should have a regression test.

## 15. Operational Requirements

- Validate environment variables at startup.
- Implement health endpoints.
- Support graceful shutdown.
- Close database connections cleanly.
- Use structured logs.
- Keep application configuration environment-specific.
- Never expose PostgreSQL directly to the public internet.
- Use a non-root operating-system user to run the application.

## 16. Completion Criteria

A backend task is not complete until:

1. Business logic is implemented.
2. Input validation exists.
3. Authorization is enforced.
4. Database integrity is preserved.
5. Automated tests are added.
6. TypeScript compilation succeeds.
7. Relevant linting checks pass.
8. API documentation is updated when necessary.

Do not claim that checks passed without executing them.
