import Calculo from "./Calculo";

export default class Radidiacao extends Calculo{
    public calcular(numero1: number, numero2: number){
        return numero1**(1/numero2)
    }
}