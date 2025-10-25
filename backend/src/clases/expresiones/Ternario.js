const Tipo = require("../../Utilidades/Tipo");
const { agregarError } = require("../../Utilidades/Salida");
const Error = require("../../Utilidades/Error");
const TipoError = require("../../Utilidades/TipoError");

class Ternario {
  constructor(linea, columna, condicion, verdadero, falso) {
    this.linea = linea;
    this.columna = columna;
    this.condicion = condicion;
    this.verdadero = verdadero;
    this.falso = falso;
  }

  evaluar(entorno) {
    const valorCond = this.condicion.evaluar(entorno);
    const tipoCond = this.condicion.tipo;

    if (tipoCond !== Tipo.BOOLEANO) {
      const msg = `Condición ternaria debe ser booleana, no ${tipoCond}`;
      agregarError(new Error(this.linea, this.columna, TipoError.SEMANTICO, msg));
      throw new Error(msg);
    }

    const resultado = valorCond
      ? this.verdadero.evaluar(entorno)
      : this.falso.evaluar(entorno);

    this.tipo = valorCond
      ? this.obtenerTipo(this.verdadero, entorno)
      : this.obtenerTipo(this.falso, entorno);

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
}

module.exports = { Ternario };
