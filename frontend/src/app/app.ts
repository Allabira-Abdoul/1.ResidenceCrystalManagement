import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HealthStatusComponent } from './features/health-check/health-status.component';

@Component({
  imports: [RouterOutlet, HealthStatusComponent],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontend');
}
