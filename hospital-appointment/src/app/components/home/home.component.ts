import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HOSPITAL } from '../../data/hospital-data';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <div class="text-center">
      <h1>Welcome to {{ hospital.name }}</h1>
      <p class="lead">Quality healthcare with experienced doctors in five departments.</p>
      <img [src]="hospital.image" [alt]="hospital.name" class="img-fluid rounded my-3">
      <p>{{ hospital.address }}</p>
      <a class="btn btn-primary btn-lg" routerLink="/appointments">Book Appointment</a>
    </div>`
})
export class HomeComponent {
  hospital = HOSPITAL;
}