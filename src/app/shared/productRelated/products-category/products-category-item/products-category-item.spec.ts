import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductsCategoryITEM } from './products-category-item';

describe('ProductsCategoryITEM', () => {
  let component: ProductsCategoryITEM;
  let fixture: ComponentFixture<ProductsCategoryITEM>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductsCategoryITEM]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductsCategoryITEM);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
