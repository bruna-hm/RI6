import * as readline from 'readline';
import Mensagens from './Mensagem';
import Soma from './Soma';
import Subtracao from './Subtracao';
import Multiplicacao from './Multiplicacao';
import Divisao from './Divisao';
import Potencia from './Potencia';
import Radidiacao from './Radiciacao';
import SegundoGrau from './FuncaoSegGrau';

let mensagens = new Mensagens()

let iniciar = () => {
    let leitor = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    })

    leitor.question(`Quais são seus números e a operação desejada?\n`, (valor) => {
        let instrucoes = valor.split(' ')
        let numero1, numero2, numero3, operacao
        if(instrucoes.length == 3){
            numero1 = Number(instrucoes[0])
            numero2 = Number(instrucoes[1])
            operacao = instrucoes[2]
            return numero1
        } else if (instrucoes.length == 4){
            numero1 = Number(instrucoes[0])
            numero2 = Number(instrucoes[1])
            numero3 = Number(instrucoes[2])
            operacao = instrucoes[3]
        } else if(instrucoes.length == 1){
            operacao = instrucoes[0]
        }
        console.log(`Estas foram suas instruções: ${instrucoes}\n`)
    
        switch(operacao) {
            case 'Somar':
                let calculo = new Soma()
                console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`)
                break;
            case 'Subtrair':
                calculo = new Subtracao()
                console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}`)
                break;
            case 'Multiplicar':
                calculo = new Multiplicacao()
                console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`)
                break;
            case 'Dividir':
                calculo = new Divisao()
                console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`)
                break;
            case 'Exponenciar':
                calculo = new Potencia()
                console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`)
                break;
            case 'Radiciar':
                calculo = new Radidiacao()
                console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`)
                break;
            case 'Bhaskara':
                let calculoB = new SegundoGrau()
                console.log(`O resultado da operação é: ${calculoB.calcularB(numero1, numero2, numero3)}\n`)
                break;
            case 'Sair':
                console.log(`Encerrando calculadora... Até mais!`)
                break;
            default:
                console.log(`Operação não encontrada!`)
                break;       
        }
        leitor.close()
        if (operacao != "Sair"){
            mensagens.comoUsar()
            iniciar()
        }
    })
}

mensagens.boasVindas()
mensagens.listarOpcoes()
mensagens.comoUsar()
iniciar()