import { HealthStatus } from '../../domain/health-status';
import { GetHealthStatusPort } from '../../ports/inbound/get-health-status.port';
import { HealthProviderPort } from '../../ports/outbound/health-provider.port';

export class GetHealthStatusUseCase implements GetHealthStatusPort {
  constructor(private readonly healthProvider: HealthProviderPort) {}

  async execute(): Promise<HealthStatus> {
    return {
      status: 'healthys',
      ...this.healthProvider.getRuntimeInfo(),
    };
  }
}
