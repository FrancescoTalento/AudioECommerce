import { Component, inject, input } from '@angular/core';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
import { IOverviewProduct, ProductsTypes } from '../../shared/models/productsModels';
import { LinksContainer } from "../../shared/Generics/links-container/links-container";
import { BottomContent } from "../../shared/BottomRelated/bottom-content/bottom-content";
import { Footer } from "../../shared/BottomRelated/footer/footer";
import { Navbar } from "../../shared/navbar/navbar";
import { ProductCard } from "./product-card/product-card";
import { ProductsCategory } from "../../shared/productRelated/products-category/products-category";
import { ProductService } from '../../shared/Services/product-service';
import { ScreenService } from '../../shared/Services/screen-service';




@Component({
  selector: 'app-product-category-page',
  imports: [RouterOutlet, ProductsCategory, ProductCard],
  templateUrl: './product-category-component.html',
  styleUrl: './product-category-component.scss'
})
export class ProductCategoryComponent {
  screenService = inject(ScreenService)
  productService = inject(ProductService);
  category?: ProductsTypes;
  productsCards: IOverviewProduct[] = [];

  constructor(public route: ActivatedRoute) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.category = params.get('type') as ProductsTypes ?? null;
      if (this.category) {
        this.productsCards = this.productService.getCategoryProducts(this.category);
      }
    });
  }
}