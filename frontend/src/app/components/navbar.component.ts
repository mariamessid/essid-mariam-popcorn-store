// Barre de navigation. Lit des SIGNALS (panier, état admin) : elle se met à jour automatiquement.
import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { PanierService } from '../services/panier.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="barre">
      <nav class="barre-contenu" aria-label="Navigation principale">
        <a routerLink="/" class="logo">Maison Popcorn</a>
        <div class="liens">
          <a routerLink="/recettes" routerLinkActive="actif">Saveurs</a>
          <a routerLink="/composer" routerLinkActive="actif">Composer ma Tinbox</a>
          @if (auth.estAdmin()) {
            <a routerLink="/admin" routerLinkActive="actif">Admin</a>
            <button class="lien-bouton" (click)="deconnexion()">Déconnexion</button>
          } @else {
            <a routerLink="/login" routerLinkActive="actif">Connexion</a>
          }
          <a routerLink="/panier" class="panier" routerLinkActive="actif">
            Panier
            @if (panier.nombreArticles() > 0) {
              <!-- Astuce : "track n" lie l'élément à la valeur. Quand le nombre change, Angular
                   recrée la pastille, ce qui relance l'animation CSS (petit rebond). -->
              @for (n of [panier.nombreArticles()]; track n) { <span class="pastille">{{ n }}</span> }
            }
          </a>
        </div>
      </nav>
    </header>
  `,
  styles: [`
    .barre { background: var(--primaire); position: sticky; top: 0; z-index: 20; }
    .barre-contenu { max-width: 1120px; margin: 0 auto; padding: .9rem 1.25rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: .75rem; }
    .logo { font-family: var(--police-titre); font-size: 1.5rem; color: #fff; text-decoration: none; font-weight: 600; }
    .liens { display: flex; gap: 1.4rem; align-items: center; flex-wrap: wrap; }
    .liens a, .lien-bouton { color: #D9DCE6; text-decoration: none; font-size: .93rem; font-weight: 500; transition: color .2s; background: none; border: 0; cursor: pointer; font-family: inherit; padding: 0; }
    .liens a:hover, .lien-bouton:hover, .liens a.actif { color: var(--accent); }
    .pastille { display: inline-block; animation: pastille-saut .5s cubic-bezier(.3,1.6,.5,1); background: var(--accent); color: var(--primaire); border-radius: 999px; padding: 0 .5rem; margin-left: .3rem; font-weight: 700; font-size: .8rem; }
  `],
})
export class NavbarComponent {
  panier = inject(PanierService);
  auth = inject(AuthService);
  private router = inject(Router);

  deconnexion(): void {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}
