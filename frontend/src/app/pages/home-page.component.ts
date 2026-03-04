import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService, User } from '../auth/auth.service';

@Component({
  standalone: true,
  selector: 'app-home-page',
  imports: [CommonModule],
  template: `
    <div class="mx-auto max-w-md p-4">
      <div
        class="mt-8 rounded-lg bg-white p-6 shadow-sm ring-1 ring-neutral-200"
      >
        <h1 class="text-xl font-semibold">Orçamentos</h1>
        <p class="mt-1 text-sm text-neutral-600" *ngIf="user">
          Logado como <span class="font-medium">{{ user.email }}</span>
        </p>

        <div class="mt-6 flex gap-2">
          <button
            class="flex-1 rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white"
            (click)="logout()"
          >
            Sair
          </button>
          <button
            class="flex-1 rounded-md border border-neutral-300 px-4 py-2 text-sm font-medium"
            (click)="newQuote()"
          >
            Novo orçamento
          </button>
        </div>
      </div>
    </div>
  `,
})
export class HomePageComponent {
  user: User | null = null;

  constructor(
    private readonly auth: AuthService,
    private readonly router: Router,
  ) {
    this.auth.me().subscribe({
      next: (u) => (this.user = u),
      error: () => (this.user = null),
    });
  }

  logout() {
    // ensures we have an XSRF token cookie before calling CSRF-protected endpoints
    this.auth.csrf().subscribe({
      next: () => {
        this.auth.logout().subscribe({
          next: () => this.router.navigateByUrl('/pagina/1'),
          error: () => this.router.navigateByUrl('/pagina/1'),
        });
      },
      error: () => this.router.navigateByUrl('/pagina/1'),
    });
  }

  newQuote() {
    this.router.navigateByUrl('/pagina/3');
  }
}
