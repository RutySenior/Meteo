import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Favorites } from './favorites/favorites';

export const routes: Routes = [
 { path: '', component: Home },
  { path: 'favorites', component: Favorites }
];