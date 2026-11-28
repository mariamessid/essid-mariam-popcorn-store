// TEST UNITAIRE d'un SERVICE (Jasmine/Karma).
// HttpTestingController simule le serveur : aucun vrai appel réseau n'est fait.
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { RecetteService } from './recette.service';
import { Recette } from '../models/recette.model';

describe('RecetteService', () => {
  let service: RecetteService;
  let http: HttpTestingController;
  const recette: Recette = { id: 1, nom: 'Caramel', categorie: 'Sucré', description: 'Test', ingredients: [], allergenes: [], disponible: true };

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(RecetteService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify()); // échoue si une requête inattendue a été envoyée

  it('getAll() fait un GET sur /api/recettes', () => {
    service.getAll().subscribe((liste) => expect(liste).toEqual([recette]));
    const req = http.expectOne('/api/recettes');
    expect(req.request.method).toBe('GET');
    req.flush([recette]); // simule la réponse du serveur
  });

  it('create() fait un POST avec le corps de la recette', () => {
    const { id, ...donnees } = recette;
    service.create(donnees).subscribe((r) => expect(r.id).toBe(1));
    const req = http.expectOne('/api/recettes');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(donnees);
    req.flush(recette);
  });

  it('delete() fait un DELETE sur /api/recettes/1', () => {
    service.delete(1).subscribe();
    const req = http.expectOne('/api/recettes/1');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});
