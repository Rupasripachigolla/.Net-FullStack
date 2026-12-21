import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { HOSPITAL } from '../../data/hospital-data';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar navbar-expand navbar-dark bg-primary px-3">
      <span class="navbar-brand">{{ hospitalName }}</span>
      <div class="navbar-nav">
        <a class="nav-link" routerLink="/home" routerLinkActive="active">Home</a>
        <a class="nav-link" routerLink="/appointments" routerLinkActive="active">Appointments</a>
      </div>
    </nav>`
})
export class HeaderComponent {
  hospitalName = HOSPITAL.name;
}