import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: `
    <footer class="text-center bg-light py-3 mt-4">
      <p class="mb-0">© 2026 TV Series Explorer | Data from
        <a href="https://www.tvmaze.com" target="_blank" rel="noopener">TVmaze</a></p>
    </footer>`
})
export class FooterComponent {}