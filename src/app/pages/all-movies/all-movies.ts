import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MovieService } from '../../services/movie';

@Component({
  selector: 'app-all-movies',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './all-movies.html',
  styleUrl: './all-movies.css'
})
export class AllMoviesComponent implements OnInit {

  constructor(public movieService: MovieService) {}

  ngOnInit(): void {
    this.movieService.getAllMovies();
  }
}