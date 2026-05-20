const prompt = require("prompt-sync")();
console.log("bienvenidos a tu calculadora");
console.log("1. suma");
console.log("2. resta");
console.log("3. multiplicacion");
console.log("4. division");
console.log("5. potenciacion");
console.log("6. radicacion");
let operacion = parseInt(prompt("elija su operacion "))
let numero1;
let numero2;
let resultado;
switch (operacion) {
    case 1 : 
        numero1 = parseFloat(prompt("indique el primer sumando "));
        numero2 = parseFloat(prompt("indique el segundo sumando "))
        resultado = suma(numero1 , numero2)
    console.log(resultado);
        break;

    case 2:
        numero1 = parseFloat(prompt("indique el minuendo "));
        numero2 = parseFloat(prompt("indique el sustraendo "))
        resultado = resta(numero1 , numero2)
    console.log(resultado);
        break;
    case 3: 
        numero1 = parseFloat(prompt("indique el multiplicando "));
        numero2 = parseFloat(prompt("indique el multiplicador "))
        resultado = multiplicacion(numero1 , numero2)
        console.log(resultado);
        break
    case 4: 
        numero1 = parseFloat(prompt("indique el dividendo "));
        numero2 = parseFloat(prompt("indique el divisor "))
        resultado = division(numero1 , numero2)
        console.log(resultado);
    break;
    case 5:
        numero1 = parseFloat(prompt("indique el base "));
        numero2 = parseFloat(prompt("indique el inndice de potenciacion "))
        resultado = potenciacion(numero1 , numero2)
        console.log(resultado);
        break
    case 6:
        numero1 = parseFloat(prompt("indique el radicando "));
        numero2 = parseFloat(prompt("indique el indice de radicacion "))
        resultado = radicacion(numero1 , numero2)
        console.log(resultado);
    break;
    default: console.log("ingrese uno de los valores dados anteriormente");
}
function suma (num1 , num2){
    if(isNaN(num1) || isNaN(num2)){
      return "el valor ingresado debe ser un numero"
    } 
    return num1 + num2
 }
function resta (num1 , num2){
    if(isNaN(num1) || isNaN(num2)){
      return "el valor ingresado debe ser un numero"
    } 
    return num1 - num2
 }
function multiplicacion (num1 , num2){
    if(isNaN(num1) || isNaN(num2)){
      return "el valor ingresado debe ser un numero"
    } 
    return num1 * num2
 }
function radicacion (num1 , num2){
    if(isNaN(num1) || isNaN(num2)){
      return "el valor ingresado debe ser un numero"
    } 
    return num1 ** (1/num2)
 }
function potenciacion (num1 , num2){
    if(isNaN(num1) || isNaN(num2)){
      return "el valor ingresado debe ser un numero"
    } 
    return num1 ** num2
 }
 function division (num1 , num2){
    if(isNaN(num1) || isNaN(num2) ){
      return "el valor ingresado debe ser un numero"
    } 
    if (num2 ==0){
        return "no se puede dividir entre cero"
    }
    return num1 / num2
 }
 
 
