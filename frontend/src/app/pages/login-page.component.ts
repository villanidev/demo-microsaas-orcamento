import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth/auth.service';

@Component({
  standalone: true,
  selector: 'app-login-page',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="mx-auto max-w-md p-4">
      <div class="mt-8 rounded-lg bg-white p-6 shadow-sm ring-1 ring-neutral-200">
        <h1 class="text-xl font-semibold">Entrar</h1>
        <p class="mt-1 text-sm text-neutral-600">Use seu e-mail e senha.</p>

        <form class="mt-6 space-y-4" [formGroup]="form" (ngSubmit)="onSubmit()">
          <label class="block">
            <span class="text-sm font-medium">E-mail</span>
            <input class="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2" type="email" formControlName="email" />
          </label>

          <label class="block">
            <span class="text-sm font-medium">Senha</span>
            <input class="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2" type="password" formControlName="password" />
          </label>

          <label class="flex items-center gap-2">
            <input type="checkbox" formControlName="rememberMe" />
            <span class="text-sm">Manter conectado</span>
          </label>

          <button
            class="w-full rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
            type="submit"
            [disabled]="form.invalid || loading"
          >
            {{ loading ? 'Entrando...' : 'Entrar' }}
          </button>

          <p class="text-sm text-neutral-700">
            Não tem conta?
            <a class="underline" routerLink="/pagina/2">Criar agora</a>
          </p>

          <p *ngIf="error" class="text-sm text-red-700">{{ error }}</p>
        </form>
      </div>
    </div>
  `,
})
export class LoginPageComponent {
  loading = false;
  error: string | null = null;

  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    rememberMe: false,
  });

  constructor(
    private readonly fb: FormBuilder,
    private readonly auth: AuthService,
    private readonly router: Router,
  ) {}

  onSubmit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = null;

    this.auth.csrf().subscribe({
      next: () => {
        this.auth.login(this.form.getRawValue()).subscribe({
          next: () => this.router.navigateByUrl('/pagina/3'),
          error: () => {
            this.error = 'Falha ao entrar';
            this.loading = false;
          },
        });
      },
      error: () => {
        this.error = 'Falha ao iniciar sessão';
        this.loading = false;
      },
    });
  }
}
