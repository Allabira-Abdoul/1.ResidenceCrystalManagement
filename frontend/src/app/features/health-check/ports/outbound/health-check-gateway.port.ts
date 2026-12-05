import { HealthCheckResult } from '../../domain/health-check.model';

/** Outbound port: capability required by the application to check API health. */
export interface HealthCheckGatewayPort {
  check(): Promise<HealthCheckResult>;
}
