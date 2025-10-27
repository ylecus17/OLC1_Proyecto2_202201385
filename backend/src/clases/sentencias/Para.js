class Para {
  constructor(linea, columna, inicializacion, condicion, actualizacion, instrucciones) {
    this.linea = linea;
    this.columna = columna;
    this.inicializacion = inicializacion; // puede ser declaración o asignación
    this.condicion = condicion;
    this.actualizacion = actualizacion;
    this.instrucciones = instrucciones;
  }

  ejecutar(entorno) {
    this.inicializacion.ejecutar(entorno);
    while (this.condicion.evaluar(entorno)) {
      for (const instr of this.instrucciones) {
        instr.ejecutar(entorno);
      }
      this.actualizacion.ejecutar(entorno);
    }
  }
}

module.exports = Para;
