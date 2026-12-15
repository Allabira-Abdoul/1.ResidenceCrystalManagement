---
name: implement-feature
description: "Implement Residence Crystal business features end-to-end across per-module Hexagonal Architecture in Angular and Express.js, PostgreSQL, API contracts, automated tests, and documentation. Use whenever implementing a new feature or modifying an existing business workflow."
---

# Implement Feature Skill

## 1. Objective

Implement Residence Crystal features end-to-end while maintaining architectural consistency and business-rule correctness.

The implementation must cover the necessary layers:

- Database.
- Backend domain and application logic.
- Backend HTTP adapters and API.
- Frontend HTTP adapter integration.
- Frontend user interface.
- Automated tests.
- Documentation.

Do not implement isolated UI elements that have no working backend integration when the requested feature requires persistent business functionality.

## 2. Initial Context Gathering

Before implementation:

1. Read root AGENTS.md.
2. Read applicable files in .agents/rules/.
3. Read relevant documentation.
4. Inspect repository structure.
5. Inspect Git status.
6. Identify existing feature modules.
7. Inspect related database models.
8. Inspect existing API endpoints.
9. Inspect existing frontend components.
10. Identify relevant tests.

Reuse existing conventions.

Never duplicate existing functionality without a clear reason.

Never overwrite unrelated user changes.

## 3. Requirement Analysis

Convert the requested feature into explicit requirements.

Identify:

- Business objective.
- User roles involved.
- User stories.
- Acceptance criteria.
- Business rules.
- Required entities.
- Relationships.
- API operations.
- UI screens.
- Permissions.
- Validation rules.
- Error scenarios.
- Audit requirements.
- Reporting implications.

Distinguish established requirements from proposed implementation decisions.

Do not invent missing business rules.

Ask the user one focused clarification question when an unresolved requirement materially affects correctness or architecture.

## 4. Impact Analysis

Before writing code, determine:

### Database
- New entities and affected existing entities.
- Relationships, constraints, and indexes.
- Data migration and compatibility requirements.
- The business module that owns the affected domain data.
- Whether the change crosses module boundaries.

### Backend
- Business modules affected.
- Domain entities, value objects, and invariants.
- Application use cases and inbound/outbound port contracts.
- Inbound HTTP adapters, routes, and controllers.
- Outbound persistence or external-service adapters.
- Module composition and dependency-injection changes.
- Validation schemas, authorization policies, and transaction boundaries.

### Frontend
- Feature modules and their domain/application responsibilities.
- Inbound ports and application use cases.
- Pages and components acting as inbound presentation adapters.
- Outbound ports and HTTP adapters.
- Feature provider and dependency-injection changes.
- Routes, forms, and UI state management.
- Loading, empty, and error states.

### Testing
- Domain and use-case unit tests.
- Adapter and integration tests.
- API tests.
- Frontend tests.
- E2E tests.
- Regression tests.

## 5. Implementation Plan

Prepare an incremental implementation plan.

A typical plan:

1. Confirm requirements.
2. Define database changes and API contracts.
3. Implement backend domain rules and application use cases.
4. Define backend ports and implement inbound/outbound adapters.
5. Compose backend dependencies and expose required HTTP endpoints.
6. Add backend domain, use-case, and adapter tests.
7. Implement frontend domain/application logic and ports.
8. Implement frontend presentation and HTTP adapters; connect them through feature providers.
9. Add frontend domain, use-case, adapter, and component tests.
10. Add E2E tests.
11. Update documentation.
12. Execute quality checks.
13. Review changes.

For complex features, present the plan and obtain approval before proceeding.

For ordinary, well-specified features, proceed within the approved architecture.

## 6. Database Implementation

Use Prisma.

When database changes are necessary:

- Update Prisma schema.
- Create migrations.
- Inspect generated SQL.
- Preserve existing records.
- Add required constraints.
- Add appropriate indexes.
- Consider transaction boundaries.
- Validate ownership and tenant boundaries where they exist in the approved data model.
- Test migration behaviour.

Follow the database-migration skill.

Never introduce destructive schema changes without explicit approval.

## 7. Backend Implementation

Follow per-module Hexagonal Architecture.

Implement within the affected business module:

### Domain
- Business entities, value objects, and invariants.
- Framework-independent state transitions and domain rules.

### Application
- Focused use cases that implement application workflows.
- Inbound ports exposing module capabilities.
- Outbound ports defining required persistence or external services.
- Cross-module orchestration through explicitly exposed application contracts.

### Adapters
- Inbound HTTP adapters: routes and controllers that validate/translate requests and map application results to HTTP responses.
- Outbound adapters: Prisma persistence and external-service implementations of outbound ports.
- Mapping between persistence/API representations and domain/application types where necessary.

### Composition
- Register port implementations through the module composition entry point and dependency injection.
- Keep Express and Prisma dependencies inside the appropriate adapters.
- Keep controllers free of business logic and keep application/domain code independent of Express and Prisma.
- Never access another module's internal persistence implementation directly.

Never trust frontend validation. The backend remains authoritative for business rules, authorization, and data integrity.

## 8. Frontend Implementation

Use Angular standalone components and per-feature Hexagonal Architecture.

Implement within the affected feature:

### Domain and Application
- Framework-independent domain models and types.
- Focused application use cases.
- Inbound ports exposing feature operations to the UI.
- Outbound ports defining API or external capabilities required by the feature.

### Adapters
- Inbound presentation adapters: pages and components that invoke application capabilities through inbound ports.
- Outbound HTTP adapters: typed Angular HttpClient implementations of outbound ports.
- Translate API responses into application/domain types where necessary.

### Composition and UI
- Bind ports to adapters through feature-level providers and Angular dependency injection.
- Keep feature routing lazy-loaded where appropriate.
- Use Reactive Forms, Signals, loading/empty/error states, success feedback, responsive layouts, and accessible controls as appropriate.
- Do not call HttpClient directly from pages or components.

Use shared components when they genuinely improve consistency. Do not create unnecessary generic abstractions. Never implement authoritative financial calculations or reservation conflict decisions only in the frontend.

## 9. Business Rule Validation

Before considering a feature complete, check whether it affects the following invariants.

### Reservation Features
- Half-open date intervals.
- Exclusive checkout date.
- No overlapping active reservations.
- Whole-property versus individual-unit conflicts.
- Concurrent booking safety.

### Payment Features
- Reservation and payment separation.
- Multiple partial payments.
- Accurate outstanding balances.
- Refund traceability.
- Financial transaction integrity.

### Reporting Features
- Earned revenue versus cash received.
- Expense recognition on actual payment date.
- Monday-to-Sunday weekly reporting.
- Correct occupied-night allocation.
- Africa/Douala timezone boundaries.

### Security Features
- Authentication.
- Authorization.
- Organization-level isolation where an approved organization/tenant model exists.
- Input validation.
- Audit logging where necessary.

Not every feature affects every invariant. Identify the applicable ones explicitly.

## 10. Testing Strategy

Write tests alongside implementation.

### Backend Unit Tests
Test:
- Business calculations.
- Application use cases.
- Validation.
- State transitions.
- Error handling.

### Backend Integration Tests
Test:
- API endpoints.
- Database interactions.
- Authorization.
- Transactions.
- Data consistency.

### Frontend Unit Tests
Test:
- Component rendering.
- User interaction.
- Form validation.
- API service behaviour.
- Loading and error states.

### E2E Tests
Use Playwright for complete user workflows when appropriate.

Test both successful and unsuccessful scenarios.

Add regression tests for defects.

Never mock away the core business logic that the test is supposed to validate.

Use isolated test databases and data.

## 11. Security Assessment

For every feature, evaluate:

- Authentication requirements.
- Authorization requirements.
- Data ownership.
- Input validation.
- Sensitive information exposure.
- CSRF.
- XSS.
- SQL injection.
- Rate limiting.
- Audit requirements.

Ensure the backend is the final authority for all security-sensitive decisions.

## 12. Code Quality

Maintain:

- Strict TypeScript.
- Clear module boundaries and Hexagonal Architecture dependency direction.
- Consistent naming.
- Small, focused functions.
- Reusable code where justified.
- Centralized error handling.
- Consistent API responses.
- Appropriate logging.
- Minimal dependencies.

Avoid:
- Duplicated business logic.
- Large controllers.
- Oversized Angular components.
- Unnecessary abstractions.
- Hardcoded configuration.
- Silent error handling.
- Unnecessary database queries.

## 13. Documentation

Update relevant documentation.

Examples:

- API documentation.
- Database data model.
- Architecture documentation.
- Functional requirements.
- User workflow documentation.

Document important architectural decisions in ADRs.

Do not document unimplemented functionality as if it were complete.

## 14. Validation Before Completion

Run the relevant checks:

- Prisma schema validation.
- Migration validation.
- TypeScript compilation.
- ESLint.
- Prettier verification.
- Backend unit tests.
- Backend integration tests.
- Frontend tests.
- Production builds.
- Playwright tests where applicable.

Inspect the final Git diff.

Check for:
- Accidental file changes.
- Unused dependencies.
- Exposed secrets.
- Missing migrations.
- Missing tests.
- Inconsistent API contracts.
- Broken existing functionality.

Do not claim checks passed unless they were actually executed.

## 15. Feature Completion Report

Produce:

# Feature Implementation Report

## 1. Feature Summary
What was implemented and why.

## 2. Requirements
User stories and acceptance criteria addressed.

## 3. Database Changes
Schema changes, migrations and constraints.

## 4. Backend Changes
Affected modules, domain/application logic, ports, adapters, composition, and API endpoints.

## 5. Frontend Changes
Feature domain/application logic, ports, presentation/HTTP adapters, providers, routes, and forms.

## 6. Security
Authentication, authorization and data protection.

## 7. Testing
Tests added and checks executed.

## 8. Documentation
Files created or updated.

## 9. Outstanding Issues
Known limitations and unresolved requirements.

## 10. Completion Status
Clearly state whether the feature is:
- Complete.
- Partially complete.
- Blocked.

## 16. Final Principle

Implement complete, testable business functionality.

Do not prioritize generating large amounts of code over delivering a correct and maintainable feature.
