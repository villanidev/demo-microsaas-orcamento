import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';

const API_BASE_URL = 'http://localhost:8080';

export type User = { id: number; email: string; name: string };

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private readonly http: HttpClient) {}

  csrf(): Observable<void> {
    return this.http.get<void>(`${API_BASE_URL}/auth/csrf`);
  }

  register(data: { email: string; password: string; name: string; phone?: string; rememberMe?: boolean }): Observable<User> {
    return this.http.post<{ user: User }>(`${API_BASE_URL}/auth/register`, data).pipe(map((r) => r.user));
  }

  login(data: { email: string; password: string; rememberMe?: boolean }): Observable<User> {
    return this.http.post<{ user: User }>(`${API_BASE_URL}/auth/login`, data).pipe(map((r) => r.user));
  }

  me(): Observable<User> {
    return this.http.get<{ user: User }>(`${API_BASE_URL}/auth/me`).pipe(map((r) => r.user));
  }

  logout(): Observable<void> {
    return this.http.post<void>(`${API_BASE_URL}/auth/logout`, {});
  }
}
