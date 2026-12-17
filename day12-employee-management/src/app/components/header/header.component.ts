import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink],
  template: `
    <nav class="navbar navbar-dark bg-dark px-3">
      <span class="navbar-brand">Employee Management</span>
      <div class="d-flex gap-2">
        <ng-container *ngIf="auth.user?.role === 'ADMIN'">
          <a class="btn btn-link text-white" routerLink="/admin/dashboard">Dashboard</a>
          <a class="btn btn-link text-white" routerLink="/admin/employees">Employees</a>
        </ng-container>
        <a *ngIf="auth.user?.role === 'EMPLOYEE'" class="btn btn-link text-white"
           routerLink="/employee/dashboard">My Dashboard</a>
        <a *ngIf="!auth.user" class="btn btn-success" routerLink="/login">Login</a>
        <button *ngIf="auth.user" class="btn btn-danger" (click)="logout()">Logout</button>
      </div>
    </nav>`
})
export class HeaderComponent {
  auth = inject(AuthService);
  private router = inject(Router);

  logout() {
    this.auth.logout();
    this.router.navigate(['/login'], { replaceUrl: true });
  }
}