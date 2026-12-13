---
trigger: glob
globs: "frontend/src/**/*.ts, frontend/src/**/*.html, frontend/src/**/*.scss, frontend/*.json"
description: "Enforces Residence Crystal frontend architecture, Hexagonal Architecture, Angular development standards, API integration, accessibility, and testing."
---

# Residence Crystal — Frontend Engineering Rules

## 1. Technology Stack

Use the existing frontend technology stack:

- Angular 22.
- TypeScript.
- Angular Router.
- Angular Signals.
- Reactive Forms.
- Angular HTTP Client.
- RxJS.
- SCSS.
- Angular Testing Utilities.
- Vitest.
- Prettier.

Use Angular standalone components.

Enable strict TypeScript and Angular template checking.

Respect the versions and dependencies already defined in `package.json`.

Do not introduce alternative frontend frameworks, state management libraries, or unnecessary dependencies without approval.

Do not introduce additional development tools without updating the project configuration appropriately.

## 2. Frontend Architecture

The application follows **Hexagonal Architecture (Ports and Adapters)** combined with feature-based organization.

Use the existing project structure:

```text
src/
├── app/
│   ├── core/
│   │   ├── auth/
│   │   ├── guards/
│   │   └── interceptors/
│   │
│   ├── shared/
│   │   ├── components/
│   │   ├── directives/
│   │   ├── pipes/
│   │   └── utils/
│   │
│   ├── layout/
│   │   ├── auth/
│   │   └── main/
│   │
│   └── features/
│       ├── health-check/
│       ├── feature1/
│       └── feature2/
│
├── styles.scss
├── main.ts
└── index.html
```

Each business feature must follow the established Hexagonal Architecture structure where appropriate:

```text
feature-name/
├── adapters/
│   ├── inbound/
│   │   ├── components/
│   │   └── pages/
│   │
│   └── outbound/
│       └── http/
│
├── application/
│   ├── use-cases/
│   └── service.ts
│
├── domain/
│
├── ports/
│   ├── inbound/
│   └── outbound/
│
├── feature-name.component.html
├── feature-name.component.scss
├── feature-name.component.ts
├── feature-name.routes.ts
└── feature-name.providers.ts
```

Adapt the structure to the actual requirements of each feature. Do not create empty layers or unnecessary files.

### Architectural responsibilities

- **Adapters/inbound:** Angular pages and components responsible for receiving user interactions and presenting application functionality.
- **Adapters/outbound:** Implementations of external dependencies, including HTTP communication.
- **Application:** Application services and use cases implementing business workflows.
- **Domain:** Framework-independent domain models and business rules.
- **Ports/inbound:** Contracts defining operations exposed by the application.
- **Ports/outbound:** Contracts defining external capabilities required by the application.
- **Feature providers:** Composition root responsible for connecting ports to their implementations.

### Dependency direction

Follow this dependency direction:

```text
Inbound Adapters
       |
       v
Inbound Ports
       ^
       |
Application Services
       |
       v
Outbound Ports
       ^
       |
Outbound Adapters
```

The domain and application layers must not depend on Angular, HttpClient, or infrastructure-specific implementations.

Use dependency injection and feature-level providers to connect implementations to their respective ports.

Avoid unnecessary cross-feature dependencies.

Do not replace the established Hexagonal Architecture with conventional feature-level folders containing unrelated components, services, and models.

## 3. Component Design

Use standalone components.

Keep components focused and reasonably small.

Separate responsibilities between:

- Presentation.
- User interaction.
- Application workflows.
- API communication.
- Application state.
- Form validation.

Use inbound components for reusable presentation and user interaction.

Use inbound pages for feature-level screens and workflows.

Keep business calculations and application workflows outside Angular components.

Use application services to coordinate use cases.

Prefer composition over oversized components with multiple responsibilities.

Use appropriate change detection strategies and avoid unnecessary rendering work.

Use modern Angular template syntax:

- `@if`
- `@else`
- `@for`
- `@switch`

Use stable tracking expressions for repeated elements.

## 4. TypeScript Standards

- Use strict TypeScript.
- Avoid `any`.
- Define explicit API contracts.
- Use interfaces and types appropriately.
- Avoid unsafe type assertions.
- Avoid duplicated interfaces.
- Separate backend DTOs from domain models when their responsibilities differ.
- Keep domain models independent of Angular.
- Use typed function signatures for important public APIs.
- Define clear contracts through application ports.

Never treat TypeScript interfaces as runtime API validation.

Assume external API responses can fail or contain unexpected data.

Translate external API responses into application-facing models inside outbound adapters.

Do not expose infrastructure-specific response structures unnecessarily to the application layer.

## 5. State Management

Use Angular Signals for appropriate local and shared reactive state.

Use:

- `signal()`
- `computed()`
- `effect()` only when necessary.

Prefer local component state for isolated UI concerns.

Use feature-level application services for state shared between related components.

Keep application state separate from presentation components.

Avoid introducing global state management unnecessarily.

Do not use effects to replace straightforward derived state.

Avoid maintaining multiple independent copies of the same authoritative data.

The backend remains the source of truth for business data.

## 6. Routing and Navigation

Use Angular Router.

Define feature routes in their respective `feature-name.routes.ts` files.

Register features through lazy-loaded routes in the application router.

Use functional guards where appropriate.

Use the existing application routing configuration rather than introducing alternative navigation mechanisms.

Authentication guards may prevent unauthenticated navigation.

Authorization must always be enforced by the backend.

Hide inaccessible navigation options when appropriate, but never treat hidden UI elements as security controls.

Use clear route naming and meaningful page titles.

Support appropriate not-found and unauthorized states.

## 7. API Integration

All backend communication must use Angular HttpClient through outbound HTTP adapters.

Use outbound ports to define the required external operations.

Keep HTTP-specific implementation details inside outbound adapters.

Use centralized API configuration rather than embedding backend URLs throughout the application.

Use HTTP interceptors for:

- Authentication-related request configuration.
- CSRF token handling.
- Standard error handling.
- Request correlation where applicable.

Use HTTP-only session cookies.

Do not attempt to read HTTP-only cookies from JavaScript.

Translate backend responses into application-facing models.

Handle:

- Loading states.
- Empty states.
- Successful responses.
- Validation errors.
- Authentication failures.
- Authorization failures.
- Network errors.
- Unexpected server errors.

Avoid embedding backend communication directly in components or application domain models.

Never implement critical business logic exclusively in the frontend.

## 8. Forms and Validation

Use Angular Reactive Forms.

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

Keep form handling in the appropriate inbound component or page.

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

Do not visually present booking value, earned revenue, and cash received as interchangeable metrics.

Follow the established shared components and global styling conventions when implementing reusable interface elements.

## 10. Responsive Design

Support:

- Desktop.
- Tablet.
- Mobile.

Prioritize desktop usability for administrative operations while ensuring that common workflows remain usable on mobile devices.

Use responsive layouts rather than maintaining separate implementations for each screen size.

Tables must have appropriate responsive behaviour.

Forms must remain usable on smaller screens.

Maintain consistent spacing, typography, colours, and layout conventions.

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

Keep authentication-related functionality in the appropriate core and infrastructure layers.

## 13. Data Formatting and Localization

Centralize reusable formatting logic in appropriate shared utilities or pipes.

### Language and Localization

- French (`fr`) is the default language of the application interface.
- English (`en`) must also be supported as an alternative interface language.
- Allow users to switch between French and English.
- All user-facing interface text must support both languages, including navigation, buttons, forms, validation messages, notifications, dialogs, and status labels.
- Avoid hardcoding user-facing text directly in components and templates.
- Use a consistent internationalization approach throughout the application.
- Ensure date, number, and currency formatting respects the selected interface language.
- Preserve French as the default language when no language preference has been configured.

Support:

- XAF as the default currency.
- Locale-aware date formatting.
- Africa/Douala business timezone.
- Consistent monetary precision.
- Consistent number formatting.

Use appropriate date-only handling for check-in and checkout values.

Do not convert unit date-only values into timestamps unnecessarily.

Do not calculate authoritative financial balances in the frontend.

Use backend-provided authoritative financial figures.

## 14. Testing

Use Angular Testing Utilities and Vitest.

Test:

- Component rendering.
- Component interactions.
- Reactive Forms.
- Application services and use cases.
- Outbound HTTP adapters.
- Port implementations and dependency injection.
- HTTP interceptors.
- Route guards.
- Loading and error states.
- Important user workflows.

Mock HTTP dependencies appropriately.

Test application and domain logic independently of Angular infrastructure wherever possible.

Do not depend on production APIs or databases in frontend unit tests.

Use Playwright for complete cross-application workflows when configured in the project.

## 15. Performance

Use:

- Lazy-loaded routes.
- Appropriate image optimization.
- Efficient list rendering.
- Pagination for large datasets.
- Appropriate caching.
- OnPush-compatible component design.
- Avoidance of unnecessary subscriptions.

Do not fetch large collections when the interface only needs a paginated subset.

Avoid unnecessary third-party dependencies.

Keep application and presentation layers efficient and avoid unnecessary state duplication.

## 16. Completion Criteria

A frontend task is not complete until:

1. The feature follows the established Hexagonal Architecture.
2. Architectural dependencies respect the Ports and Adapters pattern.
3. API integration is typed and implemented through outbound adapters.
4. Loading, error, success, and empty states are handled where applicable.
5. Forms have appropriate validation.
6. Responsive behaviour is considered.
7. Accessibility is considered.
8. Relevant automated tests exist.
9. TypeScript compilation succeeds.
10. Available linting and formatting checks pass.
11. Relevant documentation is updated.

Do not introduce unnecessary architectural layers or dependencies.

Do not modify unrelated features or existing application structures without justification.

Do not claim that checks passed without executing them.