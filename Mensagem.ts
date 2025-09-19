export default class Mensagens{
    public listarOpcoes = () => {
        console.log(`Aqui você pode:`)
        console.log(`Somar, Subtrair, Multiplicar, Dividir, Exponenciar e Radiciar`)
    }
    public comoUsar = () => {
        console.log(`Para usar a calculadora, digite os números e a opção do cálculo. Ex: "1.5 2.5 Somar"`)
        console.log(`O resultado será a soma dos números: 4`)
        console.log(`Para encerrar digite "Sair"\n`)
    }
    public boasVindas = () => {
        console.log('\nBem-vindo a calculadora polimórfica\n')
    }
}