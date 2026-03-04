import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth/auth.service';

@Component({
  standalone: true,
  selector: 'app-register-page',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="mx-auto max-w-md p-4">
      <div class="mt-8 rounded-lg bg-white p-6 shadow-sm ring-1 ring-neutral-200">
        <h1 class="text-xl font-semibold">Criar conta</h1>
        <p class="mt-1 text-sm text-neutral-600">Comece criando seu usuário.</p>

        <form class="mt-6 space-y-4" [formGroup]="form" (ngSubmit)="onSubmit()">
          <label class="block">
            <span class="text-sm font-medium">Nome</span>
            <input class="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2" type="text" formControlName="name" />
          </label>

          <label class="block">
            <span class="text-sm font-medium">E-mail</span>
            <input class="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2" type="email" formControlName="email" />
          </label>

          <label class="block">
            <span class="text-sm font-medium">Senha</span>
            <input class="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2" type="password" formControlName="password" />
            <span class="mt-1 block text-xs text-neutral-600">Mínimo 8 caracteres.</span>
          </label>

          <label class="block">
            <span class="text-sm font-medium">Telefone (opcional)</span>
            <input class="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2" type="tel" formControlName="phone" />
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
            {{ loading ? 'Criando...' : 'Criar conta' }}
          </button>

          <p class="text-sm text-neutral-700">
            Já tem conta?
            <a class="underline" routerLink="/pagina/1">Entrar</a>
          </p>

          <p *ngIf="error" class="text-sm text-red-700">{{ error }}</p>
        </form>
      </div>
    </div>
  `,
})
export class RegisterPageComponent {
  loading = false;
  error: string | null = null;

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    phone: '',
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
        this.auth.register(this.form.getRawValue()).subscribe({
          next: () => this.router.navigateByUrl('/pagina/3'),
          error: (err) => {
            this.error = err?.error?.detail ?? 'Falha ao registrar';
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
