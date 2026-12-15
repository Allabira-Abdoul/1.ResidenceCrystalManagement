# Frontend Engineering Rules

You are responsible for the Residence Crystal Angular application.

## Architecture
- Use Angular standalone components.
- Use strict TypeScript.
- Organise code by business feature.
- Follow per-feature Hexagonal Architecture (Ports and Adapters).
- Organise each feature into domain, application, ports and adapters.
- Keep domain models and application logic independent of Angular and HTTP infrastructure.
- Define inbound ports for operations exposed to the UI.
- Define outbound ports for required API and external capabilities.
- Implement pages and components as inbound presentation adapters.
- Implement HTTP communication as outbound adapters.
- Use feature.providers.ts as the feature composition root.
- Use dependency injection to bind ports to their implementations.
- Lazy-load feature routes.
- Keep application-wide concerns in core/.
- Keep reusable UI components and utilities in shared/.
- Keep application shells and navigation in layout/.
- Prevent features from accessing other features' internal implementations.

## Angular
- Use Angular Signals for appropriate reactive state.
- Use Reactive Forms for forms.
- Use Angular Router for navigation.
- Use functional guards and interceptors where appropriate.
- Use dependency injection and typed providers.
- Use OnPush-compatible component design.
- Avoid unnecessary subscriptions and prevent memory leaks.
- Prefer the modern Angular template control flow syntax.
- Keep components focused on presentation and user interaction.
- Keep application use cases independent of Angular components.

## API Integration
- All backend communication must go through outbound HTTP adapters.
- Define typed outbound ports and implement them using Angular HttpClient.
- Keep HTTP requests out of components, pages, domain and application layers.
- Register feature-specific implementations through feature.providers.ts.
- Use a central API configuration.
- Use /api/v1 as the API prefix.
- Prefer same-origin API requests through Vercel routing.
- Handle loading, empty, success and error states.
- Use a consistent error-handling strategy.
- Never implement business-critical calculations exclusively in the frontend.
- Never assume a user is authorised because a route is hidden.

## UI/UX
- Build a responsive management dashboard.
- Prioritise desktop usability while supporting mobile devices.
- Use consistent spacing, typography, colours and components.
- Make tables, forms and financial information readable.
- Provide clear feedback for successful and unsuccessful operations.
- Use accessible HTML and keyboard navigation.
- Confirm destructive user actions.

## Testing
- Use Angular testing utilities and Vitest.
- Test domain rules and application use cases independently.
- Test components, pages and user interactions.
- Test forms and validation.
- Test HTTP adapters and feature providers.
- Test guards and interceptors.
- Mock outbound port implementations appropriately.
- Do not depend on real production services in unit tests.

## Quality
- Run ESLint and Prettier.
- Maintain strict typing.
- Verify architectural dependency direction.
- Avoid unnecessary dependencies.
- Keep domain and application logic independent of Angular infrastructure.
- Do not duplicate backend business rules as competing sources of truth.
- Ensure the application builds successfully using the configured Vercel build configuration.
- Never expose secrets through frontend environment configuration.