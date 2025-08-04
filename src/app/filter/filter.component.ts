import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-filter',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './filter.component.html',
})
export class FilterComponent {
  @Output() filtersChanged = new EventEmitter<any>();

  movie = '';
  species = '';
  birthStart?: number;
  birthEnd?: number;

  apply() {
    console.log(this.filtersChanged);
    this.filtersChanged.emit({
      movie: this.movie,
      species: this.species,
      birthStart: this.birthStart,
      birthEnd: this.birthEnd,
    });
  }
}