import { Component } from '@angular/core';
import { Services } from '../services/services';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { SearchBar } from '../search-bar/search-bar';
import { WeatherCard } from '../weather-card/weather-card';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, SearchBar, WeatherCard],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css'
})
export class Favorites {
  currentWeather: any = null;

  favorites: string[] = JSON.parse(localStorage.getItem('favorites') || '[]');

  constructor(
    private weatherService: Services,
    private router: Router
  ) {}

  searchCity(city: string) {
    this.weatherService.getCurrentWeather(city).subscribe({
      next: data => this.currentWeather = data,
      error: () => alert('Città non trovata!')
    });
  }

  addFavorite(city: string) {
    if (!this.favorites.includes(city)) {
      this.favorites.push(city);
      localStorage.setItem('favorites', JSON.stringify(this.favorites));
    }
  }

  searchFavorite(city: string) {
    this.searchCity(city);
  }

  goToForecast(city: string) {
    this.router.navigate(['../forecast/forecast', city]);
  }
}