import { Component } from '@angular/core';
import { HOSPITAL } from '../../data/hospital-data';

@Component({
  selector: 'app-footer',
  template: `
    <footer class="text-center bg-light py-3 mt-4">
      <p class="mb-1">{{ hospital.address }} | {{ hospital.phone }} | {{ hospital.email }}</p>
      <p class="mb-0">© 2026 {{ hospital.name }}. All rights reserved.</p>
    </footer>`
})
export class FooterComponent {
  hospital = HOSPITAL;
}