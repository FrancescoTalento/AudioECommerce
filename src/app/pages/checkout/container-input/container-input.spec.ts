import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContainerInput } from './container-input';

describe('ContainerInput', () => {
  let component: ContainerInput;
  let fixture: ComponentFixture<ContainerInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContainerInput]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContainerInput);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
