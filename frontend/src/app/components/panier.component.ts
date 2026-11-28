// Panier : tout l'affichage dépend des SIGNALS calculés dans PanierService
// (total, reste avant livraison offerte, progression).
import { Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { PanierService, SEUIL_LIVRAISON_GRATUITE } from '../services/panier.service';
import { TinboxService } from '../services/tinbox.service';
import { VolumeLitresPipe } from '../pipes/volume-litres.pipe';

@Component({
  selector: 'app-panier',
  imports: [ReactiveFormsModule, RouterLink, VolumeLitresPipe],
  template: `
    <h1>Mon panier</h1>

    @if (commandeValidee()) {
      <div class="carte"><h2>Merci pour votre commande !</h2>
        <p>Vos Tinbox sont enregistrées. Un récapitulatif sera envoyé à l'adresse indiquée.</p>
        <a routerLink="/recettes" class="btn">Retour aux saveurs</a></div>
    } @else if (panier.lignes().length === 0) {
      <div class="carte"><p>Votre panier est vide.</p>
        <a routerLink="/composer" class="btn btn-accent">Composer une Tinbox</a></div>
    } @else {
      <!-- Barre de progression vers la livraison offerte (signals computed) -->
      <div class="carte livraison">
        @if (panier.livraisonGratuite()) {
          <strong>Livraison offerte !</strong>
        } @else {
          <span>Plus que <strong>{{ panier.resteLivraisonGratuite().toFixed(2) }} €</strong> pour la livraison offerte (dès {{ seuil }} €).</span>
        }
        <div class="barre" role="progressbar" [attr.aria-valuenow]="panier.progression()" aria-valuemin="0" aria-valuemax="100">
          <div class="remplie" [style.width.%]="panier.progression()"></div>
        </div>
      </div>

      @for (l of panier.lignes(); track l.idLocal) {
        <div class="carte ligne">
          <div>
            <h3>Tinbox {{ l.format.nomBoite }} · {{ l.format.volumeLitres | volumeLitres }}</h3>
            <p class="muted">{{ noms(l.recettes) }}</p>
            @if (l.message) { <p>« {{ l.message }} »</p> }
          </div>
          <div class="droite">
            <strong>{{ l.format.prix }} €</strong>
            <button class="btn btn-petit btn-danger" (click)="panier.retirer(l.idLocal)">Retirer</button>
          </div>
        </div>
      }

      <div class="carte total">
        <p>Sous-total : {{ panier.sousTotal().toFixed(2) }} €</p>
        <p>Livraison : {{ panier.fraisLivraison() === 0 ? 'Offerte' : panier.fraisLivraison().toFixed(2) + ' €' }}</p>
        <h3>Total : {{ panier.total().toFixed(2) }} €</h3>
        <div class="champ">
          <label for="email">Votre e-mail</label>
          <input id="email" type="email" [formControl]="email" placeholder="prenom@exemple.fr">
          @if (email.touched && email.invalid) { <p class="erreur">Saisissez une adresse e-mail valide.</p> }
        </div>
        <button class="btn btn-accent" (click)="valider()" [disabled]="email.invalid">Valider la commande</button>
      </div>
    }
  `,
  styles: [`
    .carte { margin-bottom: 1rem; }
    .ligne { display: flex; justify-content: space-between; gap: 1rem; align-items: center; }
    .droite { display: grid; gap: .5rem; justify-items: end; }
    .barre { height: 8px; background: var(--bordure); border-radius: 999px; margin-top: .7rem; overflow: hidden; }
    .remplie { height: 100%; background: var(--accent); transition: width .4s; }
    .total { max-width: 460px; }
  `],
})
export class PanierComponent {
  panier = inject(PanierService);
  private tinboxService = inject(TinboxService);
  seuil = SEUIL_LIVRAISON_GRATUITE;
  commandeValidee = signal(false);
  email = new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] });

  noms(recettes: { nom: string }[]): string { return recettes.map((r) => r.nom).join(' · '); }

  valider(): void {
    if (this.email.invalid) { this.email.markAsTouched(); return; }
    // Une requête POST par Tinbox ; forkJoin attend qu'elles aient toutes réussi
    const requetes = this.panier.lignes().map((l) =>
      this.tinboxService.create({
        nomBoite: l.format.nomBoite,
        volumeLitres: l.format.volumeLitres,
        prix: l.format.prix,
        messagePersonnalise: l.message,
        clientEmail: this.email.value,
        recetteIds: l.recettes.map((r) => r.id),
      }));
    forkJoin(requetes).subscribe(() => { this.panier.vider(); this.commandeValidee.set(true); });
  }
}
