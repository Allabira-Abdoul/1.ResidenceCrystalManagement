
---
trigger: always_on
description: "Testing and quality assurance requirements for Residence Crystal."
---

# Testing Rules

- Tests are part of implementation, not an optional final phase.
- Use Vitest and Supertest for backend testing.
- Use Angular testing utilities and Vitest for frontend testing.
- Use Playwright for end-to-end testing.
- Every business-critical feature must have automated tests.
- Use isolated test data.
- Never depend on production databases in automated tests.
- Test error paths and invalid input.
- Test access-control restrictions.
- Test reservation overlap and concurrency.
- Test financial calculations and date boundaries.
- Test transaction rollback.
- Never weaken existing tests to make CI pass.
- Never report tests as successful unless they were executed.