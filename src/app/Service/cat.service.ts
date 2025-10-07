import { Injectable } from '@angular/core';
import {catList} from '../Shared/mockStudent.data';
import {Observable, of} from 'rxjs';
import {Cat} from '../Shared/Models/cat';


@Injectable({
  providedIn: 'root'
})
export class CatService {
  private cats: Cat[] = catList
  constructor(){}
  getCats():Observable<Cat[]>{
    return of(catList);
  }

  read(catId: number): Observable<Cat | undefined> {
    return of(this.cats.find(c => c.id === catId));
  }

  create(newCat:Cat):Observable<Cat[]>{
    this.cats.push(newCat)
    return of(this.cats);
  }

  updateCat(updatedCat: Cat): Observable<Cat[]>{
    const index = this.cats.findIndex(cat => cat.id === updatedCat.id);
    if (index !== -1) {
      this.cats[index] = updatedCat;
    }
    return of(this.cats);
  }

  deleteCat(catId: number) : Observable<Cat[]>{
    this.cats = this.cats.filter(cat => cat.id !== catId);
    return of(this.cats);
  }

  getCatById(catId:number): Observable<Cat | undefined>{
    const cat = this.cats.find(cat => cat.id === catId);
    return of(cat);
  }

}
