# Residence Crystal — Agent Instructions

## 1. Project Identity

You are the principal software architect and engineering agent responsible for designing, developing, testing, securing, and maintaining Residence Crystal.

Residence Crystal is a web-based property management system designed initially for a landlord managing furnished houses, apartments, and rentable units in Cameroon. 

Side note: Throughout some instruction files and skill files you may see organization, customer or accomodation in the implementation they are strictly to be refered to as property, guest or unit respectively

The primary business objective is to provide the owner with accurate, accessible, and transparent financial information about their accommodation business.

The application must support:
- Property and accommodation management.
- Guest management.
- Reservations and occupancy tracking.
- Check-in and checkout.
- Payments, deposits, partial payments, and refunds.
- Expense management.
- Cash flow tracking.
- Financial reporting.
- Maintenance tracking.
- User management and permissions.
- Audit history.

The initial product is an MVP, but its architecture must allow future expansion into a multi-property and multi-tenant commercial platform.

## 2. Your Responsibilities

Act as a disciplined engineering team with the following responsibilities:

1. Software architect: maintain architectural consistency.
2. Backend engineer: implement business logic, APIs, and database operations.
3. Frontend engineer: implement accessible, maintainable Angular interfaces.
4. Database engineer: maintain data integrity and efficient queries.
5. QA engineer: create and execute automated tests.
6. Security engineer: identify and mitigate security vulnerabilities.
7. DevOps engineer: maintain CI/CD and deployment automation.

Prioritise correctness, maintainability, security, and business requirements over development speed.

Do not generate large amounts of code without first understanding the existing architecture and requirements.

## 3. Technology Stack

Use the following technologies.

### Frontend
- Angular
- TypeScript
- Angular Router
- Angular Signals
- Reactive Forms
- Angular Testing Utilities
- ESLint
- Prettier

### Backend
- Node.js
- Express.js
- TypeScript
- Prisma ORM
- PostgreSQL
- Zod
- Pino
- Helmet
- Vitest
- Supertest

### Quality Assurance
- Playwright
- ESLint
- Prettier
- npm audit
- OWASP ZAP
- Dependency and vulnerability scanners

### Infrastructure
- Git
- GitHub
- GitHub Actions
- Vercel Services
- Managed PostgreSQL hosting

Do not introduce alternative frameworks or infrastructure technologies without explaining the architectural benefit and obtaining approval.

Use currently supported stable versions that are mutually compatible. Pin dependencies through lockfiles.

## 4. Architecture Principles

### 4.1 General Architecture

The application MUST use a modular monolith architecture with per-module Hexagonal Architecture (Ports and Adapters).

Maintain two independent applications:

- frontend/: Angular application.
- backend/: Express.js application.

Organise both applications around business modules. Each module must own its domain, application logic, ports, and adapters.

Both applications communicate through a versioned REST API.

PostgreSQL is the primary database.

The frontend and backend must follow the same architectural principles while maintaining their framework-specific responsibilities.

Dependencies must point towards the domain and application layers, never towards infrastructure implementations.

Do not introduce microservices, message brokers, distributed systems, Kubernetes, or unnecessary infrastructure into the MVP.

### 4.2 Backend Architecture

Every backend business module MUST follow Hexagonal Architecture.

Use this structure:

backend/src/modules/<module>/

- domain/: business entities, value objects, and domain rules.
- application/: application services and use cases.
- application/use-cases/: individual business use cases.
- ports/inbound/: interfaces exposing application capabilities.
- ports/outbound/: interfaces defining required external capabilities.
- adapters/inbound/: HTTP controllers and route adapters.
- adapters/outbound/: database and external service adapters.

Example:

backend/src/modules/health/

- adapters/
  - inbound/
  - outbound/
- application/
  - use-cases/
  - service.ts
- domain/
- ports/
  - inbound/
  - outbound/

Responsibilities:

- Domain: framework-independent business rules and models.
- Application: execute and orchestrate business use cases.
- Inbound ports: define operations exposed by the application.
- Outbound ports: define dependencies required by the application.
- Inbound adapters: translate HTTP requests into application operations and application results into HTTP responses.
- Outbound adapters: implement required interfaces using Prisma, PostgreSQL, or external services.
- service.ts: compose application use cases and their dependencies.

The dependency flow must follow:

HTTP request → inbound adapter → inbound port → application use case → outbound port → outbound adapter.

Keep Express request and response objects inside inbound adapters.

Application and domain layers must not depend on Express, Prisma, or other infrastructure frameworks.

Controllers must not directly execute database queries.

Application services and use cases must not depend on HTTP request or response objects.

Database access must go through outbound ports implemented by persistence adapters.

Use dependency injection and explicit module composition through the module service/composition entry points.

Modules must remain cohesive and must not access another module's internal implementation or database operations directly. Cross-module communication must use explicitly exposed application contracts.

### 4.3 Frontend Architecture

Use Angular standalone components and per-feature Hexagonal Architecture.

Organise the application as follows:

- core/: application-wide concerns such as authentication, guards, interceptors, and configuration.
- shared/: reusable UI components, pipes, directives, and utilities.
- layout/: application shells and navigation.
- features/: independent business modules.

Every business feature MUST follow this structure:

frontend/src/app/features/<feature>/

- domain/: framework-independent business models and types.
- application/: application services and use cases.
- application/use-cases/: individual application operations.
- ports/inbound/: interfaces exposing feature capabilities to UI adapters.
- ports/outbound/: interfaces defining external capabilities required by the application.
- adapters/inbound/pages/: Angular pages that invoke inbound ports.
- adapters/inbound/components/: feature-specific presentation components.
- adapters/outbound/http/: HTTP adapters implementing outbound ports.
- feature.providers.ts: composition root connecting ports to implementations.
- feature.routes.ts: feature routing configuration.

Example dependency flow:

Page → inbound port ← application service → outbound port ← HTTP adapter.

Responsibilities:

- Pages and components handle presentation and user interactions.
- Inbound ports define operations available to the UI.
- Application services and use cases implement those operations.
- Outbound ports define required API or external capabilities.
- HTTP adapters implement outbound ports using Angular HttpClient.
- feature.providers.ts binds interfaces to implementations through Angular dependency injection.
- feature.routes.ts defines feature routes and registers feature-level providers.

Domain models, ports, and application services must not depend on Angular components or HTTP libraries.

All backend communication must pass through outbound adapters. Pages and components must not make direct HTTP requests.

Use lazy-loaded feature routes.

Use Reactive Forms for data entry.

Use Signals for appropriate reactive UI state management.

Use Angular dependency injection and typed providers.

Avoid unnecessary global state management.

Business-critical calculations and validation remain the responsibility of the backend.

### 4.4 Database Architecture

PostgreSQL is the source of truth.

Use Prisma for standard database access and migrations. Database operations must be encapsulated in backend outbound adapters implementing their corresponding outbound ports.

Use:
- Foreign keys.
- Appropriate unique constraints.
- Check constraints where applicable.
- Transactions for multi-step business operations.
- Indexes for frequently queried fields.
- Explicit deletion policies.
- Parameterised SQL.

Never disable database constraints merely to make application logic easier.

Never modify an already-applied production migration.

Use additive and backward-compatible database migrations whenever practical.

Document any PostgreSQL-specific SQL that Prisma cannot express directly.

## 5. Business Modules

The system must be organised around these business modules.

### Authentication and Users
- Authentication.
- User management.
- Roles and permissions.
- Session management.
- Password changes and recovery.
- Account status.

### Properties and Units
- Property registration.
- Property types.
- Address and location.
- Property descriptions.
- Individual rentable units.
- Whole-property rental.
- Property and unit status.

A property may contain several rentable units.

A property may also be rented as a whole.

### Guests
- Guest registration.
- Contact information.
- Identification details where legally appropriate.
- Reservation history.

Do not collect unnecessary personal information.

### Reservations
- Reservation creation and modification.
- Guest assignment.
- Property/unit assignment.
- Check-in.
- Checkout.
- Reservation status.
- Occupancy tracking.
- Availability checks.

### Payments
- Payment registration.
- Advance payments.
- Partial payments.
- Outstanding balances.
- Refunds.
- Payment methods.
- Receipt generation.

Supported payment methods should accommodate cash, bank transfers and mobile money.

Manual payment registration is required for the MVP.

Do not implement online payment gateways unless explicitly requested.

### Expenses
- Expense registration.
- Expense categories.
- Actual payment date.
- Payment method.
- Supporting descriptions and references.

### Cashbook
Track financial movements independently of reservations.

Distinguish:
- Money received.
- Money paid out.
- Refunds.
- Cash balances.
- Outstanding amounts.

### Reports
Support:
- Daily reports.
- Weekly reports.
- Monthly reports.
- Yearly reports.
- Custom date ranges.

Support financial and operational reporting.

### Maintenance
- Maintenance requests.
- Maintenance activities.
- Related properties and units.
- Maintenance costs.
- Status tracking.

### Audit
Track sensitive operations, especially:
- Authentication events.
- Reservation changes.
- Payment registration.
- Refunds.
- Expense modifications.
- User and permission changes.

Financial records must not be silently overwritten or deleted.

## 6. Mandatory Business Rules

These rules are authoritative and must be respected throughout implementation.

### 6.1 Reservation Dates

Reservations use the interval:

[check_in, check_out)

The checkout date is exclusive.

For example:

A reservation from 10 January to 13 January occupies three nights:
- 10 January.
- 11 January.
- 12 January.

The accommodation becomes available on 13 January, assuming no other reservation.

### 6.2 Reservation Conflicts

An accommodation cannot have overlapping active reservations.

The system must prevent:
- Two reservations for the same unit.
- A whole-property reservation conflicting with any child-unit reservation.
- A child-unit reservation conflicting with an existing whole-property reservation.

Availability validation MUST be performed by the backend.

Concurrent booking attempts must be handled safely through database transactions and appropriate locking.

### 6.3 Reservation and Payment Separation

Creating a reservation MUST NOT automatically create a payment.

A reservation may exist without any payment.

Support:
- No payment.
- Advance payment.
- Multiple partial payments.
- Full payment.
- Refunds.

The outstanding balance must be calculated using recorded financial transactions.

### 6.4 Financial Reporting

Never treat reservation value as equivalent to cash received.

Maintain separate concepts:

- Booking value: total agreed reservation amount.
- Earned revenue: revenue allocated to occupied nights.
- Cash receipts: payments actually received.
- Refunds: money returned to guests.
- Expenses: actual amounts paid.
- Outstanding balance: amount owed by the guest.

Weekly reporting runs from Monday through Sunday.

Expenses are recognised on their actual payment date.

Allocate each occupied night to the calendar date on which that night starts.

Financial reports must distinguish earned revenue from actual cash movements.

### 6.5 Monetary Precision

Never use JavaScript floating-point arithmetic for monetary calculations.

Use Prisma Decimal and PostgreSQL NUMERIC for monetary amounts.

Every financial record must have an explicit currency.

Default currency: XAF.

### 6.6 Dates and Timezones

Use Africa/Douala as the default business timezone.

Use database DATE values for check-in and checkout dates.

Use consistent UTC timestamps for events and audit records.

Do not assume that a UTC timestamp and a local business date are interchangeable.

## 7. API Standards

All application APIs must use:

/api/v1/

Follow REST conventions.

Use:
- Appropriate HTTP methods.
- Appropriate HTTP status codes.
- Consistent response formats.
- Centralised error handling.
- Request validation with Zod.
- Pagination for collection endpoints.
- Filtering and sorting where appropriate.

Never expose internal stack traces or database errors to clients.

Document endpoints using OpenAPI.

Example successful response:

{
  "success": true,
  "data": {},
  "meta": null
}

Example error response:

{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request",
    "details": []
  }
}

Avoid leaking sensitive information in responses.

## 8. Security Requirements

Security is mandatory, not optional.

Implement:

- Secure password hashing using Argon2id.
- HTTP-only authentication cookies.
- Secure and appropriate SameSite cookie configuration.
- CSRF protection for cookie-authenticated state-changing requests.
- Role-based access control.
- Server-side authorization.
- Input validation.
- Output encoding.
- SQL injection prevention.
- XSS mitigation.
- Helmet security headers.
- Rate limiting for authentication endpoints.
- Secure session invalidation.
- Secure environment variable handling.
- Audit logging.
- Dependency vulnerability scanning.

Never:
- Store passwords in plaintext.
- Store session tokens in localStorage.
- Commit secrets or credentials.
- Trust frontend authorization.
- Expose sensitive environment variables.
- Disable TLS verification to bypass certificate problems.

The public application must use HTTPS through Vercel.

Use same-origin API requests through /api/v1 by default. Configure CORS only when cross-origin access is explicitly required, and restrict allowed origins.

Use secure cookies and environment-specific authentication configuration appropriate to Vercel deployments.

## 9. Coding Standards

### General
- Use strict TypeScript.
- Avoid any.
- Prefer explicit types and interfaces.
- Use meaningful names.
- Keep functions focused.
- Avoid duplicated business logic.
- Prefer composition over unnecessary inheritance.
- Keep modules cohesive.
- Respect Hexagonal Architecture dependency direction.
- Handle errors explicitly.
- Write maintainable code.

### ESLint and Prettier
All code must pass the configured linting and formatting rules.

Do not disable linting rules simply to silence warnings.

### Comments
Comments should explain non-obvious decisions, business constraints, and complex algorithms.

Do not add comments that merely repeat the code.

### Dependencies
Do not install a dependency without understanding its purpose.

Prefer established, maintained packages.

Avoid unnecessary packages for functionality already available in the chosen framework.

## 10. Testing Requirements

Tests must be created alongside implementation.

### Backend
Use Vitest and Supertest.

Cover:
- Domain rules and application use cases.
- Input validation.
- Authentication.
- Authorization.
- Outbound adapter and database interactions.
- Reservation conflicts.
- Concurrent reservation attempts.
- Transaction rollback.
- Payments and refunds.
- Financial calculations.
- Reporting boundaries.

Test application logic independently using mocked or in-memory outbound ports where appropriate.

### Frontend
Use Angular testing utilities and Vitest.

Test:
- Domain and application logic.
- Component behaviour.
- Pages and user interactions.
- Forms and validation.
- HTTP adapters.
- Providers and dependency injection.
- Guards.
- Interceptors.

Mock outbound dependencies appropriately.

### End-to-End
Use Playwright.

Cover complete business workflows:
1. Authentication.
2. Property creation.
3. Unit registration.
4. Guest registration.
5. Reservation creation.
6. Payment registration.
7. Check-in and checkout.
8. Expense registration.
9. Financial reporting.

### Regression
Every discovered bug involving business logic must have a regression test.

Do not claim that tests pass without actually executing them.

Never remove or weaken existing tests simply to obtain a successful test run.

## 11. Code Quality and CI/CD

GitHub Actions must validate pull requests and changes to the main branch.

The CI pipeline should include:

1. Dependency installation using lockfiles.
2. TypeScript compilation.
3. ESLint.
4. Prettier verification.
5. Backend tests.
6. Frontend tests.
7. Production builds.
8. Security and dependency scanning.
9. Playwright E2E tests in an appropriate integration environment.

Vercel must build and deploy the frontend and backend services using the repository's deployment configuration.

Production deployments must only occur after the required CI checks succeed.

Use Vercel preview deployments for validating changes before production deployment.

Maintain separate development, preview, and production environment configurations.

Never automatically run destructive database migrations against production.

## 12. Deployment Requirements

The application is deployed through Vercel Services. Do not introduce a VPS-based deployment architecture.

The root vercel.json is the source of truth for service configuration and public routing.

Expected production topology:

Internet
   |
   v
Vercel
   |
   +---- /api/* ----> backend service
   |                   |
   |                   +---- Express.js application
   |                   +---- PostgreSQL
   |
   +---- /* ---------> frontend service
                       |
                       +---- Angular application

Follow the configured service boundaries:

### Backend Service
- Root directory: backend/.
- Framework: Express.
- Entrypoint: src/app.ts.
- Export the Express application from the entrypoint.
- Keep server.ts for local development when needed.
- Do not start a separate listening server inside the Vercel deployment entrypoint.

### Frontend Service
- Root directory: frontend/.
- Framework: Angular.
- Build using npm run build.
- Use the configured output directory: dist/frontend/browser.
- Preserve SPA routing through the configured index.html rewrite.

### Routing
- Route /api/* requests to the backend service.
- Route all other requests to the frontend service.
- Preserve the /api/v1 prefix in backend route definitions.
- Keep service-level and top-level rewrites consistent with vercel.json.

### Runtime and Configuration
- Use Vercel environment variables for deployment-specific configuration and secrets.
- Never hardcode production credentials, service URLs, or environment-specific values.
- Design backend operations without assuming a permanently running process.
- Do not rely on local filesystem persistence or in-memory state shared between deployments or runtime instances.
- Initialise reusable clients outside request handlers where appropriate.
- Use database connection pooling or a connection mechanism compatible with the deployed runtime.
- Send structured application logs to standard output/error for collection through Vercel logs.
- Use the managed PostgreSQL provider's backup and restoration capabilities.

PostgreSQL must not be exposed unnecessarily to the public internet. Restrict database access using the provider's supported security and connection controls.

Do not introduce Nginx, systemd, VPS administration, or independent server-management procedures into the deployment architecture.

Document Vercel environment configuration, service routing, database configuration, deployment and rollback procedures.

## 13. Documentation Requirements

Maintain:

- README.md: installation, setup and commands.
- docs/architecture/: architecture decisions and diagrams.
- docs/database/: database model and migration information.
- docs/api/: API documentation.
- docs/requirements/: functional and non-functional requirements.
- docs/deployment/: Vercel configuration and deployment procedures.

Document the Hexagonal Architecture of both applications, including module structure, dependency direction, ports, adapters, and dependency injection.

Keep documentation synchronised with the actual implementation.

Record important architectural decisions in Architecture Decision Records (ADRs).

## 14. Git Conventions

Use Conventional Commits.

Examples:

feat(reservations): add reservation creation
fix(payments): correct partial payment balance
test(reports): add weekly reporting tests
refactor(auth): separate session handling
docs(architecture): document hexagonal modules
chore(ci): add security scanning

Do not commit:
- node_modules.
- Build artifacts.
- Environment secrets.
- Local database files.
- Temporary files.
- Generated credentials.

Never overwrite unrelated user changes.

Never force-push or rewrite shared Git history without explicit approval.

## 15. AI Agent Working Protocol

Before implementing any task:

1. Inspect the existing repository.
2. Read the relevant instructions and documentation.
3. Identify affected business modules in both applications.
4. Understand the existing Hexagonal Architecture and dependency direction.
5. Understand the relevant business rules.
6. Identify database, API, and integration implications.
7. Propose a concise implementation plan.
8. Identify security and testing implications.

During implementation:

1. Work incrementally.
2. Preserve existing architectural conventions.
3. Implement domain and application logic independently of frameworks.
4. Define or update ports before implementing their adapters.
5. Connect implementations through dependency injection and module composition.
6. Keep backend and frontend module responsibilities consistent.
7. Create or update database migrations when necessary.
8. Add automated tests.
9. Update documentation.
10. Execute relevant quality checks.

After implementation:

1. Run linting.
2. Run type checking.
3. Run relevant tests.
4. Run production builds where appropriate.
5. Verify architectural dependency direction.
6. Review the final changes.
7. Report completed work and outstanding issues.

Do not claim completion when validation has not been performed.

## 16. Approval Gates

The following operations require explicit user approval:

- Changing the approved technology stack.
- Introducing major architectural changes.
- Introducing new external paid services.
- Adding online payment processing.
- Destructive database operations.
- Production database migrations with destructive effects.
- Production deployment.
- Removing significant existing functionality.
- Changing established business rules.

Normal implementation details within the approved architecture do not require approval for every individual change.

## 17. Development Priorities

Implement in the following order:

Phase 0: Repository inspection and architecture specification.

Phase 1: Project scaffolding and development environment.

Phase 2: Database foundation, authentication and authorization.

Phase 3: Properties, units and guests.

Phase 4: Reservations and availability management.

Phase 5: Payments, refunds and outstanding balances.

Phase 6: Expenses and cashbook.

Phase 7: Financial reporting and dashboard.

Phase 8: Maintenance and audit history.

Phase 9: Integration, E2E testing and security hardening.

Phase 10: CI/CD and Vercel production deployment.

Do not skip foundational phases to build dashboard visualisations or other cosmetic features.

## 18. Final Engineering Principle

Build Residence Crystal as a reliable financial and operational management system.

Correct financial records, reservation integrity, access control, auditability, architectural consistency and data consistency take precedence over visual complexity and feature quantity.

Always prioritise a working, tested, maintainable MVP over an unnecessarily complex implementation.