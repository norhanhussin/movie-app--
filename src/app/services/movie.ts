import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
  genre_ids: number[];
}

@Injectable({ providedIn: 'root' })
export class MovieService {

  movies = signal<Movie[]>([]);
  isLoading = signal<boolean>(false);
  error = signal<string | null>(null);

  private apiKey = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4YWY3ODkyMTk1NTcxMmFjZDEyY2RkMDdjNGNiMDY4NCIsIm5iZiI6MTc3NDQ3NTIyMi4zMzksInN1YiI6IjY5YzQ1N2Q2OGFlZjZlNGNjMWZmNzk4NiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.PWlH9igWhKe4irliCkv8clKe64es1DP3t-6FZ-XLIXY';
  private apiUrl = 'https://api.themoviedb.org/3';

  private headers = new HttpHeaders({
    Authorization: `Bearer ${this.apiKey}`
  });

  constructor(private http: HttpClient) {}

  getAllMovies(): void {
    this.isLoading.set(true);
    this.http.get<any>(`${this.apiUrl}/movie/popular`, {
      headers: this.headers
    }).subscribe({
      next: (res) => {
        this.movies.set(res.results);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set('Failed to load movies');
        this.isLoading.set(false);
      }
    });
  }

  getMovieById(id: number) {
    return this.http.get<any>(`${this.apiUrl}/movie/${id}`, {
      headers: this.headers
    });
  }

  getMostPopular(): Movie[] {
    return this.movies()
      .sort((a, b) => b.vote_average - a.vote_average)
      .slice(0, 4);
  }
}