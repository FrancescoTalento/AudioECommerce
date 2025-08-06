import { Component, inject } from '@angular/core';
import { ScreenService } from '../../shared/Services/screen-service';
import { ContainerRed } from "../../shared/Generics/container-red/container-red";
import { ContainerAbout } from "./container-about/container-about";
import { Locations } from "../../shared/Generics/locations/locations";
import { BottomAbout } from "./bottom-about/bottom-about";

@Component({
  selector: 'app-about',
  imports: [ContainerRed, ContainerAbout, Locations, BottomAbout],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {
  screen = inject(ScreenService)

  content1 = {
    text:"Since 2020, we’ve been passionate about bringing premium audio experiences to everyone. Our e-commerce store specializes in cutting-edge headphones, earphones, and speakers—curated for audiophiles, gamers, and everyday users alike. We partner with top-tier brands and deliver expertly crafted sound solutions that combine design, technology, and comfort.",
    title:"About Us",
    bgImgContainer : [
      "/assets/about/aboutUsMb.png",
      "/assets/about/aboutTablet.png",
      "/assets/about/aboutDesk.png"
    ]
  }
  content2 = {
    title:"Premium Audio Expertise",
    p1:"We are a team of sound enthusiasts, product curators, and audio technology experts. Every product we offer—from headphones to wireless speakers—is carefully selected for its quality, performance, and design. We stay ahead of trends and innovations to bring you the best in audio technology.",
    p2:"Our approach combines technical knowledge and a passion for music. We prioritize not only premium sound but also comfort, durability, and style. Our customers trust us for delivering top-tier audio products that enhance their everyday life and listening experiences.",
    imgUrl: [
      "/assets/about/aboutContent/content1Mb.png",
      "/assets/about/aboutContent/content1Tablet.png",
      "/assets/about/aboutContent/content1Desk.jpg"
    ],
    bgImgContainer : [
      "/assets/about/aboutBg/bgContent1Mb.png",
      "/assets/about/aboutBg/bgContent1Tablet.png",
      "/assets/about/aboutBg/bgContent1Desk.png"
    ]
  }
  content3 ={
    title:"The real sound experience",
    p1:"As passionate partners in your audio journey, we go beyond selling products — we curate solutions that elevate how you listen. Delivering real performance means understanding what matters: comfort, quality, and immersive sound. We bring the latest audio innovations to your hands with clarity and care.",
    p2:"We craft memorable experiences through exceptional design and technology. By combining deep product knowledge with customer-focused strategies, we help you find the perfect headphones, speakers, or earphones to match your lifestyle — and make every beat count.",
    imgUrl: [
      "/assets/about/aboutContent/content2Mb.jpg",
      "/assets/about/aboutContent/content2Tablet.jpg",
      "/assets/about/aboutContent/content2Desk.png"
    ],
    bgImgContainer : [
      "/assets/about/aboutBg/bgContent1Mb.png",
      "/assets/about/aboutBg/bgContent1Tablet.png",
      "/assets/about/aboutBg/bgContent2Desk.png"
    ]
  }



}
