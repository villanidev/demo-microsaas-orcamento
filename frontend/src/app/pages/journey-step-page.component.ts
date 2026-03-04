import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import {
  ActivatedRoute,
  ParamMap,
  Router,
  RouterModule,
} from '@angular/router';

const TOTAL_STEPS = 17;

const STEP_FILES: Record<number, string> = {
  1: '1-login.JPG',
  2: '2-cadastro.JPG',
  3: '3-dashboard.JPG',
  4: '4-clientes.JPG',
  5: '5-adicionar-clientes-pf.JPG',
  6: '6-adicionar-clientes-pj.JPG',
  7: '7-catalogo-servicos.JPG',
  8: '8-catalogo-materiais.JPG',
  9: '9-adicionar-servicos-preco-fixo.JPG',
  10: '10-adicionar-servicos-margem.JPG',
  11: '11-adicionar-material-preco-fixo.JPG',
  12: '12-adicionar-material-margem.JPG',
  13: '13-adicionar-orcamento-cliente.JPG',
  14: '14-adicionar-orcamento-servico.JPG',
  15: '15-adicionar-orcamento-materiais.JPG',
  16: '16-adicionar-orcamento-revisao.JPG',
  17: '17-adicionar-orcamento-concluido.JPG',
};

function clampStep(step: number): number {
  if (!Number.isFinite(step)) return 1;
  if (step < 1) return 1;
  if (step > TOTAL_STEPS) return TOTAL_STEPS;
  return Math.trunc(step);
}

function parseStep(params: ParamMap): number {
  const raw = params.get('step');
  const n = raw ? Number.parseInt(raw, 10) : NaN;
  return clampStep(n);
}

@Component({
  standalone: true,
  selector: 'app-journey-step-page',
  imports: [CommonModule, RouterModule],
  template: `
    <div class="min-h-screen bg-neutral-50">
      <div class="mx-auto w-full max-w-screen-xl p-4">
        <div
          class="mt-8 rounded-lg bg-white p-6 shadow-sm ring-1 ring-neutral-200"
        >
          <h1 class="text-xl font-semibold">
            Página {{ step() }} / ${TOTAL_STEPS}
          </h1>

          <p class="mt-2 text-xs text-neutral-500">{{ fileName() }}</p>

          <div class="mt-4">
            <img
              class="w-full rounded-md bg-white object-contain ring-1 ring-neutral-200 md:max-h-[72vh]"
              [src]="imgSrc()"
              [alt]="'Página ' + step()"
              (error)="onImgError()"
            />

            <div
              class="mt-3 rounded-md bg-neutral-50 p-3 text-sm text-neutral-700 ring-1 ring-neutral-200"
              *ngIf="imgMissing()"
            >
              Não consegui carregar a imagem desta página.
              <div class="mt-1 text-xs text-neutral-600">
                URL: <span class="font-mono">{{ imgSrc() }}</span>
              </div>
            </div>
          </div>

          <div class="mt-6 flex gap-2">
            <a
              class="flex-1 rounded-md border border-neutral-300 px-4 py-2 text-center text-sm font-medium"
              [class.pointer-events-none]="step() === 1"
              [class.opacity-50]="step() === 1"
              [routerLink]="['/pagina', step() - 1]"
            >
              Voltar
            </a>
            <a
              class="flex-1 rounded-md bg-neutral-900 px-4 py-2 text-center text-sm font-medium text-white"
              [class.pointer-events-none]="step() === ${TOTAL_STEPS}"
              [class.opacity-50]="step() === ${TOTAL_STEPS}"
              [routerLink]="['/pagina', step() + 1]"
            >
              Avançar
            </a>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class JourneyStepPageComponent {
  private readonly stepSig = signal(1);
  step = computed(() => this.stepSig());

  imgMissing = signal(false);

  fileName = computed(
    () => STEP_FILES[this.stepSig()] ?? `${this.stepSig()}.JPG`,
  );
  imgSrc = computed(() => `/assets/jornada/${this.fileName()}`);

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
  ) {
    this.route.paramMap.subscribe((params) => {
      const step = parseStep(params);
      this.stepSig.set(step);
      this.imgMissing.set(false);

      const raw = params.get('step');
      const parsed = raw ? Number.parseInt(raw, 10) : NaN;
      if (!Number.isFinite(parsed) || parsed !== step) {
        this.router.navigateByUrl(`/pagina/${step}`);
      }
    });
  }

  onImgError() {
    this.imgMissing.set(true);
  }
}
