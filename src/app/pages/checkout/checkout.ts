import { Component, inject } from '@angular/core';
import { FormService } from '../../shared/Services/form-service';
import { IForm } from '../../shared/models/formModels';
import { InputComponent } from './input-component/input-component';
import { ContainerInput } from "./container-input/container-input";

@Component({
  selector: 'app-checkout',
  imports: [InputComponent, ContainerInput],
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss'
})
export class Checkout {
  formService = inject(FormService)
  form!:IForm

  ngOnInit(): void {
    if(this.formService.getForm()){
      this.form = this.formService.getForm();
    }
  }

}
