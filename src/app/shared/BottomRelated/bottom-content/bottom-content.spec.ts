import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BottomContent } from './bottom-content';

describe('BottomContent', () => {
  let component: BottomContent;
  let fixture: ComponentFixture<BottomContent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BottomContent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BottomContent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
