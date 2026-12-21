import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../data/movies';
import { MovieHighlightDirective } from '../../directives/movie-highlight.directive';
import { TrendingMovieDirective } from '../../directives/trending-movie.directive';
import { DurationPipe } from '../../pipes/duration.pipe';

@Component({
  selector: 'app-movie-card',
  imports: [CommonModule, MovieHighlightDirective, TrendingMovieDirective, DurationPipe],
  template: `
    <div class="card h-100 shadow-sm" appMovieHighlight [appTrendingMovie]="movie.rating">
      <img [src]="movie.poster" [alt]="movie.name" class="card-img-top" style="height: 300px; object-fit: cover">
      <div class="card-body d-flex flex-column">
        <div class="d-flex justify-content-between">
          <h5 class="card-title">{{ movie.name | uppercase }}</h5>
          <span class="badge align-self-start"
                [ngClass]="{ 'bg-success': movie.status === 'Now Showing',
                             'bg-warning text-dark': movie.status === 'Coming Soon',
                             'bg-danger': movie.status === 'Housefull' }">
            {{ movie.status }}
          </span>
        </div>

        <p class="text-muted small mb-1">
          {{ movie.language | lowercase }} | {{ movie.genre | titlecase }} | {{ movie.duration | duration }}
        </p>
        <p class="small">{{ movie.description | slice:0:100 }}...</p>
        <p class="small mb-1">Release: {{ movie.releaseDate | date:'dd-MM-yyyy' }}</p>
        <p class="mb-1">Rating:
          <strong [ngStyle]="{ color: ratingColor }">{{ movie.rating | number:'1.1-1' }}</strong>
        </p>
        <p class="mb-2">
          <s class="text-muted">{{ movie.price | currency:'INR' }}</s>
          <strong class="ms-1" [ngStyle]="{ color: priceColor }">{{ finalPrice | currency:'INR' }}</strong>
          <span class="badge bg-info text-dark ms-1">{{ movie.discount / 100 | percent }} OFF</span>
        </p>

        <div class="progress mb-2">
          <div class="progress-bar" [style.width.%]="seatPercent"
               [ngClass]="{ 'bg-success': seatPercent > 50,
                            'bg-warning': seatPercent <= 50 && seatPercent > 20,
                            'bg-danger': seatPercent <= 20 }">
            {{ movie.availableSeats }} seats
          </div>
        </div>

        <p class="fw-semibold mb-2" [ngSwitch]="movie.status">
          <span *ngSwitchCase="'Now Showing'">Book Your Tickets</span>
          <span *ngSwitchCase="'Coming Soon'">Releasing Soon</span>
          <span *ngSwitchCase="'Housefull'">Tickets Unavailable</span>
        </p>

        <div class="mt-auto">
          <button *ngIf="movie.status === 'Now Showing' && movie.availableSeats > 0"
                  class="btn btn-primary w-100 mb-2" (click)="book.emit(movie)">Book Now</button>
          <div *ngIf="movie.availableSeats === 0" class="alert alert-danger py-1 text-center mb-2">Sold Out</div>
          <div *ngIf="movie.status === 'Coming Soon'" class="alert alert-secondary py-1 text-center mb-2">
            Advance Booking Not Started
          </div>
          <button class="btn btn-outline-secondary btn-sm w-100" (click)="details.emit(movie)">Details</button>
        </div>
      </div>
    </div>`
})
export class MovieCardComponent {
  @Input({ required: true }) movie!: Movie;
  @Output() book = new EventEmitter<Movie>();
  @Output() details = new EventEmitter<Movie>();

  get finalPrice() {
    return this.movie.price * (1 - this.movie.discount / 100);
  }

  get seatPercent() {
    return (this.movie.availableSeats / this.movie.totalSeats) * 100;
  }

  get ratingColor() {
    if (this.movie.rating >= 8) return 'green';
    if (this.movie.rating >= 5) return 'orange';
    return 'red';
  }

  get priceColor() {
    return this.movie.discount >= 20 ? 'crimson' : 'black';
  }
}