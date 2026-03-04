import { ApplicationConfig } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { withCredentialsInterceptor } from './core/http/with-credentials.interceptor';
import { xsrfInterceptor } from './core/http/xsrf.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([withCredentialsInterceptor, xsrfInterceptor])),
  ]
};
