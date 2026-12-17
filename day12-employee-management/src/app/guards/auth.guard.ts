import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route) => {
  const user = inject(AuthService).user;
  const router = inject(Router);

  if (!user) return router.createUrlTree(['/login']);
  if (user.role !== route.data['role']) return router.createUrlTree(['/unauthorized']);
  return true;
};