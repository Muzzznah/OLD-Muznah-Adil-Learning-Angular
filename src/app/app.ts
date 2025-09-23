import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Cat} from "./Shared/Models/cat";
import {JsonPipe, NgForOf} from "@angular/common";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgForOf, JsonPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title= 'CAT Adoption';


  cat1: Cat = {id: 1, firstName: "Matt", lastName: "Haug", breed: "Siamese", isFurry: false};
  cat2: Cat = {id: 2, firstName: "Darren", lastName: "Takakki", breed: "Maine Coon", isFurry: true};
  cat3: Cat = {id: 3, firstName: "Sophie", lastName: "Whiskerly", breed: "Persian", isFurry: true};
  cat4: Cat = {id: 4, firstName: "Leo", lastName: "Clawson", breed: "Bengal", isFurry: false};
  cat5: Cat = {id: 5, firstName: "Chloe", lastName: "Meowkins", breed: "Sphynx", isFurry: false};
  cat6: Cat = {id: 6, firstName: "Oliver", lastName: "Purrman", breed: "British Shorthair", isFurry: true};
  cat7: Cat = {id: 7, firstName: "Nina", lastName: "Tabbers", breed: "Ragdoll", isFurry: true};
  cat8: Cat = {id: 8, firstName: "Felix", lastName: "McScratch", breed: "Russian Blue", isFurry: true};

  //Can declare values either way
  catList: Cat[] = //any[] would have worked as well
    [this.cat1,
      this.cat2,
      this.cat3,
      this.cat4,
      this.cat5,
      this.cat6,
      this.cat7,
      this.cat8
    ]

    //Function that gets called from our onclick. Takes in an
  //argument ofa variable called user, which is type Cat and returns void
  toggleFluffyStatus(cat: Cat): void {
    cat.isFurry = !cat.isFurry;
  }





}
