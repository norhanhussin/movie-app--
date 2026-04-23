import { Component } from '@angular/core';
import { TestimonialComponent } from '../../components/testimonial/testimonial';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [TestimonialComponent],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class AboutComponent {}