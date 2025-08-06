import { Component, inject } from '@angular/core';
import { ButtonComponent } from "../../../shared/Generics/button/button.component";
import { ScreenService } from '../../../shared/Services/screen-service';

@Component({
  selector: 'app-bottom-about',
  imports: [ButtonComponent],
  templateUrl: './bottom-about.html',
  styleUrl: './bottom-about.scss'
})
export class BottomAbout {
  bgImgUrl:string[] = [
    "/assets/about/aboutBg/bgBottomMb.png",
    "/assets/about/aboutBg/bgBottomTablet.png",
    "/assets/about/aboutBg/bgBottomDesk.png"
  ]

  screen = inject(ScreenService)
}
