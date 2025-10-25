const Tipo = require("../../Utilidades/Tipo");
const { agregarError } = require("../../Utilidades/Salida");
const Error = require("../../Utilidades/Error");
const TipoError = require("../../Utilidades/TipoError");

class Aritmetico {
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

    console.log(`🧮 Operación: ${tipoIzq} ${this.operador} ${tipoDer} →`, izq, this.operador, der);

    const resultado = this.ejecutarOperacion(izq, der, tipoIzq, tipoDer);
    this.tipo = resultado.tipo;
    return resultado.valor;
  }

  obtenerTipo(exp, entorno) {
    if (exp.tipo) return exp.tipo;
    if (exp.id) {
      const simbolo = entorno.obtener(exp.id, this.linea, this.columna); // ✅ pasa línea y columna
      return simbolo.tipo;
    }
    return Tipo.ERROR;
  }

  ejecutarOperacion(izq, der, tipoIzq, tipoDer) {
    const op = this.operador;

    const errorTipo = (msgPersonalizado = null) => {
      const msg = msgPersonalizado || `No se puede aplicar el operador '${op}' entre ${tipoIzq} y ${tipoDer}`;
      agregarError(new Error(this.linea, this.columna, TipoError.SEMANTICO, msg));
      throw new Error(msg);
    };

    switch (op) {
      case "+":
        if (tipoIzq === Tipo.CADENA || tipoDer === Tipo.CADENA)
          return { valor: String(izq) + String(der), tipo: Tipo.CADENA };
        if (tipoIzq === Tipo.ENTERO && tipoDer === Tipo.ENTERO)
          return { valor: izq + der, tipo: Tipo.ENTERO };
        if ((tipoIzq === Tipo.ENTERO && tipoDer === Tipo.DECIMAL) || (tipoIzq === Tipo.DECIMAL && tipoDer === Tipo.ENTERO))
          return { valor: izq + der, tipo: Tipo.DECIMAL };
        if (tipoIzq === Tipo.DECIMAL && tipoDer === Tipo.DECIMAL)
          return { valor: izq + der, tipo: Tipo.DECIMAL };
        if (tipoIzq === Tipo.BOOLEANO && tipoDer === Tipo.ENTERO)
          return { valor: (izq ? 1 : 0) + der, tipo: Tipo.ENTERO };
        if (tipoIzq === Tipo.ENTERO && tipoDer === Tipo.BOOLEANO)
          return { valor: izq + (der ? 1 : 0), tipo: Tipo.ENTERO };
        return errorTipo();

      case "-":
        if (tipoIzq === Tipo.ENTERO && tipoDer === Tipo.ENTERO)
          return { valor: izq - der, tipo: Tipo.ENTERO };
        if ((tipoIzq === Tipo.ENTERO && tipoDer === Tipo.DECIMAL) || (tipoIzq === Tipo.DECIMAL && tipoDer === Tipo.ENTERO))
          return { valor: izq - der, tipo: Tipo.DECIMAL };
        if (tipoIzq === Tipo.DECIMAL && tipoDer === Tipo.DECIMAL)
          return { valor: izq - der, tipo: Tipo.DECIMAL };
        if (tipoIzq === Tipo.CARACTER && tipoDer === Tipo.ENTERO)
          return { valor: izq.charCodeAt(0) - der, tipo: Tipo.ENTERO };
        if (tipoIzq === Tipo.ENTERO && tipoDer === Tipo.CARACTER)
          return { valor: izq - der.charCodeAt(0), tipo: Tipo.ENTERO };
        return errorTipo();

      case "*":
        if (tipoIzq === Tipo.ENTERO && tipoDer === Tipo.ENTERO)
          return { valor: izq * der, tipo: Tipo.ENTERO };
        if ((tipoIzq === Tipo.ENTERO && tipoDer === Tipo.DECIMAL) || (tipoIzq === Tipo.DECIMAL && tipoDer === Tipo.ENTERO))
          return { valor: izq * der, tipo: Tipo.DECIMAL };
        if (tipoIzq === Tipo.DECIMAL && tipoDer === Tipo.DECIMAL)
          return { valor: izq * der, tipo: Tipo.DECIMAL };
        return errorTipo();

      case "/":
        if (der === 0) return errorTipo("División entre 0 no permitida.");
        if (tipoIzq === Tipo.ENTERO && tipoDer === Tipo.ENTERO)
          return { valor: izq / der, tipo: Tipo.DECIMAL };
        if ((tipoIzq === Tipo.ENTERO && tipoDer === Tipo.DECIMAL) || (tipoIzq === Tipo.DECIMAL && tipoDer === Tipo.ENTERO))
          return { valor: izq / der, tipo: Tipo.DECIMAL };
        if (tipoIzq === Tipo.DECIMAL && tipoDer === Tipo.DECIMAL)
          return { valor: izq / der, tipo: Tipo.DECIMAL };
        return errorTipo();

      case "^":
        if (tipoIzq === Tipo.ENTERO && tipoDer === Tipo.ENTERO)
          return { valor: Math.pow(izq, der), tipo: Tipo.ENTERO };
        if (tipoIzq === Tipo.DECIMAL || tipoDer === Tipo.DECIMAL)
          return { valor: Math.pow(izq, der), tipo: Tipo.DECIMAL };
        return errorTipo();

      case "%":
        if (tipoIzq === Tipo.ENTERO && tipoDer === Tipo.ENTERO)
          return { valor: izq % der, tipo: Tipo.ENTERO };
        if ((tipoIzq === Tipo.ENTERO && tipoDer === Tipo.DECIMAL) || (tipoIzq === Tipo.DECIMAL && tipoDer === Tipo.ENTERO))
          return { valor: izq % der, tipo: Tipo.DECIMAL };
        if (tipoIzq === Tipo.DECIMAL && tipoDer === Tipo.DECIMAL)
          return { valor: izq % der, tipo: Tipo.DECIMAL };
        return errorTipo();

      default:
        return errorTipo();
    }
  }
}

module.exports = { Aritmetico };
