// COMPOSANT RÉUTILISABLE : carte de recette avec grande photo.
// @Input()  = données reçues du parent   |   @Output() = événement renvoyé au parent
// Nouveauté : la photo est toujours affichée en grand ; l'initiale colorée n'est qu'un SECOURS
// (si la recette n'a pas d'image ou si l'image ne charge pas).
import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Recette } from '../models/recette.model';
import { CategorieBadgePipe } from '../pipes/categorie-badge.pipe';

@Component({
  selector: 'app-recette-card',
  imports: [RouterLink, NgTemplateOutlet, CategorieBadgePipe],
  template: `
    <ng-template #contenu>
      <!-- "avec-photo" : fond beige assorti aux photos ; sinon dégradé de secours par catégorie -->
      <div class="visuel" [class]="'visuel ' + (recette.imageUrl && !imageEnErreur() ? 'avec-photo' : (recette.categorie | categorieBadge))">
        <!-- @if : photo si disponible ET sans erreur de chargement, sinon initiale de secours -->
        @if (recette.imageUrl && !imageEnErreur()) {
          <img [src]="recette.imageUrl" [alt]="recette.nom" loading="lazy" (error)="imageEnErreur.set(true)" />
        } @else {
          <span class="initiale" aria-hidden="true">{{ recette.nom.charAt(0) }}</span>
        }
      </div>
      <div class="corps">
        <div class="ligne">
          <span class="badge" [class]="'badge ' + (recette.categorie | categorieBadge)">{{ recette.categorie }}</span>
          @if (!recette.disponible) { <span class="badge badge-indispo">Indisponible</span> }
        </div>
        <h3>{{ recette.nom }}</h3>
        <p class="muted">{{ recette.description }}</p>
        @if (selectionnable) {
          <span class="choix">{{ selectionnee ? '✓ Dans ma Tinbox' : 'Ajouter à ma Tinbox' }}</span>
        }
      </div>
    </ng-template>

    @if (selectionnable) {
      <button type="button" class="carte cliquable bloc" [class.selectionnee]="selectionnee"
              [disabled]="!recette.disponible" (click)="basculer.emit(recette)">
        <ng-container [ngTemplateOutlet]="contenu" />
      </button>
    } @else {
      <a class="carte bloc" [routerLink]="['/recettes', recette.id]">
        <ng-container [ngTemplateOutlet]="contenu" />
      </a>
    }
  `,
  styles: [`
    .bloc { display: block; padding: 0; overflow: hidden; text-decoration: none; text-align: left; font: inherit; color: inherit; width: 100%; height: 100%; cursor: pointer; }
    button.bloc:disabled { opacity: .55; cursor: not-allowed; }
    .selectionnee { border-color: var(--accent); box-shadow: 0 0 0 2px var(--accent), var(--ombre); }

    /* Zone photo au format portrait 4:5 (le format de vos photos).
       "overflow: hidden" garde l'image zoomée à l'intérieur du cadre. */
    .visuel { aspect-ratio: 4 / 5; display: grid; place-items: center; overflow: hidden; }
    .visuel.avec-photo { background: #E9E3D3; }
    /* object-fit: cover = la photo remplit le cadre sans être déformée */
    .visuel img { width: 100%; height: 100%; object-fit: cover; object-position: center 38%; transition: transform .7s cubic-bezier(.2,.7,.2,1); }
    /* Zoom doux au survol de la carte */
    .bloc:hover .visuel img { transform: scale(1.05); }

    /* Couleurs de secours (si pas de photo) */
    .visuel.badge-sucre { background: linear-gradient(135deg, #F7E7B4, #E9C766); }
    .visuel.badge-sale { background: linear-gradient(135deg, #DDE3F2, #AEB9D6); }
    .visuel.badge-limitee { background: linear-gradient(135deg, #1A2238, #3A4466); }
    .initiale { font-family: var(--police-titre); font-size: 3.6rem; color: var(--primaire); opacity: .75; }
    .badge-limitee .initiale { color: var(--accent); opacity: 1; }

    .corps { padding: 1.1rem 1.25rem 1.3rem; }
    .ligne { display: flex; gap: .4rem; margin-bottom: .6rem; }
    h3 { margin-bottom: .3rem; }
    p { font-size: .9rem; margin-bottom: .6rem; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
    .choix { font-weight: 600; font-size: .88rem; color: var(--accent-fonce); }
  `],
})
export class RecetteCardComponent {
  @Input({ required: true }) recette!: Recette;
  @Input() selectionnable = false;
  @Input() selectionnee = false;
  @Output() basculer = new EventEmitter<Recette>();

  // Signal : passe à true si le chargement de l'image échoue (lien mort, hors-ligne...)
  imageEnErreur = signal(false);
}
