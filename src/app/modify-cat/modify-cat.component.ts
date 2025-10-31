import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Cat} from '../Shared/Models/cat';
import {ActivatedRoute, Router} from '@angular/router';
import {CatService} from '../Service/cat.service';

@Component({
  selector: 'app-modify-cat',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './modify-cat.component.html',
  styleUrl: './modify-cat.component.css',
})
export class ModifyCatComponent implements OnInit {

  catForm: FormGroup;
  cat: Cat | undefined;


  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private catService: CatService,
    private router: Router
  ) {
    this.catForm = this.fb.group({
      id: ['', Validators.required],
      firstName: [''],
      lastName: [''],
      breed: [''],
      isFurry: [false]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.catService.getCatById(+id).subscribe(cat => {
        if(cat) {
          this.cat = cat;
          this.catForm.patchValue(cat);
        }
      });
    }
  }

  onSubmit(): void {
    const cat: Cat = this.catForm.value;

    // Check if we're updating an existing cat
    if (cat.id) {
      this.catService.updateCat(cat);
    } else {
      // For adding a new cat, generate a new ID
      const newId = this.catService.generateNewId(); // This method will create a new ID
      cat.id = newId;
      this.catService.addCat(cat);
    }

    this.router.navigate(['/cats']);
  }

  onDelete(): void {
    const id = this.catForm.get('id')?.value;
    if (id) {
      this.catService.deleteCat(id);
      this.router.navigate(['/cats']);
    }
  }

  navigateToCatList(): void {
    this.router.navigate(['/cats']);
  }
}
