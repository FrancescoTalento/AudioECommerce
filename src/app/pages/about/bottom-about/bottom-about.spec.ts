import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BottomAbout } from './bottom-about';

describe('BottomAbout', () => {
  let component: BottomAbout;
  let fixture: ComponentFixture<BottomAbout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BottomAbout]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BottomAbout);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
