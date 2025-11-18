import { Routes } from '@angular/router';
import { Home } from './home/home';

export const routes: Routes = [
 { path: '', component: Home },
{
  path: 'favorites',
  loadComponent: () => import('./favorites/favorites').then(m => m.Favorites)
}
];