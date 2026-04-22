const readline = require('node:readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

class Pila {
  constructor() { this.elementos = []; }
  agregar(val)  { this.elementos.push(val); }
  sacar()       { return this.elementos.pop(); }
}

rl.question('Ingresa el valor de A: ', (a) => {
rl.question('Ingresa el valor de B: ', (b) => {
rl.question('Ingresa el valor de C: ', (c) => {

const pila = new Pila();
pila.agregar(Number(a));
pila.agregar(Number(b));
pila.agregar(Number(c));

let C = pila.sacar();
let B = pila.sacar();
let A = pila.sacar();

let resultado = ((A * B) - (C / A)) + ((B * C) - (A + B));

console.log(`A = ${A}, B = ${B}, C = ${C}`);
console.log(`Resultado de ((A*B)-(C/A))+((B*C)-(A+B)):`, resultado);
rl.close();
})})});