// Interfaces TypeScript : elles décrivent la forme des données échangées avec l'API.
// Elles n'existent qu'à la compilation (vérification de types), pas à l'exécution.
export type CategorieRecette = 'Sucré' | 'Salé' | 'Édition limitée';

export interface Recette {
  id: number;
  nom: string;
  categorie: CategorieRecette;
  description: string;
  ingredients: string[];
  allergenes: string[];
  disponible: boolean;
  imageUrl?: string | null;
}

// Données envoyées pour créer/modifier : pas d'id (c'est la base qui le génère)
export type RecetteInput = Omit<Recette, 'id'>;
