import { Recette } from './recette.model';

export type NomBoite = 'Junior' | 'Classic' | 'Corporate';
export type StatutTinbox = 'En attente' | 'En préparation' | 'Expédiée' | 'Livrée';

export interface Tinbox {
  id: number;
  nomBoite: NomBoite;
  volumeLitres: number;
  prix: number;
  messagePersonnalise?: string;
  clientEmail: string;
  statut: StatutTinbox;
  recettes: Recette[];
}

// Corps de la requête POST/PUT : on envoie les IDs des recettes choisies
export interface TinboxInput {
  nomBoite: NomBoite;
  volumeLitres: number;
  prix: number;
  messagePersonnalise?: string;
  clientEmail: string;
  statut?: StatutTinbox;
  recetteIds: number[];
}

// Catalogue des formats de boîtes proposés dans le composeur
export interface FormatTinbox { nomBoite: NomBoite; volumeLitres: number; prix: number; }
export const FORMATS: FormatTinbox[] = [
  { nomBoite: 'Junior', volumeLitres: 1.5, prix: 24 },
  { nomBoite: 'Classic', volumeLitres: 3, prix: 39 },
  { nomBoite: 'Corporate', volumeLitres: 6, prix: 69 },
];
