// Petit service de notification (toast) basé sur un SIGNAL.
// Un signal est une valeur "réactive" : quand elle change, les templates qui la lisent se mettent à jour.
import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' }) // providedIn:'root' = une seule instance partagée (singleton)
export class NotificationService {
  readonly message = signal<string | null>(null);
  private minuteur?: ReturnType<typeof setTimeout>;

  afficher(texte: string): void {
    this.message.set(texte); // .set() remplace la valeur du signal
    clearTimeout(this.minuteur);
    this.minuteur = setTimeout(() => this.message.set(null), 4000);
  }
}
