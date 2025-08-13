let numero1 = 1;
let numero2 = 2;
let operador = "/"; 

let resultado;


if (operador === "+") {
    resultado = numero1 + numero2;
} else if (operador === "-") {
    resultado = numero1 - numero2;
} else if (operador === "*") {
    resultado = numero1 * numero2;
} else if (operador === "/") {
    resultado = numero1 / numero2;
} else {
    resultado = "Operador inválido!";
}

console.log("O resultado da operação é:", resultado);