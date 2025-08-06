import { Component, Input } from '@angular/core';
import { IContainer } from '../../../shared/models/formModels';
import { InputComponent } from '../input-component/input-component';

@Component({
  selector: 'app-container-input',
  imports: [InputComponent],
  templateUrl: './container-input.html',
  styleUrl: './container-input.scss'
})
export class ContainerInput {
  @Input({required:true}) container!:IContainer;
}
