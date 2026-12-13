import { HealthStatus } from '../../domain/health-status';

export interface GetHealthStatusPort {
  execute(): Promise<HealthStatus>;
}
