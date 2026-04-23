import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TestimonialComponent } from '../../components/testimonial/testimonial';
import { MostPopularComponent } from '../../components/most-popular/most-popular';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, TestimonialComponent, MostPopularComponent],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {}