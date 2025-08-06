import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LinksContainer } from './links-container';

describe('LinksContainer', () => {
  let component: LinksContainer;
  let fixture: ComponentFixture<LinksContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LinksContainer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LinksContainer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
