import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Testimonial {
  name: string;
  comment: string;
  avatar: string;
  rating: number;
}

@Component({
  selector: 'app-testimonial',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonial.html',
  styleUrl: './testimonial.css'
})
export class TestimonialComponent {
  testimonials: Testimonial[] = [
    {
      name: 'Mohammed Hussin',
      comment: 'Amazing app! I discovered so many great movies.',
      avatar: 'https://i.pravatar.cc/100?img=1',
      rating: 5
    },
    {
      name: 'ritaj',
      comment: 'Love the design and the movie details page!',
      avatar: 'https://i.pravatar.cc/100?img=5',
      rating: 5
    },
    {
      name: 'Ezz El-Din',
      comment: 'Best movie app I have ever used. Highly recommended!',
      avatar: 'https://i.pravatar.cc/100?img=3',
      rating: 4
    },
  ];
}