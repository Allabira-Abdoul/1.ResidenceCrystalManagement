import { Component, Input } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { HealthCheckResult } from '../../../domain/health-check.model';

@Component({
  selector: 'app-health-status-card',
  standalone: true,
  imports: [DatePipe, DecimalPipe],
  template: `
    <section class="status-card" [class.unhealthy]="!result.success" aria-live="polite">
      <div class="status-heading">
        <h2>API status</h2>
        <span class="status-pill">{{ result.data.status }}</span>
      </div>
      <p class="message">{{ result.message }}</p>
      <dl>
        <div><dt>Environment</dt><dd>{{ result.data.environment }}</dd></div>
        <div><dt>Uptime</dt><dd>{{ result.data.uptime | number:'1.0-2' }} seconds</dd></div>
        <div><dt>Checked at</dt><dd>{{ result.data.timestamp | date:'medium' }}</dd></div>
      </dl>
    </section>
  `,
  styles: [`
    .status-card { padding: 1.25rem; border: 1px solid #bbf7d0; border-radius: .75rem; background: #f0fdf4; color: #14532d; }
    .status-card.unhealthy { border-color: #fecaca; background: #fef2f2; color: #991b1b; }
    .status-heading { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
    h2 { margin: 0; font-size: 1.1rem; }
    .status-pill { padding: .25rem .65rem; border-radius: 999px; background: #dcfce7; font-weight: 600; text-transform: uppercase; font-size: .8rem; }
    .message { margin: .75rem 0 1rem; }
    dl { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 1rem; margin: 0; }
    dt { color: #64748b; font-size: .8rem; }
    dd { margin: .25rem 0 0; font-weight: 600; overflow-wrap: anywhere; }
  `]
})
export class HealthStatusCardComponent {
  @Input({ required: true }) result!: HealthCheckResult;
}
