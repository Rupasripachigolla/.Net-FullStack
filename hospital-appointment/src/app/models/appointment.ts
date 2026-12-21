export interface Appointment {
  id: number;
  patientName: string;
  email: string;
  phone: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  department: string;
  doctor: string;
  date: string;
  time: string;
  reason: string;
  status: 'Confirmed' | 'Cancelled';
}

export type NewAppointment = Omit<Appointment, 'id' | 'status'>;