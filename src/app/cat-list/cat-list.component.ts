import {Component, OnInit} from '@angular/core';
import {Cat} from '../Shared/Models/cat';
import {NgForOf} from '@angular/common';
import {CatListItemsComponent} from "../cat-detail/cat-detail.component";
import {CatService} from '../Service/cat.service';

@Component({
    imports: [
        NgForOf,
        CatListItemsComponent,
    ],
    selector: 'app-cat-list',
    styleUrl: './cat-list.component.css',
    templateUrl: './cat-list.component.html'
})
export class CatDetailsComponent implements OnInit{
  displayedColumns: string[] = ['id', 'firstName', 'lastName', 'breed', 'isFurry'];
  //Can declare values either way
  catList: Cat[] = [];

  constructor(private catService: CatService) {}

  ngOnInit(): void {
    this.catService.getCats().subscribe({
      next: (data: Cat[])=> this.catList = data,
      error:err => console.error("Error fetching Cats", err),
      complete:() => console.log("Cat data fetch complete!")
    }) // = this.catService.getCats();
    // console.log("CatDetailsComponent Initialized with cats: ", this.catList);
  }

  selectedCat?: Cat;
  selectCat(cat: Cat) {
    this.selectedCat = cat;
  }


}
