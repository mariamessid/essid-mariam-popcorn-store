// Catalogue des recettes : filtres en "pilules" animées + cartes qui apparaissent en cascade.
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RecetteService } from '../services/recette.service';
import { Recette } from '../models/recette.model';
import { RecetteCardComponent } from './recette-card.component';

@Component({
  selector: 'app-recettes-list',
  imports: [RecetteCardComponent],
  template: `
    <h1 class="apparition">Nos saveurs</h1>
    <div class="filtres apparition" style="--d: 120ms" role="group" aria-label="Filtrer par catégorie">
      @for (c of categories; track c) {
        <!-- [class.actif] : la pilule choisie change de couleur, la transition CSS la rend fluide -->
        <button type="button" class="filtre" [class.actif]="filtre() === c" [attr.aria-pressed]="filtre() === c" (click)="filtre.set(c)">{{ c }}</button>
      }
    </div>

    <div class="grille">
      @for (r of recettesFiltrees(); track r.id; let i = $index) {
        <!-- Délai croissant (60 ms par carte) : effet de cascade -->
        <div class="apparition" [style.--d]="i * 60 + 'ms'">
          <app-recette-card [recette]="r" />
        </div>
      } @empty {
        <p class="muted">Aucune saveur dans cette catégorie.</p>
      }
    </div>
  `,
  styles: [`
    .filtres { display: flex; gap: .6rem; flex-wrap: wrap; margin: 1rem 0 2.2rem; }
    .filtre { font: 600 .92rem var(--police-texte); padding: .55rem 1.3rem; border-radius: 999px; border: 1px solid var(--bordure); background: var(--carte); color: var(--primaire); cursor: pointer; transition: background .3s, color .3s, border-color .3s, transform .2s, box-shadow .3s; }
    .filtre:hover { border-color: var(--accent); transform: translateY(-2px); }
    .filtre.actif { background: var(--primaire); color: #fff; border-color: var(--primaire); box-shadow: var(--ombre); }
  `],
})
export class RecettesListComponent implements OnInit {
  private service = inject(RecetteService);
  categories = ['Toutes', 'Sucré', 'Salé', 'Édition limitée'];
  recettes = signal<Recette[]>([]);
  filtre = signal('Toutes');
  recettesFiltrees = computed(() =>
    this.filtre() === 'Toutes' ? this.recettes() : this.recettes().filter((r) => r.categorie === this.filtre()));

  ngOnInit(): void { this.service.getAll().subscribe((l) => this.recettes.set(l)); }
}
