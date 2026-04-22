class Pila {
  constructor() { this.elementos = []; }
  agregar(val)  { this.elementos.push(val); }
  sacar()       { return this.elementos.pop(); }
}

function expresion2() {
const pila = new Pila();

let A = 6;
let B = 2;
let C = 5;

pila.agregar(A);
pila.agregar(B);
pila.agregar(C);

let tercero = pila.sacar();
let segundo = pila.sacar();
let primero = pila.sacar();

let resultado = ((tercero * primero) - (segundo + tercero)) * ((primero / tercero) + (segundo - primero));

console.log(`A = ${primero}, B = ${segundo}, C = ${tercero}`);
console.log(`Resultado de ((C*A)-(B+C))*((A/C)+(B-A)):`, resultado);
}

expresion2();