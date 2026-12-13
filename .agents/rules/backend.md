---
trigger: glob
globs: "backend/**/*.ts, backend/**/*.json, backend/prisma/**"
description: "Enforces backend engineering standards, Hexagonal Architecture, TypeScript practices, Prisma database access, API design, and security."
---

# Residence Crystal — Backend Engineering Rules

## 1. Technology Stack

Use:

- Node.js.
- Express.js 5.
- TypeScript.
- PostgreSQL.
- Prisma ORM.
- Zod.
- Vitest.
- Supertest.
- Pino.
- Helmet.
- Argon2id.
- Express Session for server-side session management.

Use strict TypeScript configuration.

Use compatible, supported stable dependency versions.

Prefer the dependencies already defined in `backend/package.json`.

Do not introduce alternative frameworks, ORMs, database technologies, or unnecessary dependencies without approval.

## 2. Backend Architecture

Follow a **Modular Monolith with Hexagonal Architecture (Ports and Adapters)**.

Organize functionality by business module.

The existing structure is:

backend/
├── prisma/
│   ├── migrations/
│   ├── schema.prisma
│   └── seed.ts
├── src/
│   ├── app.ts
│   ├── server.ts
│   ├── config/
│   │   ├── database.ts
│   │   └── env.ts
│   ├── infrastructure/
│   │   ├── logging/
│   │   └── security/
│   ├── modules/
│   │   ├── audit/
│   │   ├── auth/
│   │   ├── cashbook/
│   │   ├── dashboard/
│   │   ├── expenses/
│   │   ├── guests/
│   │   ├── health/
│   │   ├── maintenance/
│   │   ├── payments/
│   │   ├── properties/
│   │   ├── reports/
│   │   ├── reservations/
│   │   ├── units/
│   │   └── users/
│   ├── shared/
│   │   ├── errors/
│   │   ├── middleware/
│   │   ├── types/
│   │   └── utils/
│   └── tests/
└── package.json

Do not replace this structure with a conventional layered architecture.

Each business module follows this organization:

module/
├── adapters/
│   ├── inbound/
│   └── outbound/
├── application/
│   ├── use-cases/
│   └── service.ts
├── domain/
└── ports/
    ├── inbound/
    └── outbound/

Each module should contain only the files and layers it needs.

Avoid creating empty or unnecessary files merely to conform to a template.

## 3. Hexagonal Architecture Responsibilities

### Domain

- Contains core business entities, value objects, domain types, and business rules.
- Defines domain invariants independently of infrastructure.
- Must not depend on Express, Prisma, or other infrastructure frameworks.
- Must not contain HTTP-specific or database-specific implementation details.

### Application

- Implements application services and business use cases.
- Coordinates domain operations.
- Enforces application-level business rules.
- Defines transaction boundaries where appropriate.
- Depends on domain objects and ports, not infrastructure implementations.

Use `application/use-cases/` for individual application operations.

Use `application/service.ts` to expose or coordinate the relevant application functionality.

### Inbound Ports

- Define the operations the application exposes.
- Establish contracts for application use cases.
- Must not depend on Express-specific request or response objects.

### Outbound Ports

- Define contracts for external dependencies required by the application.
- Include persistence and other infrastructure requirements.
- Must be independent of their concrete implementations.

### Inbound Adapters

- Handle incoming HTTP requests through Express.
- Implement controllers and route registration.
- Extract and validate request information.
- Invoke application services or inbound ports.
- Translate application results into HTTP responses.
- Attach authentication, authorization, and validation middleware.

HTTP-specific logic must remain inside inbound adapters or shared middleware.

### Outbound Adapters

- Implement outbound ports.
- Handle Prisma database operations and other external integrations.
- Translate persistence-specific results into application-compatible objects.
- Keep infrastructure implementation details outside the domain and application layers.

Prisma queries must not be executed directly inside controllers, domain entities, or application use cases.

### Configuration

`src/config/` is responsible for application configuration.

- `database.ts`: Centralized Prisma Client initialization and database configuration.
- `env.ts`: Environment variable validation and typed application configuration.

### Infrastructure

`src/infrastructure/` contains cross-cutting infrastructure implementations.

- `logging/`: Pino configuration and logging utilities.
- `security/`: Shared security configuration and infrastructure.

### Shared

`src/shared/` contains reusable application-wide components.

- `errors/`: Typed application and domain errors.
- `middleware/`: Reusable Express middleware.
- `types/`: Shared TypeScript types.
- `utils/`: General-purpose utilities.

Do not put business-module-specific logic inside `shared/`.

## 4. Dependency Rules

Maintain the following dependency direction:

Inbound Adapters → Inbound Ports → Application → Domain

Application → Outbound Ports

Outbound Adapters → Outbound Ports

Application composition connects outbound adapter implementations to the corresponding application ports.

Rules:

- Domain must remain independent of infrastructure.
- Application must not import Express or Prisma.
- Inbound adapters must not implement business logic.
- Outbound adapters must not contain unrelated business workflows.
- Infrastructure must not introduce circular dependencies between modules.
- Modules must communicate through well-defined application interfaces or ports.
- Avoid direct dependencies between unrelated business modules.

## 5. TypeScript Standards

- Enable strict TypeScript configuration.
- Avoid `any`.
- Use `unknown` when handling untrusted data.
- Use explicit return types for important public functions.
- Prefer type inference where it improves readability.
- Avoid unnecessary type assertions.
- Do not use non-null assertions to conceal unsafe assumptions.
- Use discriminated unions where appropriate.
- Keep domain types separate from transport and persistence types.
- Define interfaces for application ports.
- Never use TypeScript types as a substitute for runtime validation.

## 6. API Standards

Use the existing Express application entry point:

- `src/app.ts`: Express application configuration and middleware registration.
- `src/server.ts`: HTTP server startup and shutdown.

Use the API prefix:

`/api/v1/`

Follow REST conventions.

Use:

- GET for resource retrieval.
- POST for resource creation and actions where appropriate.
- PATCH for partial updates.
- PUT for full replacement where appropriate.
- DELETE for deletion when permitted by business rules.

Implement HTTP routes through module inbound adapters.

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

Implement centralized error handling through shared middleware.

Never expose:

- Stack traces.
- Database connection strings.
- SQL internals.
- Password hashes.
- Session secrets.
- Internal infrastructure information.

Maintain OpenAPI documentation for API contracts.

## 7. Request Validation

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

Validation should occur in inbound adapters or reusable shared middleware before application operations execute.

Never assume frontend validation is sufficient.

Reject invalid input before executing business operations.

Avoid silently coercing ambiguous user input.

## 8. Database Access

Use PostgreSQL and Prisma as the persistence layer.

Rules:

- Centralize Prisma Client initialization in `src/config/database.ts`.
- Implement database access through outbound adapters.
- Use outbound ports to define persistence contracts.
- Use Prisma Migrate for schema changes.
- Use transactions for multi-step operations.
- Avoid N+1 queries.
- Select only required fields.
- Use appropriate indexes.
- Avoid unbounded queries.
- Implement pagination for large collections.
- Handle database errors centrally.
- Use parameterized raw SQL when necessary.

Never concatenate untrusted input into SQL statements.

Never use destructive database operations to resolve ordinary application errors.

## 9. Authentication and Authorization

Implement authentication and authorization through the `auth` module.

Use:

- Argon2id for password hashing.
- Express Session for server-side session management.
- Secure HTTP-only session cookies.
- Appropriate session expiration.
- Session invalidation on logout.
- CSRF protection for state-changing requests.
- Rate limiting for authentication endpoints.
- Secure cookie configuration.

Implement authorization on the backend.

Use roles and permissions rather than hardcoding access rules throughout inbound adapters.

Validate organization ownership for every organization-scoped operation.

Never trust organization IDs, user IDs, roles, or permissions supplied directly by the client.

Do not store authentication tokens in localStorage.

## 10. Reservation Integrity

Use half-open date intervals:

`[check_in, check_out)`

A reservation occupies the unit from check-in up to, but not including, checkout.

Implement conflict detection for:

1. Existing reservation against the same unit.
2. Whole-property reservation against all child units.
3. Individual-unit reservation against an existing whole-property reservation.

Do not rely solely on a preliminary availability query.

Protect reservation creation against concurrent requests using transactions and appropriate locking.

Use consistent lock ordering to reduce deadlock risks.

Do not automatically convert unsuccessful reservation attempts into confirmed bookings.

Add automated tests for concurrent booking attempts.

## 11. Financial Integrity

Use Prisma Decimal and PostgreSQL NUMERIC without decimal places for monetary values.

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

## 12. Dates and Timezones

Use:

- DATE for unit booking dates.
- UTC timestamps for event records.
- Africa/Douala as the default business timezone.

Avoid ambiguous date parsing.

Do not convert date-only reservation values into UTC timestamps unnecessarily.

Ensure daily, weekly, monthly and yearly reports use the correct business timezone.

Weekly periods begin Monday and end Sunday.

## 13. Logging and Error Handling

Use Pino for structured logging.

Centralize logging configuration in:

`src/infrastructure/logging/`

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

## 14. Security

Use:

- Helmet.
- Secure session cookies.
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

## 15. Testing

Use Vitest and Supertest.

Organize tests within:

`src/tests/`

Tests may also be colocated with individual modules when appropriate.

Write tests for:

- Domain business rules.
- Application services and use cases.
- Outbound adapters where useful.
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

## 16. Operational Requirements

- Validate environment variables at startup through `src/config/env.ts`.
- Implement health endpoints through the existing `health` module.
- Keep Express application configuration in `src/app.ts`.
- Keep HTTP server startup in `src/server.ts`.
- Implement graceful shutdown.
- Close database connections cleanly.
- Use structured logs through Pino.
- Keep application configuration environment-specific.
- Never expose PostgreSQL directly to the public internet.
- Use a non-root operating-system user to run the application.

## 17. Completion Criteria

A backend task is not complete until:

1. The correct business module is used.
2. The existing Hexagonal Architecture is respected.
3. Domain and application responsibilities are separated.
4. Required ports and adapters are implemented.
5. Input validation exists.
6. Authorization is enforced.
7. Database integrity is preserved.
8. Automated tests are added.
9. TypeScript compilation succeeds.
10. Relevant linting checks pass.
11. API documentation is updated when necessary.

Do not introduce unnecessary architectural layers, duplicate existing abstractions, or reorganize the backend without approval.

Do not claim that checks passed without executing them.