import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { STUDENTS } from '../../data/students';

@Component({
  selector: 'app-student-details',
  imports: [RouterLink],
  template: `
    @if (student(); as s) {
      <div class="card">
        <img [src]="s.image" [alt]="s.name">
        <h2>{{ s.name }}</h2>
        <p>ID: {{ s.id }}</p>
        <p>Roll No: {{ s.roll }}</p>
        <p>Department: {{ s.department }}</p>
      </div>
    } @else {
      <p>Student not found.</p>
    }
    <a routerLink="/students">Back to Students</a>`
})
export class StudentDetailsComponent {
  private params = toSignal(inject(ActivatedRoute).paramMap, { requireSync: true });

  student = computed(() =>
    STUDENTS.find(s => s.id === Number(this.params().get('id'))));
}