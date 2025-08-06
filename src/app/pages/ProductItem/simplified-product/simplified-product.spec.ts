import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SimplifiedProduct } from './simplified-product';

describe('SimplifiedProduct', () => {
  let component: SimplifiedProduct;
  let fixture: ComponentFixture<SimplifiedProduct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SimplifiedProduct]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SimplifiedProduct);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
