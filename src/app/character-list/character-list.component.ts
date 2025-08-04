import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CharacterService } from '../character.service';
import { FilterComponent } from "../filter/filter.component";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-character-list',
  templateUrl: './character-list.component.html',
  imports: [CommonModule,FormsModule],
})
export class CharacterListComponent implements OnInit {
  characters: any[] = [];
  filteredCharacters: any[] = [];

  constructor(private characterService: CharacterService, private router: Router) {}

  ngOnInit() {
    this.characterService.getAllCharacters().subscribe((data) => {
      this.characters = data;
      console.log('All characters loaded:', this.characters);
       this.filteredCharacters = data;
        console.log(this.filteredCharacters);
    });
  }

  applyFilters(filters: any) {
    this.filteredCharacters = this.characters.filter((c) => {
      return (
        (!filters.movie || c.movies.includes(filters.movie)) &&
        (!filters.species || c.species === filters.species) &&
        (!filters.birthStart || this.convertBirthYear(c.birth_year) >= filters.birthStart) &&
        (!filters.birthEnd || this.convertBirthYear(c.birth_year) <= filters.birthEnd)
      );
    });
  }

  convertBirthYear(birthYear: string): number {
    if (!birthYear) return NaN;
    const num = parseFloat(birthYear);
    return birthYear.includes('BBY') ? -num : num;
  }

  viewDetails(url: string) {
    const id = url.split('/').filter(Boolean).pop();
    this.router.navigate(['/characters', id]);
  }
}