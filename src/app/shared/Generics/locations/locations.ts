import { Component, inject } from '@angular/core';
import { LocationService } from '../../Services/location-service';
import { ISimpleLocation } from '../../models/locationModels';
import { LocationItem } from './location-item/location-item';

@Component({
  selector: 'app-locations',
  imports: [LocationItem],
  templateUrl: './locations.html',
  styleUrl: './locations.scss'
})
export class Locations {
  locationService = inject(LocationService)
  simpleLocationArr!:ISimpleLocation[]

   ngOnInit(): void {
    if(this.locationService.getSimpleLocation){
      this.simpleLocationArr = this.locationService.getSimpleLocation
    }
      
   }
}
