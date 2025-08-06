import { Component, Input } from '@angular/core';
import { ICategoryProduct } from '../../../models/productsModels';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products-category-item',
  imports: [RouterLink],
  templateUrl: './products-category-item.html',
  styleUrl: './products-category-item.scss'
})
export class ProductsCategoryItem {
  @Input({required:true}) productCategoryObj!:ICategoryProduct
}
