import { Routes } from '@angular/router';

import { authGuard } from './auth/auth.guard';
import { journeyGuard } from './auth/journey.guard';
import { AddClientPfPageComponent } from './pages/add-client-pf-page.component';
import { AddClientPjPageComponent } from './pages/add-client-pj-page.component';
import { ClientsPageComponent } from './pages/clients-page.component';
import { DashboardPageComponent } from './pages/dashboard-page.component';
import { HomePageComponent } from './pages/home-page.component';
import { JourneyStepPageComponent } from './pages/journey-step-page.component';
import { LoginPageComponent } from './pages/login-page.component';
import { RegisterPageComponent } from './pages/register-page.component';
import { CatalogPageComponent } from './pages/catalog-page.component';

export const routes: Routes = [
  { path: 'pagina/1', component: LoginPageComponent },
  { path: 'pagina/2', component: RegisterPageComponent },
  {
    path: 'pagina/3',
    component: DashboardPageComponent,
    canActivate: [authGuard],
  },
  {
    path: 'pagina/4',
    component: ClientsPageComponent,
    canActivate: [authGuard],
  },
  {
    path: 'pagina/5',
    component: AddClientPfPageComponent,
    canActivate: [authGuard],
  },
  {
    path: 'pagina/6',
    component: AddClientPjPageComponent,
    canActivate: [authGuard],
  },
  {
    path: 'pagina/7',
    component: CatalogPageComponent,
    canActivate: [authGuard],
  },
  {
    path: 'pagina/8',
    component: CatalogPageComponent,
    canActivate: [authGuard],
    data: { initialMode: 'Materiais' },
  },
  {
    path: 'pagina/:step',
    component: JourneyStepPageComponent,
    canActivate: [journeyGuard],
  },
  { path: 'login', redirectTo: 'pagina/1', pathMatch: 'full' },
  { path: 'register', redirectTo: 'pagina/2', pathMatch: 'full' },
  { path: '', component: HomePageComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '' },
];
