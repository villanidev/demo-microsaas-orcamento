import { HttpInterceptorFn } from '@angular/common/http';

function readCookie(name: string): string | null {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length !== 2) return null;
  return parts.pop()!.split(';').shift() ?? null;
}

export const xsrfInterceptor: HttpInterceptorFn = (req, next) => {
  const method = req.method.toUpperCase();
  const unsafe = method === 'POST' || method === 'PUT' || method === 'PATCH' || method === 'DELETE';
  if (!unsafe) return next(req);

  if (req.headers.has('X-XSRF-TOKEN')) return next(req);

  const token = readCookie('XSRF-TOKEN');
  if (!token) return next(req);

  return next(req.clone({ headers: req.headers.set('X-XSRF-TOKEN', decodeURIComponent(token)) }));
};
