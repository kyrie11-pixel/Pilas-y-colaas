class ColaDoble {
  constructor() { this.elementos = []; }
  agregarFrente(val) { this.elementos.unshift(val); }
  agregarAtras(val)  { this.elementos.push(val); }
  sacarFrente()      { return this.elementos.shift(); }
  sacarAtras()       { return this.elementos.pop(); }
}

function peaje() {
const cola = new ColaDoble();

cola.agregarAtras('Camion');
cola.agregarAtras('Moto');
cola.agregarAtras('Bus');

console.log(' Peaje');
console.log(`Pasa primero: ${cola.sacarFrente()}`);
console.log(`El bus se devuelve ${cola.sacarAtras()}`);
console.log(`Siguiente: ${cola.sacarFrente()}`);
}

peaje();