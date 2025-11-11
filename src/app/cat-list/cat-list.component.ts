import {Component, OnInit} from '@angular/core';
import {Cat} from '../Shared/Models/cat';
import {CurrencyPipe, NgForOf, UpperCasePipe} from '@angular/common';
import {CatService} from '../Service/cat.service';
import {RouterLink} from '@angular/router';
import {FullNamePipe} from '../pipes/full-name.pipe';

@Component({
  selector: 'app-cat-list',
  imports: [
    RouterLink,
    NgForOf,
    CurrencyPipe,
    FullNamePipe,
    UpperCasePipe
  ],
  templateUrl: './cat-list.component.html',
  styleUrl: './cat-list.component.css',
})
export class CatListComponent implements OnInit {
  //Placeholder values for the table
  displayedColumns:string[]= ['id', 'firstName', 'lastName', 'breed','budget', 'isFurry'];
  catList: Cat[] = [];

  constructor (private catService: CatService){
    //this constructor is primarily used for dependency injection
  }


  ngOnInit(){
    //This lifecycle hook is a good place to fetch and init our data
    this.catService.getCats().subscribe({
      next: (data: Cat[]) => this.catList = data,
      error:err => console.error("Error fetching Cats", err),
      complete:() => console.log("Cat data fetch complete!")
    })

  }
  selectedCat?: Cat;
  selectCat(cat: Cat): void {
    this.selectedCat = cat;
  }

}
