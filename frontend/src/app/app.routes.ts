import { Routes } from '@angular/router';

import { authGuard } from './auth/auth.guard';
import { HomePageComponent } from './pages/home-page.component';
import { LoginPageComponent } from './pages/login-page.component';
import { RegisterPageComponent } from './pages/register-page.component';

export const routes: Routes = [
	{ path: 'login', component: LoginPageComponent },
	{ path: 'register', component: RegisterPageComponent },
	{ path: '', component: HomePageComponent, canActivate: [authGuard] },
	{ path: '**', redirectTo: '' },
];
