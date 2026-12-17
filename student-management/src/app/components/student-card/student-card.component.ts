import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Student } from '../../data/students';

@Component({
  selector: 'app-student-card',
  imports: [RouterLink],
  template: `
    <div class="card">
      <img [src]="student().image" [alt]="student().name">
      <h3>{{ student().name }}</h3>
      <p>Roll No: {{ student().roll }}</p>
      <p>Department: {{ student().department }}</p>
      <a class="btn" [routerLink]="['/students', student().id]">View Details</a>
    </div>`
})
export class StudentCardComponent {
  student = input.required<Student>();
}