---
trigger: always_on
description: "Enforces Residence Crystal system architecture, module boundaries, design principles, and architectural decision-making."
---

# Residence Crystal — Architecture Rules

## 1. Architectural Objective

Maintain a modular, maintainable, secure, and extensible property management system.

The architecture must support:
- Property and unit management.
- Guest management.
- Reservation and availability management.
- Payment and refund management.
- Expense and cashbook management.
- Financial reporting.
- User management and authorization.
- Audit logging.

The initial deployment targets a single property-management business, but the data model should support future multi-property SaaS operation.

Prioritize business correctness, maintainability, data integrity, and security over unnecessary architectural complexity.

## 2. Architectural Style

Use a modular monolith.

The repository contains two independent applications:

- frontend/: Angular application.
- backend/: Express.js application.

Both applications communicate through a versioned REST API.

PostgreSQL is the primary source of truth.

Do not introduce microservices or distributed infrastructure without explicit approval.

Avoid:
- Unnecessary service decomposition.
- Distributed transactions.
- Message brokers without a demonstrated requirement.
- Kubernetes for the initial deployment.
- Unnecessary abstraction layers.
- Premature optimization.

## 3. Architectural Boundaries

Maintain clear boundaries between the following responsibilities.

### Frontend
Responsible for:
- User interface rendering.
- User interaction.
- Client-side navigation.
- Form handling.
- Display validation.
- API communication.
- Presentation state.

The frontend must not be the authoritative source of business rules or authorization decisions.

### Backend
Responsible for:
- Business rules.
- Authentication.
- Authorization.
- Request validation.
- Business workflows.
- Financial calculations.
- Reservation integrity.
- Data access orchestration.
- Audit operations.

### Database
Responsible for:
- Persistent storage.
- Referential integrity.
- Uniqueness constraints.
- Data consistency.
- Transactions.
- Appropriate database-level constraints.

Never rely exclusively on frontend validation to protect business data.

## 4. Backend Architectural Principles

Use feature-based modular architecture with Hexagonal Architecture (Ports and Adapters) within each domain-oriented module.

Keep the existing module structure and organize responsibilities around:

1. Presentation: inbound adapters, routes, controllers and middleware.
2. Application: use cases, services and orchestration.
3. Domain: entities, business rules and domain policies.
4. Infrastructure: outbound adapters, repositories, database access and external integrations.
5. Ports: inbound and outbound interfaces defining module boundaries.

Keep modules cohesive and avoid unnecessary coupling.

Dependencies must point inward, toward the domain. Application logic must depend on abstractions rather than infrastructure implementations.

A module must not directly manipulate another module's database tables through its own repository.

Cross-module operations should use clearly defined service interfaces, ports or application-level orchestration.

Avoid circular dependencies.

Do not place business logic in Express controllers.

Do not expose Express request and response objects to application or domain logic.

## 5. Frontend Architectural Principles

Use Angular standalone components and feature-based architecture with Hexagonal Architecture (Ports and Adapters) within each business feature.

Preserve the existing frontend structure:

- core/: application-wide infrastructure.
- shared/: reusable presentation components and utilities.
- layout/: application layouts.
- features/: business functionality.

Within each feature, separate responsibilities into:

1. Presentation: pages, components and UI state (inbound adapters).
2. Application: use cases and application services.
3. Domain: business models, rules and domain services.
4. Infrastructure: API clients and external integrations (outbound adapters).
5. Ports: inbound and outbound interfaces defining feature boundaries.

Use:
- Lazy-loaded feature routes.
- Typed API services and DTOs.
- Reactive Forms.
- Angular Signals where appropriate.
- Functional route guards and HTTP interceptors.
- Angular dependency injection to connect ports and adapters.
- Reusable UI components.

Keep domain and application logic independent of Angular and infrastructure implementations.

Features must communicate through clearly defined interfaces rather than accessing each other's internal implementations.

Keep presentation concerns separate from API and business concerns.

## 6. API Architecture

All application endpoints must be versioned under:

/api/v1/

Use REST conventions.

Maintain:
- Consistent request validation.
- Consistent response structures.
- Centralized error handling.
- Pagination for collections.
- Explicit authorization policies.
- OpenAPI documentation.

Avoid exposing internal implementation details through API responses.

The frontend must communicate with the backend through API services rather than accessing the database or implementing direct persistence logic.

## 7. Database Architecture

Use PostgreSQL as the source of truth.

Use Prisma for standard database access and migrations.

Database design must prioritize:
- Referential integrity.
- Explicit relationships.
- Correct cardinality.
- Appropriate indexes.
- Transaction safety.
- Financial precision.
- Auditable records.

Use PostgreSQL NUMERIC without decimal places for monetary values and Prisma Decimal without decimal places in TypeScript.

Use DATE for unit check-in and checkout dates.

Use UTC timestamps for events and audit records.

Use explicit deletion policies. Financial and audit records must not be silently deleted.

## 8. Multi-Property Readiness

Introduce a Property entity.

Business records must have a clearly defined property ownership boundary.

Enforce property-level access on the backend.

Never rely on a frontend property selector to determine data access.

Avoid unnecessary multi-tenancy complexity in the MVP.

Do not introduce database-per-tenant or schema-per-tenant architecture without approval.

## 9. Critical Business Invariants

### Reservations

Use half-open date intervals:

[check_in, check_out)

The checkout date is exclusive.

Prevent:
- Overlapping reservations for the same unit.
- Whole-property bookings conflicting with child-unit bookings.
- Individual-unit bookings conflicting with whole-property bookings.

Availability validation must occur on the backend.

Handle concurrent reservation creation using database transactions and appropriate locking.

### Financial Records

Keep reservation records independent of payment records.

A reservation must not automatically create a payment.

Support:
- Advance payments.
- Multiple partial payments.
- Full payments.
- Refunds.
- Outstanding balances.

Distinguish:
- Reservation value.
- Earned revenue.
- Cash received.
- Refunds.
- Expenses paid.
- Outstanding balances.
- Net cash movement.

Use decimal-safe arithmetic.

### Reporting

Weekly reporting uses Monday through Sunday.

Allocate unit revenue to the date on which each occupied night starts.

Recognize expenses on their actual payment date.

Use Africa/Douala as the default business timezone.

## 10. Security Architecture

Enforce security at the backend and database boundaries.

Use:
- HTTP-only authentication cookies.
- CSRF protection.
- Server-side authorization.
- Role-based access control.
- Argon2id password hashing.
- Secure environment configuration.
- Input validation.
- Audit logging.
- Rate limiting.
- HTTPS in production.

Never trust client-provided user IDs, property IDs, role names, or permission claims without validating them against the authenticated session and authorized database records.

## 11. Architectural Decision-Making

Before introducing an architectural change:

1. Identify the existing design.
2. Identify the limitation being addressed.
3. Evaluate alternative approaches.
4. Explain operational complexity.
5. Explain security and maintenance implications.
6. Evaluate the effect on existing modules.
7. Document significant decisions in an Architecture Decision Record.

Do not change the approved architecture merely because another technology or pattern is fashionable.

Major architectural changes require explicit user approval.

## 12. Documentation

Keep the following documentation current:

- docs/architecture/system-architecture.md
- docs/architecture/decisions/
- docs/database/data-model.md
- docs/api/api-design.md
- docs/deployment/deployment-architecture.md

Documentation must describe the actual implementation rather than an aspirational design.

## 13. Final Principle

Prefer simple, explicit, cohesive components with well-defined responsibilities.

The architecture must make Residence Crystal easier to develop, test, secure, deploy, and maintain.