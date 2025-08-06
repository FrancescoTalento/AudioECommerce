import { Component, inject } from '@angular/core';
import { ButtonComponent } from "../../../shared/Generics/button/button.component";
import { ScreenService } from '../../../shared/Services/screen-service';
import { ProductsTypes } from '../../../shared/models/productsModels';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-speakerzx7',
  imports: [ButtonComponent, RouterLink],
  templateUrl: './speakerzx7.html',
  styleUrl: './speakerzx7.scss'
})
export class Speakerzx7 {
  screen = inject(ScreenService)
    category:ProductsTypes[] =[
      ProductsTypes.EarPhone,
      ProductsTypes.HeadPhone,
      ProductsTypes.Speaker
    ] 
}
