import { Component, OnInit, inject, signal } from '@angular/core';
import { HealthCheckResult } from '../../../domain/health-check.model';
import { CHECK_HEALTH } from '../../../health-check.providers';
import { HealthStatusCardComponent } from '../components/health-status-card.component';

@Component({
  selector: 'app-health-status-page',
  standalone: true,
  imports: [HealthStatusCardComponent],
  template: `
    <main class="health-page">
      <header class="page-header">
        <div>
          <h1>API health check</h1>
          <p>Current availability of the Residence Crystal API.</p>
        </div>
        <button type="button" (click)="refresh()" [disabled]="loading()">
          {{ loading() ? 'Checking…' : 'Refresh' }}
        </button>
      </header>

      @if (loading() && !result()) {
        <p class="feedback" role="status">Checking endpoint status…</p>
      }

      @if (result(); as health) {
        <app-health-status-card [result]="health" />
      }

      @if (errorMessage()) {
        <section class="error" role="alert">
          <strong>Health check failed</strong>
          <p>{{ errorMessage() }}</p>
        </section>
      }
    </main>
  `,
  styles: [`
    .health-page { padding: 1.5rem; max-width: 960px; margin: 0 auto; }
    .page-header { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1.5rem; }
    h1 { margin: 0 0 .35rem; font-size: 1.5rem; }
    .page-header p, .feedback { color: #64748b; margin: 0; }
    button { border: 0; border-radius: .5rem; padding: .65rem 1rem; background: #2563eb; color: white; cursor: pointer; }
    button:disabled { opacity: .6; cursor: wait; }
    .error { margin-top: 1rem; padding: 1rem; border: 1px solid #fecaca; border-radius: .5rem; background: #fef2f2; color: #991b1b; }
    .error p { margin-bottom: 0; }
    @media (max-width: 560px) { .page-header { align-items: flex-start; flex-direction: column; } }
  `]
})
export class HealthStatusPage implements OnInit {
  private readonly checkHealth = inject(CHECK_HEALTH);

  readonly result = signal<HealthCheckResult | null>(null);
  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);

  ngOnInit(): void {
    void this.refresh();
  }

  async refresh(): Promise<void> {
    this.loading.set(true);
    this.errorMessage.set(null);

    try {
      const result = await this.checkHealth.execute();
      this.result.set(result);
      if (!result.success) {
        this.errorMessage.set(result.message || 'The API reported an unhealthy status.');
      }
    } catch (error: unknown) {
      this.result.set(null);
      this.errorMessage.set(
        error instanceof Error ? error.message : 'Unable to reach the Residence Crystal API.'
      );
    } finally {
      this.loading.set(false);
    }
  }
}
