import teclado from "npm:readline-sync";

let alturaMetros : number = 0,
    raioMetros : number = 0,
    litrosAgua : number = 0;

console.log("Informe a altura da Piscina: ");
alturaMetros = teclado.questionInt();

console.log("Informe o raio da Piscina: ");
raioMetros = teclado.questionInt();

litrosAgua = 3.14 * raioMetros * raioMetros * alturaMetros;

console.log("A quantidade de água necessária pra encher a piscina será de " + litrosAgua + "L")