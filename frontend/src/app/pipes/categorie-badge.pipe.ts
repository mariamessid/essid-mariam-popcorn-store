// PIPE PERSONNALISÉ n°2 : convertit une catégorie en classe CSS de badge.
// Usage : <span class="badge" [class]="'badge ' + (recette.categorie | categorieBadge)">
import { Pipe, PipeTransform } from '@angular/core';
import { CategorieRecette } from '../models/recette.model';

@Pipe({ name: 'categorieBadge' })
export class CategorieBadgePipe implements PipeTransform {
  transform(categorie: CategorieRecette): string {
    switch (categorie) {
      case 'Sucré': return 'badge-sucre';
      case 'Salé': return 'badge-sale';
      case 'Édition limitée': return 'badge-limitee';
      default: return '';
    }
  }
}
