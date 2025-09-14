import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-component.html',
  styleUrls: ['./reactive-component.css']
})
export class ReactiveComponent {
  myForm = new FormGroup({
    name: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email])
  });

  onSubmit() {
    if (this.myForm.valid) {
      alert('Form Submitted Successfully!\n' + JSON.stringify(this.myForm.value, null, 2));
    } else {
      alert('Please fill all required fields.');
    }
  }

  onReset() {
    this.myForm.reset();
  }
}
