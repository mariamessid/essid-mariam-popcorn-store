// Espace admin (protégé par adminGuard) : CRUD des Recettes + gestion des Tinboxes.
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RecetteService } from '../services/recette.service';
import { TinboxService } from '../services/tinbox.service';
import { NotificationService } from '../services/notification.service';
import { Recette, RecetteInput } from '../models/recette.model';
import { StatutTinbox, Tinbox } from '../models/tinbox.model';
import { CategorieBadgePipe } from '../pipes/categorie-badge.pipe';
import { VolumeLitresPipe } from '../pipes/volume-litres.pipe';

@Component({
  selector: 'app-admin',
  imports: [ReactiveFormsModule, CategorieBadgePipe, VolumeLitresPipe],
  template: `
    <h1>Administration</h1>
    <div class="onglets">
      <button class="btn btn-petit" [class.btn-contour]="onglet() !== 'recettes'" (click)="onglet.set('recettes')">Recettes</button>
      <button class="btn btn-petit" [class.btn-contour]="onglet() !== 'tinboxes'" (click)="onglet.set('tinboxes')">Tinboxes</button>
    </div>

    @if (onglet() === 'recettes') {
      <form class="carte" [formGroup]="form" (ngSubmit)="enregistrer()">
        <h3>{{ enEdition() ? 'Modifier la recette' : 'Nouvelle recette' }}</h3>
        <div class="champ"><label for="nom">Nom</label><input id="nom" formControlName="nom"></div>
        <div class="champ"><label for="cat">Catégorie</label>
          <select id="cat" formControlName="categorie">
            <option>Sucré</option><option>Salé</option><option>Édition limitée</option>
          </select></div>
        <div class="champ"><label for="desc">Description</label><textarea id="desc" rows="3" formControlName="description"></textarea></div>
        <div class="champ"><label for="ing">Ingrédients (séparés par des virgules)</label><input id="ing" formControlName="ingredients"></div>
        <div class="champ"><label for="all">Allergènes (séparés par des virgules)</label><input id="all" formControlName="allergenes"></div>
        <div class="champ"><label for="img">URL de l'image (facultatif)</label><input id="img" formControlName="imageUrl"></div>
        <div class="champ"><label><input type="checkbox" formControlName="disponible"> Disponible à la vente</label></div>
        <button class="btn btn-accent" type="submit" [disabled]="form.invalid">{{ enEdition() ? 'Enregistrer les modifications' : 'Créer la recette' }}</button>
        @if (enEdition()) { <button class="btn btn-contour" type="button" (click)="annuler()">Annuler</button> }
      </form>

      <div class="table-scroll section">
        <table>
          <thead><tr><th>Nom</th><th>Catégorie</th><th>Dispo</th><th>Actions</th></tr></thead>
          <tbody>
            @for (r of recettes(); track r.id) {
              <tr>
                <td>{{ r.nom }}</td>
                <td><span class="badge" [class]="'badge ' + (r.categorie | categorieBadge)">{{ r.categorie }}</span></td>
                <td>{{ r.disponible ? 'Oui' : 'Non' }}</td>
                <td class="actions">
                  <button class="btn btn-petit btn-contour" (click)="editer(r)">Modifier</button>
                  <button class="btn btn-petit btn-danger" (click)="supprimer(r)">Supprimer</button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    } @else {
      <div class="table-scroll">
        <table>
          <thead><tr><th>N°</th><th>Boîte</th><th>Saveurs</th><th>Client</th><th>Statut</th><th></th></tr></thead>
          <tbody>
            @for (t of tinboxes(); track t.id) {
              <tr>
                <td>{{ t.id }}</td>
                <td>{{ t.nomBoite }} · {{ t.volumeLitres | volumeLitres }} · {{ t.prix }} €</td>
                <td>@for (r of t.recettes; track r.id) { {{ r.nom }}@if (!$last) { , } }</td>
                <td>{{ t.clientEmail }}</td>
                <td>
                  <select [value]="t.statut" (change)="changerStatut(t, $any($event.target).value)">
                    @for (s of statuts; track s) { <option [value]="s" [selected]="s === t.statut">{{ s }}</option> }
                  </select>
                </td>
                <td><button class="btn btn-petit btn-danger" (click)="supprimerTinbox(t)">Supprimer</button></td>
              </tr>
            } @empty {
              <tr><td colspan="6" class="muted">Aucune commande pour le moment.</td></tr>
            }
          </tbody>
        </table>
      </div>
    }
  `,
  styles: [`.onglets { display: flex; gap: .5rem; margin: 1rem 0 1.5rem; } form.carte { max-width: 560px; } .actions { display: flex; gap: .4rem; } form .btn + .btn { margin-left: .5rem; }`],
})
export class AdminComponent implements OnInit {
  private fb = inject(FormBuilder);
  private recetteService = inject(RecetteService);
  private tinboxService = inject(TinboxService);
  private notif = inject(NotificationService);

  onglet = signal<'recettes' | 'tinboxes'>('recettes');
  recettes = signal<Recette[]>([]);
  tinboxes = signal<Tinbox[]>([]);
  enEdition = signal<number | null>(null); // id de la recette en cours de modification
  statuts: StatutTinbox[] = ['En attente', 'En préparation', 'Expédiée', 'Livrée'];

  form = this.fb.nonNullable.group({
    nom: ['', [Validators.required, Validators.minLength(2)]],
    categorie: ['Sucré' as Recette['categorie'], Validators.required],
    description: ['', [Validators.required, Validators.minLength(10)]],
    ingredients: [''],
    allergenes: [''],
    imageUrl: [''],
    disponible: [true],
  });

  ngOnInit(): void { this.charger(); }

  charger(): void {
    this.recetteService.getAll().subscribe((l) => this.recettes.set(l));
    this.tinboxService.getAll().subscribe((l) => this.tinboxes.set(l));
  }

  private versListe(texte: string): string[] {
    return texte.split(',').map((s) => s.trim()).filter(Boolean);
  }

  enregistrer(): void {
    const v = this.form.getRawValue();
    const donnees: RecetteInput = {
      nom: v.nom, categorie: v.categorie, description: v.description, disponible: v.disponible,
      ingredients: this.versListe(v.ingredients), allergenes: this.versListe(v.allergenes),
      imageUrl: v.imageUrl || null,
    };
    const id = this.enEdition();
    const appel = id ? this.recetteService.update(id, donnees) : this.recetteService.create(donnees);
    appel.subscribe(() => {
      this.notif.afficher(id ? 'Recette modifiée.' : 'Recette créée.');
      this.annuler();
      this.charger();
    });
  }

  editer(r: Recette): void {
    this.enEdition.set(r.id);
    this.form.setValue({
      nom: r.nom, categorie: r.categorie, description: r.description,
      ingredients: r.ingredients.join(', '), allergenes: r.allergenes.join(', '),
      imageUrl: r.imageUrl ?? '', disponible: r.disponible,
    });
  }

  annuler(): void {
    this.enEdition.set(null);
    this.form.reset({ categorie: 'Sucré', disponible: true });
  }

  supprimer(r: Recette): void {
    if (!confirm(`Supprimer « ${r.nom} » ?`)) return;
    this.recetteService.delete(r.id).subscribe(() => { this.notif.afficher('Recette supprimée.'); this.charger(); });
  }

  changerStatut(t: Tinbox, statut: StatutTinbox): void {
    this.tinboxService.update(t.id, { statut }).subscribe(() => { this.notif.afficher('Statut mis à jour.'); this.charger(); });
  }

  supprimerTinbox(t: Tinbox): void {
    if (!confirm(`Supprimer la commande n°${t.id} ?`)) return;
    this.tinboxService.delete(t.id).subscribe(() => { this.notif.afficher('Commande supprimée.'); this.charger(); });
  }
}
