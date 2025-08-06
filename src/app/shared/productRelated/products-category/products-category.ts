import { Component, inject } from '@angular/core';
import { ProductsCategoryItem } from './products-category-item/products-category-item';
import { ScreenSize,ICategoryProduct, ProductsTypes } from '../../models/productsModels';
import { ProductService } from '../../Services/product-service';



@Component({
  selector: 'app-products-category',
  imports: [ProductsCategoryItem],
  templateUrl: './products-category.html',
  styleUrl: './products-category.scss'
})
export class ProductsCategory {

  private productService = inject(ProductService)
  categories = this.productService.getCategories();
  // categories:ICategoryProduct[] = [
  //   {
  //     id: 1,
  //     category: ProductsTypes.HeadPhone,
  //     imgUrl: [{
  //       screenSize:ScreenSize.All,
  //       imgUrl:"/assets/product/generic/headphoneCategory.png"
  //       }
  //     ]
  //   },
  //   {
  //     id:2,
  //     category: ProductsTypes.EarPhone,
  //     imgUrl: [{
  //       screenSize:ScreenSize.All,
  //       imgUrl: "/assets/product/generic/earphoneCategory.png"}]
  //   },
  //   {
  //     id: 3,
  //     category: ProductsTypes.Speaker,
  //     imgUrl: [{
  //       screenSize:ScreenSize.All,
  //       imgUrl:"/assets/product/generic/speakerCategory.png"}]
  //   }
  // ]

}
