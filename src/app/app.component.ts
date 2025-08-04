import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FilterComponent } from "./filter/filter.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'star';
  onFiltersChanged(filters: any) {
    // This method can be used to handle filter changes if needed
    console.log('Filters changed:', filters);
  }
}
