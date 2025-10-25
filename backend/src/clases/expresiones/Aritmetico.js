const Tipo  = require("../../Utilidades/Tipo");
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
this.tipo = resultado.tipo; // ✅ guarda el tipo para el nodo actual
return resultado.valor;

  }

  obtenerTipo(exp, entorno) {
    if (exp.tipo) return exp.tipo; // Si es un primitivo o tiene tipo guardado
    if (exp.id) {
      const simbolo = entorno.obtener(exp.id);
      return simbolo.tipo;
    }
    return Tipo.ERROR;
  }

  ejecutarOperacion(izq, der, tipoIzq, tipoDer) {
    const op = this.operador;

    // 🔹 Función auxiliar para error
    const errorTipo = () => {
      const msg = `No se puede aplicar el operador '${op}' entre ${tipoIzq} y ${tipoDer}`;
      agregarError(new Error(this.linea, this.columna, TipoError.SEMANTICO, msg));
      throw new Error(msg);
    };

    // 🔹 Operaciones
    switch (op) {
      // --- Suma ---
      case "+":
        if (tipoIzq === Tipo.CADENA || tipoDer === Tipo.CADENA) {
          return { valor: String(izq) + String(der), tipo: Tipo.CADENA };
        }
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

      // --- Resta ---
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

      // --- Multiplicación ---
      case "*":
        if (tipoIzq === Tipo.ENTERO && tipoDer === Tipo.ENTERO)
          return { valor: izq * der, tipo: Tipo.ENTERO };
        if ((tipoIzq === Tipo.ENTERO && tipoDer === Tipo.DECIMAL) || (tipoIzq === Tipo.DECIMAL && tipoDer === Tipo.ENTERO))
          return { valor: izq * der, tipo: Tipo.DECIMAL };
        if (tipoIzq === Tipo.DECIMAL && tipoDer === Tipo.DECIMAL)
          return { valor: izq * der, tipo: Tipo.DECIMAL };
        return errorTipo();

      // --- División ---
      case "/":
        if (der === 0) {
          agregarError(new Error(this.linea, this.columna, TipoError.SEMANTICO, "División entre 0 no permitida."));
          throw new Error("División entre 0 no permitida.");
        }
        if (tipoIzq === Tipo.ENTERO && tipoDer === Tipo.ENTERO)
          return { valor: izq / der, tipo: Tipo.DECIMAL };
        if ((tipoIzq === Tipo.ENTERO && tipoDer === Tipo.DECIMAL) || (tipoIzq === Tipo.DECIMAL && tipoDer === Tipo.ENTERO))
          return { valor: izq / der, tipo: Tipo.DECIMAL };
        if (tipoIzq === Tipo.DECIMAL && tipoDer === Tipo.DECIMAL)
          return { valor: izq / der, tipo: Tipo.DECIMAL };
        return errorTipo();

      // --- Potencia ---
      case "^":
        if (tipoIzq === Tipo.ENTERO && tipoDer === Tipo.ENTERO)
          return { valor: Math.pow(izq, der), tipo: Tipo.ENTERO };
        if (tipoIzq === Tipo.DECIMAL || tipoDer === Tipo.DECIMAL)
          return { valor: Math.pow(izq, der), tipo: Tipo.DECIMAL };
        return errorTipo();

      // --- Módulo ---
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
