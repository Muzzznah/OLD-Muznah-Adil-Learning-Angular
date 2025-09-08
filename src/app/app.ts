import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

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

}
