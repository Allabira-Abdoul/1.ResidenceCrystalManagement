
---
trigger: glob
globs: "frontend/src/**/*.ts, frontend/src/**/*.html, frontend/src/**/*.scss, frontend/*.json"
description: "Enforces Angular frontend architecture, component design, state management, API integration, accessibility, and testing standards."
---

# Residence Crystal — Frontend Engineering Rules

## 1. Technology Stack

Use:

- Angular.
- TypeScript.
- Angular Router.
- Angular Signals.
- Reactive Forms.
- Angular HTTP Client.
- SCSS.
- Angular Testing Utilities.
- Vitest.
- ESLint.
- Prettier.

Use Angular standalone components.

Enable strict TypeScript and Angular template checking.

Use compatible, supported stable versions.

Do not introduce alternative frontend frameworks or state management libraries without approval.

## 2. Frontend Architecture

Organize the application by business feature.

Recommended structure:

src/app/
├── core/
│   ├── auth/
│   ├── guards/
│   ├── interceptors/
│   ├── services/
│   └── models/
├── shared/
│   ├── components/
│   ├── directives/
│   ├── pipes/
│   └── utils/
├── layout/
│   ├── main-layout/
│   └── auth-layout/
└── features/
    ├── dashboard/
    ├── properties/
    ├── units/
    ├── guests/
    ├── reservations/
    ├── payments/
    ├── expenses/
    ├── cashbook/
    ├── reports/
    ├── maintenance/
    └── settings/

Each feature should contain its own components, models, services and routes as appropriate.

Avoid unnecessary cross-feature dependencies.

Keep shared functionality genuinely reusable.

Do not turn the shared directory into a repository for unrelated components.

## 3. Component Design

Use standalone components.

Keep components focused and reasonably small.

Separate:
- Presentation.
- User interaction.
- API communication.
- Application state.
- Form validation.

Use presentational components for reusable UI elements.

Use feature-level components for business workflows.

Avoid placing complex business calculations in components.

Prefer composition over oversized components with many responsibilities.

Use appropriate change detection strategies and avoid unnecessary rendering work.

Use modern Angular template syntax:

- @if
- @else
- @for
- @switch

Use stable tracking expressions for repeated elements.

## 4. TypeScript Standards

- Use strict TypeScript.
- Avoid any.
- Define explicit API models.
- Use interfaces and types appropriately.
- Avoid unsafe type assertions.
- Avoid duplicated interfaces.
- Separate API DTOs from UI-specific models when their responsibilities differ.
- Use typed function signatures for important public APIs.

Never treat TypeScript interfaces as runtime API validation.

Assume external API responses can fail or contain unexpected data.

## 5. State Management

Use Angular Signals for appropriate local and shared reactive state.

Use:
- signal()
- computed()
- effect() only when necessary.

Prefer local component state for isolated UI concerns.

Use feature-level services for state shared between related components.

Avoid introducing global state management unnecessarily.

Do not use effects to replace straightforward derived state.

Avoid maintaining multiple independent copies of the same authoritative data.

The backend remains the source of truth for business data.

## 6. Routing and Navigation

Use Angular Router.

Implement lazy loading for business features.

Use functional guards where appropriate.

Authentication guards may prevent unauthenticated navigation.

Authorization must always be enforced by the backend.

Hide inaccessible navigation options when appropriate, but never treat hidden UI elements as security controls.

Use clear route naming and meaningful page titles.

Support appropriate not-found and unauthorized states.

## 7. API Integration

All backend communication must use Angular HttpClient through typed API services.

Use a centralized API configuration.

Use HTTP interceptors for:
- Authentication-related request configuration.
- CSRF token handling.
- Standard error handling.
- Request correlation where applicable.

Use HTTP-only session cookies.

Do not attempt to read HTTP-only cookies from JavaScript.

Handle:
- Loading states.
- Empty states.
- Successful responses.
- Validation errors.
- Authentication failures.
- Authorization failures.
- Network errors.
- Unexpected server errors.

Avoid embedding backend URLs throughout components.

Never implement critical business logic exclusively in the frontend.

## 8. Forms and Validation

Use Reactive Forms.

Define explicit form controls and validation rules.

Implement:
- Required-field validation.
- Format validation.
- Appropriate length constraints.
- Numeric validation.
- Date validation.
- Conditional validation where required.

Display understandable validation messages.

Prevent duplicate submissions where appropriate.

Disable submission while a request is being processed.

Do not rely on frontend validation as a replacement for backend validation.

## 9. User Interface and Experience

Residence Crystal is a property-management and financial-management application.

Prioritize usability, clarity, and operational efficiency.

The interface should support:

### Dashboard
- Occupancy indicators.
- Reservations overview.
- Revenue summaries.
- Outstanding balances.
- Expense summaries.
- Cash movement.
- Recent activities.

### Reservations
- Calendar-based availability.
- Reservation lists.
- Booking details.
- Check-in and checkout workflows.
- Reservation status indicators.

### Financial Management
- Payment records.
- Refund records.
- Expense records.
- Cashbook.
- Financial reports.

Financial information must be easy to read and clearly distinguish different monetary concepts.

Do not visually present booking value, earned revenue and cash received as interchangeable metrics.

## 10. Responsive Design

Support:
- Desktop.
- Tablet.
- Mobile.

Prioritize desktop usability for administrative operations while ensuring that common workflows remain usable on mobile devices.

Use responsive layouts rather than maintaining separate implementations for each screen size.

Tables must have appropriate responsive behaviour.

Forms must remain usable on smaller screens.

## 11. Accessibility

Follow WCAG 2.2 AA principles where practical.

Use:
- Semantic HTML.
- Proper form labels.
- Accessible buttons.
- Keyboard navigation.
- Visible focus indicators.
- Appropriate colour contrast.
- Accessible validation messages.
- ARIA attributes only when necessary.

Do not use colour as the sole indicator of status.

Ensure dialogs and menus support keyboard interaction.

## 12. Security

Never store authentication tokens or session credentials in localStorage or sessionStorage.

Use HTTP-only session cookies.

Handle CSRF protection according to the backend authentication design.

Do not:
- Trust frontend role information.
- Expose secrets in environment files bundled into the application.
- Render untrusted HTML directly.
- Disable browser security protections.
- Assume that hidden buttons or routes provide authorization.

Avoid unsafe DOM manipulation.

Use Angular's standard template escaping and sanitization.

## 13. Data Formatting

Centralize reusable formatting logic.

Support:
- XAF as the default currency.
- Locale-aware date formatting.
- Africa/Douala business timezone.
- Consistent monetary precision.
- Consistent number formatting.

Use appropriate date-only handling for check-in and checkout values.

Do not convert accommodation date-only values into timestamps unnecessarily.

Do not calculate authoritative financial balances in the frontend.

Use backend-provided authoritative financial figures.

## 14. Testing

Use Angular Testing Utilities and Vitest.

Test:
- Component rendering.
- Component interactions.
- Reactive Forms.
- API services.
- HTTP interceptors.
- Route guards.
- Loading and error states.
- Important user workflows.

Mock HTTP dependencies appropriately.

Do not depend on production APIs or databases in frontend unit tests.

Use Playwright for complete cross-application workflows.

## 15. Performance

Use:
- Lazy-loaded routes.
- Appropriate image optimization.
- Efficient list rendering.
- Pagination for large datasets.
- Appropriate caching.
- OnPush-compatible design.
- Avoidance of unnecessary subscriptions.

Do not fetch large collections when the interface only needs a paginated subset.

Avoid unnecessary third-party dependencies.

## 16. Completion Criteria

A frontend task is not complete until:

1. The feature follows the established architecture.
2. API integration is typed.
3. Loading, error and empty states exist.
4. Forms have appropriate validation.
5. Responsive behaviour is considered.
6. Accessibility is considered.
7. Relevant automated tests exist.
8. TypeScript compilation succeeds.
9. Linting and formatting checks pass.
10. Relevant documentation is updated.

Do not claim that checks passed without executing them.
