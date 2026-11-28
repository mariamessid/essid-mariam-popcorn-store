// Service = classe qui contient la logique d'accès aux données.
// Les composants l'obtiennent par injection de dépendances et n'appellent jamais HttpClient directement.
// Chaque méthode correspond à une opération du CRUD et retourne un Observable (flux asynchrone).
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Recette, RecetteInput } from '../models/recette.model';

@Injectable({ providedIn: 'root' })
export class RecetteService {
  private http = inject(HttpClient);
  private readonly url = '/api/recettes'; // relatif : proxy Nginx (Docker) ou proxy.conf.json (ng serve)

  getAll(): Observable<Recette[]> { return this.http.get<Recette[]>(this.url); }              // Read (liste)
  getById(id: number): Observable<Recette> { return this.http.get<Recette>(`${this.url}/${id}`); } // Read (détail)
  create(r: RecetteInput): Observable<Recette> { return this.http.post<Recette>(this.url, r); }     // Create
  update(id: number, r: RecetteInput): Observable<Recette> { return this.http.put<Recette>(`${this.url}/${id}`, r); } // Update
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.url}/${id}`); }      // Delete
}
