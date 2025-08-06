import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
import { IDetailedProduct, ISimplyfiedProduct, ProductsTypes } from '../../shared/models/productsModels';
import { ScreenService } from '../../shared/Services/screen-service';
import { ProductService } from '../../shared/Services/product-service';
import { ProductsCategory } from "../../shared/productRelated/products-category/products-category";
import { ProductDetailedCard } from "./product-detailed-card/product-detailed-card";
import { SimplifiedProduct } from './simplified-product/simplified-product';

@Component({
  selector: 'app-product-item',
  imports: [ProductsCategory, ProductDetailedCard,SimplifiedProduct],
  templateUrl: './product-item.html',
  styleUrl: './product-item.scss'
})
export class ProductItem {
  id?: string;
  detailedProduct?:IDetailedProduct
  simplifiedProducts?:ISimplyfiedProduct[]

  screenService = inject(ScreenService)
  productService = inject(ProductService)


  constructor(public route: ActivatedRoute) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.id = params.get('productId') as string ?? null;
      if(this.id){
        this.detailedProduct = this.productService.getDetailedProduct(Number(this.id))
        this.simplifiedProducts = this.productService.getSimplifiedProductsOfProduct(Number(this.id))
      }
    })
  }
}
