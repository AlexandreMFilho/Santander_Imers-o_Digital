// ------Desafio 1------
// alert('Boas Vindas ao nosso site!');
// let nome = "Lua";
// let idade = 25;
// let numeroDeVendas = 50;
// let saldoDisponivel = 1000;
// alert("Erro! Preencha todos os campos");

// let mensagemDeErro = "Erro! Preencha todos os campos";
// alert(mensagemDeErro);

// nome = prompt("Digite seu nome:");

// idade = prompt("Digite sua idade:");
// if(idade >= 18 ){
//     alert("Pode tirar a habilitação");
// }

let numeroSecreto = 7;
alert("Bem vindo ao jogo do número secreto!");
let chute = prompt("Digite um número entre 0 e 10:");

if(chute == numeroSecreto){
    alert(`Parabéns! Você acertou! O número secreto é  ${numeroSecreto}`);
}else if(chute < numeroSecreto){
    alert("O número secreto é maior!");
}else{
    alert("O número secreto é menor!");
}

// ------Desafio 2------
let diaDaSemana = prompt("Digite o dia da semana por extenso:").toLowerCase();
if(diaDaSemana === "domingo" || diaDaSemana === "sábado"){
    alert("Bom fim de semana!");
}else{
    alert("Boa semana!");
}

if(diaDaSemana == 0) {
    alert("O número é zero");
}else if(diaDaSemana > 0){
    alert("O número é positivo");
}else{
    alert("O número é negativo");
}

let pontuacao = 80;
if(pontuacao >= 100){
    alert("Parabéns, você venceu!");
}else {
    alert("Tente novamente para ganhar.");
}

let saldoDisponivel = 1000;
alert(`O seu saldo é ${saldoDisponivel}`);

nome = prompt("Digite seu nome:");
alert(`Seja bem vindo, ${nome}!`);