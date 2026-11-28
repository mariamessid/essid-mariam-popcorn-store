// GUARD (CanActivateFn) : décide si une route peut être activée.
// Appliqué à /admin : si l'utilisateur n'est pas connecté, on le redirige vers /login.
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const adminGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  // true = accès autorisé ; un UrlTree = redirection
  return auth.estAdmin() ? true : router.createUrlTree(['/login']);
};
