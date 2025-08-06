import { Component, Input } from '@angular/core';
import { IInput } from '../../../shared/models/formModels';

@Component({
  selector: 'app-input-component',
  imports: [],
  templateUrl: './input-component.html',
  styleUrl: './input-component.scss'
})
export class InputComponent {
  @Input({required:true}) inputInfo!:IInput
}
