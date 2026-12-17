import { Injectable } from '@angular/core';

const USERS = [
  { email: 'admin@gmail.com', password: 'Admin@123', role: 'ADMIN', name: 'Admin' },
  { email: 'employee@gmail.com', password: 'Employee@123', role: 'EMPLOYEE', name: 'Ravi' }
];

@Injectable({ providedIn: 'root' })
export class AuthService {
  login(email: string, password: string) {
    const found = USERS.find(u => u.email === email && u.password === password);
    if (!found) return null;
    const user = { email: found.email, role: found.role, name: found.name };
    localStorage.setItem('user', JSON.stringify(user));
    return user;
  }

  get user() {
    return JSON.parse(localStorage.getItem('user') ?? 'null');
  }

  logout() {
    localStorage.removeItem('user');
  }
}