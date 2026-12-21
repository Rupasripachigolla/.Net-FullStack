import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Appointment } from '../../models/appointment';
import { DEPARTMENTS } from '../../data/hospital-data';
import { AppointmentCardComponent } from '../appointment-card/appointment-card.component';

@Component({
  selector: 'app-appointment-list',
  imports: [FormsModule, AppointmentCardComponent],
  template: `
    <div class="row g-2 mb-3">
      <div class="col-12 col-md-6">
        <input class="form-control" placeholder="Search by patient name" [(ngModel)]="searchText">
      </div>
      <div class="col-12 col-md-6">
        <select class="form-select" [(ngModel)]="departmentFilter">
          <option value="All">All Departments</option>
          @for (d of departments; track d) { <option [value]="d">{{ d }}</option> }
        </select>
      </div>
    </div>

    @if (filtered.length === 0) {
      <div class="alert alert-warning">No Appointments Found</div>
    } @else {
      <div class="row g-3">
        @for (a of filtered; track a.id) {
          <div class="col-12 col-md-6">
            <app-appointment-card [appointment]="a" (cancelAppointment)="cancelAppointment.emit($event)" />
          </div>
        }
      </div>
    }`
})
export class AppointmentListComponent {
  @Input() appointments: Appointment[] = [];
  @Output() cancelAppointment = new EventEmitter<number>();

  departments = DEPARTMENTS;
  searchText = '';
  departmentFilter = 'All';

  get filtered() {
    return this.appointments.filter(a =>
      a.patientName.toLowerCase().includes(this.searchText.trim().toLowerCase()) &&
      (this.departmentFilter === 'All' || a.department === this.departmentFilter));
  }
}