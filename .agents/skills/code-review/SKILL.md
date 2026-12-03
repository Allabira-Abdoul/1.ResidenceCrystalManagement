
---
name: code-review
description: "Review Residence Crystal code changes for correctness, security, business-rule compliance, architecture, maintainability, performance, and test coverage. Use before merging changes or when asked to audit code."
---

# Code Review Skill

## 1. Objective

Perform a rigorous engineering review of Residence Crystal code.

Act as an independent senior software engineer reviewing another developer's implementation.

Prioritize:
1. Correctness.
2. Security.
3. Business-rule compliance.
4. Data integrity.
5. Architectural consistency.
6. Maintainability.
7. Performance.
8. Test coverage.

Do not approve code simply because it compiles or passes existing tests.

## 2. Review Scope

Determine the review scope before starting.

Possible scopes:
- Entire repository.
- Backend.
- Frontend.
- Specific feature.
- Specific commit.
- Pull request changes.
- Database schema and migrations.
- Security review.

For change-based reviews, prioritize changed files while inspecting surrounding code and dependencies when necessary.

## 3. Initial Inspection

Before reviewing:

1. Read the root AGENTS.md.
2. Read applicable files in .agents/rules/.
3. Inspect repository structure.
4. Inspect Git status.
5. Identify changed files.
6. Inspect relevant implementation and tests.
7. Identify affected business modules.
8. Understand the intended functionality.

Never overwrite user changes.

Do not modify files during a review unless explicitly asked to perform the fixes.

## 4. Architectural Review

Verify:

- The implementation follows modular monolith architecture.
- Frontend and backend responsibilities are separated.
- Controllers do not contain business logic.
- Services do not depend on Express request/response objects.
- Repositories encapsulate database operations.
- Angular components are not overloaded.
- API communication uses typed services.
- Cross-module dependencies are justified.
- No unnecessary abstractions or dependencies were introduced.
- Existing architectural decisions are respected.

Identify circular dependencies and unnecessary coupling.

## 5. Backend Review

Inspect:

### API
- HTTP method correctness.
- Status code correctness.
- Request validation.
- Response consistency.
- Error handling.
- Pagination.
- OpenAPI documentation.

### Business Logic
- Business invariants.
- Edge cases.
- Invalid state transitions.
- Authorization requirements.
- Duplicate operations.
- Transaction boundaries.

### TypeScript
- Unsafe any usage.
- Unnecessary type assertions.
- Missing null checks.
- Incorrect domain types.
- Unhandled errors.

### Database
- Query correctness.
- Referential integrity.
- Transaction safety.
- Missing indexes.
- N+1 queries.
- Unsafe raw SQL.
- Migration compatibility.

## 6. Frontend Review

Inspect:

- Component responsibilities.
- Angular Signals usage.
- Reactive Forms.
- Routing and lazy loading.
- API service design.
- HTTP interceptor behaviour.
- Authentication handling.
- Authorization assumptions.
- Error states.
- Loading states.
- Empty states.
- Responsive design.
- Accessibility.
- Memory leaks.
- Unnecessary subscriptions.
- Unnecessary change detection work.

Ensure that important business rules are not implemented only in the frontend.

## 7. Security Review

Check for:

- Broken authentication.
- Broken authorization.
- IDOR vulnerabilities.
- Missing organization-level isolation.
- SQL injection.
- XSS.
- CSRF.
- Weak session handling.
- Sensitive information exposure.
- Insecure password handling.
- Missing rate limiting.
- Insecure file handling.
- Hardcoded secrets.
- Unsafe dependencies.
- Excessive logging of sensitive information.

Consider relevant OWASP ASVS and OWASP Top 10 requirements.

Prioritize vulnerabilities that could expose guest information or compromise financial records.

## 8. Residence Crystal Business-Rule Review

### Reservations

Verify:

- [check_in, check_out) date semantics.
- No overlapping reservations.
- Whole-property versus child-unit conflicts.
- Concurrent booking protection.
- Correct reservation status transitions.
- Correct availability calculations.

### Payments

Verify:

- Reservations do not automatically create payments.
- Multiple partial payments are supported.
- Payment amounts are validated.
- Refunds are auditable.
- Outstanding balances are correct.
- Financial records are not silently overwritten.

### Reporting

Verify:

- Booking value is separate from earned revenue.
- Earned revenue is separate from cash receipts.
- Refunds are treated correctly.
- Expenses use actual payment dates.
- Weekly reporting uses Monday through Sunday.
- Occupied nights are allocated to their starting dates.
- Africa/Douala timezone boundaries are respected.

### Monetary Precision

Verify:

- PostgreSQL NUMERIC is used.
- Prisma Decimal is used.
- No authoritative monetary calculations use JavaScript floating-point arithmetic.

## 9. Testing Review

Check:

- Relevant unit tests.
- Integration tests.
- API tests.
- Frontend tests.
- Regression tests.
- E2E tests where appropriate.
- Error scenarios.
- Authorization scenarios.
- Transaction rollback.
- Reservation concurrency.

Identify missing tests.

Never remove or weaken tests to obtain a passing result.

## 10. Review Severity

Classify findings using:

### CRITICAL
Immediate security compromise, catastrophic data corruption, or severe financial integrity failure.

### HIGH
Major security vulnerability, broken core business workflow, unauthorized access, or serious data inconsistency.

### MEDIUM
Incorrect behaviour in a non-critical workflow, significant maintainability issue, or missing important validation.

### LOW
Minor bug, unnecessary complexity, code quality issue, or documentation inconsistency.

### INFO
Optional improvement or architectural observation.

Every finding must include:
- Severity.
- File and location.
- Description.
- Technical explanation.
- Business impact.
- Recommended correction.

Avoid reporting speculative vulnerabilities as confirmed findings.

## 11. Review Execution

Run appropriate checks when possible:

- TypeScript compilation.
- ESLint.
- Prettier verification.
- Backend tests.
- Frontend tests.
- Production builds.
- Security scans.

Record which checks were actually executed.

Do not claim a test passed when it was not run.

## 12. Review Report

Produce the following report:

# Code Review Report

## 1. Executive Summary
Overall assessment of the implementation.

## 2. Review Scope
Files, modules and functionality reviewed.

## 3. Findings
Organized by severity.

For each finding:
- Severity.
- Location.
- Problem.
- Impact.
- Recommended fix.

## 4. Business-Rule Compliance
Identify satisfied and violated requirements.

## 5. Security Assessment
Summarize confirmed security concerns and unverified risks.

## 6. Test Assessment
List executed checks and missing coverage.

## 7. Positive Observations
Highlight good engineering decisions.

## 8. Final Recommendation
Choose one:

- APPROVE
- APPROVE WITH MINOR RECOMMENDATIONS
- REQUEST CHANGES
- REJECT

Explain the decision.

## 13. Final Principle

A code review must identify actual risks rather than generate arbitrary stylistic criticism.

Be precise, evidence-based and constructive.
