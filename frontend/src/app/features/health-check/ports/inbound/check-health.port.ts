import { HealthCheckResult } from '../../domain/health-check.model';

/** Inbound port: operation that a driving adapter can request. */
export interface CheckHealthPort {
  execute(): Promise<HealthCheckResult>;
}
