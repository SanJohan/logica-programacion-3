
let number = parseInt(prompt("Ingrese un numero para calcular el factorial:"));

let acumulator = 1;

function factorial(n) {

  if(n === 0 || n === 1) {
    return 1;
  } else {
    for (let i = 1; i <= number; i++){
      acumulator *= i;
    }
    return acumulator;
  }
}

console.log(factorial(number));
