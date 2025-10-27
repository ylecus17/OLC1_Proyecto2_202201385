class Mientras {
  constructor(linea, columna, condicion, instrucciones) {
    this.linea = linea;
    this.columna = columna;
    this.condicion = condicion;
    this.instrucciones = instrucciones;
  }

  ejecutar(entorno) {
    while (this.condicion.evaluar(entorno)) {
      for (const instr of this.instrucciones) {
        instr.ejecutar(entorno);
      }
    }
  }
}

module.exports = Mientras;
