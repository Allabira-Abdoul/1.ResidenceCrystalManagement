import { GetHealthStatusUseCase } from './use-cases/get-health-status.use-case';
import { GetHealthStatusPort } from '../ports/inbound/get-health-status.port';
import { HealthProviderPort } from '../ports/outbound/health-provider.port';

/** Composition entry point for the health application. */
export const createHealthService = (
  healthProvider: HealthProviderPort,
): GetHealthStatusPort => new GetHealthStatusUseCase(healthProvider);
