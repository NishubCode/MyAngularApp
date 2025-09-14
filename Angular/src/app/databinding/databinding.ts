import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-databinding',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './databinding.html',
  styleUrls: ['./databinding.css']
})
export class DatabindingComponent {
  username: string = ''; // Two-way binding variable
}
