import {Component, OnInit} from '@angular/core';
import {NgIf} from '@angular/common';
import {Cat} from '../Shared/Models/cat';
import {ActivatedRoute, Router} from '@angular/router';
import {CatService} from '../Service/cat.service';

@Component({
  selector: 'app-cat-detail',
  imports: [
    NgIf
  ],
  templateUrl: './cat-detail.component.html',
  styleUrl: './cat-detail.component.css',
})
export class CatDetailComponent implements OnInit {
  //Needs to be | undef because there wont always be a student thats clicked on
  cat: Cat | undefined; //The student to display
  catList: Cat[] = [];// to store the list of students
  currentIndex: number = 0;//to track the current index

  constructor(
    private route: ActivatedRoute,
    private catService: CatService,
    private router: Router
  ) {}
//rewrite onInit to get the list of students and the current student
  ngOnInit(): void {
    this.catService.getCats().subscribe(cats => {
      this.catList = cats;

      // Subscribe to paramMap changes to actually see the page changing
      //If we don't do this, the URL will change but the view will not
      this.route.paramMap.subscribe(params => {
        const id = Number(params.get('id'));
        if (id) {
          this.currentIndex = this.catList.findIndex(cat => cat.id === id);
          this.cat = this.catList[this.currentIndex];
        }
      });
    });
  }

//function to go back to student-list view
  goBack(): void {
    this.router.navigate(['/cats']);
  }

//function to move forward through array with overflow protection
  goForward(): void {
    if (this.currentIndex < this.catList.length - 1) {
      this.currentIndex++;
      this.router.navigate(['/cats', this.catList[this.currentIndex].id]);
    }
  }
//function to move backward through array with overflow protection
  goBackward(): void {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.router.navigate(['/cats', this.catList[this.currentIndex].id]);
    }
  }


}
