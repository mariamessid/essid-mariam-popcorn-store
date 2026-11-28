// Gère la connexion administrateur : stocke le jeton JWT et expose l'état avec des signals.
import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

const CLE_JETON = 'popcorn_token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient); // inject() = injection de dépendances (alternative au constructeur)

  // Signal initialisé avec le jeton éventuellement déjà stocké (session conservée après F5)
  readonly token = signal<string | null>(localStorage.getItem(CLE_JETON));
  // computed() = valeur DÉRIVÉE, recalculée automatiquement quand token change
  readonly estAdmin = computed(() => !!this.token());

  login(email: string, password: string) {
    return this.http
      .post<{ token: string }>('/api/auth/login', { email, password })
      .pipe(tap((rep) => {
        localStorage.setItem(CLE_JETON, rep.token);
        this.token.set(rep.token);
      }));
  }

  logout(): void {
    localStorage.removeItem(CLE_JETON);
    this.token.set(null);
  }
}
