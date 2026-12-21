import { Directive, ElementRef, Input, OnChanges, inject } from '@angular/core';

@Directive({ selector: '[appTrendingMovie]' })
export class TrendingMovieDirective implements OnChanges {
  @Input('appTrendingMovie') rating = 0;
  private el = inject(ElementRef);

  ngOnChanges() {
    this.el.nativeElement.style.border = this.rating >= 8.5 ? '3px solid gold' : '';
  }
}