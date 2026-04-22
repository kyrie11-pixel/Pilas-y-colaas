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

rl.question('Cuantas personas hay en la fila del banco? ', (tam) => {
const cola = new ColaDoble();
let total = parseInt(tam);
let contador = 0;

function pedir() {
rl.question(`Nombre de la persona ${contador + 1}: `, (nombre) => {
cola.agregarAtras(nombre);
contador++;

  if (contador < total) {
    pedir();
  } else {

console.log('Fila del banco');
console.log(`pasa el señor: ${cola.sacarFrente()} pasa primero a caja`);
console.log(`Ultima persona se va: ${cola.sacarAtras()} abandono la fila`);
console.log(`Siguiente en ser atendido: ${cola.sacarFrente()}`);
rl.close();
  }
});
}
pedir();
});