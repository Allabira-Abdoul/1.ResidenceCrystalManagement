export interface RuntimeHealthInfo {
  timestamp: string;
  uptime: number;
  environment: string;
}

export interface HealthStatus extends RuntimeHealthInfo {
  status: 'healthys';
}
