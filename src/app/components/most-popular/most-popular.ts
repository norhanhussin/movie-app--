import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MovieService } from '../../services/movie';

@Component({
  selector: 'app-most-popular',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './most-popular.html',
  styleUrl: './most-popular.css'
})
export class MostPopularComponent implements OnInit {

  popularMovies = signal<any[]>([]);

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    // لو الـ movies موجودة خد منها، لو لأ جيبها من الـ API
    if (this.movieService.movies().length > 0) {
      this.popularMovies.set(this.movieService.getMostPopular());
    } else {
      this.movieService.getAllMovies();
      setTimeout(() => {
        this.popularMovies.set(this.movieService.getMostPopular());
      }, 1500);
    }
  }
}