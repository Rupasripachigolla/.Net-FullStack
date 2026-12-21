import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MOVIES, Movie } from '../../data/movies';
import { MovieCardComponent } from '../movie-card/movie-card.component';

@Component({
  selector: 'app-movies',
  imports: [CommonModule, MovieCardComponent],
  template: `
    <div class="row g-2 mb-3">
      <div class="col-12 col-md-4">
        <select class="form-select" (change)="selectedLanguage = $any($event.target).value">
          <option value="All">All Languages</option>
          <option *ngFor="let l of languages" [value]="l">{{ l }}</option>
        </select>
      </div>
      <div class="col-12 col-md-4">
        <select class="form-select" (change)="selectedStatus = $any($event.target).value">
          <option value="All">All Status</option>
          <option *ngFor="let s of statuses" [value]="s">{{ s }}</option>
        </select>
      </div>
      <div class="col-12 col-md-4">
        <button *ngFor="let t of timings" class="btn btn-sm me-1"
                [ngClass]="t === selectedTiming ? 'btn-dark' : 'btn-outline-dark'"
                (click)="selectedTiming = t">{{ t }}</button>
      </div>
    </div>

    <div *ngIf="message" class="alert alert-success">{{ message }}</div>
    <div *ngIf="filtered.length === 0" class="alert alert-warning">No Movies Found</div>

    <div class="row g-3">
      <div class="col-12 col-sm-6 col-lg-3" *ngFor="let m of filtered">
        <app-movie-card [movie]="m" (book)="book($event)" (details)="selectedMovie = $event" />
      </div>
    </div>

    <div *ngIf="selectedMovie" class="mt-4">
      <h5>Selected Movie (Debug)</h5>
      <pre class="bg-light p-3">{{ selectedMovie | json }}</pre>
    </div>`
})
export class MoviesComponent {
  movies = MOVIES;
  statuses = ['Now Showing', 'Coming Soon', 'Housefull'];
  timings = ['10:00 AM', '1:30 PM', '6:00 PM', '9:30 PM'];
  selectedTiming = this.timings[0];
  selectedLanguage = 'All';
  selectedStatus = 'All';
  selectedMovie: Movie | null = null;
  message = '';

  get languages() {
    return [...new Set(this.movies.map(m => m.language))];
  }

  get filtered() {
    return this.movies.filter(m =>
      (this.selectedLanguage === 'All' || m.language === this.selectedLanguage) &&
      (this.selectedStatus === 'All' || m.status === this.selectedStatus));
  }

  book(m: Movie) {
    if (m.status !== 'Now Showing' || m.availableSeats === 0) return;
    m.availableSeats--;
    if (m.availableSeats === 0) m.status = 'Housefull';
    this.message = `1 ticket booked for ${m.name} at ${this.selectedTiming}`;
  }
}