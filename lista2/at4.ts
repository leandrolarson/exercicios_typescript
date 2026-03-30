import teclado from "npm:readline-sync";

const PI : number = 3,14;

let angulo : number = 0,
    anguloReduzido : number = 0,
    anguloRadianos : number = 0,
    seno : number = 0,
    cosseno : number = 0,
    tangente : number = 0;

console.log("Informe o ângulo: ");
angulo = teclado.questionInt();

anguloReduzido = angulo % 360;

anguloRadianos = angulo * (PI / 180);




