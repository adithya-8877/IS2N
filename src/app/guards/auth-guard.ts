import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';
import { filter, map, take, switchMap } from 'rxjs/operators';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.authReady$.pipe(
    filter(ready => ready === true),
    take(1),
    switchMap(() => authService.currentUser$.pipe(take(1))),
    map(user => {
      if (user && user.emailVerified) {
        return true;
      } else {
        router.navigate(['/login']);
        return false;
      }
    })
  );
};