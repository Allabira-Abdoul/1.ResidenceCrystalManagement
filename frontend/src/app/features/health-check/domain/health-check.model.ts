/** Application/domain representation of the health-check result. */
export interface HealthCheckResult {
  success: boolean;
  message: string;
  data: {
    status: string;
    timestamp: string;
    uptime: number;
    environment: string;
  };
}
