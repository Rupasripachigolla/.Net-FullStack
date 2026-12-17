import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EMPLOYEES } from '../../data/employee';

@Component({
  selector: 'app-employee-list',
  imports: [CommonModule],
  template: `
    <h4>Employee List</h4>
    <button class="btn btn-success mb-2" (click)="add()">Add</button>
    <table class="table table-bordered table-striped">
      <tr><th>ID</th><th>Name</th><th>Department</th><th>Designation</th><th>Actions</th></tr>
      <tr *ngFor="let e of employees">
        <td>{{ e.id }}</td><td>{{ e.name }}</td><td>{{ e.department }}</td><td>{{ e.designation }}</td>
        <td>
          <button class="btn btn-warning btn-sm me-2">Edit</button>
          <button class="btn btn-danger btn-sm">Delete</button>
        </td>
      </tr>
    </table>`
})
export class EmployeeListComponent {
  employees = EMPLOYEES;

  add() {
    alert('Add feature is optional');
  }
}