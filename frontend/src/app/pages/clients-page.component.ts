import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

type ClientStatus = 'Ativo' | 'Inativo';

type ClientCard = {
  status: ClientStatus;
  name: string;
  location: string;
  phone: string;
  lastQuote: string;
};

@Component({
  standalone: true,
  selector: 'app-clients-page',
  imports: [CommonModule, RouterModule],
  template: `
    <div class="min-h-screen bg-neutral-50">
      <div class="mx-auto w-full max-w-screen-xl px-4 pb-24">
        <div class="pt-5 md:flex md:items-start md:gap-6">
          <aside class="hidden w-56 shrink-0 md:block">
            <div class="rounded-2xl bg-white p-4 ring-1 ring-neutral-200">
              <div class="flex items-center gap-3">
                <div
                  class="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500 text-white"
                >
                  <span class="text-base font-semibold">👤</span>
                </div>
                <div>
                  <div class="text-sm font-semibold text-neutral-900">
                    Clientes
                  </div>
                  <div class="text-xs text-neutral-500">Gestão de contatos</div>
                </div>
              </div>

              <div class="mt-4 space-y-1">
                <a
                  class="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
                  routerLink="/pagina/3"
                >
                  <span>Dashboard</span>
                </a>
                <a
                  class="flex items-center gap-2 rounded-xl bg-orange-50 px-3 py-2 text-sm font-medium text-orange-700"
                  routerLink="/pagina/4"
                >
                  <span>Clientes</span>
                </a>
                <a
                  class="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
                  routerLink="/pagina/7"
                >
                  <span>Catálogo</span>
                </a>
                <a
                  class="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
                  routerLink="/"
                >
                  <span>Conta</span>
                </a>
              </div>
            </div>
          </aside>

          <main class="min-w-0 flex-1">
            <header>
              <div class="flex items-start justify-between gap-3">
                <div>
                  <h1 class="text-lg font-semibold text-neutral-900">
                    Clientes
                  </h1>
                  <p class="text-xs text-neutral-500">Gerencie seus clientes</p>
                </div>
                <div class="flex items-center gap-2">
                  <button
                    type="button"
                    class="hidden rounded-xl bg-orange-500 px-4 py-2 text-sm font-medium text-white md:inline-flex"
                    (click)="onAdd()"
                  >
                    Novo cliente
                  </button>
                  <button
                    type="button"
                    class="flex h-9 w-9 items-center justify-center rounded-full bg-white ring-1 ring-neutral-200"
                    aria-label="Conta"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      class="text-neutral-700"
                    >
                      <circle
                        cx="12"
                        cy="8"
                        r="4"
                        stroke="currentColor"
                        stroke-width="2"
                      />
                      <path
                        d="M4 21c2.2-4.2 13.8-4.2 16 0"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              <div class="mt-4 md:flex md:items-center md:gap-3">
                <label class="relative block md:flex-1">
                  <span
                    class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <circle
                        cx="11"
                        cy="11"
                        r="7"
                        stroke="currentColor"
                        stroke-width="2"
                      />
                      <path
                        d="M20 20l-3.2-3.2"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                      />
                    </svg>
                  </span>
                  <input
                    class="w-full rounded-xl border border-neutral-200 bg-white py-3 pl-10 pr-3 text-sm outline-none focus:border-neutral-300"
                    placeholder="Buscar por nome ou telefone"
                  />
                </label>

                <div
                  class="mt-3 flex items-center gap-2 overflow-x-auto pb-1 md:mt-0"
                >
                  <button
                    type="button"
                    class="whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium"
                    [class.bg-orange-500]="tab() === 'Todos'"
                    [class.text-white]="tab() === 'Todos'"
                    [class.bg-white]="tab() !== 'Todos'"
                    [class.text-neutral-700]="tab() !== 'Todos'"
                    [class.ring-1]="tab() !== 'Todos'"
                    [class.ring-neutral-200]="tab() !== 'Todos'"
                    (click)="setTab('Todos')"
                  >
                    Todos
                  </button>
                  <button
                    type="button"
                    class="whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-medium text-neutral-700 ring-1 ring-neutral-200"
                    [class.bg-orange-500]="tab() === 'Ativo'"
                    [class.text-white]="tab() === 'Ativo'"
                    [class.ring-0]="tab() === 'Ativo'"
                    (click)="setTab('Ativo')"
                  >
                    Ativos
                  </button>
                  <button
                    type="button"
                    class="whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-medium text-neutral-700 ring-1 ring-neutral-200"
                    [class.bg-orange-500]="tab() === 'Inativo'"
                    [class.text-white]="tab() === 'Inativo'"
                    [class.ring-0]="tab() === 'Inativo'"
                    (click)="setTab('Inativo')"
                  >
                    Inativos
                  </button>

                  <button
                    type="button"
                    class="ml-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white ring-1 ring-neutral-200"
                    aria-label="Filtro"
                    (click)="onFilter()"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      class="text-neutral-700"
                    >
                      <path
                        d="M4 6h16M7 12h10M10 18h4"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </header>

            <section class="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
              <div class="rounded-2xl bg-white p-4 ring-1 ring-neutral-200">
                <div class="flex items-center gap-2">
                  <div
                    class="flex h-7 w-7 items-center justify-center rounded-lg bg-neutral-100 text-neutral-700"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M7 20v-2a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v2"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                      />
                      <circle
                        cx="12"
                        cy="8"
                        r="3"
                        stroke="currentColor"
                        stroke-width="2"
                      />
                    </svg>
                  </div>
                  <div class="text-2xl font-semibold text-neutral-900">42</div>
                </div>
                <div class="mt-2 text-xs text-neutral-500">
                  Total de clientes
                </div>
              </div>

              <div class="rounded-2xl bg-white p-4 ring-1 ring-neutral-200">
                <div class="flex items-center gap-2">
                  <div
                    class="flex h-7 w-7 items-center justify-center rounded-lg bg-green-50 text-green-700"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M20 6L9 17l-5-5"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </div>
                  <div class="text-2xl font-semibold text-neutral-900">38</div>
                </div>
                <div class="mt-2 text-xs text-neutral-500">Ativos</div>
              </div>

              <div
                class="hidden rounded-2xl bg-white p-4 ring-1 ring-neutral-200 md:block"
              >
                <div class="flex items-center gap-2">
                  <div
                    class="flex h-7 w-7 items-center justify-center rounded-lg bg-neutral-100 text-neutral-700"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M16 16l4 4"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                      />
                      <path
                        d="M8 16a6 6 0 1 1 0-12 6 6 0 0 1 0 12Z"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </div>
                  <div class="text-2xl font-semibold text-neutral-900">3</div>
                </div>
                <div class="mt-2 text-xs text-neutral-500">Inativos</div>
              </div>

              <div
                class="hidden rounded-2xl bg-white p-4 ring-1 ring-neutral-200 md:block"
              >
                <div class="flex items-center gap-2">
                  <div
                    class="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-50 text-orange-700"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 5v14M5 12h14"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                      />
                    </svg>
                  </div>
                  <div class="text-2xl font-semibold text-neutral-900">5</div>
                </div>
                <div class="mt-2 text-xs text-neutral-500">Novos (30d)</div>
              </div>
            </section>

            <section class="mt-4 grid gap-3 md:grid-cols-2">
              <article
                *ngFor="let c of visibleClients()"
                class="rounded-2xl bg-white p-4 ring-1 ring-neutral-200"
              >
                <div class="flex items-start justify-between gap-3">
                  <div class="min-w-0">
                    <span
                      class="inline-flex rounded-full px-2 py-0.5 text-xs font-medium"
                      [class.bg-green-50]="c.status === 'Ativo'"
                      [class.text-green-700]="c.status === 'Ativo'"
                      [class.bg-neutral-100]="c.status === 'Inativo'"
                      [class.text-neutral-600]="c.status === 'Inativo'"
                    >
                      {{ c.status }}
                    </span>

                    <div
                      class="mt-1 truncate text-sm font-semibold text-neutral-900"
                    >
                      {{ c.name }}
                    </div>
                    <div class="mt-0.5 text-xs text-neutral-500">
                      {{ c.location }}
                    </div>

                    <div
                      class="mt-2 flex items-center gap-2 text-xs text-neutral-600"
                    >
                      <span class="text-green-600">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <path
                            d="M20.5 11.6c0 4.7-3.9 8.4-8.6 8.4-1.5 0-2.9-.4-4.1-1l-3.3.9.9-3.2c-.7-1.2-1.1-2.6-1.1-4.1C4.3 7.9 8.2 4.2 12 4.2c4.7 0 8.5 3.7 8.5 7.4Z"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M9 11.5h6"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                          />
                        </svg>
                      </span>
                      <span class="truncate">{{ c.phone }}</span>
                    </div>

                    <div class="mt-2 text-xs text-neutral-500">
                      Último orçamento
                    </div>
                    <div class="mt-0.5 text-xs font-medium text-neutral-700">
                      {{ c.lastQuote }}
                    </div>
                  </div>

                  <div class="flex flex-col gap-2">
                    <button
                      type="button"
                      class="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-700"
                      aria-label="Editar"
                      (click)="onEdit(c)"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M4 20h4l10.5-10.5a2 2 0 0 0 0-3L16.5 4a2 2 0 0 0-3 0L3 14.5V20Z"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </button>

                    <button
                      type="button"
                      class="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500 text-white"
                      aria-label="Excluir"
                      (click)="onDelete(c)"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M6 7h12"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                        />
                        <path
                          d="M9 7V5h6v2"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                        />
                        <path
                          d="M8 7l1 14h6l1-14"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
            </section>

            <button
              type="button"
              class="fixed bottom-20 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-white shadow-sm ring-1 ring-orange-500 md:bottom-6"
              aria-label="Adicionar"
              (click)="onAdd()"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 5v14M5 12h14"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                />
              </svg>
            </button>
          </main>
        </div>
      </div>

      <nav
        class="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur ring-1 ring-neutral-200 md:hidden"
      >
        <div class="mx-auto max-w-md px-4">
          <div class="grid grid-cols-4 py-2">
            <a
              class="flex flex-col items-center gap-1 py-2"
              routerLink="/pagina/3"
            >
              <div class="text-neutral-400">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
              <div class="text-xs text-neutral-400">Dashboard</div>
            </a>
            <a
              class="flex flex-col items-center gap-1 py-2"
              routerLink="/pagina/4"
            >
              <div class="text-orange-500">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M7 20v-2a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v2"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                  />
                  <circle
                    cx="12"
                    cy="8"
                    r="3"
                    stroke="currentColor"
                    stroke-width="2"
                  />
                </svg>
              </div>
              <div class="text-xs font-medium text-orange-500">Clientes</div>
            </a>
            <a
              class="flex flex-col items-center gap-1 py-2"
              routerLink="/pagina/7"
            >
              <div class="text-neutral-400">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M6 7h12M6 12h12M6 17h12"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                  />
                </svg>
              </div>
              <div class="text-xs text-neutral-400">Catálogo</div>
            </a>
            <a class="flex flex-col items-center gap-1 py-2" routerLink="/">
              <div class="text-neutral-400">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm8 9c-1.6-4-6-6-8-6s-6.4 2-8 6"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                  />
                </svg>
              </div>
              <div class="text-xs text-neutral-400">Conta</div>
            </a>
          </div>
        </div>
      </nav>
    </div>
  `,
})
export class ClientsPageComponent {
  constructor(private readonly router: Router) {}

  private readonly tabSig = signal<'Todos' | ClientStatus>('Todos');
  tab = computed(() => this.tabSig());

  private readonly clients: ClientCard[] = [
    {
      status: 'Ativo',
      name: 'Pedro Almeida',
      location: 'Brasília, DF',
      phone: '(61) 97654-3210',
      lastQuote: '05 de ago, 2024',
    },
    {
      status: 'Ativo',
      name: 'Maria Santos',
      location: 'Rio de Janeiro, RJ',
      phone: '(21) 98877-6655',
      lastQuote: '12 de ago, 2024',
    },
    {
      status: 'Ativo',
      name: 'João Silva',
      location: 'São Paulo, SP',
      phone: '(11) 99988-7766',
      lastQuote: '08 de ago, 2024',
    },
  ];

  visibleClients = computed(() => {
    const t = this.tabSig();
    if (t === 'Todos') return this.clients;
    return this.clients.filter((c) => c.status === t);
  });

  setTab(t: 'Todos' | ClientStatus) {
    this.tabSig.set(t);
  }

  onFilter() {}
  onEdit(_: ClientCard) {}
  onDelete(_: ClientCard) {}
  onAdd() {
    this.router.navigateByUrl('/pagina/5');
  }
}
