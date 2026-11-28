// Composeur de Tinbox : FORMULAIRE RÉACTIF (défini en TypeScript, pas dans le template).
// Contient le validateur personnalisé "entre 2 et 3 saveurs".
import { Component, Input, OnInit, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { RecetteService } from '../services/recette.service';
import { PanierService } from '../services/panier.service';
import { NotificationService } from '../services/notification.service';
import { Recette } from '../models/recette.model';
import { FORMATS } from '../models/tinbox.model';
import { nombreSaveursValidator } from '../validators/nombre-saveurs.validator';
import { VolumeLitresPipe } from '../pipes/volume-litres.pipe';
import { RecetteCardComponent } from './recette-card.component';

@Component({
  selector: 'app-composer',
  imports: [ReactiveFormsModule, RecetteCardComponent, VolumeLitresPipe],
  template: `
    <h1>Composer ma Tinbox</h1>
    <p class="muted">Choisissez un format, puis 2 ou 3 saveurs, et ajoutez un mot personnel.</p>

    <!-- [formGroup] relie ce <form> à l'objet FormGroup du composant -->
    <form [formGroup]="formulaire" (ngSubmit)="ajouterAuPanier()">
      <div class="champ cadre">
        <label for="format">Format</label>
        <select id="format" formControlName="format">
          @for (f of formats; track f.nomBoite) {
            <option [ngValue]="f">{{ f.nomBoite }} · {{ f.volumeLitres | volumeLitres }} · {{ f.prix }} €</option>
          }
        </select>
      </div>

      <h2>Vos saveurs</h2>
      <div class="grille">
        @for (r of disponibles(); track r.id) {
          <!-- @Input : on passe la recette et l'état ; @Output : on écoute (basculer) -->
          <app-recette-card [recette]="r" [selectionnable]="true"
                            [selectionnee]="idsChoisis.includes(r.id)" (basculer)="basculer($event)" />
        }
      </div>

      <!-- Message d'erreur du validateur personnalisé -->
      @if (saveurs.errors?.['nombreSaveurs']; as e) {
        @if (saveurs.touched) {
          <p class="erreur">Choisissez entre {{ e.min }} et {{ e.max }} saveurs ({{ e.actuel }} sélectionnée(s)).</p>
        }
      }

      <!-- Aperçu de la Tinbox : miniatures des photos choisies (mis à jour à chaque clic) -->
      <div class="apercu" aria-live="polite">
        <strong>Ma sélection</strong>
        <div class="miniatures">
          @for (r of recettesChoisies(); track r.id) {
            <figure class="miniature">
              @if (r.imageUrl) { <img [src]="r.imageUrl" [alt]="r.nom" /> }
              @else { <span class="mini-initiale">{{ r.nom.charAt(0) }}</span> }
              <figcaption>{{ r.nom }}</figcaption>
            </figure>
          } @empty {
            <span class="muted">Aucune saveur choisie pour l'instant.</span>
          }
        </div>
      </div>

      <div class="champ cadre">
        <label for="message">Message personnalisé (facultatif)</label>
        <input id="message" formControlName="message" maxlength="40" placeholder="Ex. Joyeux anniversaire Léa !">
        @if (formulaire.controls.message.errors?.['maxlength']) { <p class="erreur">40 caractères maximum.</p> }
      </div>

      <button class="btn btn-accent" type="submit" [disabled]="formulaire.invalid">
        Ajouter au panier · {{ formulaire.controls.format.value.prix }} €
      </button>
    </form>
  `,
  styles: [`
    .cadre { max-width: 460px; margin-top: 1.5rem; }
    h2 { margin-top: 2rem; }
    .apercu { margin-top: 2rem; padding: 1.2rem 1.4rem; background: var(--carte); border: 1px solid var(--bordure); border-radius: var(--rayon); box-shadow: var(--ombre); max-width: 560px; }
    .miniatures { display: flex; gap: 1rem; flex-wrap: wrap; margin-top: .8rem; min-height: 40px; align-items: flex-start; }
    .miniature { margin: 0; width: 84px; text-align: center; }
    .miniature img, .mini-initiale { width: 84px; height: 84px; border-radius: 50%; object-fit: cover; object-position: center 36%; background: #E9E3D3; border: 3px solid #fff; box-shadow: 0 6px 14px rgba(26,34,56,.18); display: grid; place-items: center; font-family: var(--police-titre); font-size: 1.8rem; color: var(--primaire); }
    .miniature figcaption { font-size: .75rem; line-height: 1.25; margin-top: .4rem; color: var(--texte-doux); }
  `],
})
export class ComposerComponent implements OnInit {
  private fb = inject(FormBuilder);
  private recetteService = inject(RecetteService);
  private panier = inject(PanierService);
  private notif = inject(NotificationService);
  private router = inject(Router);

  formats = FORMATS;
  recettes = signal<Recette[]>([]);
  disponibles = computed(() => this.recettes().filter((r) => r.disponible));

  // nonNullable : les champs ne valent jamais null (typage plus simple)
  formulaire = this.fb.nonNullable.group({
    format: [FORMATS[1], Validators.required],
    saveurs: this.fb.nonNullable.control<number[]>([], [nombreSaveursValidator(2, 3)]),
    message: ['', Validators.maxLength(40)],
  });

  get saveurs() { return this.formulaire.controls.saveurs; }
  get idsChoisis(): number[] { return this.saveurs.value; }

  // Recettes correspondant aux ids cochés (pour l'aperçu avec photos)
  recettesChoisies(): Recette[] {
    return this.recettes().filter((r) => this.idsChoisis.includes(r.id));
  }

  // Paramètre d'URL ?format=Junior (lien depuis l'accueil), lié par withComponentInputBinding()
  @Input() format = '';

  ngOnInit(): void {
    const choisi = FORMATS.find((f) => f.nomBoite === this.format);
    if (choisi) this.formulaire.controls.format.setValue(choisi);
    this.recetteService.getAll().subscribe((l) => this.recettes.set(l));
  }

  // Appelée quand la carte émet l'événement (basculer) : ajoute ou retire l'id
  basculer(recette: Recette): void {
    const actuel = this.saveurs.value;
    this.saveurs.setValue(actuel.includes(recette.id) ? actuel.filter((i) => i !== recette.id) : [...actuel, recette.id]);
    this.saveurs.markAsTouched();
  }

  ajouterAuPanier(): void {
    if (this.formulaire.invalid) return;
    const { format, message } = this.formulaire.getRawValue();
    const choisies = this.recettes().filter((r) => this.idsChoisis.includes(r.id));
    this.panier.ajouter(format, choisies, message);
    this.notif.afficher(`Tinbox ${format.nomBoite} ajoutée au panier.`);
    this.router.navigate(['/panier']);
  }
}
