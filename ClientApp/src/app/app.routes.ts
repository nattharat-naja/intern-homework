import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';

export const routes: Routes = [
  {
    path: '',
    component: Dashboard,
  },
  {
    path: 'dashboard',
    component: Dashboard,
  },
  {
    path: 'add-user',
    loadComponent: () => import('./pages/add-user/add-user').then((m) => m.AddUser),
  },
  { path: '**', loadComponent: () => import('./pages/not-yet/not-yet').then((m) => m.NotYet) },
];
