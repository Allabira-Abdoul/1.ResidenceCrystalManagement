import { RuntimeHealthInfo } from '../../domain/health-status';

export interface HealthProviderPort {
  getRuntimeInfo(): RuntimeHealthInfo;
}
