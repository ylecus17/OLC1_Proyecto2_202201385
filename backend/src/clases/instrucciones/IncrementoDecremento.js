const Tipo = require("../../Utilidades/Tipo");
const TipoError = require("../../Utilidades/TipoError");
const Error = require("../../Utilidades/Error");
const { agregarError } = require("../../Utilidades/Salida");

class IncrementoDecremento {
  constructor(linea, columna, id, tipoOperacion) {
    this.linea = linea;
    this.columna = columna;
    this.id = id;
    this.tipoOperacion = tipoOperacion; // '++' o '--'
  }

  ejecutar(entorno) {
    try {
      const simbolo = entorno.obtener(this.id);

      if (simbolo.tipo !== Tipo.ENTERO && simbolo.tipo !== Tipo.DECIMAL) {
        const msg = `No se puede aplicar ${this.tipoOperacion} a tipo ${simbolo.tipo}`;
        agregarError(new Error(this.linea, this.columna, TipoError.SEMANTICO, msg));
        return;
      }

      if (typeof simbolo.valor !== "number") {
        const msg = `El valor actual de «${this.id}» no es numérico`;
        agregarError(new Error(this.linea, this.columna, TipoError.SEMANTICO, msg));
        return;
      }

      const nuevoValor = simbolo.valor + (this.tipoOperacion === "++" ? 1 : -1);
entorno.asignar(this.id, nuevoValor);
console.log(`🔄 ${this.id} ${this.tipoOperacion} → ${nuevoValor}`);

    } catch (err) {
      agregarError(new Error(this.linea, this.columna, TipoError.SEMANTICO, err.message));
    }
  }
}

module.exports = { IncrementoDecremento };
