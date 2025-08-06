import { Injectable } from "@angular/core";
import { IInput, IFieldSet, IForm, IContainer } from "../models/formModels";

//Billing Details
const inputName:IInput = {
    id:'name',
    label:"Name",
    placeholder:"FirtName LastName",
    type:"text"
}
const inputEmail:IInput={
    id:'email',
    label:"Email",
    placeholder:"your@email.com",
    type:"text"
}
const inputPhoneNumber:IInput={
    id:'phone',
    label:"Phone Number",
    placeholder:"+1 202-555-0136",
    type:"tel"
}


//Shipping Info
const inputAdress:IInput={
    id:'adress',
    label:"Address",
    placeholder:"1137 Williams Avenue",
    type:"text"
}
const inputZipCode:IInput={
    id:'zipCode',
    label:"ZIP Code",
    placeholder:"10001",
    type:"text"
}
const inputCity:IInput={
    id:'city',
    label:"City",
    placeholder:"Bergamo",
    type:"text"
}
const inputCountry:IInput={
    id:'country',
    label:"Country",
    placeholder:"Italy",
    type:"text"
}

//Payment Details
const inputEMoney:IInput={
    id:'eMoney',
    label:"e-Money",
    placeholder:"",
    type:"radio",
    name:"payment"
}
const inputCash:IInput={
    id:'cash',
    label:"Cash on Delivery",
    placeholder:"",
    type:"radio",
    name:"payment"
}
const cashRadioContainer:IContainer = {
    containerName: "Payment Method",
    inputs:[inputEMoney, inputCash]
}

const inputMoneyNumber:IInput={
    id:'eMoneyNumber',
    label:"e-Money Number",
    placeholder:"238521993",
    type:"text"
}
const inputPin:IInput={
    id:'pin',
    label:"6891",
    placeholder:"e-Money PIN",
    type:"text"
}




@Injectable({providedIn:'root'})
export class FormService{
    private form:IForm = {
        title: "CHECKOUT",
        fieldSets:[
            {
                name:"Billing Details",
                inputs:[inputName,inputEmail,inputPhoneNumber]
            },
            {
                name:"Shipping Info",
                inputs:[inputAdress,inputZipCode,inputCity,inputCountry]
            },
            {
                name:"Payment Details",
                container:cashRadioContainer,
                inputs:[inputMoneyNumber,inputPin]
            }
        ]
    }

    getForm():IForm{
        return this.form;
    }
    getFieldSet(name:string):IFieldSet | undefined{
        return this.form.fieldSets.find((fieldset) => {
            return fieldset.name === name
        })
    }



}