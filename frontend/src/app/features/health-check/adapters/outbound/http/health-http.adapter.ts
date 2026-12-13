import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { HealthCheckGatewayPort } from '../../../ports/outbound/health-check-gateway.port';
import { HealthCheckResult } from '../../../domain/health-check.model';

interface HealthApiResponse {
  success: boolean;
  message: string;
  data: {
    status: string;
    timestamp: string;
    uptime: number;
    environment: string;
  };
}

export class HealthHttpAdapter implements HealthCheckGatewayPort {
  private readonly endpoint = 'https://1residencecrystalmanagement.vercel.app/api/v1/health';
  // private readonly endpoint = 'http://localhost:3000/api/v1/health';

  constructor(private readonly http: HttpClient) {}

  async check(): Promise<HealthCheckResult> {
    const response = await firstValueFrom(
      this.http.get<HealthApiResponse>(this.endpoint)
    );

    // Translate the backend response into the application-facing model.
    return {
      success: response.success,
      message: response.message,
      data: {
        status: response.data.status,
        timestamp: response.data.timestamp,
        uptime: response.data.uptime,
        environment: response.data.environment
      }
    };
  }
}
