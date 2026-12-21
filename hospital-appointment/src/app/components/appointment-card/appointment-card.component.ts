import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DatePipe, NgClass } from '@angular/common';
import { Appointment } from '../../models/appointment';

@Component({
  selector: 'app-appointment-card',
  imports: [NgClass, DatePipe],
  template: `
    <div class="card h-100 shadow-sm">
      <div class="card-body">
        <div class="d-flex justify-content-between">
          <h5 class="card-title">{{ appointment.patientName }}</h5>
          <span class="badge align-self-start"
                [ngClass]="{ 'bg-success': appointment.status === 'Confirmed',
                             'bg-danger': appointment.status === 'Cancelled' }">
            {{ appointment.status }}
          </span>
        </div>
        <p class="mb-1 small">ID: {{ appointment.id }}</p>
        <p class="mb-1 small">Age / Gender: {{ appointment.age }} / {{ appointment.gender }}</p>
        <p class="mb-1 small">Doctor: {{ appointment.doctor }}</p>
        <p class="mb-1 small">Department: {{ appointment.department }}</p>
        <p class="mb-1 small">Date: {{ appointment.date | date:'dd-MM-yyyy' }}</p>
        <p class="mb-2 small">Time: {{ appointment.time }}</p>
        <button class="btn btn-outline-danger btn-sm"
                [disabled]="appointment.status === 'Cancelled'"
                (click)="onCancel()">Cancel Appointment</button>
      </div>
    </div>`
})
export class AppointmentCardComponent {
  @Input({ required: true }) appointment!: Appointment;
  @Output() cancelAppointment = new EventEmitter<number>();

  onCancel() {
    this.cancelAppointment.emit(this.appointment.id);
  }
}