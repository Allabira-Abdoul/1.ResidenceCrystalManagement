import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HealthCheckComponent } from './features/health-check/health-check.component';

@Component({
  imports: [RouterOutlet, HealthCheckComponent],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontend');
}
