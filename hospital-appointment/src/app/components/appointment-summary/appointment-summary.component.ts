import { Component, Input } from '@angular/core';
import { Appointment } from '../../models/appointment';

@Component({
  selector: 'app-appointment-summary',
  template: `
    <div class="row g-3 mb-3 text-center">
      <div class="col-4">
        <div class="card border-primary"><div class="card-body">
          <h6>Total</h6><h3 class="text-primary mb-0">{{ total }}</h3>
        </div></div>
      </div>
      <div class="col-4">
        <div class="card border-success"><div class="card-body">
          <h6>Confirmed</h6><h3 class="text-success mb-0">{{ confirmed }}</h3>
        </div></div>
      </div>
      <div class="col-4">
        <div class="card border-danger"><div class="card-body">
          <h6>Cancelled</h6><h3 class="text-danger mb-0">{{ cancelled }}</h3>
        </div></div>
      </div>
    </div>`
})
export class AppointmentSummaryComponent {
  @Input() appointments: Appointment[] = [];

  get total() { return this.appointments.length; }
  get confirmed() { return this.appointments.filter(a => a.status === 'Confirmed').length; }
  get cancelled() { return this.appointments.filter(a => a.status === 'Cancelled').length; }
}