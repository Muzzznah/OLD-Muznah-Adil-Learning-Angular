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

  cat1 : Cat = {id: 1, firstName: "Matt", lastName: "Haug", breed: "Programming", isFurry: false};
  cat2 : Cat = {id: 2, firstName: "Darren", lastName: "Takakki", breed: "Web Dev", isFurry: true};
  //Can declare values either way
  userList: Cat[] = //any[] would have worked as well
    [this.cat1,this.cat2,
      {id: 3, firstName: "John", lastName: "Doe", breed: "Programming", isFurry: false},
      {id: 4, firstName: "Jane", lastName: "Doe", breed: "Programming", isFurry:true}
    ]
    //Function that gets called from our onclick. Takes in an
  //arguement ofa variable called user, which is type Cat and returns void
  toggleAdminStatus(user: Cat): void {
    user.isFurry = !user.isFurry;
  }





}
