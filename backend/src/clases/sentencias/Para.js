class Para {
  constructor(linea, columna, inicializacion, condicion, actualizacion, instrucciones) {
    this.linea = linea;
    this.columna = columna;
    this.inicializacion = inicializacion;
    this.condicion = condicion;
    this.actualizacion = actualizacion;
    this.instrucciones = instrucciones;
  }

  ejecutar(entorno) {
    console.log(`🔁 [Para] Iniciando en línea ${this.linea}`);

    // 🟢 Ejecutar inicialización correctamente
    if (this.inicializacion) {
      if (Array.isArray(this.inicializacion)) {
        for (const instr of this.inicializacion) {
          if (instr && typeof instr.ejecutar === "function") {
            instr.ejecutar(entorno);
          }
        }
      } else if (typeof this.inicializacion.ejecutar === "function") {
        this.inicializacion.ejecutar(entorno);
      }
    }

    // 🌀 Ejecutar ciclo
    while (true) {
      const resultadoCondicion = this.condicion.evaluar(entorno);

      if (typeof resultadoCondicion !== "boolean") {
        throw new Error(
          `Error semántico en línea ${this.linea}: la condición del ciclo 'para' no es booleana`
        );
      }

      if (!resultadoCondicion) {
        console.log(`⛔ [Para] Condición falsa, saliendo del ciclo`);
        break;
      }

      console.log(`✅ [Para] Condición verdadera, ejecutando instrucciones`);

      if (Array.isArray(this.instrucciones)) {
        for (const instr of this.instrucciones) {
          instr.ejecutar(entorno);
        }
      }

      // 🔁 Ejecutar actualización
      if (this.actualizacion && typeof this.actualizacion.ejecutar === "function") {
        this.actualizacion.ejecutar(entorno);
      }
    }

    console.log(`🏁 [Para] Ciclo finalizado`);
  }
}

module.exports = { Para };
