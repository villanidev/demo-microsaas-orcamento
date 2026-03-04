import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { RouterModule } from '@angular/router';

type QuoteStatus = 'Aprovado' | 'Pendente' | 'Recusado';

type QuoteCard = {
  code: string;
  status: QuoteStatus;
  clientName: string;
  dateLabel: string;
  totalLabel: string;
};

@Component({
  standalone: true,
  selector: 'app-dashboard-page',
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
                  <span class="text-base font-semibold">⚡</span>
                </div>
                <div>
                  <div class="text-sm font-semibold text-neutral-900">
                    Orçamentos
                  </div>
                  <div class="text-xs text-neutral-500">
                    Mobile-first • Desktop
                  </div>
                </div>
              </div>

              <div class="mt-4 space-y-1">
                <a
                  class="flex items-center gap-2 rounded-xl bg-orange-50 px-3 py-2 text-sm font-medium text-orange-700"
                  routerLink="/pagina/3"
                >
                  <span>Dashboard</span>
                </a>
                <a
                  class="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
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
                <div class="flex items-start gap-3 md:items-center">
                  <div
                    class="mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500 text-white md:hidden"
                  >
                    <span class="text-base font-semibold">⚡</span>
                  </div>
                  <div>
                    <h1 class="text-lg font-semibold text-neutral-900">
                      Histórico
                    </h1>
                    <p class="text-xs text-neutral-500">Seus orçamentos</p>
                  </div>
                </div>

                <div class="flex items-center gap-2">
                  <button
                    type="button"
                    class="hidden rounded-xl bg-orange-500 px-4 py-2 text-sm font-medium text-white md:inline-flex"
                    (click)="onNew()"
                  >
                    Novo orçamento
                  </button>
                  <button
                    type="button"
                    class="flex h-9 w-9 items-center justify-center rounded-full bg-white ring-1 ring-neutral-200"
                    aria-label="Conta"
                    (click)="onAccount()"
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
                    placeholder="Buscar por cliente ou número"
                  />
                </label>

                <div class="mt-3 flex gap-2 overflow-x-auto pb-1 md:mt-0">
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
                    [class.bg-orange-500]="tab() === 'Aprovado'"
                    [class.text-white]="tab() === 'Aprovado'"
                    [class.ring-0]="tab() === 'Aprovado'"
                    (click)="setTab('Aprovado')"
                  >
                    Aprovado
                  </button>
                  <button
                    type="button"
                    class="whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-medium text-neutral-700 ring-1 ring-neutral-200"
                    [class.bg-orange-500]="tab() === 'Pendente'"
                    [class.text-white]="tab() === 'Pendente'"
                    [class.ring-0]="tab() === 'Pendente'"
                    (click)="setTab('Pendente')"
                  >
                    Pendente
                  </button>
                  <button
                    type="button"
                    class="whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-medium text-neutral-700 ring-1 ring-neutral-200"
                    [class.bg-orange-500]="tab() === 'Recusado'"
                    [class.text-white]="tab() === 'Recusado'"
                    [class.ring-0]="tab() === 'Recusado'"
                    (click)="setTab('Recusado')"
                  >
                    Rec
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
                        d="M6 7h12M6 12h12M6 17h8"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                      />
                    </svg>
                  </div>
                  <div class="text-2xl font-semibold text-neutral-900">24</div>
                </div>
                <div class="mt-2 text-xs text-neutral-500">
                  Total de orçamentos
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
                  <div class="text-2xl font-semibold text-neutral-900">18</div>
                </div>
                <div class="mt-2 text-xs text-neutral-500">Aprovados</div>
              </div>

              <div
                class="hidden rounded-2xl bg-white p-4 ring-1 ring-neutral-200 md:block"
              >
                <div class="text-xs text-neutral-500">Pendente</div>
                <div class="mt-2 text-2xl font-semibold text-neutral-900">
                  4
                </div>
              </div>

              <div
                class="hidden rounded-2xl bg-white p-4 ring-1 ring-neutral-200 md:block"
              >
                <div class="text-xs text-neutral-500">Recusado</div>
                <div class="mt-2 text-2xl font-semibold text-neutral-900">
                  2
                </div>
              </div>
            </section>

            <section class="mt-4 grid gap-3 md:grid-cols-2">
              <article
                *ngFor="let q of visibleQuotes()"
                class="rounded-2xl bg-white p-4 ring-1 ring-neutral-200"
              >
                <div class="flex items-start justify-between gap-3">
                  <div class="min-w-0">
                    <div class="flex items-center gap-2">
                      <div class="text-xs text-neutral-500">{{ q.code }}</div>
                      <span
                        class="rounded-full px-2 py-0.5 text-xs font-medium"
                        [class.bg-green-50]="q.status === 'Aprovado'"
                        [class.text-green-700]="q.status === 'Aprovado'"
                        [class.bg-amber-50]="q.status === 'Pendente'"
                        [class.text-amber-700]="q.status === 'Pendente'"
                        [class.bg-rose-50]="q.status === 'Recusado'"
                        [class.text-rose-700]="q.status === 'Recusado'"
                      >
                        {{ q.status }}
                      </span>
                    </div>

                    <div
                      class="mt-1 truncate text-sm font-semibold text-neutral-900"
                    >
                      {{ q.clientName }}
                    </div>
                    <div class="mt-0.5 text-xs text-neutral-500">
                      {{ q.dateLabel }}
                    </div>
                  </div>

                  <button
                    type="button"
                    class="rounded-md px-2 py-1 text-neutral-500"
                    aria-label="Mais"
                    (click)="onMore(q)"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 6v.01M12 12v.01M12 18v.01"
                        stroke="currentColor"
                        stroke-width="3"
                        stroke-linecap="round"
                      />
                    </svg>
                  </button>
                </div>

                <div class="mt-3 flex items-end justify-between gap-3">
                  <div>
                    <div class="text-xs text-neutral-500">Valor total</div>
                    <div class="text-lg font-semibold text-neutral-900">
                      {{ q.totalLabel }}
                    </div>
                  </div>

                  <div class="flex items-center gap-2">
                    <button
                      type="button"
                      class="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-orange-600"
                      aria-label="Ver"
                      (click)="onView(q)"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linejoin="round"
                        />
                        <circle
                          cx="12"
                          cy="12"
                          r="3"
                          stroke="currentColor"
                          stroke-width="2"
                        />
                      </svg>
                    </button>

                    <button
                      type="button"
                      class="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-700"
                      aria-label="Editar"
                      (click)="onEdit(q)"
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
                  </div>
                </div>
              </article>
            </section>
          </main>

          <button
            type="button"
            class="fixed bottom-20 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-white shadow-sm ring-1 ring-orange-500 md:bottom-6"
            aria-label="Novo orçamento"
            (click)="onNew()"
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

          <nav
            class="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur ring-1 ring-neutral-200 md:hidden"
          >
            <div class="mx-auto max-w-md px-4">
              <div class="grid grid-cols-4 py-2">
                <a
                  class="flex flex-col items-center gap-1 py-2"
                  routerLink="/pagina/3"
                >
                  <div class="text-orange-500">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </div>
                  <div class="text-xs font-medium text-orange-500">
                    Dashboard
                  </div>
                </a>
                <a
                  class="flex flex-col items-center gap-1 py-2"
                  routerLink="/pagina/4"
                >
                  <div class="text-neutral-400">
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
                  <div class="text-xs text-neutral-400">Clientes</div>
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
      </div>
    </div>
  `,
})
export class DashboardPageComponent {
  private readonly tabSig = signal<'Todos' | QuoteStatus>('Todos');
  tab = computed(() => this.tabSig());

  private readonly quotes: QuoteCard[] = [
    {
      code: '#2024-015',
      status: 'Aprovado',
      clientName: 'João Silva',
      dateLabel: '15 de jul, 2024',
      totalLabel: 'R$ 3.450,00',
    },
    {
      code: '#2024-014',
      status: 'Pendente',
      clientName: 'Maria Santos',
      dateLabel: '12 de jul, 2024',
      totalLabel: 'R$ 1.890,00',
    },
    {
      code: '#2024-013',
      status: 'Aprovado',
      clientName: 'Carlos Oliveira',
      dateLabel: '10 de jul, 2024',
      totalLabel: 'R$ 5.670,00',
    },
    {
      code: '#2024-012',
      status: 'Recusado',
      clientName: 'Ana Costa',
      dateLabel: '08 de jul, 2024',
      totalLabel: 'R$ 2.150,00',
    },
  ];

  visibleQuotes = computed(() => {
    const t = this.tabSig();
    if (t === 'Todos') return this.quotes;
    return this.quotes.filter((q) => q.status === t);
  });

  setTab(t: 'Todos' | QuoteStatus) {
    this.tabSig.set(t);
  }

  onAccount() {}
  onMore(_: QuoteCard) {}
  onView(_: QuoteCard) {}
  onEdit(_: QuoteCard) {}
  onNew() {}
}
