import { HealthCheckResult } from '../domain/health-check.model';
import { CheckHealthPort } from '../ports/inbound/check-health.port';
import { HealthCheckGatewayPort } from '../ports/outbound/health-check-gateway.port';

/** Application use case. Framework- and transport-independent. */
export class HealthCheckService implements CheckHealthPort {
  constructor(private readonly gateway: HealthCheckGatewayPort) { }

  execute(): Promise<HealthCheckResult> {
    return this.gateway.check();
  }
}
