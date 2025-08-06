import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductDetailedCard } from './product-detailed-card';

describe('ProductDetailedCard', () => {
  let component: ProductDetailedCard;
  let fixture: ComponentFixture<ProductDetailedCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductDetailedCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductDetailedCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
