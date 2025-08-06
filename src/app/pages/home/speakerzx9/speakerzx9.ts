import { Component, inject } from '@angular/core';
import { ButtonComponent } from "../../../shared/Generics/button/button.component";
import { ScreenService } from '../../../shared/Services/screen-service';
import { RouterLink } from '@angular/router';
import { ProductsTypes } from '../../../shared/models/productsModels';

@Component({
  selector: 'app-speakerzx9',
  imports: [ButtonComponent, RouterLink],
  templateUrl: './speakerzx9.html',
  styleUrl: './speakerzx9.scss'
})
export class Speakerzx9 {
  screen = inject(ScreenService)
   category:ProductsTypes[] =[
        ProductsTypes.EarPhone,
        ProductsTypes.HeadPhone,
        ProductsTypes.Speaker
      ] 
}
