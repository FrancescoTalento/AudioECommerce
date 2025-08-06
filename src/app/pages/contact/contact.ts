import { Component, inject } from '@angular/core';
import { ContainerRed } from "../../shared/Generics/container-red/container-red";
import { Locations } from "../../shared/Generics/locations/locations";
import { ScreenService } from '../../shared/Services/screen-service';
import { FormContact } from "./form-contact/form-contact";


@Component({
  selector: 'app-contact',
  imports: [ContainerRed, Locations, FormContact],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class Contact {
  screenService = inject(ScreenService)


  contactTitle:string = "Contact Us"
  contactParagrapth:string = "Ready to take it to the next level? Let’s talk about your project or idea and find out how we can help your business grow. If you are looking for unique digital experiences that’s relatable to your users, drop us a line."
  bgImgContainer:string[] =[
   "/assets/location/contactMb.png",
   "/assets/location/contactTablet.png",
   "/assets/location/contactDesk.png" 
  ]
}
