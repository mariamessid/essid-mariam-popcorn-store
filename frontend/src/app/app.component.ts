// Composant racine : la "coquille" de l'application (barre de navigation + page courante + toast).
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar.component';
import { NotificationService } from './services/notification.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent], // composants/directives utilisés dans le template
  template: `
    <app-navbar />
    <main class="container">
      <!-- <router-outlet> = emplacement où le routeur affiche le composant de la route active -->
      <router-outlet />
    </main>
    <footer class="pied">Maison Popcorn · Popcorn artisanal préparé en petites séries</footer>

    <!-- @if : directive de flux de contrôle (Angular 17+). "as m" garde la valeur du signal -->
    @if (notif.message(); as m) {
      <div class="toast" role="alert">{{ m }}</div>
    }
  `,
  styles: [`.pied { text-align: center; padding: 2rem 1rem; color: var(--texte-doux); font-size: .85rem; border-top: 1px solid var(--bordure); }`],
})
export class AppComponent {
  notif = inject(NotificationService);
}
