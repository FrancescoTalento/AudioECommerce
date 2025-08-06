export enum ProductsTypes{
  HeadPhone = 'headphone',
  Speaker = 'speaker',
  EarPhone = 'earphone'
}

// export enum ProducsName{

// }

export enum ScreenSize{
  Mobile = 'mobile',
  Tablet = 'tablet',
  Desktop = 'Desktop',
  All = 'all'
}
export enum ProductItens{
  UnitHeadPhone = "Headphone Unit",
  ReplacementEarcups = "Replacement Earcups",
  UserManual = "User Manual",
  AudioCable5m = "3.5mm 5m Audio Cable",
  TravelBag = "Travel Bag",
  SpeakerUnit = "Speaker Unit",
  SpeakerClothPanel = "Speaker Cloth Panel",
  AudioCable10m = "3.5mm 10m Audio Cable",
  OpticalCable10m = "10m Optical Cable",
  AudioCable75m = "3.5mm 7.5m Audio Cable",
  OpticalCable75m = "7.5m Optical Cable",
  EarphoneUnit ="Earphone Unit",
  MultiSizeEarplugs = "Multi-size Earplugs",
  USBCChargingCable = "USB-C Charging Cable",
  TravelPouch = "Travel Pouch"
}


export interface IScreenSizyImg{
  screenSize:ScreenSize
  url:string
}

export interface IProductItens{
  amout:number,
  name:ProductItens,
}

export interface ICategoryProduct{
    id:number,
    category:ProductsTypes,
    imgUrl: IScreenSizyImg[]
}

export interface IOverviewProduct extends ICategoryProduct{
  name:string,
  description:string,
  newProduct:boolean
}
export interface IDetailedProduct extends IOverviewProduct{
  price:number,
  features:string[],
  imgContainer:string[],
  includedItens:IProductItens[],
  simplifiedProductsFk:number[]
}

export interface ISimplyfiedProduct{
  id:number,
  name:string,
  category: ProductsTypes,
  imgContainer:IScreenSizyImg[]
}


