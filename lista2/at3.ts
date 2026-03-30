import teclado from "npm:readline-sync";

let saqueReais : number = 0,
    centavos : number = 0,
    nota100 : number = 0,
    nota50 : number = 0, 
    nota20 : number = 0, 
    nota10 : number = 0, 
    nota5 : number = 0, 
    nota2 : number = 0,
    moeda1 : number = 0,
    centavos50 : number = 0,
    centavos25 : number = 0,
    centavos10 : number = 0,
    centavos5 : number = 0,
    centavos1 : number = 0 ;

console.log ("Digite o valor do saque: ")
saqueReais = teclado.questionFloat();

centavos = Math.trunc((saqueReais - Math.trunc(saqueReais)) * 100)

nota100 = Math.trunc(saqueReais / 100);
saqueReais = saqueReais % 100;

nota50 = Math.trunc(saqueReais / 50);
saqueReais = saqueReais % 50;

nota20 = Math.trunc(saqueReais / 20);
saqueReais = saqueReais % 20;

nota10 = Math.trunc(saqueReais / 10);
saqueReais = saqueReais % 10;

nota5 = Math.trunc(saqueReais / 5);
saqueReais = saqueReais % 5;

nota2 = Math.trunc(saqueReais / 2);
saqueReais = saqueReais % 2;

moeda1 = Math.trunc(saqueReais / 1);

centavos50 = Math.trunc(centavos / 50);
centavos = centavos % 50;

centavos25 = Math.trunc(centavos / 25);
centavos = centavos % 25;

centavos10 = Math.trunc(centavos / 10);
centavos = centavos % 10;

centavos5 = Math.trunc(centavos / 5);
centavos = centavos % 5;

centavos1 = Math.trunc(centavos / 1);

console.log("Notas de R$100: " + nota100);
console.log("Notas de R$50: " + nota50);
console.log("Notas de R$20: " + nota20);
console.log("Notas de R$10: " + nota10);
console.log("Notas de R$5: " + nota5);
console.log("Notas de R$2: " + nota2);
console.log("Moedas de R$1: " + moeda1);
console.log("Moedas de R$0,50: " + centavos50);
console.log("Moedas de R$0,25: " + centavos25);
console.log("Moedas de R$0,10: " + centavos10);
console.log("Moedas de R$0,05: " + centavos5);
console.log("Moedas de R$0,01: " + centavos1);


