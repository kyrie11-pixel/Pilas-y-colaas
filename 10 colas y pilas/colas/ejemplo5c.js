class Cola {
  constructor() { this.elementos = []; }
  agregar(val)  { this.elementos.push(val); }
  sacar()       { return this.elementos.shift(); }
}

function impresora() {
const cola = new Cola();

cola.agregar('Tarea de pilas y colas');
cola.agregar('CV de Leonardo');
cola.agregar('Foto de cumpleanos');

console.log('Cola de impresora');
console.log(`Imprimiendo: ${cola.sacar()}`);
console.log(`Siguiente: ${cola.sacar()}`);
console.log(`Ultimo documento: ${cola.sacar()}`);
}

impresora();