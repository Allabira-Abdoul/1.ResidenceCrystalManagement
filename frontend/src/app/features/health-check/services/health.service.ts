import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface HealthData {
  status: string;
  timestamp: string;
  uptime: number;
  environment: string;
}

export interface HealthApiResponse {
  success: boolean;
  message: string;
  data: HealthData;
}

@Injectable({
  providedIn: 'root'
})
export class HealthService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://1residencecrystalmanagement.vercel.app/api/v1/health';

  getHealthStatus(): Observable<HealthApiResponse> {
    return this.http.get<HealthApiResponse>(this.apiUrl);
  }
}