import { Component, ViewChild } from '@angular/core';
import { Appointment, NewAppointment } from '../../models/appointment';
import { AppointmentFormComponent } from '../appointment-form/appointment-form.component';
import { AppointmentListComponent } from '../appointment-list/appointment-list.component';
import { AppointmentSummaryComponent } from '../appointment-summary/appointment-summary.component';

@Component({
  selector: 'app-appointments',
  imports: [AppointmentFormComponent, AppointmentListComponent, AppointmentSummaryComponent],
  template: `
    <div class="mb-3">
      <button class="btn btn-outline-secondary me-2" (click)="clearForm()">Clear Appointment Form</button>
      <button class="btn btn-outline-primary" (click)="focusName()">Focus Patient Name</button>
    </div>

    @if (message) {
      <div class="alert alert-success">{{ message }}</div>
    }

    <div class="row g-4">
      <div class="col-12 col-lg-5">
        <app-appointment-form (booked)="onBooked($event)" />
      </div>
      <div class="col-12 col-lg-7">
        <app-appointment-summary [appointments]="appointments" />
        <app-appointment-list [appointments]="appointments" (cancelAppointment)="onCancel($event)" />
      </div>
    </div>`
})
export class AppointmentsComponent {
  @ViewChild(AppointmentFormComponent) formComponent!: AppointmentFormComponent;

  appointments: Appointment[] = [];
  message = '';
  private nextId = 1;

  onBooked(data: NewAppointment) {
    this.appointments = [...this.appointments, { ...data, id: this.nextId++, status: 'Confirmed' }];
    this.message = `Appointment booked for ${data.patientName}.`;
  }

  onCancel(id: number) {
    this.appointments = this.appointments.map(a => a.id === id ? { ...a, status: 'Cancelled' } : a);
    this.message = `Appointment ${id} cancelled.`;
  }

  clearForm() {
    this.formComponent.resetAppointmentForm();
  }

  focusName() {
    this.formComponent.focusPatientName();
  }
}