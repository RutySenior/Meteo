import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Services } from '../services/services';

@Component({
  selector: 'app-forecast',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './forecast.html',
  styleUrls: ['./forecast.css']
})
export class Forecast implements OnInit {
  city: string = '';
  forecast: any = null;
  hourlyTemps: number[] = [];
  hourlyHours: string[] = [];

  constructor(
    private route: ActivatedRoute,
    private services: Services
  ) {}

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