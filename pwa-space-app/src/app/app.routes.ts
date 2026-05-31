import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',
    loadComponent: () =>
      import('./components/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'artwork/:id',
    loadComponent: () =>
      import('./components/detail/detail.component').then(
        (m) => m.DetailComponent
      ),
  },
  { path: '**', redirectTo: 'home' },
];
