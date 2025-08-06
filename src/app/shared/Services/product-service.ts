import { Injectable } from "@angular/core";
import { IOverviewProduct,IDetailedProduct,IProductItens, ICategoryProduct, ProductsTypes, ScreenSize, ProductItens, ISimplyfiedProduct, IScreenSizyImg } from "../models/productsModels";


//   screenSize:ScreenSize
//   url:string


const detailedxx99II:IScreenSizyImg[]= [
    {
        screenSize:ScreenSize.Desktop,
        url:"/assets/product/individual/deskx99II.png"
    },
    {
        screenSize:ScreenSize.Tablet,
        url:"/assets/product/individual/tabletx99II.png"
    },
    {
        screenSize:ScreenSize.Mobile,
        url:"/assets/product/individual/mbx99II.png"
    }
]

const detailedxx99I:IScreenSizyImg[]=[
    {
        screenSize:ScreenSize.Desktop,
        url:"/assets/product/individual/deskx99I.png"
    },
    {
        screenSize:ScreenSize.Tablet,
        url:"/assets/product/individual/tabletx99I.png"
    },
    {
        screenSize:ScreenSize.Mobile,
        url:"/assets/product/individual/mb99I.png"
    }
]

const detailedxx59:IScreenSizyImg[]=[
    {
        screenSize:ScreenSize.Desktop,
        url:"/assets/product/individual/deskx59.png"
    },
    {
        screenSize:ScreenSize.Tablet,
        url:"/assets/product/individual/tabletx59.png"
    },
    {
        screenSize:ScreenSize.Mobile,
        url:"/assets/product/individual/mbx59.png"
    }
]

const detailedzx9:IScreenSizyImg[]=[
    {
        screenSize:ScreenSize.Desktop,
        url:"/assets/product/individual/deskzx9.png"
    },
    {
        screenSize:ScreenSize.Tablet,
        url:"/assets/product/individual/tabletzx9.png"
    },
    {
        screenSize:ScreenSize.Mobile,
        url:"/assets/product/individual/mbzx9.png"
    }
]

const detailedzx7:IScreenSizyImg[]=[
    {
        screenSize:ScreenSize.Desktop,
        url:"/assets/product/individual/deskzx7.png"
    },
    {
        screenSize:ScreenSize.Tablet,
        url:"/assets/product/individual/tabletzx7.png"
    },
    {
        screenSize:ScreenSize.Mobile,
        url:"/assets/product/individual/mbzx7.png"
    }
]
const detailedearphone:IScreenSizyImg[]=[
    {
        screenSize:ScreenSize.Desktop,
        url:"/assets/product/individual/deskearphone.png"
    },
    {
        screenSize:ScreenSize.Tablet,
        url:"/assets/product/individual/tabletearphone.png"
    },
    {
        screenSize:ScreenSize.Mobile,
        url:"/assets/product/individual/mbearphone.png"
    }
]


const alsoLikexx99II:ISimplyfiedProduct ={
    id:1,
    name:"XX99 Mark II",
    category: ProductsTypes.HeadPhone,
    imgContainer:[
        {
            screenSize: ScreenSize.Mobile,
            url: "/assets/product/youMayAlsoLike/mbxx99II.png"
        },
        {
            screenSize:ScreenSize.All,
            url:"/assets/product/youMayAlsoLike/allxx99II.png"
        }
    ]
}
const alsoLikexx99I:ISimplyfiedProduct ={
    id:2,
    name:"XX99 Mark I",
    category: ProductsTypes.HeadPhone,
    imgContainer:[
        {
            screenSize: ScreenSize.Mobile,
            url: "/assets/product/youMayAlsoLike/mbxx99I.png"
        },
        {
            screenSize:ScreenSize.All,
            url:"/assets/product/youMayAlsoLike/allxx99I.png"
        }
    ]
}
const alsoLikexx59:ISimplyfiedProduct ={
    id:3,
    name:"XX59",
    category: ProductsTypes.HeadPhone,
    imgContainer:[
        {
            screenSize: ScreenSize.Mobile,
            url: "/assets/product/youMayAlsoLike/mbxx59.png"
        },
        {
            screenSize:ScreenSize.All,
            url:"/assets/product/youMayAlsoLike/allxx59.png"
        }
    ]
}
const alsoLikezx9:ISimplyfiedProduct ={
    id:4,
    name:"ZX9",
    category: ProductsTypes.Speaker,
    imgContainer:[
        {
            screenSize: ScreenSize.Mobile,
            url: "/assets/product/youMayAlsoLike/mbzx9.png"
        },
        {
            screenSize:ScreenSize.All,
            url:"/assets/product/youMayAlsoLike/allzx9.png"
        }
    ]
}
const alsoLikezy7:ISimplyfiedProduct ={
    id:5,
    name:"ZX7",
    category: ProductsTypes.Speaker,
    imgContainer:[
          {
            screenSize: ScreenSize.Mobile,
            url: "/assets/product/youMayAlsoLike/mbzx7.png"
        },
        {
            screenSize:ScreenSize.All,
            url:"/assets/product/youMayAlsoLike/allzx7.png"
        }
    ]
}
const alsoLikeyx1:ISimplyfiedProduct ={
    id:6,
    name:"YX1 WIRELESS",
    category: ProductsTypes.EarPhone,
    imgContainer:[]
}



const produtoxx99II:IProductItens[] = [
    {
        amout:1,
        name: ProductItens.UnitHeadPhone
    },
    {
        amout:2,
        name: ProductItens.ReplacementEarcups
    },
    {
        amout:1,
        name: ProductItens.UserManual
    },
    {
        amout:1,
        name: ProductItens.AudioCable5m
    },
    {
        amout:1,
        name: ProductItens.TravelBag
    }
]

const produtoxx99I:IProductItens[]=[
    {
        amout:1,
        name: ProductItens.UnitHeadPhone
    },
    {
        amout:2,
        name: ProductItens.ReplacementEarcups
    },
    {
        amout:1,
        name: ProductItens.UserManual
    },
    {
        amout:1,
        name: ProductItens.AudioCable5m
    },
]

const produtoxx59:IProductItens[]=[
    {
        amout:1,
        name: ProductItens.UnitHeadPhone
    },
    {
        amout:2,
        name: ProductItens.ReplacementEarcups
    },
    {
        amout:1,
        name: ProductItens.UserManual
    },
    {
        amout:1,
        name: ProductItens.AudioCable5m
    },
]    

const produtozx9:IProductItens[]=[
    {
        amout:2,
        name: ProductItens.SpeakerUnit
    },
    {
        amout:2,
        name: ProductItens.SpeakerClothPanel
    },
    {
        amout:1,
        name: ProductItens.UserManual
    },
    {
        amout:1,
        name: ProductItens.AudioCable10m
    },
    {
        amout:1,
        name: ProductItens.OpticalCable10m
    }
]

const produtozx7:IProductItens[]=[
    {
        amout:2,
        name: ProductItens.SpeakerUnit
    },
    {
        amout:2,
        name: ProductItens.SpeakerClothPanel
    },
    {
        amout:1,
        name: ProductItens.UserManual
    },
    {
        amout:1,
        name: ProductItens.AudioCable75m
    },
    {
        amout:1,
        name: ProductItens.OpticalCable75m
    }
]

const produtoyx1:IProductItens[]=[
    {
        amout:2,
        name: ProductItens.EarphoneUnit
    },
    {
        amout:6,
        name: ProductItens.MultiSizeEarplugs
    },
    {
        amout:1,
        name: ProductItens.UserManual
    },
    {
        amout:1,
        name: ProductItens.USBCChargingCable
    },
    {
        amout:1,
        name: ProductItens.TravelPouch
    }
]

    
    


@Injectable({providedIn:'root'})
export class ProductService{
    private categories:ICategoryProduct[] = [
        {
          id: 1,
          category: ProductsTypes.HeadPhone,
          imgUrl: [{
            screenSize:ScreenSize.All,
            url:"/assets/product/generic/headphoneCategory.png"
            }
          ]
        },
        {
          id:2,
          category: ProductsTypes.EarPhone,
          imgUrl: [{
            screenSize:ScreenSize.All,
            url: "/assets/product/generic/earphoneCategory.png"}]
        },
        {
          id: 3,
          category: ProductsTypes.Speaker,
          imgUrl: [{
            screenSize:ScreenSize.All,
            url:"/assets/product/generic/speakerCategory.png"}]
        }
      ]
    private categoryProducts:IOverviewProduct[] = [
        {
            id: 1,
            category: ProductsTypes.HeadPhone,
            name:"XX99 Mark II",
            imgUrl:[
                {
                    screenSize: ScreenSize.Desktop,
                    url:"/assets/product/headphone/deskx99II.png"
                },
                {
                    screenSize: ScreenSize.Tablet,
                    url:"/assets/product/headphone/tablextx99II.png"
                },
                {
                    screenSize: ScreenSize.Mobile,
                    url:"/assets/product/headphone/mbx99II.png"
                }
            ],
            description:'The new XX99 Mark II headphones is the pinnacle of pristine audio. It redefines your premium headphone experience by reproducing the balanced depth and precision of studio-quality sound.',
            newProduct:true
        },
        {
            id: 2,
            category: ProductsTypes.HeadPhone,
            name:"XX99 Mark I",
           imgUrl:[
                {
                    screenSize: ScreenSize.Desktop,
                    url:"/assets/product/headphone/deskx99I.png"
                },
                {
                    screenSize: ScreenSize.Tablet,
                    url:"/assets/product/headphone/tabletx99I.png"
                },
                {
                    screenSize: ScreenSize.Mobile,
                    url:"/assets/product/headphone/mbx99I.png"
                }
            ],
            description:'As the gold standard for headphones, the classic XX99 Mark I offers detailed and accurate audio reproduction for audiophiles, mixing engineers, and music aficionados alike in studios and on the go.',
            newProduct:false
        },
        {
            id: 3,
            category: ProductsTypes.HeadPhone,
            name:"XX59",
            imgUrl:[
                {
                    screenSize: ScreenSize.Desktop,
                    url:"/assets/product/headphone/deskx59.png"
                },
                {
                    screenSize: ScreenSize.Tablet,
                    url:"/assets/product/headphone/tabletx59.png"
                },
                {
                    screenSize: ScreenSize.Mobile,
                    url:"/assets/product/headphone/mbx59.png"
                }
            ],
            description:'Enjoy your audio almost anywhere and customize it to your specific tastes with the XX59 headphones. The stylish yet durable versatile wireless headset is a brilliant companion at home or on the move.',
            newProduct:false
        },
        {
            id: 4,
            category: ProductsTypes.Speaker,
            name:"ZX9",
           imgUrl:[
                {
                    screenSize: ScreenSize.Desktop,
                    url:"/assets/product/speaker/deskzx9.png"
                },
                {
                    screenSize: ScreenSize.Tablet,
                    url:"/assets/product/speaker/tabletzx9.png"
                },
                {
                    screenSize: ScreenSize.Mobile,
                    url:"/assets/product/speaker/mbzx9.png"
                }
            ],
            description:'Upgrade your sound system with the all new ZX9 active speaker. It’s a bookshelf speaker system that offers truly wireless connectivity -- creating new possibilities for more pleasing and practical audio setups.',
            newProduct:true
        },
        {
            id: 5,
            category: ProductsTypes.Speaker,
            name:"ZX7",
           imgUrl:[
                {
                    screenSize: ScreenSize.Desktop,
                    url:"/assets/product/speaker/deskzx7.png"
                },
                {
                    screenSize: ScreenSize.Tablet,
                    url:"/assets/product/speaker/tabletzx7.png"
                },
                {
                    screenSize: ScreenSize.Mobile,
                    url:"/assets/product/speaker/mbzx7.png"
                }
            ],
            description:'Stream high quality sound wirelessly with minimal loss. The ZX7 bookshelf speaker uses high-end audiophile components that represents the top of the line powered speakers for home or studio use.',
            newProduct:false
        },
        {
            id: 6,
            category:  ProductsTypes.EarPhone,
            name:"YX1 WIRELESS",
           imgUrl:[
                {
                    screenSize: ScreenSize.Desktop,
                    url:"/assets/product/earphone/deskearphone.png"
                },
                {
                    screenSize: ScreenSize.Tablet,
                    url:"/assets/product/earphone/tabletearphone.png"
                },
                {
                    screenSize: ScreenSize.Mobile,
                    url:"/assets/product/earphone/mbearphone.png"
                }
            ],
            description:'Tailor your listening experience with bespoke dynamic drivers from the new YX1 Wireless Earphones. Enjoy incredible high-fidelity sound even in noisy environments with its active noise cancellation feature.',
            newProduct:true
        },
    ]
    private detailedProducts:IDetailedProduct[] = [
        {
            ...this.categoryProducts[0],
            imgUrl: detailedxx99II,
            imgContainer:[
                "/assets/product/imgContainer/x99II/desk1.png",
                "/assets/product/imgContainer/x99II/desk2.png",
                "/assets/product/imgContainer/x99II/desk3.png"
            ],
            features:[
                "Featuring a genuine leather head strap and premium earcups, these headphones deliver superior comfort for those who like to enjoy endless listening. It includes intuitive controls designed for any situation. Whether you’re taking a business call or just in your own personal space, the auto on/off and pause features ensure that you’ll never miss a beat.",
                "The advanced Active Noise Cancellation with built-in equalizer allow you to experience your audio world on your terms. It lets you enjoy your audio in peace, but quickly interact with your surroundings when you need to. Combined with Bluetooth 5. 0 compliant connectivity and 17 hour battery life, the XX99 Mark II headphones gives you superior sound, cutting-edge technology, and a modern design aesthetic."
            ],
            price:2999,
            includedItens:produtoxx99II,
            simplifiedProductsFk: [2,3,4]
        },
        {
            ...this.categoryProducts[1],
            imgUrl:detailedxx99I,
            imgContainer:[
                "/assets/product/imgContainer/x99I/desk1.png",
                "/assets/product/imgContainer/x99I/desk2.png",
                "/assets/product/imgContainer/x99I/desk3.png" 
            ],
            features:["As the headphones all others are measured against, the XX99 Mark I demonstrates over five decades of audio expertise, redefining the critical listening experience. This pair of closed-back headphones are made of industrial, aerospace-grade materials to emphasize durability at a relatively light weight of 11 oz. ",
                "From the handcrafted microfiber ear cushions to the robust metal headband with inner damping element, the components work together to deliver comfort and uncompromising sound. Its closed-back design delivers up to 27 dB of passive noise cancellation, reducing resonance by reflecting sound to a dedicated absorber. For connectivity, a specially tuned cable is included with a balanced gold connector."
            ],
            price:1750,
            includedItens:produtoxx99I,
            simplifiedProductsFk: [1,3,4]
        },
        {
            ...this.categoryProducts[2],
            imgUrl:detailedxx59,
            imgContainer:[
                "/assets/product/imgContainer/x59/desk1.png",
                "/assets/product/imgContainer/x59/desk2.png",
                "/assets/product/imgContainer/x59/desk3.png"
            ],
            features:[
                "These headphones have been created from durable, high-quality materials tough enough to take anywhere. Its compact folding design fuses comfort and minimalist style making it perfect for travel. Flawless transmission is assured by the latest wireless technology engineered for audio synchronization with videos.",
                "More than a simple pair of headphones, this headset features a pair of built-in microphones for clear, hands-free calling when paired with a compatible smartphone. Controlling music and calls is also intuitive thanks to easy-access touch buttons on the earcups. Regardless of how you use the  XX59 headphones, you can do so all day thanks to an impressive 30-hour battery life that can be rapidly recharged via USB-C."
            ],
            price:899,
            includedItens:produtoxx59,
            simplifiedProductsFk: [1,2,4]
        },
        {
            ...this.categoryProducts[3],
            imgUrl:detailedzx9,
            imgContainer:[
                "/assets/product/imgContainer/zx9/desk1.png",
                "/assets/product/imgContainer/zx9/desk2.png",
                "/assets/product/imgContainer/zx9/desk3.png"
            ],
            features:["Connect via Bluetooth or nearly any wired source. This speaker features optical, digital coaxial, USB Type-B, stereo RCA, and stereo XLR inputs, allowing you to have up to five wired source devices connected for easy switching. Improved bluetooth technology offers near lossless audio quality at up to 328ft (100m).",
                "Discover clear, more natural sounding highs than the competition with ZX9’s signature planar diaphragm tweeter. Equally important is its powerful room-shaking bass courtesy of a 6.5” aluminum alloy bass unit. You’ll be able to enjoy equal sound quality whether in a large room or small den. Furthermore, you will experience new sensations from old songs since it can respond to even the subtle waveforms."
            ],
            price:4500,
            includedItens:produtozx9,
            simplifiedProductsFk: [5,2,3]
        },
        {
            ...this.categoryProducts[4],
            imgUrl:detailedzx7,
            imgContainer:[
                "/assets/product/imgContainer/zx7/desk1.png",
                "/assets/product/imgContainer/zx7/desk2.png",
                "/assets/product/imgContainer/zx7/desk3.png"
            ],
            features:["Reap the advantages of a flat diaphragm tweeter cone. This provides a fast response rate and excellent high frequencies that lower tiered bookshelf speakers cannot provide. The woofers are made from aluminum that produces a unique and clear sound. XLR inputs allow you to connect to a mixer for more advanced usage.",
                "The ZX7 speaker is the perfect blend of stylish design and high performance. It houses an encased MDF wooden enclosure which minimises acoustic resonance. Dual connectivity allows pairing through bluetooth or traditional optical and RCA input. Switch input sources and control volume at your finger tips with the included wireless remote. This versatile speaker is equipped to deliver an authentic listening experience."
            ],
            price:3500,
            includedItens:produtozx7,
            simplifiedProductsFk: [4,2,3]
        },
        {
            ...this.categoryProducts[5],
            imgUrl:detailedearphone,
            imgContainer:[
                "/assets/product/imgContainer/earphone/desk1.png",
                "/assets/product/imgContainer/earphone/desk2.png",
                "/assets/product/imgContainer/earphone/desk3.png" 
            ],
            features:[
                "Experience unrivalled stereo sound thanks to innovative acoustic technology. With improved ergonomics designed for full day wearing, these revolutionary earphones have been finely crafted to provide you with the perfect fit, delivering complete comfort all day long while enjoying exceptional noise isolation and truly immersive sound.",
                "The YX1 Wireless Earphones features customizable controls for volume, music, calls, and voice assistants built into both earbuds. The new 7-hour battery life can be extended up to 28 hours with the charging case, giving you uninterrupted play time. Exquisite craftsmanship with a splash resistant design now available in an all new white and grey color scheme as well as the popular classic black."
            ],
            price:599,
            includedItens:produtoyx1,
            simplifiedProductsFk: [2,3,4]
        },
    ]
    private simplifiedProducts:ISimplyfiedProduct[]=[
        alsoLikexx99II,alsoLikexx99I,alsoLikexx59,alsoLikezx9,alsoLikezy7,alsoLikeyx1
    ]

    
    public getDetailedProduct(id:number):IDetailedProduct | undefined{
        
        return this.detailedProducts.find(product => product.id === id);

    }
    public getCategoryProducts(category:ProductsTypes):IOverviewProduct[]{

        const sortedProducts:IOverviewProduct[] = this.categoryProducts.filter(product => product.category === category);
        return sortedProducts.sort((a, b) => Number(b.newProduct) - Number(a.newProduct))
    }

    public getCategories(){
        return this.categories;
    }

    public getSimplifiedProductsOfProduct(productId:number):ISimplyfiedProduct[]{
        const product = this.getDetailedProduct(productId);
        if (!product) return [];

        const fks:number[] = product.simplifiedProductsFk
        const simplifiedProductsArr = this.simplifiedProducts.filter((simplifiedProduct) => {
            return fks.includes(simplifiedProduct.id)
        })

        return simplifiedProductsArr
    }

}