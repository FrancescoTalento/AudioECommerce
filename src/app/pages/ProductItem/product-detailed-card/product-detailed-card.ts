import { Component, inject } from '@angular/core';
import { Input } from '@angular/core';
import { ButtonComponent } from "../../../shared/Generics/button/button.component";
import { IDetailedProduct } from '../../../shared/models/productsModels';
import { ScreenService } from '../../../shared/Services/screen-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-detailed-card',
  imports: [ButtonComponent,RouterLink],
  templateUrl: './product-detailed-card.html',
  styleUrl: './product-detailed-card.scss'
})
export class ProductDetailedCard {
  screen = inject(ScreenService)

  @Input({required:true}) productInfo!:IDetailedProduct ;
}
