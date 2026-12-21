import { Directive, ElementRef, HostListener, inject } from '@angular/core';

@Directive({ selector: '[appMovieHighlight]' })
export class MovieHighlightDirective {
  private el = inject(ElementRef);
  private original = '';

  @HostListener('mouseenter') onEnter() {
    this.original = this.el.nativeElement.style.backgroundColor;
    this.el.nativeElement.style.backgroundColor = '#fff3cd';
  }

  @HostListener('mouseleave') onLeave() {
    this.el.nativeElement.style.backgroundColor = this.original;
  }
}