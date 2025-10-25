const { agregarError } = require("../../Utilidades/Salida");
const Error = require("../../Utilidades/Error");
const TipoError = require("../../Utilidades/TipoError");

class Entorno {
  constructor() {
    this.variables = new Map(); // nombre → Simbolo
  }

  declarar(simbolo, linea, columna) {
    const nombre = simbolo.id;
    if (this.variables.has(nombre)) {
      const msg = `La variable «${nombre}» ya fue declarada.`;
      agregarError(new Error(linea, columna, TipoError.SEMANTICO, msg));
      throw new Error(msg);
    }
    this.variables.set(nombre, simbolo);
  }

  asignar(nombre, valor, linea, columna) {
    if (!this.variables.has(nombre)) {
      const msg = `La variable «${nombre}» no existe.`;
      agregarError(new Error(linea, columna, TipoError.SEMANTICO, msg));
      throw new Error(msg);
    }
    this.variables.get(nombre).valor = valor;
  }

  obtener(nombre, linea, columna) {
    if (!this.variables.has(nombre)) {
      const msg = `La variable «${nombre}» no existe.`;
      agregarError(new Error(linea, columna, TipoError.SEMANTICO, msg));
      throw new Error(msg);
    }
    return this.variables.get(nombre);
  }

  existe(nombre) {
    return this.variables.has(nombre);
  }

  listar() {
    return Array.from(this.variables.values());
  }
}

module.exports = { Entorno };
