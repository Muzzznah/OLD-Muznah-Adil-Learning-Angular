import {Component, Input} from '@angular/core';
import {NgIf} from '@angular/common';
import {Cat} from '../Shared/Models/cat';

@Component({
  selector: 'app-cat-list-items',
  imports: [
    NgIf
  ],
  standalone: true,
  templateUrl: './cat-list-items.component.html',
  styleUrl: './cat-list-items.component.css'
})
export class CatListItemsComponent {

  @Input() cat?:Cat;


}
