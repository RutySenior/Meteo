import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Forecast } from './forecast/forecast';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'forecast/:city', component: Forecast },
  { path: '**', redirectTo: '' }
];