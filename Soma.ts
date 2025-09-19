import Calculo from "./Calculo"

export default class Soma extends Calculo{
    public calcular(numero1:number, numero2:number){
        return numero1 + numero2
    }
}