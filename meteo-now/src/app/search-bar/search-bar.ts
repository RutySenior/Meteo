import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css'
})
export class SearchBar {
  city = '';
  @Output() search = new EventEmitter<string>();

  onSearch() {
    if (this.city.trim()) {
      this.search.emit(this.city);
      this.city = '';
    }
  }
}