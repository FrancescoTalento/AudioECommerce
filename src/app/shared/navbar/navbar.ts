import { Component, inject } from '@angular/core';
import { LinksContainer } from '../Generics/links-container/links-container';
import { BuyIcon } from "../Generics/buy-icon/buy-icon";
import { ScreenService } from '../Services/screen-service';
import { MenuHamburguerComponent } from "./menu-hamburguer/menu-hamburguer-component";
import { ButtonComponent } from "../Generics/button/button.component";
import { RouterLink } from '@angular/router';



@Component({
  selector: 'app-navbar',
  imports: [LinksContainer, RouterLink, BuyIcon, MenuHamburguerComponent],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar {
  screen = inject(ScreenService)
   
}
