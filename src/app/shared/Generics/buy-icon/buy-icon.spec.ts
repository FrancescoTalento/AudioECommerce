import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuyIcon } from './buy-icon';

describe('BuyIcon', () => {
  let component: BuyIcon;
  let fixture: ComponentFixture<BuyIcon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuyIcon]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuyIcon);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
