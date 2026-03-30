import teclado from "npm:readline-sync";

const MEDIA : number = 300,
    GARRAFA : number = 2000;

let quantidadePessoas : number = 0,
    quantidadeGarrafas : number = 0;

console.log("Informe quantas pessoas confirmaram presença: ");
quantidadePessoas = teclado.questionInt();

quantidadeGarrafas = (quantidadePessoas * MEDIA) / GARRAFA;

console.log("A quantidade de garrafas necessárias serão de: " + Math.round(quantidadeGarrafas))

