const readline = require('node:readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

class ColaDoble {
  constructor() { this.elementos = []; }
  agregarFrente(val) { this.elementos.unshift(val); }

  agregarAtras(val)  { this.elementos.push(val); }
  sacarFrente()      { return this.elementos.shift(); }
  sacarAtras()       { return this.elementos.pop(); }
  estaVacia()        { return this.elementos.length === 0; }
}

rl.question('Cuantos platos hay sucios? ', (tam) => {
const cola = new ColaDoble();
let total = parseInt(tam);
let contador = 0;

function pedir() {
rl.question(`Que plato es el ${contador + 1}? (ej: plato hondo, taza): `, (plato) => {
cola.agregarAtras(plato);
contador++;

  if (contador < total) {
    pedir();
  } else {

console.log('Lavando platos');
console.log(`Lavando primero: ${cola.sacarFrente()}`);
console.log(`se lava el de atras: ${cola.sacarAtras()}`);
console.log(`Siguiente: ${cola.sacarFrente()}`);
rl.close();
  }
});
}
pedir();
});