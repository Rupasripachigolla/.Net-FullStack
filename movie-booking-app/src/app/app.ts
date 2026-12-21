import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { MoviesComponent } from './components/movies/movies.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, MoviesComponent, FooterComponent],
  template: `
    <app-header />
    <main class="container py-4"><app-movies /></main>
    <app-footer />`
})
export class App {}