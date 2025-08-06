import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContainerAbout } from './container-about';

describe('ContainerAbout', () => {
  let component: ContainerAbout;
  let fixture: ComponentFixture<ContainerAbout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContainerAbout]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContainerAbout);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
