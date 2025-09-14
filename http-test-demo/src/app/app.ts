// app.ts
import { Component } from '@angular/core';
import { Parent } from './parent/parent';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Parent],
  template: `
    <h1>Parent-Child Event Example</h1>
    <app-parent></app-parent>
  `
})
export class AppComponent {}   // <-- ye naam use karo
