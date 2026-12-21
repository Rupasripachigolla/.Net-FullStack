import { Component, ElementRef, EventEmitter, Output, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Appointment, NewAppointment } from '../../models/appointment';
import { DEPARTMENTS, DOCTORS, TIMES } from '../../data/hospital-data';

@Component({
  selector: 'app-appointment-form',
  imports: [FormsModule],
  template: `
    <div class="card shadow-sm">
      <div class="card-body">
        <h5 class="card-title">Book Appointment</h5>
        <p class="text-muted small">Patient: <strong>{{ form.patientName || '-' }}</strong></p>

        <form #f="ngForm" (ngSubmit)="onSubmit()" novalidate>

          <div class="mb-2">
            <label class="form-label">Patient Name</label>
            <input #nameInput name="patientName" class="form-control" [(ngModel)]="form.patientName"
                   #patientName="ngModel" required minlength="3"
                   [class.is-invalid]="patientName.invalid && patientName.touched">
            @if (patientName.invalid && patientName.touched) {
              <div class="text-danger small">
                @if (patientName.errors?.['required']) { Patient name is required. }
                @else { Minimum 3 characters required. }
              </div>
            }
          </div>

          <div class="mb-2">
            <label class="form-label">Email</label>
            <input type="email" name="email" class="form-control" [(ngModel)]="form.email"
                   #email="ngModel" required email
                   [class.is-invalid]="email.invalid && email.touched">
            @if (email.invalid && email.touched) {
              <div class="text-danger small">
                @if (email.errors?.['required']) { Email is required. }
                @else { Enter a valid email address. }
              </div>
            }
          </div>

          <div class="row">
            <div class="col-md-7 mb-2">
              <label class="form-label">Phone Number</label>
              <input type="tel" name="phone" class="form-control" [(ngModel)]="form.phone"
                     #phone="ngModel" required pattern="[0-9]{10}"
                     [class.is-invalid]="phone.invalid && phone.touched">
              @if (phone.invalid && phone.touched) {
                <div class="text-danger small">
                  @if (phone.errors?.['required']) { Phone number is required. }
                  @else { Phone number must be exactly 10 digits. }
                </div>
              }
            </div>
            <div class="col-md-5 mb-2">
              <label class="form-label">Age</label>
              <input type="number" name="age" class="form-control" [(ngModel)]="form.age"
                     #age="ngModel" required min="1" max="120"
                     [class.is-invalid]="age.invalid && age.touched">
              @if (age.invalid && age.touched) {
                <div class="text-danger small">
                  @if (age.errors?.['required']) { Age is required. }
                  @else { Age must be between 1 and 120. }
                </div>
              }
            </div>
          </div>

          <div class="mb-2">
            <label class="form-label d-block">Gender</label>
            @for (g of genders; track g; let i = $index) {
              <div class="form-check form-check-inline">
                @if (i === 0) {
                  <input class="form-check-input" type="radio" name="gender" [id]="'g' + i" [value]="g"
                         [(ngModel)]="form.gender" #gender="ngModel" required>
                } @else {
                  <input class="form-check-input" type="radio" name="gender" [id]="'g' + i" [value]="g"
                         [(ngModel)]="form.gender" required>
                }
                <label class="form-check-label" [for]="'g' + i">{{ g }}</label>
              </div>
            }
            @if (f.controls['gender']?.invalid && f.controls['gender']?.touched) {
              <div class="text-danger small">Please select a gender.</div>
            }
          </div>

          <div class="row">
            <div class="col-md-6 mb-2">
              <label class="form-label">Department</label>
              <select name="department" class="form-select" [(ngModel)]="form.department"
                      (change)="form.doctor = ''" #department="ngModel" required
                      [class.is-invalid]="department.invalid && department.touched">
                <option value="">Select Department</option>
                @for (d of departments; track d) { <option [value]="d">{{ d }}</option> }
              </select>
              @if (department.invalid && department.touched) {
                <div class="text-danger small">Department is required.</div>
              }
            </div>
            <div class="col-md-6 mb-2">
              <label class="form-label">Doctor Name</label>
              <select name="doctor" class="form-select" [(ngModel)]="form.doctor"
                      #doctor="ngModel" required [class.is-invalid]="doctor.invalid && doctor.touched">
                <option value="">Select Doctor</option>
                @for (d of doctors; track d) { <option [value]="d">{{ d }}</option> }
              </select>
              @if (doctor.invalid && doctor.touched) {
                <div class="text-danger small">Doctor is required.</div>
              }
            </div>
          </div>

          <div class="row">
            <div class="col-md-6 mb-2">
              <label class="form-label">Appointment Date</label>
              <input type="date" name="date" class="form-control" [(ngModel)]="form.date"
                     #date="ngModel" required [min]="today"
                     [class.is-invalid]="(date.invalid && date.touched) || isPastDate()">
              @if (date.invalid && date.touched) {
                <div class="text-danger small">Appointment date is required.</div>
              }
              @if (isPastDate()) {
                <div class="text-danger small">Past dates are not allowed.</div>
              }
            </div>
            <div class="col-md-6 mb-2">
              <label class="form-label">Appointment Time</label>
              <select name="time" class="form-select" [(ngModel)]="form.time"
                      #time="ngModel" required [class.is-invalid]="time.invalid && time.touched">
                <option value="">Select Time</option>
                @for (t of times; track t) { <option [value]="t">{{ t }}</option> }
              </select>
              @if (time.invalid && time.touched) {
                <div class="text-danger small">Appointment time is required.</div>
              }
            </div>
          </div>

          <div class="mb-2">
            <label class="form-label">Reason for Visit</label>
            <textarea name="reason" rows="2" class="form-control" [(ngModel)]="form.reason"
                      #reason="ngModel" required minlength="10"
                      [class.is-invalid]="reason.invalid && reason.touched"></textarea>
            @if (reason.invalid && reason.touched) {
              <div class="text-danger small">
                @if (reason.errors?.['required']) { Reason is required. }
                @else { Minimum 10 characters required. }
              </div>
            }
          </div>

          <div class="form-check mb-3">
            <input class="form-check-input" type="checkbox" id="terms" name="terms"
                   [(ngModel)]="form.terms" #terms="ngModel" required>
            <label class="form-check-label" for="terms">I accept the terms and conditions</label>
            @if (terms.invalid && terms.touched) {
              <div class="text-danger small">You must accept the terms and conditions.</div>
            }
          </div>

          <button type="submit" class="btn btn-primary me-2" [disabled]="f.invalid || isPastDate()">Submit</button>
          <button type="button" class="btn btn-secondary" (click)="resetAppointmentForm()">Reset</button>
        </form>
      </div>
    </div>`
})
export class AppointmentFormComponent {
  @Output() booked = new EventEmitter<NewAppointment>();
  @ViewChild('f') ngForm!: NgForm;
  @ViewChild('nameInput') nameInput!: ElementRef<HTMLInputElement>;

  departments = DEPARTMENTS;
  times = TIMES;
  genders = ['Male', 'Female', 'Other'];
  form = this.emptyForm();

  today = (() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  })();

  get doctors() {
    return DOCTORS[this.form.department] ?? [];
  }

  isPastDate() {
    return !!this.form.date && this.form.date < this.today;
  }

  onSubmit() {
    if (this.ngForm.invalid || this.isPastDate()) return;
    const f = this.form;
    this.booked.emit({
      patientName: f.patientName,
      email: f.email,
      phone: f.phone,
      age: Number(f.age),
      gender: f.gender as Appointment['gender'],
      department: f.department,
      doctor: f.doctor,
      date: f.date,
      time: f.time,
      reason: f.reason
    });
    this.resetAppointmentForm();
  }

  resetAppointmentForm() {
    this.form = this.emptyForm();
    this.ngForm.resetForm(this.form);
  }

  focusPatientName() {
    this.nameInput.nativeElement.focus();
  }

  private emptyForm() {
    return {
      patientName: '', email: '', phone: '', age: null as number | null, gender: '',
      department: '', doctor: '', date: '', time: '', reason: '', terms: false
    };
  }
}