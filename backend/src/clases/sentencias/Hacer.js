class Hacer {
  constructor(linea, columna, instrucciones, condicion) {
    this.linea = linea;
    this.columna = columna;
    this.instrucciones = instrucciones;
    this.condicion = condicion;
  }

  ejecutar(entorno) {
    do {
      for (const instr of this.instrucciones) {
        instr.ejecutar(entorno);
      }
    } while (!this.condicion.evaluar(entorno));
  }
}

module.exports = Hacer;
