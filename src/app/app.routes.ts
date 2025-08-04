import { Routes } from '@angular/router';
import { CharacterDetailComponent } from './character-detail/character-detail.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { CharacterListComponent } from './character-list/character-list.component';

export const routes: Routes = [
    { path: '', component: CharacterDetailComponent },
    { path: 'dashboard', component: DashboardComponent }, // Uncomment if you have a dashboard component
    { path:"**", redirectTo: '', pathMatch: 'full' },
    { path: '', component: CharacterListComponent }

];
