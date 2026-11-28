// TEST UNITAIRE d'un COMPOSANT : on vérifie l'affichage (@Input) et l'événement émis (@Output).
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RecetteCardComponent } from './recette-card.component';
import { Recette } from '../models/recette.model';

describe('RecetteCardComponent', () => {
  let fixture: ComponentFixture<RecetteCardComponent>;
  const recette: Recette = { id: 7, nom: 'Truffe noire', categorie: 'Édition limitée', description: 'Rare', ingredients: [], allergenes: [], disponible: true };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecetteCardComponent],
      providers: [provideRouter([])], // nécessaire car la carte utilise routerLink
    }).compileComponents();
    fixture = TestBed.createComponent(RecetteCardComponent);
    fixture.componentRef.setInput('recette', recette); // équivaut à [recette]="..." dans un parent
    fixture.detectChanges();
  });

  it("affiche le nom et la catégorie de la recette", () => {
    const texte: string = fixture.nativeElement.textContent;
    expect(texte).toContain('Truffe noire');
    expect(texte).toContain('Édition limitée');
  });

  it("émet l'événement (basculer) au clic en mode sélection", () => {
    fixture.componentRef.setInput('selectionnable', true);
    fixture.detectChanges();
    let recue: Recette | undefined;
    fixture.componentInstance.basculer.subscribe((r) => (recue = r));
    fixture.nativeElement.querySelector('button').click();
    expect(recue).toEqual(recette);
  });
});
