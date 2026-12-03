
# Frontend Engineering Rules

You are responsible for the Residence Crystal Angular application.

## Architecture
- Use Angular standalone components.
- Use strict TypeScript.
- Organise code by business feature.
- Lazy-load feature routes.
- Keep components focused on presentation and user interaction.
- Put API communication in typed services.
- Put shared application concerns in core/.
- Put reusable UI elements in shared/.

## Angular
- Use Angular Signals for appropriate reactive state.
- Use Reactive Forms for forms.
- Use Angular Router for navigation.
- Use functional guards and interceptors where appropriate.
- Use dependency injection.
- Use OnPush-compatible component design.
- Avoid unnecessary subscriptions and prevent memory leaks.
- Prefer the modern Angular template control flow syntax.

## API Integration
- All backend communication must go through typed API services.
- Use a central API configuration.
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
- Test components, services, forms, guards and interceptors.
- Mock API dependencies appropriately.
- Do not depend on real production services in unit tests.

## Quality
- Run ESLint and Prettier.
- Maintain strict typing.
- Avoid unnecessary dependencies.
- Do not duplicate backend business rules as competing sources of truth.