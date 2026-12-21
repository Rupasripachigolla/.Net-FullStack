import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Show } from '../../models/show';
import { ShowService } from '../../services/show.service';
import { RatingStatusPipe } from '../../pipes/rating-status.pipe';
import { RuntimeFormatPipe } from '../../pipes/runtime-format.pipe';
import { GenreFormatPipe } from '../../pipes/genre-format.pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description.pipe';
import { ShowStatusPipe } from '../../pipes/show-status.pipe';

@Component({
  selector: 'app-show-details',
  imports: [RouterLink, DatePipe, RatingStatusPipe, RuntimeFormatPipe, GenreFormatPipe,
            ShortDescriptionPipe, ShowStatusPipe],
  template: `
    @if (loading()) {
      <div class="text-center py-5"><div class="spinner-border text-primary"></div></div>
    } @else if (error()) {
      <div class="alert alert-danger">{{ error() }}</div>
      <a class="btn btn-secondary" routerLink="/shows">Back to Shows</a>
    } @else if (show(); as s) {
      <div class="row g-4">
        <div class="col-md-4">
          <img [src]="s.image?.original ?? 'https://placehold.co/300x420?text=No+Image'"
               [alt]="s.name" class="img-fluid rounded">
        </div>
        <div class="col-md-8">
          <h2>{{ s.name }}</h2>
          <p>{{ s.summary | shortDescription:600 }}</p>
          <ul class="list-group mb-3">
            <li class="list-group-item">Language: {{ s.language ?? 'N/A' }}</li>
            <li class="list-group-item">Genres: {{ s.genres | genreFormat }}</li>
            <li class="list-group-item">Rating: {{ s.rating.average ?? 'N/A' }}
              <span class="badge bg-info text-dark">{{ s.rating.average | ratingStatus }}</span></li>
            <li class="list-group-item">Runtime: {{ (s.runtime ?? s.averageRuntime) | runtimeFormat }}</li>
            <li class="list-group-item">Premiered: {{ (s.premiered | date:'dd-MM-yyyy') ?? 'N/A' }}</li>
            <li class="list-group-item">Status: {{ s.status | showStatus }}</li>
            <li class="list-group-item">Official Website:
              @if (s.officialSite) {
                <a [href]="s.officialSite" target="_blank" rel="noopener">{{ s.officialSite }}</a>
              } @else { N/A }
            </li>
          </ul>
          <a class="btn btn-primary me-2" [routerLink]="['/shows', s.id, 'episodes']">View Episodes</a>
          <a class="btn btn-outline-secondary" routerLink="/shows">Back to Shows</a>
        </div>
      </div>
    }`
})
export class ShowDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private service = inject(ShowService);

  show = signal<Show | null>(null);
  loading = signal(true);
  error = signal('');

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getShowById(id).subscribe({
      next: data => { this.show.set(data); this.loading.set(false); },
      error: () => { this.error.set('Show not found or the request failed.'); this.loading.set(false); }
    });
  }
}