import { InjectionToken, Provider } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CheckHealthPort } from './ports/inbound/check-health.port';
import { HealthCheckGatewayPort } from './ports/outbound/health-check-gateway.port';
import { HealthCheckService } from './application/health-check.service';
import { HealthHttpAdapter } from './adapters/outbound/http/health-http.adapter';

// Tokens live in the composition root so the ports remain framework-independent.
export const CHECK_HEALTH = new InjectionToken<CheckHealthPort>('CHECK_HEALTH');
export const HEALTH_CHECK_GATEWAY = new InjectionToken<HealthCheckGatewayPort>('HEALTH_CHECK_GATEWAY');

export const HEALTH_CHECK_PROVIDERS: Provider[] = [
  {
    provide: HEALTH_CHECK_GATEWAY,
    useFactory: (http: HttpClient) => new HealthHttpAdapter(http),
    deps: [HttpClient]
  },
  {
    provide: CHECK_HEALTH,
    useFactory: (gateway: HealthCheckGatewayPort) => new HealthCheckService(gateway),
    deps: [HEALTH_CHECK_GATEWAY]
  }
];
