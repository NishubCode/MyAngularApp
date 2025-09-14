import { Component } from '@angular/core';
import { ReactiveComponent } from './reactive/reactive.component'; // ✅ Correct path

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveComponent], // ✅ Required for <app-reactive> to work
  templateUrl: './app.html'
})
export class AppComponent {}
