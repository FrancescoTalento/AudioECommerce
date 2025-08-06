import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Speakerzx9 } from './speakerzx9';

describe('Speakerzx9', () => {
  let component: Speakerzx9;
  let fixture: ComponentFixture<Speakerzx9>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Speakerzx9]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Speakerzx9);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
