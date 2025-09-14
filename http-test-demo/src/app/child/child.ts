import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  standalone: true,
  template: `
    <button (click)="sendMessage('Hi from Child!')">Send Hi</button>
    <button (click)="sendMessage('Another message from Child!')">Send Another</button>
  `
})
export class Child {
  @Output() clicked = new EventEmitter<string>();

  sendMessage(msg: string) {
    this.clicked.emit(msg);   // parent ko custom msg bhejega
  }
}
