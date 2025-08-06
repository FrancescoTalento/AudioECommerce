

export interface IInput{
    label:string,
    placeholder:string,
    type:string,
    id:string,
    name?:string
}

export interface IContainer{
    inputs:IInput[],
    containerName:string
}

export interface IFieldSet{
    name:string,
    inputs:IInput[]
    container?:IContainer
}

export interface IForm{
    title:string,
    fieldSets:IFieldSet[]
}
