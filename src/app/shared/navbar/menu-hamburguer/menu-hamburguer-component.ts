import { Component, inject } from '@angular/core';
import { ProductsCategory } from "../../productRelated/products-category/products-category";
import { NgClass } from '@angular/common'; // ⬅ necessário
import { ScreenService } from '../../Services/screen-service';


@Component({
  selector: 'app-menu-hamburguer-component',
  imports: [ProductsCategory,NgClass],
  templateUrl: './menu-hamburguer-component.html',
  styleUrl: './menu-hamburguer-component.scss'
})
export class MenuHamburguerComponent {
  isMenuOpen:boolean = false;

  screenService = inject(ScreenService)
  toggleMenu(event: Event) {
    const checkbox = event.target as HTMLInputElement;
    this.isMenuOpen = checkbox.checked;
  }
}
