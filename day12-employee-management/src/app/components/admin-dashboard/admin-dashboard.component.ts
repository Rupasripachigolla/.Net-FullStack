import { Component } from '@angular/core';
import { EMPLOYEES } from '../../data/employee';
import { EmployeeListComponent } from '../employee-list/employee-list.component';

@Component({
  selector: 'app-admin-dashboard',
  imports: [EmployeeListComponent],
  template: `
    <h2>Welcome, Admin!</h2>
    <div class="alert alert-info">Total Employees: {{ total }}</div>
    <app-employee-list />`
})
export class AdminDashboardComponent {
  total = EMPLOYEES.length;
}