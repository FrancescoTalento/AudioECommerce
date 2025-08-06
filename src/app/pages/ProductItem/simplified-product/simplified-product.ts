import { Component, inject, Input } from '@angular/core';
import { ISimplyfiedProduct } from '../../../shared/models/productsModels';
import { ScreenService } from '../../../shared/Services/screen-service';
import { ButtonComponent } from "../../../shared/Generics/button/button.component";
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-simplified-product',
  imports: [ButtonComponent, RouterLink],
  templateUrl: './simplified-product.html',
  styleUrl: './simplified-product.scss'
})
export class SimplifiedProduct {
  @Input({required:true}) simplifiedProduct!:ISimplyfiedProduct;
  screen = inject(ScreenService)

}
