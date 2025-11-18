import { Component, OnInit } from '@angular/core';
import { Services } from '../services/services';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { WeatherCard } from '../weather-card/weather-card';
import { SearchBar } from '../search-bar/search-bar';
import { Forecast } from '../forecast/forecast';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, WeatherCard, SearchBar, Forecast],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements OnInit {
  currentWeather: any = null
  favorites: string[] = JSON.parse(localStorage.getItem('favorites') || '[]');
  city: string = '';
  forecast: any = null;
  hourlyTemps: number[] = [];
  hourlyHours: string[] = [];

  constructor(
    private route: ActivatedRoute,
    private services: Services,
    private Services: Services, private router: Router
  ) {}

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
    this.router.navigate(['../forecast/forecast', city]);
  }

  ngOnInit(): void {
    this.city = this.route.snapshot.params['city'];

    this.services.getForecast(this.city).subscribe({
      next: data => {
        this.forecast = data;

        // Costruzione grafico 12 ore
        this.hourlyTemps = data.list.slice(0, 12).map((x: any) => x.main.temp);
        this.hourlyHours = data.list.slice(0, 12).map((x: any) =>
          new Date(x.dt * 1000).getHours() + ":00"
        );
      },
      error: () => alert("Errore nel recupero della previsione.")
    });
  }
}