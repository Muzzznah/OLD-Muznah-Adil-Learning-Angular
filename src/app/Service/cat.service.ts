import { Injectable } from '@angular/core';
import {catList} from '../Shared/mockCat.data';
import {Cat} from '../Shared/Models/cat';
import {Observable, of} from 'rxjs';

@Injectable({
  providedIn: 'root',
})

export class CatService {

  private cats: Cat[] = catList;//Local copy of cat data for CRUD Operations
  constructor() { }
  //Returns all cats

  getCats(): Observable<Cat[]> {
    return of(this.cats);
  }

  getCatById(id: number): Observable<Cat | undefined> {
    return of(this.cats.find(cat => cat.id === id));
  }

  addCat(cat: Cat): Observable<Cat> {
    this.cats.push(cat);
    return of(cat);
  }

  updateCat(updatedCat: Cat): Observable<Cat | undefined> {
    const index = this.cats.findIndex(cat => cat.id === updatedCat.id);
    if (index > -1) {
      this.cats[index] = updatedCat;
      return of(updatedCat);
    }
    return of(undefined);
  }

  deleteCat(id: number): void {
    this.cats = this.cats.filter(cat => cat.id !== id);
  }
  // New method to generate a new unique ID
  generateNewId(): number {
    return this.cats.length > 0 ? Math.max(...this.cats.map(cat => cat.id)) + 1 : 1;
  }
}
