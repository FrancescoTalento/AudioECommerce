import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Earphoneyx1 } from './earphoneyx1';

describe('Earphoneyx1', () => {
  let component: Earphoneyx1;
  let fixture: ComponentFixture<Earphoneyx1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Earphoneyx1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Earphoneyx1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
