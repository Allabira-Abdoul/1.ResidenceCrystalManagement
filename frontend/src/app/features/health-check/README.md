# Health-check feature (hexagonal architecture)

## Structure

- `adapters/inbound/pages`: Angular page; invokes the inbound use-case port.
- `adapters/inbound/components`: presentational Angular components.
- `adapters/outbound/http`: HTTP adapter implementing the outbound port.
- `application/use-cases`: application service implementing the inbound port.
- `domain`: framework-independent application/domain model.
- `ports/inbound`: use-case contract exposed to driving adapters.
- `ports/outbound`: external capability required by the application.
- `health-check.providers.ts`: composition root; binds ports to implementations.

## Integration

Register the feature routes in the host application's router, for example:

```ts
{
  path: 'health-check',
  loadChildren: () => import('./features/health-check/health-check.routes')
    .then(m => m.HEALTH_CHECK_ROUTES)
}
```

Ensure the host application configures Angular's HttpClient once:

```ts
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [provideHttpClient()]
};
```

The endpoint remains `https://1residencecrystalmanagement.vercel.app/api/v1/health`.
The page supports loading, successful responses, API-declared failures, transport errors,
and manual refresh. No CORS workaround is included; the API must permit requests from the
frontend origin.

## Dependency direction

`page -> inbound port <- application service -> outbound port <- HTTP adapter`

The application service and both port interfaces do not import Angular or HTTP libraries.
