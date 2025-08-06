import { Injectable } from "@angular/core";
import { ISimpleLocation } from "../models/locationModels";

const simpleLocationCanada:ISimpleLocation= {
    img:"/assets/location/canadaImg.svg",
    title:"Canada"
}
const simpleLocationAustralia:ISimpleLocation= {
    img:"/assets/location/australiaImg.svg",
    title:"Australia"
}
const simpleLocationUK:ISimpleLocation= {
    img:"/assets/location/ukImg.svg",
    title:"UNITED KINGDOM"
}


@Injectable({providedIn:'root'})
export class LocationService{
    private simpleLocations:ISimpleLocation[] = [simpleLocationUK,simpleLocationCanada,simpleLocationAustralia]


    get getSimpleLocation(){
        return this.simpleLocations
    }
}