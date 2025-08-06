import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContainerRed } from './container-red';

describe('ContainerRed', () => {
  let component: ContainerRed;
  let fixture: ComponentFixture<ContainerRed>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContainerRed]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContainerRed);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
