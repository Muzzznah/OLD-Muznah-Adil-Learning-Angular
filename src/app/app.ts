import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Cat} from "./Shared/Models/cat";
import {JsonPipe, NgForOf} from "@angular/common";
import {CatListComponent} from './cat-list/cat-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgForOf, JsonPipe, CatListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title= 'CAT Adoption';







}
