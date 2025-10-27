class Hacer {
  constructor(linea, columna, instrucciones, condicion) {
    this.linea = linea;
    this.columna = columna;
    this.instrucciones = instrucciones;
    this.condicion = condicion;
  }

  ejecutar(entorno) {
    console.log(`🔄 [Hacer] Iniciando ciclo en línea ${this.linea}`);

    do {
      console.log(`✅ [Hacer] Ejecutando instrucciones`);
      for (const instr of this.instrucciones) {
        instr.ejecutar(entorno);
      }

      const resultadoCondicion = this.condicion.evaluar(entorno);

      if (typeof resultadoCondicion !== 'boolean') {
        throw new Error(`Error semántico en línea ${this.linea}: la condición del ciclo 'hacer' no es booleana`);
      }

      console.log(`🔍 [Hacer] Evaluando condición → ${resultadoCondicion}`);
    } while (!resultadoCondicion);

    console.log(`🏁 [Hacer] Ciclo finalizado`);
  }
}

module.exports = { Hacer };
