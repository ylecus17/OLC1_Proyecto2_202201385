const { Tipo } = require('../../Utilidades/Tipo');

class Primitivo {
  constructor(linea, columna, valor, tipo) {
    this.linea = linea;
    this.columna = columna;
    this.valor = valor;
    this.tipo = tipo;
  }

  evaluar(entorno) {
    return this.valor;
  }

  getTipo() {
    return this.tipo;
  }

  toString() {
    return String(this.valor);
  }
}

module.exports = { Primitivo };
