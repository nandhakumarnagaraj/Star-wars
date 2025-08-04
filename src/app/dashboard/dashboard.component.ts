import { Component } from '@angular/core';
import { FilterComponent } from '../filter/filter.component';
import { CharacterListComponent } from "../character-list/character-list.component";
import { CharacterDetailComponent } from "../character-detail/character-detail.component";

@Component({
  selector: 'app-dashboard',
  imports: [FilterComponent, CharacterListComponent, CharacterDetailComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {

onFiltersChanged($event: any) {
  // This method can be used to handle filter changes if needed
  console.log('Filters changed:', $event);
}

}
