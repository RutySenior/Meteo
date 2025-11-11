import { Component } from '@angular/core';
import { WeatherService } from '../services/services';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home {
  currentWeather: any;
  favorites: string[] = JSON.parse(localStorage.getItem('favorites') || '[]');

  constructor(private weatherService: WeatherService, private router: Router) {}

  searchCity(city: string) {
    this.weatherService.getCurrentWeather(city).subscribe({
      next: data => (this.currentWeather = data),
      error: () => alert('Città non trovata!')
    });
  }

  addFavorite(city: string) {
    if (!this.favorites.includes(city)) {
      this.favorites.push(city);
      localStorage.setItem('favorites', JSON.stringify(this.favorites));
    }
  }

  goToForecast(city: string) {
    this.router.navigate(['/forecast', city]);
  }
}