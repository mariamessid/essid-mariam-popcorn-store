// Service CRUD pour les Tinboxes (même principe que RecetteService).
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Tinbox, TinboxInput } from '../models/tinbox.model';

@Injectable({ providedIn: 'root' })
export class TinboxService {
  private http = inject(HttpClient);
  private readonly url = '/api/tinboxes';

  getAll(): Observable<Tinbox[]> { return this.http.get<Tinbox[]>(this.url); }
  getById(id: number): Observable<Tinbox> { return this.http.get<Tinbox>(`${this.url}/${id}`); }
  create(t: TinboxInput): Observable<Tinbox> { return this.http.post<Tinbox>(this.url, t); }
  update(id: number, t: Partial<TinboxInput>): Observable<Tinbox> { return this.http.put<Tinbox>(`${this.url}/${id}`, t); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.url}/${id}`); }
}
