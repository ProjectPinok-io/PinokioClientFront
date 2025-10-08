import { Location } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class RoutingService {
  private router = inject(Router);
  private location = inject(Location);

  goBack(): void {
    this.location.back();
  }

  navigateToLogin(): void {
    this.router.navigate(['/auth/login']);
  }

  navigateToLandingPage(): void {
    this.router.navigate(['/']);
  }

  navigateTo(path: string | string[], extras?: NavigationExtras): void {
    this.router.navigate(Array.isArray(path) ? path : [path], extras);
  }
}
