import { Component, inject, input } from '@angular/core';
import { IOverviewProduct } from '../../../shared/models/productsModels';
import { Input } from '@angular/core';
import { ButtonComponent } from "../../../shared/Generics/button/button.component";
import { ScreenService } from '../../../shared/Services/screen-service';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-card',
  imports: [ButtonComponent,RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss'
})
export class ProductCard {
  screenService = inject(ScreenService);

  @Input({required:true}) overviewProductObj!:IOverviewProduct 
  @Input({required:true}) isNew!:boolean;
  @Input({required:false}) isReversed!:boolean;
}
