---
name: database-migration
description: "Design, create, validate, review, and safely apply PostgreSQL schema changes using Prisma Migrate. Use whenever database models, constraints, indexes, or relationships need modification."
---

# Database Migration Skill

## 1. Objective

Manage Residence Crystal database schema evolution safely and consistently.

Use:
- PostgreSQL.
- Prisma ORM.
- Prisma Migrate.
- TypeScript.
- SQL when PostgreSQL-specific features are necessary.

Preserve data integrity and compatibility with existing application functionality.

Never treat database migrations as simple schema-generation operations.

## 2. Initial Inspection

Before changing the database:

1. Read root AGENTS.md.
2. Read database-related rules.
3. Inspect prisma/schema.prisma.
4. Inspect existing migration history.
5. Inspect the affected modules, outbound ports and persistence adapters.
6. Inspect existing database constraints and indexes.
7. Inspect dependent application modules.
8. Check Git status.
9. Confirm Prisma access is confined to outbound persistence adapters and identify affected module boundaries.
10. Determine whether the database is development, testing, staging or production.

Never assume the database is empty.

Never overwrite existing migrations.

## 3. Requirements Analysis

Before designing a migration, identify:

- Why the schema change is needed.
- Which entities are affected.
- Which relationships are affected.
- Whether existing records require transformation.
- Whether nullable fields are necessary.
- Whether unique constraints are required.
- Whether indexes are necessary.
- Whether existing API contracts are affected.
- Whether existing application code remains compatible.
- Which module owns the affected domain data.
- Which outbound ports and persistence adapters must change.
- Whether a schema change crosses module boundaries.

Identify data migration requirements separately from schema migration requirements.

## 4. Schema Design

Follow these principles:

### Naming
Use consistent, meaningful model and field names.

Avoid ambiguous abbreviations.

### Primary Keys
Use a consistent identifier strategy across related entities.

Prefer UUID identifiers for externally exposed business records unless an established design decision specifies otherwise.

### Relationships
Define explicit Prisma relations and corresponding PostgreSQL foreign keys.

Choose deletion policies deliberately. Keep database access behind the owning module's outbound persistence adapters; other modules must not query another module's tables through Prisma directly. Keep persistence models and domain models appropriately separated.

### Constraints
Use:
- NOT NULL constraints.
- UNIQUE constraints.
- Foreign keys.
- CHECK constraints where appropriate.
- Appropriate database defaults.

Do not rely solely on application validation.

### Indexes
Add indexes for:
- Frequently filtered columns.
- Foreign keys where appropriate.
- Frequently joined relationships.
- Common sorting operations.
- Important reporting queries.

Avoid unnecessary indexes.

### Financial Data
Use PostgreSQL NUMERIC.

Use Prisma Decimal.

Never use FLOAT or DOUBLE PRECISION for authoritative financial amounts.

Every financial record must have an explicit currency.

### Dates
Use DATE for check-in and checkout dates.

Use timestamp types consistently for event records.

Use UTC for stored event timestamps.

## 5. Residence Crystal Data Integrity

### Reservations

Preserve the following invariants:

- Checkout is exclusive.
- Reservation intervals are [check_in, check_out).
- Check-in must precede checkout.
- Active reservations must not overlap.
- Whole-property bookings must conflict with child-unit bookings.
- Child-unit bookings must conflict with whole-property bookings.

Evaluate whether PostgreSQL exclusion constraints can enforce applicable reservation conflicts.

A property-level lock or equivalent transaction strategy may still be necessary for hierarchical whole-property and unit conflicts.

Document the selected concurrency strategy.

### Payments and Refunds

Preserve:

- Reservation-payment separation.
- Multiple payments per reservation.
- Refund traceability.
- Payment references.
- Payment dates.
- Recording-user information.
- Financial audit history.

Do not make payment records cascade-delete with reservations.

### Organization and Tenant Boundaries

Apply organization relationships and cross-organization safeguards when the approved data model includes organizations or multi-tenancy. Do not introduce organization ownership columns or tenant isolation assumptions into the MVP schema without an approved requirement. When multi-tenancy is implemented, enforce ownership consistently in application use cases and, where appropriate, database constraints.

## 6. Migration Creation

Before generating a migration:

1. Update the Prisma schema.
2. Validate the schema.
3. Generate the migration in development.
4. Inspect the generated SQL.
5. Identify destructive operations.
6. Verify indexes and constraints.
7. Evaluate existing-data compatibility.
8. Identify the affected module ports and persistence adapters, and verify their compatibility with the new schema.

Use a descriptive migration name.

Example:

```bash
npx prisma validate

npx prisma migrate dev \
  --name add_payment_reference
```

Do not use `prisma db push` as a replacement for migration history in established environments.

Never edit a migration that has already been applied to a shared environment.

## 7. Data Migrations

When existing records must change:

- Create explicit transformation logic.
- Preserve existing information.
- Define how invalid records are handled.
- Avoid accidental duplication.
- Make operations restartable where practical.
- Use transactions when appropriate.
- Consider batching large updates.
- Document expected before-and-after states.

Do not invent missing historical financial values.

Never silently replace financial records with estimated values.

## 8. Migration Safety

Classify migrations:

### SAFE
Additive changes that preserve existing application compatibility.

Examples:
- Adding an optional column.
- Adding a new independent table.
- Adding a non-blocking index using an appropriate PostgreSQL strategy.

### POTENTIALLY BREAKING
Changes requiring coordinated application updates.

Examples:
- Renaming columns.
- Changing data types.
- Adding required fields.
- Changing relationships.

### DESTRUCTIVE
Changes that can permanently remove or corrupt information.

Examples:
- Dropping columns.
- Dropping tables.
- Deleting historical records.
- Removing constraints without replacement.

Destructive changes require explicit user approval.

## 9. Backward Compatibility

When practical, use an expand-and-contract strategy.

1. Add the new schema structure.
2. Make application code compatible with old and new structures.
3. Backfill existing records.
4. Verify data correctness.
5. Switch application usage.
6. Remove obsolete structures in a separately approved migration.

Do not combine risky schema changes and unrelated feature work into one migration.

## 10. Testing

Use an isolated test database.

Test:

- Migration application.
- Expected table structures.
- Foreign key behaviour.
- Unique constraints.
- Check constraints.
- Default values.
- Nullable fields.
- Referential integrity.
- Transaction rollback.
- Existing-data preservation.
- Application compatibility.

Test important business invariants after migration.

Never test destructive migration operations against production.

## 11. Deployment Preparation

Before applying migrations to staging or production:

1. Confirm the target environment.
2. Inspect pending migration status.
3. Review generated SQL.
4. Confirm application compatibility.
5. Confirm backups exist.
6. Confirm restoration procedures.
7. Identify downtime requirements.
8. Obtain explicit approval for production execution.

Use:

```bash
npx prisma migrate status

npx prisma migrate deploy
```

Production migrations must be executed as a controlled release operation using the production database configuration and an explicitly authorized migration runner, such as a protected CI release job. Do not run migrations automatically from application startup, request handlers, or Vercel service instances. Keep migration execution separate from frontend/backend runtime deployment.

Never use `prisma migrate dev` against production.

Never use `prisma migrate reset` against production.

Never automatically resolve failed migrations without investigation.

## 12. Failure Handling

If a migration fails:

1. Stop further migration execution.
2. Inspect database state.
3. Inspect migration history.
4. Determine whether the migration partially executed.
5. Identify affected records and structures.
6. Evaluate recovery options.
7. Preserve existing data.
8. Report the failure and proposed correction.

Do not blindly rerun migrations.

Do not manually alter Prisma migration history merely to make the status appear successful.

## 13. Documentation

Update:

- docs/database/data-model.md.
- Relevant architecture documentation.
- Migration-specific notes where needed.
- API documentation if data contracts change.

Document:
- Schema changes.
- New relationships.
- Constraints.
- Indexes.
- Data transformations.
- Deployment considerations.

## 14. Migration Report

Produce:

# Database Migration Report

## 1. Objective
Why the migration is necessary.

## 2. Schema Changes
Models, fields, relations and constraints.

## 3. Migration Classification
SAFE, POTENTIALLY BREAKING or DESTRUCTIVE.

## 4. Data Impact
Existing records and required transformations.

## 5. Generated SQL
Important operations and potential risks.

## 6. Testing
Executed validation and migration tests.

## 7. Deployment Procedure
Required steps and dependencies.

## 8. Rollback or Recovery
Recovery strategy and limitations.

## 9. Approval Requirements
Identify operations requiring explicit approval.

## 15. Final Principle

Database integrity takes precedence over convenience.

Never sacrifice historical financial information or referential integrity to simplify an application change.
