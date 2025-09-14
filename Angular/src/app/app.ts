//import { Component } from '@angular/core';
//import { CommonModule } from '@angular/common';
//import { FormsModule } from '@angular/forms';

//@Component({
  //selector: 'app-root',
  //standalone: true,
  //imports: [CommonModule, FormsModule],
  //templateUrl: './app.html',
  //styleUrls: ['./app.css']
//})
//export class AppComponent {
  //title = 'hello';
  //message = 'data-binding works!';
  //oneWay = 'one way from .ts to .html';
  //tutorial = 'Angular 18 Tutorial';

  // Two-way binding variable
 // inputText = '';
//}
import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { StructuraldirectiveComponent } from './structuraldirective/structuraldirective';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StructuraldirectiveComponent],
  template: `<app-structuraldirective></app-structuraldirective>`,
})
export class AppComponent {}

bootstrapApplication(AppComponent);


