
---
name: implement-feature
description: "Implement Residence Crystal business features end-to-end across Angular, Express.js, PostgreSQL, API contracts, automated tests, and documentation. Use whenever implementing a new feature or modifying an existing business workflow."
---

# Implement Feature Skill

## 1. Objective

Implement Residence Crystal features end-to-end while maintaining architectural consistency and business-rule correctness.

The implementation must cover the necessary layers:

- Database.
- Backend domain and application logic.
- Backend API.
- Frontend API integration.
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
- New entities.
- Existing entities affected.
- New relationships.
- Required constraints.
- Required indexes.
- Migration implications.
- Data migration requirements.

### Backend
- Modules affected.
- New services.
- New repository methods.
- New API endpoints.
- Validation schemas.
- Authorization policies.
- Transaction boundaries.

### Frontend
- New routes.
- New components.
- New forms.
- API services.
- State management.
- Reusable UI components.
- Loading and error states.

### Testing
- Unit tests.
- Integration tests.
- API tests.
- Frontend tests.
- E2E tests.
- Regression tests.

## 5. Implementation Plan

Prepare an incremental implementation plan.

A typical plan:

1. Confirm requirements.
2. Define database changes.
3. Define API contracts.
4. Implement backend domain logic.
5. Implement backend persistence.
6. Implement backend endpoints.
7. Add backend tests.
8. Implement frontend API services.
9. Implement frontend components and forms.
10. Add frontend tests.
11. Add E2E tests.
12. Update documentation.
13. Execute quality checks.
14. Review changes.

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
- Validate organizational ownership.
- Test migration behaviour.

Follow the database-migration skill.

Never introduce destructive schema changes without explicit approval.

## 7. Backend Implementation

Follow modular and layered architecture.

Implement:

### Domain and Application Logic
- Business rules.
- Use cases.
- State transitions.
- Validation of business invariants.
- Cross-module orchestration.

### Persistence
- Repository methods.
- Prisma operations.
- Transactions.
- Database constraints.

### API
- Routes.
- Controllers.
- Request schemas.
- Authorization middleware.
- Standardized responses.
- Error handling.
- OpenAPI documentation.

Keep business logic outside controllers.

Never trust frontend validation.

Ensure organization-level data access restrictions.

## 8. Frontend Implementation

Use Angular standalone components.

Implement:

- Feature routes.
- Components.
- Typed API services.
- Reactive Forms.
- Signals where appropriate.
- Loading states.
- Empty states.
- Error states.
- Success feedback.
- Responsive layouts.
- Accessible controls.

Use shared components when they genuinely improve consistency.

Do not create unnecessary generic abstractions.

Never implement authoritative financial calculations or reservation conflict decisions only in the frontend.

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
- Organization-level isolation.
- Input validation.
- Audit logging where necessary.

Not every feature affects every invariant. Identify the applicable ones explicitly.

## 10. Testing Strategy

Write tests alongside implementation.

### Backend Unit Tests
Test:
- Business calculations.
- Service logic.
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
- Clear module boundaries.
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
Modules, services, repositories and API endpoints.

## 5. Frontend Changes
Routes, components, forms and API services.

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
