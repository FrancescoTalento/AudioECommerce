import { Component, inject } from '@angular/core';
import { ProductsCategory } from "../../shared/productRelated/products-category/products-category";
import { Navbar } from '../../shared/navbar/navbar';
import { ButtonComponent } from '../../shared/Generics/button/button.component';
import { ScreenService } from '../../shared/Services/screen-service';
import { Speakerzx9 } from "./speakerzx9/speakerzx9";
import { Speakerzx7 } from "./speakerzx7/speakerzx7";
import { Earphoneyx1 } from "./earphoneyx1/earphoneyx1";
import { BottomContent } from "../../shared/BottomRelated/bottom-content/bottom-content";
import { Footer } from "../../shared/BottomRelated/footer/footer";
import { ProductsTypes } from '../../shared/models/productsModels';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [ProductsCategory, ButtonComponent, Speakerzx9, Speakerzx7, Earphoneyx1, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  screen = inject(ScreenService)
  category:ProductsTypes[] =[
    ProductsTypes.HeadPhone,
    ProductsTypes.EarPhone,
    ProductsTypes.Speaker
  ] 


}
