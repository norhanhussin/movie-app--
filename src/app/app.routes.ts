import { Routes } from '@angular/router';
import { WebsiteLayoutComponent } from './layout/website-layout/website-layout';
import { DashboardLayoutComponent } from './layout/dashboard-layout/dashboard-layout';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    component: WebsiteLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/home/home').then((m) => m.HomeComponent),
      },
      {
        path: 'about',
        loadComponent: () =>
          import('./pages/about/about').then((m) => m.AboutComponent),
      },
      {
        path: 'contact',
        loadComponent: () =>
          import('./pages/contact/contact').then((m) => m.ContactComponent),
      },
      {
        path: 'movies',
        canActivate: [authGuard],
        loadComponent: () =>
          import('./pages/all-movies/all-movies').then((m) => m.AllMoviesComponent),
      },
      {
        path: 'movies/:id',
        canActivate: [authGuard],
        loadComponent: () =>
          import('./pages/movie-details/movie-details').then((m) => m.MovieDetailsComponent),
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./pages/register/register').then((m) => m.RegisterComponent),
      },
      {
        path: 'login',
        loadComponent: () =>
          import('./pages/login/login').then((m) => m.LoginComponent),
      },
    ],
  },

  {
    path: 'dashboard',
    canActivate: [authGuard],
    component: DashboardLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/dashboard/overview/overview').then((m) => m.Overview),
      },
      {
        path: 'movies',
        loadComponent: () =>
          import('./pages/dashboard/manage-movies/manage-movies').then((m) => m.ManageMovies),
      },
      {
        path: 'users',
        loadComponent: () =>
          import('./pages/dashboard/users/users').then((m) => m.Users),
      },
    ],
  },
];