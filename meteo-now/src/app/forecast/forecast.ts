import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Services } from '../services/services';


@Component({
  selector: 'app-forecast',
  imports: [CommonModule],
  templateUrl: './forecast.html',
  styleUrl: './forecast.css',
})
export class Forecast {
   forecast: any[] = [];
  city!: string;

  constructor(private route: ActivatedRoute, private Services: Services) {}

  ngOnInit() {
    this.city = this.route.snapshot.params['city'];
    this.Services.getForecast(this.city).subscribe(data => {
      this.forecast = data.list.filter((_: any, i: number) => i % 8 === 0);
    });
  }
}