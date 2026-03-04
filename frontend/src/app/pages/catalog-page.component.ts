import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

type CatalogMode = 'Serviços' | 'Materiais';

type CatalogItem = {
  kind: CatalogMode;
  title: string;
  description: string;
  category: string;
  unit: string;
  priceLabel: string;
};

@Component({
  standalone: true,
  selector: 'app-catalog-page',
  imports: [CommonModule, RouterModule],
  template: `
    <div class="min-h-screen bg-neutral-50">
      <div class="mx-auto w-full max-w-screen-xl px-4 pb-24">
        <div class="pt-5 md:flex md:items-start md:gap-6">
          <aside class="hidden w-56 shrink-0 md:block">
            <div class="rounded-2xl bg-white p-4 ring-1 ring-neutral-200">
              <div class="flex items-center gap-3">
                <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500 text-white">
                  <span class="text-base font-semibold">📚</span>
                </div>
                <div>
                  <div class="text-sm font-semibold text-neutral-900">Catálogo</div>
                  <div class="text-xs text-neutral-500">Serviços e materiais</div>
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
                  class="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
                  routerLink="/pagina/4"
                >
                  <span>Clientes</span>
                </a>
                <a
                  class="flex items-center gap-2 rounded-xl bg-orange-50 px-3 py-2 text-sm font-medium text-orange-700"
                  [routerLink]="catalogLink()"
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
                  <div class="mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500 text-white md:hidden">
                    <span class="text-base font-semibold">📚</span>
                  </div>
                  <div>
                    <h1 class="text-lg font-semibold text-neutral-900">Catálogo</h1>
                    <p class="text-xs text-neutral-500">Serviços e materiais</p>
                  </div>
                </div>

                <button
                  type="button"
                  class="flex h-9 w-9 items-center justify-center rounded-full bg-white ring-1 ring-neutral-200"
                  aria-label="Conta"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" class="text-neutral-700">
                    <circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="2" />
                    <path d="M4 21c2.2-4.2 13.8-4.2 16 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                  </svg>
                </button>
              </div>

              <div class="mt-4">
                <label class="relative block">
                  <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2" />
                      <path d="M20 20l-3.2-3.2" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                    </svg>
                  </span>
                  <input
                    class="w-full rounded-xl border border-neutral-200 bg-white py-3 pl-10 pr-3 text-sm outline-none focus:border-neutral-300"
                    placeholder="Buscar serviços ou materiais..."
                    (input)="setQuery(($any($event.target)).value)"
                  />
                </label>
              </div>

              <div class="mt-4 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  class="flex items-center justify-center gap-2 rounded-xl border bg-white py-3 text-sm font-semibold"
                  [class.border-orange-500]="mode() === 'Serviços'"
                  [class.text-orange-600]="mode() === 'Serviços'"
                  [class.border-neutral-200]="mode() !== 'Serviços'"
                  [class.text-neutral-600]="mode() !== 'Serviços'"
                  (click)="setMode('Serviços')"
                >
                  <span
                    [class.text-orange-500]="mode() === 'Serviços'"
                    [class.text-neutral-500]="mode() !== 'Serviços'"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M14 7l3 3" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                      <path d="M5 19l4.5-1 9-9a2 2 0 0 0 0-3l-.5-.5a2 2 0 0 0-3 0l-9 9L5 19Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
                    </svg>
                  </span>
                  Serviços
                </button>

                <button
                  type="button"
                  class="flex items-center justify-center gap-2 rounded-xl border bg-white py-3 text-sm font-semibold"
                  [class.border-orange-500]="mode() === 'Materiais'"
                  [class.text-orange-600]="mode() === 'Materiais'"
                  [class.border-neutral-200]="mode() !== 'Materiais'"
                  [class.text-neutral-600]="mode() !== 'Materiais'"
                  (click)="setMode('Materiais')"
                >
                  <span
                    [class.text-orange-500]="mode() === 'Materiais'"
                    [class.text-neutral-500]="mode() !== 'Materiais'"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M4 7h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                      <path d="M7 12h10" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                      <path d="M10 17h4" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                    </svg>
                  </span>
                  Materiais
                </button>
              </div>

              <div class="mt-4 flex items-center justify-between gap-3">
                <div class="flex gap-2 overflow-x-auto pb-1">
                  <button
                    *ngFor="let c of categories()"
                    type="button"
                    class="whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium"
                    [class.bg-orange-50]="category() === c"
                    [class.text-orange-700]="category() === c"
                    [class.bg-white]="category() !== c"
                    [class.text-neutral-700]="category() !== c"
                    [class.ring-1]="category() !== c"
                    [class.ring-neutral-200]="category() !== c"
                    (click)="setCategory(c)"
                  >
                    {{ c }}
                  </button>
                </div>

                <select
                  class="h-10 rounded-xl border border-neutral-200 bg-white px-3 text-sm font-medium text-neutral-700"
                  (change)="setSort(($any($event.target)).value)"
                >
                  <option value="Menor preço">Menor preço</option>
                  <option value="Maior preço">Maior preço</option>
                </select>
              </div>

              <div class="mt-3 flex items-center justify-between text-xs text-neutral-500">
                <div>{{ itemsFound() }} itens encontrados</div>
              </div>
            </header>

            <section class="mt-4 grid gap-3 md:grid-cols-2">
              <article
                *ngFor="let item of visibleItems()"
                class="rounded-2xl bg-white p-4 ring-1 ring-neutral-200"
              >
                <div class="flex items-start justify-between gap-3">
                  <div class="min-w-0">
                    <div class="text-sm font-semibold text-neutral-900">{{ item.title }}</div>
                    <div class="mt-0.5 text-xs text-neutral-500">{{ item.description }}</div>
                  </div>

                  <button
                    type="button"
                    class="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-100 text-neutral-600"
                    aria-label="Editar"
                    (click)="onEdit(item)"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M4 20h4l10.5-10.5a2 2 0 0 0 0-3L16.5 4a2 2 0 0 0-3 0L3 14.5V20Z"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </button>
                </div>

                <div class="mt-3">
                  <div class="inline-flex items-center gap-2 rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700">
                    {{ item.category }}
                  </div>
                  <div class="mt-2 text-xs text-neutral-500">Unidade: {{ item.unit }}</div>
                </div>

                <div class="mt-3">
                  <div class="text-xs text-neutral-500">Valor</div>
                  <div class="text-base font-semibold text-neutral-900">{{ item.priceLabel }}</div>
                </div>
              </article>
            </section>
          </main>
        </div>
      </div>

      <button
        type="button"
        class="fixed bottom-20 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-white shadow-sm ring-1 ring-orange-500 md:bottom-6"
        aria-label="Adicionar"
        (click)="onAdd()"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        </svg>
      </button>

      <nav class="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur ring-1 ring-neutral-200 md:hidden">
        <div class="mx-auto max-w-md px-4">
          <div class="grid grid-cols-4 py-2">
            <a class="flex flex-col items-center gap-1 py-2" routerLink="/pagina/3">
              <div class="text-neutral-400">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
                </svg>
              </div>
              <div class="text-xs text-neutral-400">Dashboard</div>
            </a>

            <a class="flex flex-col items-center gap-1 py-2" routerLink="/pagina/4">
              <div class="text-neutral-400">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M7 20v-2a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v2" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                  <circle cx="12" cy="8" r="3" stroke="currentColor" stroke-width="2" />
                </svg>
              </div>
              <div class="text-xs text-neutral-400">Clientes</div>
            </a>

            <a class="flex flex-col items-center gap-1 py-2" [routerLink]="catalogLink()">
              <div class="text-orange-500">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M6 7h12M6 12h12M6 17h12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                </svg>
              </div>
              <div class="text-xs font-medium text-orange-500">Catálogo</div>
            </a>

            <a class="flex flex-col items-center gap-1 py-2" routerLink="/pagina/13">
              <div class="text-neutral-400">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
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
export class CatalogPageComponent {
  private readonly modeSig = signal<CatalogMode>('Serviços');
  mode = computed(() => this.modeSig());

  private readonly categorySig = signal<string>('Todos');
  category = computed(() => this.categorySig());

  categories = computed(() => {
    const mode = this.modeSig();
    if (mode === 'Materiais') return ['Todos', 'Fios e Cabos', 'Proteção'];
    return ['Todos', 'Instalação', 'Manutenção'];
  });

  catalogLink = computed(() => (this.modeSig() === 'Materiais' ? '/pagina/8' : '/pagina/7'));

  private readonly sortSig = signal<'Menor preço' | 'Maior preço'>('Menor preço');
  sort = computed(() => this.sortSig());

  private readonly querySig = signal('');

  private readonly items: CatalogItem[] = [
    {
      kind: 'Serviços',
      title: 'Instalação de Tomada',
      description: 'Instalação completa de tomada padrão',
      category: 'Instalação',
      unit: 'hora',
      priceLabel: 'R$ 45,00',
    },
    {
      kind: 'Serviços',
      title: 'Troca de Disjuntor',
      description: 'Substituição de disjuntor com teste',
      category: 'Manutenção',
      unit: 'un',
      priceLabel: 'R$ 35,00',
    },
    {
      kind: 'Materiais',
      title: 'Fio 2,5mm²',
      description: 'Fio de cobre 2,5mm² flexível',
      category: 'Fios e Cabos',
      unit: 'metro',
      priceLabel: 'R$ 3,50',
    },
    {
      kind: 'Materiais',
      title: 'Tomada 2P+T',
      description: 'Tomada padrão brasileiro 2P+T',
      category: 'Todos',
      unit: 'un',
      priceLabel: 'R$ 8,50',
    },
  ];

  itemsFound = computed(() => (this.modeSig() === 'Materiais' ? 18 : 24));

  visibleItems = computed(() => {
    const mode = this.modeSig();
    const category = this.categorySig();
    const sort = this.sortSig();
    const q = this.querySig().trim().toLowerCase();

    const parsed = (label: string): number => {
      const normalized = label
        .replace(/\s/g, '')
        .replace('R$', '')
        .replace('.', '')
        .replace(',', '.');
      const n = Number.parseFloat(normalized);
      return Number.isFinite(n) ? n : 0;
    };

    let list = this.items.filter((i) => i.kind === mode);

    if (category !== 'Todos') {
      list = list.filter((i) => i.category === category);
    }

    if (q) {
      list = list.filter((i) => {
        const hay = `${i.title} ${i.description} ${i.category}`.toLowerCase();
        return hay.includes(q);
      });
    }

    list = [...list].sort((a, b) => {
      const pa = parsed(a.priceLabel);
      const pb = parsed(b.priceLabel);
      return sort === 'Menor preço' ? pa - pb : pb - pa;
    });

    return list;
  });

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
  ) {
    const initial = this.route.snapshot.data['initialMode'] as unknown;
    if (initial === 'Serviços' || initial === 'Materiais') {
      this.modeSig.set(initial);
    }
  }

  setMode(m: CatalogMode) {
    if (m === this.modeSig()) return;

    // Mantém a jornada: /pagina/7 (Serviços) e /pagina/8 (Materiais)
    this.router.navigateByUrl(m === 'Materiais' ? '/pagina/8' : '/pagina/7');
  }

  setCategory(c: string) {
    this.categorySig.set(c);
  }

  setSort(s: 'Menor preço' | 'Maior preço') {
    this.sortSig.set(s);
  }

  setQuery(q: string) {
    this.querySig.set(q ?? '');
  }

  onEdit(_: CatalogItem) {}
  onAdd() {}
}
