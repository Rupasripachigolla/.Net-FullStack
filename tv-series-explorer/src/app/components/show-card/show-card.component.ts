import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Show } from '../../models/show';
import { RatingStatusPipe } from '../../pipes/rating-status.pipe';
import { RuntimeFormatPipe } from '../../pipes/runtime-format.pipe';
import { GenreFormatPipe } from '../../pipes/genre-format.pipe';
import { ShowStatusPipe } from '../../pipes/show-status.pipe';

@Component({
  selector: 'app-show-card',
  imports: [RouterLink, RatingStatusPipe, RuntimeFormatPipe, GenreFormatPipe, ShowStatusPipe],
  template: `
    <div class="card h-100 shadow-sm">
      <img [src]="show.image?.medium ?? 'https://placehold.co/210x295?text=No+Image'"
           [alt]="show.name" class="card-img-top" style="height: 300px; object-fit: cover">
      <div class="card-body d-flex flex-column">
        <h5 class="card-title">{{ show.name }}</h5>
        <p class="mb-1 small">Language: {{ show.language ?? 'N/A' }}</p>
        <p class="mb-1 small">Genres: {{ show.genres | genreFormat }}</p>
        <p class="mb-1 small">Rating: {{ show.rating.average ?? 'N/A' }}
          <span class="badge bg-info text-dark">{{ show.rating.average | ratingStatus }}</span></p>
        <p class="mb-2 small">Runtime: {{ (show.runtime ?? show.averageRuntime) | runtimeFormat }}</p>
        <span class="badge bg-secondary align-self-start mb-2">{{ show.status | showStatus }}</span>
        <a class="btn btn-primary mt-auto" [routerLink]="['/shows', show.id]">View Details</a>
      </div>
    </div>`
})
export class ShowCardComponent {
  @Input({ required: true }) show!: Show;
}