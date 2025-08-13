var numero1 = 1;
var numero2 = 2;
var operador = "/";
var resultado;
if (operador === "+") {
    resultado = numero1 + numero2;
}
else if (operador === "-") {
    resultado = numero1 - numero2;
}
else if (operador === "*") {
    resultado = numero1 * numero2;
}
else if (operador === "/") {
    resultado = numero1 / numero2;
}
else {
    resultado = "Operador inválido!";
}
console.log("O resultado da operação é:", resultado);
