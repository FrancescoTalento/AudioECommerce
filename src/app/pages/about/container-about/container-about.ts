import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-container-about',
  imports: [CommonModule],
  templateUrl: './container-about.html',
  styleUrl: './container-about.scss'
})
export class ContainerAbout {
  @Input({required:true}) title!:string
  @Input({required:true}) p1!:string
  @Input({required:true}) p2!:string
  @Input({required:true}) imgUrl!:string
  @Input({required:true}) bgImgUrl!:string
  @Input() className!:string;
}
