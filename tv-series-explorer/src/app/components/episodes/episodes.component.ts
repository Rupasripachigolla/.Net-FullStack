import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Episode } from '../../models/show';
import { ShowService } from '../../services/show.service';
import { RuntimeFormatPipe } from '../../pipes/runtime-format.pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description.pipe';

@Component({
  selector: 'app-episodes',
  imports: [RouterLink, DatePipe, RuntimeFormatPipe, ShortDescriptionPipe],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-3">
      <a class="btn btn-outline-secondary" [routerLink]="['/shows', showId]">Back to Show Details</a>
      <select class="form-select w-auto" (change)="season.set($any($event.target).value)">
        <option value="All">All Seasons</option>
        @for (n of seasons(); track n) { <option [value]="n">Season {{ n }}</option> }
      </select>
    </div>

    @if (loading()) {
      <div class="text-center py-5"><div class="spinner-border text-primary"></div></div>
    } @else if (error()) {
      <div class="alert alert-danger">{{ error() }}</div>
    } @else if (filtered().length === 0) {
      <div class="alert alert-warning">No Episodes Found</div>
    } @else {
      <div class="row g-3">
        @for (e of filtered(); track e.id) {
          <div class="col-12 col-sm-6 col-lg-4">
            <div class="card h-100 shadow-sm">
              <img [src]="e.image?.medium ?? 'https://placehold.co/250x140?text=No+Image'"
                   [alt]="e.name" class="card-img-top">
              <div class="card-body">
                <h5 class="card-title">{{ e.name }}</h5>
                <p class="mb-1 small">
                  <span class="badge bg-primary me-1">Season {{ e.season }}</span>
                  <span class="badge bg-secondary">Episode {{ e.number ?? '-' }}</span>
                </p>
                <p class="mb-1 small">Runtime: {{ e.runtime | runtimeFormat }}</p>
                <p class="mb-1 small">Air Date: {{ (e.airdate | date:'dd-MM-yyyy') ?? 'TBA' }}</p>
                <p class="small">{{ e.summary | shortDescription:120 }}</p>
              </div>
            </div>
          </div>
        }
      </div>
    }`
})
export class EpisodesComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private service = inject(ShowService);

  showId = 0;
  episodes = signal<Episode[]>([]);
  loading = signal(true);
  error = signal('');
  season = signal('All');

  seasons = computed(() => [...new Set(this.episodes().map(e => e.season))].sort((a, b) => a - b));

  filtered = computed(() => this.episodes().filter(e =>
    this.season() === 'All' || e.season === Number(this.season())));

  ngOnInit() {
    this.showId = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getEpisodesByShowId(this.showId).subscribe({
      next: data => { this.episodes.set(data); this.loading.set(false); },
      error: () => { this.error.set('Unable to load episodes.'); this.loading.set(false); }
    });
  }
}