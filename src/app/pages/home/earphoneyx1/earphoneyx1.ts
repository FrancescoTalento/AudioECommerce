import { Component, inject } from '@angular/core';
import { ButtonComponent } from "../../../shared/Generics/button/button.component";
import { ScreenService } from '../../../shared/Services/screen-service';
import { RouterLink } from '@angular/router';
import { ProductsTypes } from '../../../shared/models/productsModels';

@Component({
  selector: 'app-earphoneyx1',
  imports: [ButtonComponent, RouterLink],
  templateUrl: './earphoneyx1.html',
  styleUrl: './earphoneyx1.scss'
})
export class Earphoneyx1 {
  screen = inject(ScreenService)
    category:ProductsTypes[] =[
      ProductsTypes.EarPhone,
      ProductsTypes.HeadPhone,
      ProductsTypes.Speaker
    ] 
}
