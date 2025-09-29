import {Component, OnInit} from '@angular/core';
import {Cat} from '../Shared/Models/cat';
import {NgForOf} from '@angular/common';
import {CatDetailComponent, CatListItemsComponent} from "../cat-detail/cat-detail.component";

@Component({
    imports: [
        NgForOf,
        CatListItemsComponent,
    ],
    selector: 'app-cat-list',
    styleUrl: './cat-list.component.css',
    templateUrl: './cat-list.component.html'
})
export class CatDetailsComponent  implements OnInit{
  ngOnInit(): void {
      throw new Error('Method not implemented.');
  }
  title= 'CAT Adoption';
  displayedColumns:string[] = ['id', 'firstName', 'lastName', 'breed', 'isFurry'];

  //Can declare values either way
  catList: Cat[] = //any[] would have worked as well
    [
      {id: 1, firstName: "Matt", lastName: "Haug", breed: "Siamese", isFurry: false},
      {id: 2, firstName: "Darren", lastName: "Takakki", breed: "Maine Coon", isFurry: true},
      {id: 3, firstName: "Sophie", lastName: "Whiskerly", breed: "Persian", isFurry: true},
      {id: 4, firstName: "Leo", lastName: "Clawson", breed: "Bengal", isFurry: false},
      {id: 5, firstName: "Chloe", lastName: "Meowkins", breed: "Sphynx", isFurry: false},
      {id: 6, firstName: "Oliver", lastName: "Purrman", breed: "British Shorthair", isFurry: true},
      {id: 7, firstName: "Nina", lastName: "Tabbers", breed: "Ragdoll", isFurry: true},
      {id: 8, firstName: "Felix", lastName: "McScratch", breed: "Russian Blue", isFurry: true},
    ]

  selectedCat?: Cat;
  selectCat(cat: Cat) {
    this.selectedCat = cat;
  }


}
