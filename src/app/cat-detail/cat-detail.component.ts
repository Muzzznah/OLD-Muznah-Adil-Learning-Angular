import {Component, Input} from '@angular/core';
import {NgIf} from "@angular/common";
import {Cat} from '../Shared/Models/cat';


@Component({
  selector: 'app-cat-detail',
  imports: [
    NgIf
  ],
  standalone: true,
  templateUrl: './cat-detail.component.html',
  styleUrl: './cat-detail.component.css'
})
export class CatListItemsComponent {

  @Input() cat?:Cat;


}

export class CatDetailComponent {
}
