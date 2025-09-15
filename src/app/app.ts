import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {User} from './Shared/Models/user';
import {of} from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  styleUrl: './app.css',
  templateUrl: './app.html'
})
export class App {
  protected readonly title = signal('Muznah-Adil-Learning-Angular');
  // let's make a variable
  name : string = "Muznah Adil"
  intro : string = "Motivated and compassionate customer service professional with over \none year of hands-on experience in retail and food service environments."
  // Once you assign a var type, it is forever that type

  userOne: User = {id:1, firstName:"Muznah", LastName:"Adil", department:"Programing", isAdmin:true};

  userList : User[] = [
    this.userOne,
    {id:1, firstName:"Mahta", LastName:"Adil", department:"Programing", isAdmin:false},
    {id:1, firstName:"joclye", LastName:"Adil", department:"Programing", isAdmin:false}
  ]

  protected readonly of = of;
}
