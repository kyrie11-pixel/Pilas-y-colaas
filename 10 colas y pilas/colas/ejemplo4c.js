const readline = require('node:readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

class Cola {
  constructor() { this.elementos = []; }
  agregar(val)  { this.elementos.push(val); }
  sacar()       { return this.elementos.shift(); }
  estaVacia()   { return this.elementos.length === 0; }
}

rl.question('Cuantos pacientes esperan? ', (tam) => {
const cola = new Cola();
let total = parseInt(tam);
let contador = 0;

function pedir() {
rl.question(`Nombre del paciente ${contador + 1}: `, (nombre) => {
cola.agregar(nombre);
contador++;

  if (contador < total) {
    pedir();
  } else {

console.log('Consultorio');
console.log(`Se llama al paciente: ${cola.sacar()}`);
console.log(`Siguiente paciente: ${cola.sacar()}`);
console.log(`Ultimo en la fila: ${cola.sacar()}`);
rl.close();
  }
});
}
pedir();
});