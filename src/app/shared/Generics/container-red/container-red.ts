import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-container-red',
  imports: [CommonModule],
  templateUrl: './container-red.html',
  styleUrl: './container-red.scss'
})
export class ContainerRed {
  @Input({required:true}) title!:string
  @Input({required:true}) paragrafo!:string
  @Input({required:true}) bgImgUrl!:string
  @Input() className!:string
}
