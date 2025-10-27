class Mientras {
  constructor(linea, columna, condicion, instrucciones) {
    this.linea = linea;
    this.columna = columna;
    this.condicion = condicion;
    this.instrucciones = instrucciones;
  }

  ejecutar(entorno) {
    console.log(`🔁 [Mientras] Iniciando ciclo en línea ${this.linea}`);

    while (true) {
      const resultadoCondicion = this.condicion.evaluar(entorno);

      if (typeof resultadoCondicion !== 'boolean') {
        throw new Error(`Error semántico en línea ${this.linea}: la condición del ciclo 'mientras' no es booleana`);
      }

      if (!resultadoCondicion) {
        console.log(`⛔ [Mientras] Condición falsa, saliendo del ciclo`);
        break;
      }

      console.log(`✅ [Mientras] Condición verdadera, ejecutando instrucciones`);

      for (const instruccion of this.instrucciones) {
        instruccion.ejecutar(entorno);
      }
    }

    console.log(`🏁 [Mientras] Ciclo finalizado`);
  }
}

module.exports = { Mientras };
