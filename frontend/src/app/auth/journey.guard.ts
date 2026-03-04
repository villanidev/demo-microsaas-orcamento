import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { AuthService } from './auth.service';

function parseStep(raw: string | null): number {
  if (!raw) return NaN;
  return Number.parseInt(raw, 10);
}

export const journeyGuard: CanActivateFn = async (route) => {
  const router = inject(Router);
  const step = parseStep(route.paramMap.get('step'));

  if (step === 1 || step === 2) {
    return true;
  }

  const auth = inject(AuthService);
  try {
    await firstValueFrom(auth.me());
    return true;
  } catch {
    return router.createUrlTree(['/pagina/1']);
  }
};
