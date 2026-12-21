import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { Show } from '../../models/show';
import { ShowService } from '../../services/show.service';
import { ShowCardComponent } from '../show-card/show-card.component';
import { ShowStatusPipe } from '../../pipes/show-status.pipe';

@Component({
  selector: 'app-shows',
  imports: [ShowCardComponent, ShowStatusPipe],
  template: `
    <div class="input-group mb-3">
      <input class="form-control" placeholder="Search TV shows" [value]="searchText"
             (input)="searchText = $any($event.target).value" (keyup.enter)="search()">
      <button class="btn btn-primary" (click)="search()">Search</button>
      <button class="btn btn-outline-secondary" (click)="reset()">Reset</button>
    </div>

    <div class="row g-2 mb-3">
      <div class="col-6 col-md-3">
        <select class="form-select" (change)="language.set($any($event.target).value)">
          <option value="All">All Languages</option>
          @for (l of languages(); track l) { <option [value]="l">{{ l }}</option> }
        </select>
      </div>
      <div class="col-6 col-md-3">
        <select class="form-select" (change)="genre.set($any($event.target).value)">
          <option value="All">All Genres</option>
          @for (g of genres(); track g) { <option [value]="g">{{ g }}</option> }
        </select>
      </div>
      <div class="col-6 col-md-3">
        <select class="form-select" (change)="minRating.set(+$any($event.target).value)">
          <option value="0">Any Rating</option>
          <option value="8">8 and above</option>
          <option value="6">6 and above</option>
          <option value="4">4 and above</option>
        </select>
      </div>
      <div class="col-6 col-md-3">
        <select class="form-select" (change)="status.set($any($event.target).value)">
          <option value="All">All Status</option>
          @for (s of statuses; track s) { <option [value]="s">{{ s | showStatus }}</option> }
        </select>
      </div>
    </div>

    @if (loading()) {
      <div class="text-center py-5"><div class="spinner-border text-primary"></div></div>
    } @else if (error()) {
      <div class="alert alert-danger">
        {{ error() }} <button class="btn btn-sm btn-danger ms-2" (click)="load()">Retry</button>
      </div>
    } @else if (filtered().length === 0) {
      <div class="alert alert-warning">No Shows Found</div>
    } @else {
      <div class="row g-3">
        @for (s of filtered(); track s.id) {
          <div class="col-12 col-sm-6 col-md-4 col-lg-3"><app-show-card [show]="s" /></div>
        }
      </div>
    }`
})
export class ShowsComponent implements OnInit {
  private service = inject(ShowService);

  shows = signal<Show[]>([]);
  loading = signal(false);
  error = signal('');
  language = signal('All');
  genre = signal('All');
  status = signal('All');
  minRating = signal(0);
  searchText = '';
  statuses = ['Running', 'Ended', 'To Be Determined', 'In Development'];

  languages = computed(() =>
    [...new Set(this.shows().map(s => s.language).filter((l): l is string => !!l))].sort());

  genres = computed(() =>
    [...new Set(this.shows().flatMap(s => s.genres ?? []))].sort());

  filtered = computed(() => this.shows().filter(s =>
    (this.language() === 'All' || s.language === this.language()) &&
    (this.genre() === 'All' || (s.genres ?? []).includes(this.genre())) &&
    (this.status() === 'All' || s.status === this.status()) &&
    (this.minRating() === 0 || (s.rating?.average ?? 0) >= this.minRating())));

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading.set(true);
    this.error.set('');
    this.service.getAllShows().subscribe({
      next: data => { this.shows.set(data); this.loading.set(false); },
      error: () => { this.error.set('Unable to load shows. Please try again.'); this.loading.set(false); }
    });
  }

  search() {
    const q = this.searchText.trim();
    if (!q) { this.load(); return; }
    this.loading.set(true);
    this.error.set('');
    this.service.searchShows(q).subscribe({
      next: res => { this.shows.set(res.map(r => r.show)); this.loading.set(false); },
      error: () => { this.error.set('Search failed. Please try again.'); this.loading.set(false); }
    });
  }

  reset() {
    this.searchText = '';
    this.load();
  }
}