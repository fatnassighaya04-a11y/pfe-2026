import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const adminGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const user = auth.getCurrentUser();
  if (user?.role === 'ADMIN') return true;
  router.navigate(['/dashboard']);
  return false;
};

export const gestionnaireGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const user = auth.getCurrentUser();
  const role = user?.role ?? '';
  if (['ADMIN', 'GESTIONNAIRE'].includes(role)) return true;
  router.navigate(['/dashboard']);
  return false;
};

export const operateurGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const user = auth.getCurrentUser();
  const role = user?.role ?? '';
  if (['ADMIN', 'GESTIONNAIRE', 'OPERATEUR'].includes(role)) return true;
  router.navigate(['/dashboard']);
  return false;
};