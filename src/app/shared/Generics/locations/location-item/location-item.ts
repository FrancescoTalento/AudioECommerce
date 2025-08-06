import { Component, Input } from '@angular/core';
import { ButtonComponent } from "../../button/button.component";

@Component({
  selector: 'app-location-item',
  imports: [ButtonComponent],
  templateUrl: './location-item.html',
  styleUrl: './location-item.scss'
})
export class LocationItem {
  @Input({required:true}) imgSrc!:string;
  @Input({required:true}) title!:string;
}
