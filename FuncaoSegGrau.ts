import CalculoBhaskara from "./CalculoBhaskara"

export default class SegundoGrau extends CalculoBhaskara{
    public calcularB(numero1: number, numero2: number, numero3: number): number[] | number | string {
        const delta = numero2 ** 2 - 4 * numero1 * numero3

        if (delta < 0){
            return 'Não há raízes'
        }

        const x1 = (-numero2 + delta ** 0.5) / (numero1 * 2)
        const x2 = (-numero2 - delta ** 0.5) / (numero1 * 2)

        if (x1 != x2) {
            return [x1, x2]
        } else {
            return x1
        }
    }
}