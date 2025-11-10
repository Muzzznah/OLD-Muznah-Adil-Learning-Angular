import { Injectable } from '@angular/core';
import {catList} from '../Shared/mockCat.data';
import {Cat} from '../Shared/Models/cat';
import {Observable, of} from 'rxjs';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})

export class CatService {
  private apiUrl = 'api/cats';
  private cats: Cat[] = catList;//Local copy of cat data for CRUD Operations

  constructor(private http: HttpClient) { }
  //Returns all cats

  getCats(): Observable<Cat[]> {
    return this.http.get<Cat[]>(this.apiUrl);
  }

  getCatById(id: number): Observable<Cat> {
    return this.http.get<Cat>(`${this.apiUrl}/${id}`); //return a single cat

  }

  addCat(cat: Cat): Observable<Cat> {
    return this.http.post<Cat>(this.apiUrl, cat);
  }

  updateCat(cat: Cat): Observable<Cat | undefined> {
    const url = `${this.apiUrl}/${cat.id}`;
    return this.http.put<Cat>(url, cat);

  }

  deleteCat(id: number): void {
    this.cats = this.cats.filter(cat => cat.id !== id);
  }
  // New method to generate a new unique ID
  generateNewId(): number {
    return this.cats.length > 0 ? Math.max(...this.cats.map(cat => cat.id)) + 1 : 1;
  }
}
