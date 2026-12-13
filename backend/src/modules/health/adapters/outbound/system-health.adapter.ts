import { RuntimeHealthInfo } from '../../domain/health-status';
import { HealthProviderPort } from '../../ports/outbound/health-provider.port';

/** Reads process-level health information from the Node.js runtime. */
export class SystemHealthAdapter implements HealthProviderPort {
  getRuntimeInfo(): RuntimeHealthInfo {
    return {
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
    };
  }
}
