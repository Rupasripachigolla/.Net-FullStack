import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { STUDENTS } from '../../data/students';
import { StudentCardComponent } from '../student-card/student-card.component';

@Component({
  selector: 'app-students',
  imports: [RouterLink, StudentCardComponent],
  template: `
    <h1>Students</h1>
    <nav class="filters">
      <a routerLink="/students">All</a>
      @for (d of departments; track d) {
        <a routerLink="/students" [queryParams]="{ department: d }">{{ d }}</a>
      }
    </nav>
    <div class="grid">
      @for (s of filtered(); track s.id) {
        <app-student-card [student]="s" />
      } @empty {
        <p>No students found.</p>
      }
    </div>`
})
export class StudentsComponent {
  departments = ['CSE', 'ECE', 'IT'];
  private params = toSignal(inject(ActivatedRoute).queryParamMap, { requireSync: true });

  filtered = computed(() => {
    const dept = this.params().get('department');
    return dept ? STUDENTS.filter(s => s.department === dept) : STUDENTS;
  });
}