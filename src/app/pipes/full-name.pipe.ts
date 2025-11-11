import { Pipe, PipeTransform } from '@angular/core';
import {Cat} from '../Shared/Models/cat';

@Pipe({
  name: 'fullName',
  standalone: true
})
export class FullNamePipe implements PipeTransform {
  transform(cat: Cat): string {
    return `${cat.firstName} ${cat.lastName}`;
  }
}
