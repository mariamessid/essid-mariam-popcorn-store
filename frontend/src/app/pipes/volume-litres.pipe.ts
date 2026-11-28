// PIPE PERSONNALISÉ n°1 : transforme une valeur pour l'affichage uniquement.
// Usage dans un template : {{ 1.5 | volumeLitres }}  ->  "1,5 L"
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'volumeLitres' }) // "name" = nom utilisé après le | dans le template
export class VolumeLitresPipe implements PipeTransform {
  transform(valeur: number | null | undefined): string {
    if (valeur === null || valeur === undefined) return '';
    // toLocaleString('fr-FR') met la virgule décimale française
    return `${valeur.toLocaleString('fr-FR')} L`;
  }
}
