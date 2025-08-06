import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Speakerzx7 } from './speakerzx7';

describe('Speakerzx7', () => {
  let component: Speakerzx7;
  let fixture: ComponentFixture<Speakerzx7>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Speakerzx7]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Speakerzx7);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
