import { Routes } from '@angular/router';
import { HealthCheckComponent } from './health-check.component';
import { HealthStatusPage } from './adapters/inbound/pages/health-status.page';
import { HEALTH_CHECK_PROVIDERS } from './health-check.providers';

export const HEALTH_CHECK_ROUTES: Routes = [
  {
    path: '',
    component: HealthCheckComponent,
    providers: HEALTH_CHECK_PROVIDERS,
    children: [
      { path: '', component: HealthStatusPage }
    ]
  }
];
