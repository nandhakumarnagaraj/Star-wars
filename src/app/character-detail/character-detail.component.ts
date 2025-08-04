import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CharacterService } from '../character.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-character-detail',
  templateUrl: './character-detail.component.html',
  imports: [CommonModule,FormsModule]
  
})
export class CharacterDetailComponent implements OnInit {
  character: any;

  constructor(private route: ActivatedRoute, private characterService: CharacterService) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.characterService.getCharacterById(id).subscribe((data) => (this.character = data));
    }
  }
}