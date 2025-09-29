import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CatListItemsComponent } from './cat-list-items.component';

describe('CatListItemsComponent', () => {
  let component: CatListItemsComponent;
  let fixture: ComponentFixture<CatListItemsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CatListItemsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CatListItemsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
