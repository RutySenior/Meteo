import { Component } from '@angular/core';
import { Services } from '../services/services';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { WeatherCard } from '../weather-card/weather-card';
import { SearchBar } from '../search-bar/search-bar';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, WeatherCard, SearchBar],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home {
  currentWeather: any = null
  favorites: string[] = JSON.parse(localStorage.getItem('favorites') || '[]');

  constructor(private Services: Services, private router: Router) {}

  searchCity(city: string) {
    this.Services.getCurrentWeather(city).subscribe({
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