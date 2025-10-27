const Tipo = require("../../Utilidades/Tipo");
const { agregarError } = require("../../Utilidades/Salida");
const Error = require("../../Utilidades/Error");
const TipoError = require("../../Utilidades/TipoError");

class Logico {
  constructor(linea, columna, izquierda, operador, derecha) {
    this.linea = linea;
    this.columna = columna;
    this.izquierda = izquierda; // puede ser null para '!'
    this.operador = operador;
    this.derecha = derecha;
  }

  evaluar(entorno) {
    const op = this.operador;

    if (op === "!") {
      const der = this.derecha.evaluar(entorno);
      const tipoDer = this.obtenerTipo(this.derecha, entorno);

      console.log(`🔍 Operación lógica: !${tipoDer} →`, der);

      if (tipoDer !== Tipo.BOOLEANO) {
        this.reportarError(`No se puede aplicar '!' a tipo ${tipoDer}`);
      }

      this.tipo = Tipo.BOOLEANO;
      return !der;
    }

    const izq = this.izquierda.evaluar(entorno);
    const der = this.derecha.evaluar(entorno);
    const tipoIzq = this.obtenerTipo(this.izquierda, entorno);
    const tipoDer = this.obtenerTipo(this.derecha, entorno);

    console.log(`🔍 Operación lógica: ${tipoIzq} ${op} ${tipoDer} →`, izq, op, der);

    if (tipoIzq !== Tipo.BOOLEANO || tipoDer !== Tipo.BOOLEANO) {
      this.reportarError(`No se puede aplicar '${op}' entre ${tipoIzq} y ${tipoDer}`);
    }

    this.tipo = Tipo.BOOLEANO;

    switch (op) {
      case "&&": return izq && der;
      case "||": return izq || der;
      default: this.reportarError(`Operador lógico desconocido '${op}'`);
    }
  }

  obtenerTipo(exp, entorno) {
    if (exp.tipo) return exp.tipo;
    if (exp.id) {
      const simbolo = entorno.obtener(exp.id, this.linea, this.columna);
      return simbolo.tipo;
    }
    return Tipo.ERROR;
  }

  reportarError(msg) {
    agregarError(new Error(this.linea, this.columna, TipoError.SEMANTICO, msg));
    throw new Error(msg);
  }
}

module.exports = { Logico };
