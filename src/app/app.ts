import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Navbar } from './shared/navbar/navbar';
import { Footer } from './shared/BottomRelated/footer/footer';
import { BottomContent } from './shared/BottomRelated/bottom-content/bottom-content';
@Component({
  selector: 'app-root',
  standalone:true,
  imports: [RouterOutlet, RouterLink, Navbar,Footer, BottomContent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected title = 'audioPhile';
}
