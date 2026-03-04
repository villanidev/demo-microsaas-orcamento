import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

type ClientType = 'PF' | 'PJ';

@Component({
  standalone: true,
  selector: 'app-add-client-pj-page',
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
                  <span class="text-base font-semibold">🏢</span>
                </div>
                <div>
                  <div class="text-sm font-semibold text-neutral-900">
                    Clientes
                  </div>
                  <div class="text-xs text-neutral-500">Novo cliente</div>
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
            <header class="flex items-start justify-between gap-3">
              <div>
                <h1 class="text-lg font-semibold text-neutral-900">
                  Novo Cliente
                </h1>
                <p class="text-xs text-neutral-500">Adicionar cliente</p>
              </div>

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
            </header>

            <div class="mt-4 grid gap-3 md:grid-cols-[1.1fr_0.9fr]">
              <section class="rounded-2xl bg-white p-4 ring-1 ring-neutral-200">
                <div class="text-sm font-semibold text-neutral-900">
                  Tipo de Cliente
                </div>
                <div class="mt-3 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    class="flex items-center gap-3 rounded-2xl border bg-white p-4 text-left"
                    [class.border-orange-500]="clientType() === 'PF'"
                    [class.bg-orange-50]="clientType() === 'PF'"
                    [class.border-neutral-200]="clientType() !== 'PF'"
                    (click)="selectType('PF')"
                  >
                    <div
                      class="flex h-10 w-10 items-center justify-center rounded-2xl"
                      [class.bg-orange-500]="clientType() === 'PF'"
                      [class.text-white]="clientType() === 'PF'"
                      [class.bg-neutral-100]="clientType() !== 'PF'"
                      [class.text-neutral-600]="clientType() !== 'PF'"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle
                          cx="12"
                          cy="8"
                          r="3"
                          stroke="currentColor"
                          stroke-width="2"
                        />
                        <path
                          d="M5 21c1.8-4.2 11.2-4.2 14 0"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                        />
                      </svg>
                    </div>
                    <div class="min-w-0">
                      <div class="text-sm font-semibold text-neutral-900">
                        Pessoa Física
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    class="flex items-center gap-3 rounded-2xl border bg-white p-4 text-left"
                    [class.border-orange-500]="clientType() === 'PJ'"
                    [class.bg-orange-50]="clientType() === 'PJ'"
                    [class.border-neutral-200]="clientType() !== 'PJ'"
                    (click)="selectType('PJ')"
                  >
                    <div
                      class="flex h-10 w-10 items-center justify-center rounded-2xl"
                      [class.bg-orange-500]="clientType() === 'PJ'"
                      [class.text-white]="clientType() === 'PJ'"
                      [class.bg-neutral-100]="clientType() !== 'PJ'"
                      [class.text-neutral-600]="clientType() !== 'PJ'"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M4 21V9a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v12"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linejoin="round"
                        />
                        <path
                          d="M8 21V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v16"
                          stroke="currentColor"
                          stroke-width="2"
                        />
                        <path
                          d="M11 12h2"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                        />
                      </svg>
                    </div>
                    <div class="min-w-0">
                      <div class="text-sm font-semibold text-neutral-900">
                        Pessoa Jurídica
                      </div>
                    </div>
                  </button>
                </div>
              </section>

              <section
                class="hidden rounded-2xl bg-white p-4 ring-1 ring-neutral-200 md:block"
              >
                <div class="text-sm font-semibold text-neutral-900">Resumo</div>
                <div class="mt-2 text-xs text-neutral-500">
                  Preencha os dados para criar o cliente PJ.
                </div>
              </section>

              <section
                class="rounded-2xl bg-white p-4 ring-1 ring-neutral-200 md:col-span-2"
              >
                <div class="text-sm font-semibold text-neutral-900">
                  Informações Básicas
                </div>

                <div class="mt-4 grid gap-3 md:grid-cols-2">
                  <div class="md:col-span-2">
                    <label class="block text-xs font-medium text-neutral-700"
                      >Razão Social
                      <span class="text-orange-500">*</span></label
                    >
                    <input
                      class="mt-1 w-full rounded-xl border border-neutral-200 bg-white px-3 py-3 text-sm outline-none focus:border-neutral-300"
                      placeholder="Digite o nome completo"
                    />
                  </div>

                  <div>
                    <label class="block text-xs font-medium text-neutral-700"
                      >CNPJ <span class="text-orange-500">*</span></label
                    >
                    <input
                      class="mt-1 w-full rounded-xl border border-neutral-200 bg-white px-3 py-3 text-sm outline-none focus:border-neutral-300"
                      placeholder="00.000.000/0000-00"
                    />
                  </div>

                  <div>
                    <label class="block text-xs font-medium text-neutral-700"
                      >Telefone <span class="text-orange-500">*</span></label
                    >
                    <input
                      class="mt-1 w-full rounded-xl border border-neutral-200 bg-white px-3 py-3 text-sm outline-none focus:border-neutral-300"
                      placeholder="(00) 00000-0000"
                    />
                  </div>

                  <div class="md:col-span-2">
                    <label class="block text-xs font-medium text-neutral-700"
                      >E-mail</label
                    >
                    <input
                      class="mt-1 w-full rounded-xl border border-neutral-200 bg-white px-3 py-3 text-sm outline-none focus:border-neutral-300"
                      placeholder="exemplo@email.com"
                    />
                  </div>
                </div>
              </section>

              <section
                class="rounded-2xl bg-white p-4 ring-1 ring-neutral-200 md:col-span-2"
              >
                <div class="text-sm font-semibold text-neutral-900">
                  Endereço
                </div>

                <div class="mt-4 grid gap-3 md:grid-cols-2">
                  <div>
                    <label class="block text-xs font-medium text-neutral-700"
                      >CEP</label
                    >
                    <input
                      class="mt-1 w-full rounded-xl border border-neutral-200 bg-white px-3 py-3 text-sm outline-none focus:border-neutral-300"
                      placeholder="00000-000"
                    />
                  </div>

                  <div>
                    <label class="block text-xs font-medium text-neutral-700"
                      >Rua</label
                    >
                    <input
                      class="mt-1 w-full rounded-xl border border-neutral-200 bg-white px-3 py-3 text-sm outline-none focus:border-neutral-300"
                      placeholder="Nome da rua"
                    />
                  </div>
                </div>
              </section>
            </div>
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

            <a
              class="flex flex-col items-center gap-1 py-2"
              routerLink="/pagina/13"
            >
              <div class="text-neutral-400">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 5v14M5 12h14"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                  />
                </svg>
              </div>
              <div class="text-xs text-neutral-400">Novo Orçamento</div>
            </a>
          </div>
        </div>
      </nav>
    </div>
  `,
})
export class AddClientPjPageComponent {
  private readonly typeSig = signal<ClientType>('PJ');
  clientType = computed(() => this.typeSig());

  constructor(private readonly router: Router) {}

  selectType(t: ClientType) {
    this.typeSig.set(t);

    if (t === 'PF') {
      this.router.navigateByUrl('/pagina/5');
    }
  }
}
