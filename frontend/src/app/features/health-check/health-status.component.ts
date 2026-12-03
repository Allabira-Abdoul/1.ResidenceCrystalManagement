import { Component, inject } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, Observable, of } from 'rxjs';
import { HealthService, HealthApiResponse } from './services/health.service';

@Component({
  selector: 'app-health-status',
  standalone: true,
  imports: [DatePipe, DecimalPipe],
  templateUrl: './health-status.component.html' 
})
export class HealthStatusComponent {
  private readonly healthService = inject(HealthService);

  readonly healthResponse = toSignal(
    this.healthService.getHealthStatus().pipe(
      catchError((err): Observable<HealthApiResponse> => {
        console.error('Health check failed:', err);
        return of({
          success: false,
          message: 'Unable to reach Residence Crystal API',
          data: {
            status: 'unreachable',
            timestamp: new Date().toISOString(),
            uptime: 0,
            environment: 'unknown'
          }
        });
      })
    )
  );
}