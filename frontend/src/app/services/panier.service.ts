// Panier géré avec les SIGNALS :
//  - signal()   : état modifiable (la liste des lignes)
//  - computed() : valeurs calculées automatiquement (total, reste avant livraison offerte...)
// Quand une ligne est ajoutée, TOUS les computed et les templates concernés se mettent à jour seuls.
import { Injectable, computed, signal } from '@angular/core';
import { Recette } from '../models/recette.model';
import { FormatTinbox } from '../models/tinbox.model';

export const SEUIL_LIVRAISON_GRATUITE = 60; // € à partir desquels la livraison est offerte
export const FRAIS_LIVRAISON = 6.9;

export interface LignePanier {
  idLocal: number;          // identifiant temporaire (la Tinbox n'existe pas encore en base)
  format: FormatTinbox;
  recettes: Recette[];
  message: string;
}

@Injectable({ providedIn: 'root' })
export class PanierService {
  readonly lignes = signal<LignePanier[]>([]);
  private compteur = 0;

  readonly nombreArticles = computed(() => this.lignes().length);
  readonly sousTotal = computed(() => this.lignes().reduce((somme, l) => somme + l.format.prix, 0));
  readonly livraisonGratuite = computed(() => this.sousTotal() >= SEUIL_LIVRAISON_GRATUITE);
  readonly resteLivraisonGratuite = computed(() => Math.max(0, SEUIL_LIVRAISON_GRATUITE - this.sousTotal()));
  readonly progression = computed(() => Math.min(100, (this.sousTotal() / SEUIL_LIVRAISON_GRATUITE) * 100));
  readonly fraisLivraison = computed(() =>
    this.lignes().length === 0 || this.livraisonGratuite() ? 0 : FRAIS_LIVRAISON);
  readonly total = computed(() => this.sousTotal() + this.fraisLivraison());

  ajouter(format: FormatTinbox, recettes: Recette[], message: string): void {
    // .update() reçoit l'ancienne valeur et retourne la nouvelle (on ne mute jamais le tableau)
    this.lignes.update((l) => [...l, { idLocal: ++this.compteur, format, recettes, message }]);
  }

  retirer(idLocal: number): void {
    this.lignes.update((l) => l.filter((x) => x.idLocal !== idLocal));
  }

  vider(): void { this.lignes.set([]); }
}
