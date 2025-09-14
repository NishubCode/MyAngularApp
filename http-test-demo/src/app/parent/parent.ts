import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Child } from '../child/child';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [CommonModule, Child],
  template: `
    <h2>Parent Component</h2>
    <app-child (clicked)="onChildClicked($event)"></app-child>
    <p *ngIf="message">Message from Child: {{ message }}</p>
  `
})
export class Parent {
  message = '';

  onChildClicked(msg: string) {
    this.message = msg;
  }
}
