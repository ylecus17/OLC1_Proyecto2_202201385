const Tipo = require("../../Utilidades/Tipo");
const { agregarError } = require("../../Utilidades/Salida");
const Error = require("../../Utilidades/Error");
const TipoError = require("../../Utilidades/TipoError");

class Relacional {
  constructor(linea, columna, izquierda, operador, derecha) {
    this.linea = linea;
    this.columna = columna;
    this.izquierda = izquierda;
    this.operador = operador;
    this.derecha = derecha;
  }

  evaluar(entorno) {
    const izq = this.izquierda.evaluar(entorno);
    const der = this.derecha.evaluar(entorno);

    const tipoIzq = this.obtenerTipo(this.izquierda, entorno);
    const tipoDer = this.obtenerTipo(this.derecha, entorno);

    console.log(`🔍 Relacional: ${tipoIzq} ${this.operador} ${tipoDer} →`, izq, this.operador, der);

    if (!this.combinacionValida(tipoIzq, tipoDer)) {
      const msg = `No se puede aplicar el operador '${this.operador}' entre ${tipoIzq} y ${tipoDer}`;
      agregarError(new Error(this.linea, this.columna, TipoError.SEMANTICO, msg));
      throw new Error(msg);
    }

    let resultado = false;
    switch (this.operador) {
      case "==": resultado = izq === der; break;
      case "!=": resultado = izq !== der; break;
      case "<":  resultado = izq < der; break;
      case "<=": resultado = izq <= der; break;
      case ">":  resultado = izq > der; break;
      case ">=": resultado = izq >= der; break;
    }

    this.tipo = Tipo.BOOLEANO;
    return resultado;
  }

  obtenerTipo(exp, entorno) {
    if (exp.tipo) return exp.tipo;
    if (exp.id) {
      const simbolo = entorno.obtener(exp.id, this.linea, this.columna); // ✅ pasa línea y columna
      return simbolo.tipo;
    }
    return Tipo.ERROR;
  }

  combinacionValida(t1, t2) {
    const numericos = [Tipo.ENTERO, Tipo.DECIMAL, Tipo.CARACTER];
    const iguales = t1 === t2;

    if (["<", "<=", ">", ">="].includes(this.operador)) {
      return numericos.includes(t1) && numericos.includes(t2);
    }

    if (["==", "!="].includes(this.operador)) {
      if (iguales) return true;
      const paresPermitidos = [
        [Tipo.ENTERO, Tipo.DECIMAL],
        [Tipo.DECIMAL, Tipo.ENTERO],
        [Tipo.ENTERO, Tipo.CARACTER],
        [Tipo.CARACTER, Tipo.ENTERO],
        [Tipo.DECIMAL, Tipo.CARACTER],
        [Tipo.CARACTER, Tipo.DECIMAL]
      ];
      return paresPermitidos.some(([a, b]) => (t1 === a && t2 === b));
    }

    return false;
  }
}

module.exports = { Relacional };
