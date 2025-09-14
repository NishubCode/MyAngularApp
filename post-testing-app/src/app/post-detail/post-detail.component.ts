import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-post-detail',
  standalone: true,   // 👈 is wajah se error aa raha
  templateUrl: './post-detail.component.html',
  styleUrls: ['./post-detail.component.css']
})
export class PostDetailComponent {
  @Input() postTitle!: string;
}
