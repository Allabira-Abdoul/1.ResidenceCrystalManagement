import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadChildren: () => import('./features/health-check/health-check.routes')
            .then(m => m.HEALTH_CHECK_ROUTES)
    }
];
