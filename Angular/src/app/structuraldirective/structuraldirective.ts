import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-structuraldirective',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './structuraldirective.html',
  styleUrls: ['./structuraldirective.css']
})
export class StructuraldirectiveComponent {
  showMessage = true;
  fruits = ['Apple', 'Banana', 'Mango', 'Orange'];

  toggleMessage() {
    this.showMessage = !this.showMessage;
  }
}
