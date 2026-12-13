
---
trigger: glob
globs: "backend/prisma/**, backend/src/modules/**/*.repository.ts"
description: "Database design, PostgreSQL integrity and migration rules."
---

# Database Rules

1. PostgreSQL is the source of truth.
2. Prisma is the default database access layer.
3. Every schema change must have a migration.
4. Never modify migrations already applied to shared environments.
5. Use explicit foreign keys and deletion policies.
6. Add indexes for frequently queried columns and relationships.
7. Use NUMERIC without decimal places and Prisma Decimal without decimal places for monetary values.
8. Use DATE for unit booking dates.
9. Use UTC timestamps for event records.
10. Use database transactions for multi-step financial and reservation operations.
11. Never use application-only validation as a substitute for database integrity.
12. Never execute destructive migrations against production without explicit approval.
13. Document raw SQL and PostgreSQL-specific constraints.
14. Ensure concurrent reservation creation cannot bypass availability checks.
15. Preserve auditability of financial operations.