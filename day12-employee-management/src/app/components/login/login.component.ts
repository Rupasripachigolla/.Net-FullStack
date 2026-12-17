import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card p-4 mx-auto" style="max-width: 400px">
      <h3 class="text-center">Login</h3>
      <input class="form-control my-2" type="email" placeholder="Email" [(ngModel)]="email">
      <input class="form-control my-2" type="password" placeholder="Password" [(ngModel)]="password">
      <div *ngIf="error" class="alert alert-danger">{{ error }}</div>
      <button class="btn btn-primary" (click)="login()">Login</button>
    </div>`
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';
  private auth = inject(AuthService);
  private router = inject(Router);

  login() {
    const user = this.auth.login(this.email, this.password);
    if (!user) {
      this.error = 'Invalid email or password';
      return;
    }
    this.router.navigate([user.role === 'ADMIN' ? '/admin/dashboard' : '/employee/dashboard']);
  }
}