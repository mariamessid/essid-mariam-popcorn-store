// Page /recettes/:id. Grâce à withComponentInputBinding() (app.config.ts),
// le paramètre de route ":id" est injecté directement dans l'@Input() "id".
// Nouveauté : grande photo de la recette à côté du texte.
import { Component, Input, OnInit, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { RecetteService } from '../services/recette.service';
import { Recette } from '../models/recette.model';
import { CategorieBadgePipe } from '../pipes/categorie-badge.pipe';

@Component({
  selector: 'app-recette-detail',
  imports: [RouterLink, CategorieBadgePipe],
  template: `
    <a routerLink="/recettes" class="muted">‹ Retour aux saveurs</a>
    @if (recette(); as r) {
      <article class="detail apparition">
        <!-- Photo : portrait 4:5, ombre portée, zoom doux au survol -->
        <div class="photo flotte">
          @if (r.imageUrl && !imageEnErreur()) {
            <img [src]="r.imageUrl" [alt]="r.nom" (error)="imageEnErreur.set(true)" />
          } @else {
            <span class="initiale" aria-hidden="true">{{ r.nom.charAt(0) }}</span>
          }
        </div>

        <div class="texte">
          <span class="badge" [class]="'badge ' + (r.categorie | categorieBadge)">{{ r.categorie }}</span>
          <h1>{{ r.nom }}</h1>
          <p>{{ r.description }}</p>

          <h3>Ingrédients</h3>
          <ul>@for (i of r.ingredients; track i) { <li>{{ i }}</li> }</ul>

          <h3>Allergènes</h3>
          @if (r.allergenes.length > 0) {
            <p>{{ r.allergenes.join(', ') }}</p>
          } @else {
            <p class="muted">Aucun allergène majeur déclaré.</p>
          }

          @if (r.disponible) {
            <a routerLink="/composer" class="btn btn-accent">Ajouter à une Tinbox</a>
          } @else {
            <span class="badge badge-indispo">Actuellement indisponible</span>
          }
        </div>
      </article>
    }
  `,
  styles: [`
    .detail { margin-top: 1.5rem; display: grid; grid-template-columns: minmax(260px, 420px) 1fr; gap: 3rem; align-items: start; }
    .photo { aspect-ratio: 4 / 5; border-radius: 20px; overflow: hidden; background: #E9E3D3; display: grid; place-items: center; box-shadow: 0 24px 50px rgba(26,34,56,.18), 0 6px 14px rgba(26,34,56,.08); border: 6px solid #fff; }
    .photo img { width: 100%; height: 100%; object-fit: cover; object-position: center 38%; transition: transform .7s cubic-bezier(.2,.7,.2,1); }
    .photo:hover img { transform: scale(1.05); }
    .initiale { font-family: var(--police-titre); font-size: 6rem; color: var(--primaire); opacity: .6; }
    .texte h1 { margin-top: .6rem; }
    ul { padding-left: 1.2rem; }
    @media (max-width: 800px) { .detail { grid-template-columns: 1fr; gap: 1.75rem; } .photo { max-width: 420px; } }
  `],
})
export class RecetteDetailComponent implements OnInit {
  @Input() id = ''; // reçoit la valeur de :id depuis l'URL
  private service = inject(RecetteService);
  private router = inject(Router);
  recette = signal<Recette | null>(null);
  imageEnErreur = signal(false); // true si la photo ne charge pas -> initiale de secours

  ngOnInit(): void {
    this.service.getById(Number(this.id)).subscribe({
      next: (r) => this.recette.set(r),
      error: () => this.router.navigate(['/recettes']), // id inconnu -> retour au catalogue
    });
  }
}
