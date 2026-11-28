// VALIDATEUR PERSONNALISÉ : impose entre `min` et `max` saveurs choisies.
// Un validateur est une fonction qui reçoit un contrôle de formulaire et renvoie :
//   - null            si la valeur est valide
//   - { cle: détails } si elle est invalide (la clé sert à afficher le message)
// On utilise une "fabrique" (fonction qui retourne la fonction) pour paramétrer min/max.
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function nombreSaveursValidator(min: number, max: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const choix: unknown[] = control.value ?? [];
    return choix.length >= min && choix.length <= max
      ? null
      : { nombreSaveurs: { min, max, actuel: choix.length } };
  };
}
