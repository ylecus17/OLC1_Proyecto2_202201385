const TipoError = require("../../Utilidades/TipoError");
const Error = require("../../Utilidades/Error");
const { agregarError } = require("../../Utilidades/Salida");

class ReasignacionVector {
  constructor(linea, columna, acceso, nuevoValor) {
    this.linea = linea;
    this.columna = columna;
    this.acceso = acceso; // instancia de AccesoVector
    this.nuevoValor = nuevoValor;
  }

  ejecutar(entorno) {
    const simbolo = entorno.obtener(this.acceso.id, this.linea, this.columna);
    if (!simbolo) return;

    const indices = this.acceso.indices.map(exp => exp.evaluar(entorno));
    const nuevo = this.nuevoValor.evaluar(entorno);

    try {
      if (indices.length === 1) {
        simbolo.valor[indices[0]] = nuevo;
      } else if (indices.length === 2) {
        simbolo.valor[indices[0]][indices[1]] = nuevo;
      } else {
        throw new Error("Número de dimensiones inválido");
      }

      console.log(`✏️ Vector modificado: ${this.acceso.id}[${indices.join("][")}] =`, nuevo);
    } catch (e) {
      agregarError(new Error(this.linea, this.columna, TipoError.SEMANTICO, `Error al asignar en vector: ${e.message}`));
    }
  }
}

module.exports = { ReasignacionVector };
