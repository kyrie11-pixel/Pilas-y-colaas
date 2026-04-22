class Pila {
  constructor() { this.elementos = []; }
  agregar(val)  { this.elementos.push(val); }
  sacar()       { return this.elementos.pop(); }
}

function expresion() {
const pila = new Pila();

let A = 8;
let B = 4;
let C = 3;

pila.agregar(A);
pila.agregar(B);
pila.agregar(C);

let tercero = pila.sacar();
let segundo = pila.sacar();
let primero = pila.sacar();

let resultado = ((primero + segundo) * tercero) - ((primero / segundo) + (tercero * primero));

console.log(`A = ${primero}, B = ${segundo}, C = ${tercero}`);
console.log(`Resultado de ((A+B)*C)-((A/B)+(C*A)):`, resultado);
}

expresion();